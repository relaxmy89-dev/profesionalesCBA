import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isConfigured = supabaseUrl && supabaseAnonKey && supabaseUrl !== 'TU_URL_DE_SUPABASE';

if (!isConfigured) {
  console.warn('Supabase credentials are not configured. Please update your .env file.');
}

// Creamos un cliente "dummy" o nulo si no está configurado para evitar que la app crashee
export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any;
