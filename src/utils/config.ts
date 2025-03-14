import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vtpvlinptxmplkwcinjb.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY

export const supabase = createClient(supabaseUrl, supabaseKey as string)
export const storage_base_path = process.env.NEXT_PUBLIC_STORAGE_BASE_PATH
export const supabasePublicBucket = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_BUCKET