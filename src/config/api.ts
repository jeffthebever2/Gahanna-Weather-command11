// Provider keys come from Vite env vars (see .env.example) so they are not
// committed to this public repo. Note that any VITE_* value is still bundled
// into the browser build, so only use keys that are safe to expose (free,
// domain-restricted tiers). Unset keys are null and the provider is skipped.
const env = import.meta.env;
const key = (v: string | undefined) => (v && v !== 'your_key_here' ? v : null);

export const API_KEYS: Record<string, string | null> = {
  weatherbit: key(env.VITE_WEATHERBIT_API_KEY),
  tomorrowIo: key(env.VITE_TOMORROW_IO_API_KEY),
  visualCrossing: key(env.VITE_VISUAL_CROSSING_API_KEY),
  pirateWeather: key(env.VITE_PIRATE_WEATHER_API_KEY),
  openMeteo: null, // no key needed
  weatherGov: null, // no key needed
};

/** Providers usable right now: keyless ones plus any keyed one that is set. */
export const KEYLESS_PROVIDERS = ['openMeteo', 'weatherGov'] as const;
export function configuredProviders(): string[] {
  return Object.entries(API_KEYS)
    .filter(([name, k]) => k !== null || (KEYLESS_PROVIDERS as readonly string[]).includes(name))
    .map(([name]) => name);
}

export const RADAR_SERVICES = {
  rainviewer: 'https://api.rainviewer.com/public/weather-maps.json',
  openWeatherRadar: 'https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png',
};
