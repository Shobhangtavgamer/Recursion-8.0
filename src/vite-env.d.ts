/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_REGISTRATION_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
