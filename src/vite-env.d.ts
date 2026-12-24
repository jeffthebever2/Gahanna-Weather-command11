/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEATHERBIT_API_KEY?: string;
  readonly VITE_TOMORROW_IO_API_KEY?: string;
  readonly VITE_VISUAL_CROSSING_API_KEY?: string;
  readonly VITE_PIRATE_WEATHER_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
