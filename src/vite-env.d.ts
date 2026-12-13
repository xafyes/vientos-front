/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_SUPABASE_BUCKET_VIENTOS?: string;
  readonly VITE_SUPABASE_BUCKET_YARETA?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_CONTACT_PHONE?: string;
  readonly VITE_DOMAIN_VIENTOS?: string;
  readonly VITE_DOMAIN_YARETA?: string;
  readonly VITE_CAFETERIA_MENU_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
