import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vtpvlinptxmplkwcinjb.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY

export const supabase = createClient(supabaseUrl, supabaseKey as string)
export const storage_base_path = process.env.STORAGE_BASE_PATH
export const supabasePublicBucket = process.env.SUPABASE_PUBLIC_BUCKET