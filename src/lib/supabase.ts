import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigurado = Boolean(url && key)

// Valores provisórios evitam que o app quebre ao abrir sem o .env configurado
export const supabase = createClient(url || 'http://localhost:54321', key || 'sem-chave')
