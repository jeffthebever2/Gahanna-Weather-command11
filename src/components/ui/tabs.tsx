import { createContext, useContext, useState, type HTMLAttributes, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// Minimal accessible tabs. Supports uncontrolled (`defaultValue`) and
// controlled (`value` + `onValueChange`) use, matching the shadcn/Radix API
// the routes were written against. Previously these were plain divs/buttons,
// so every panel rendered at once and the triggers did nothing.

interface TabsCtx {
  value: string;
  setValue: (v: string) => void;
  baseId: string;
}
const TabsContext = createContext<TabsCtx | null>(null);

function useTabs(component: string): TabsCtx {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error(`<${component}> must be used inside <Tabs>`);
  return ctx;
}

let tabsCounter = 0;
const slug = (v: string) => v.replace(/[^a-zA-Z0-9_-]/g, '-');

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export function Tabs({ className, value, defaultValue = '', onValueChange, ...props }: TabsProps) {
  const [inner, setInner] = useState(defaultValue);
  const [baseId] = useState(() => `tabs-${++tabsCounter}`);
  const current = value ?? inner;
  const setValue = (v: string) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  return (
    <TabsContext.Provider value={{ value: current, setValue, baseId }}>
      <div className={cn('space-y-4', className)} {...props} />
    </TabsContext.Provider>
  );
}

export function TabsList({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="tablist" className={cn('inline-flex items-center gap-2 rounded-lg p-1', className)} {...props} />;
}

export interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({ className, value, onClick, ...props }: TabsTriggerProps) {
  const ctx = useTabs('TabsTrigger');
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${ctx.baseId}-trigger-${slug(value)}`}
      aria-selected={selected}
      aria-controls={`${ctx.baseId}-content-${slug(value)}`}
      data-state={selected ? 'active' : 'inactive'}
      tabIndex={selected ? 0 : -1}
      className={cn(
        'rounded-md px-3 py-1 text-sm text-white/70 hover:text-white',
        selected && 'bg-white/20 text-white',
        className
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx.setValue(value);
      }}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const tabs = Array.from(
          e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []
        );
        const i = tabs.indexOf(e.currentTarget);
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next?.focus();
        next?.click();
      }}
      {...props}
    />
  );
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabsContent({ className, value, ...props }: TabsContentProps) {
  const ctx = useTabs('TabsContent');
  if (ctx.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={`${ctx.baseId}-content-${slug(value)}`}
      aria-labelledby={`${ctx.baseId}-trigger-${slug(value)}`}
      className={cn('', className)}
      {...props}
    />
  );
}
