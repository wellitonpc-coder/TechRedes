import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ifkbeseoaucckyjvdxfk.supabase.co'
const supabaseKey = 'sb_publishable_752RJOqTt_Yll0kzzhBXrg_x1tFXHtL'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Exemplo de como você buscará os cursos agora:
export const getCourses = async () => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false })
    
  return data
}