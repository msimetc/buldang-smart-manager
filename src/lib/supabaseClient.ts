import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl as string, supabaseAnonKey as string) : null

async function ensureSession() {
  if (!supabase) return
  const { data } = await supabase.auth.getSession()
  if (!data.session) {
    await supabase.auth.signInAnonymously()
  }
}

export const sessionReady: Promise<void> = isSupabaseConfigured ? ensureSession() : Promise.resolve()
