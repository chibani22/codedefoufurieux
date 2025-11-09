import { createClient } from '@supabase/supabase-js'

// Utilise process.env et les préfixes NEXT_PUBLIC_
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Variables d'environnement Supabase (URL et Key) manquantes.");
}

export const supabase = createClient(supabaseUrl, supabaseKey)