import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cseeukfehwfmsoyewgpz.supabase.co'
const supabaseKey = 'sb_publishable_5cIKpsGlR0sT8TqGJNyacQ_X4nFidiP'
// ---------------------------------------

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
    console.log("Conectando con Supabase...");
    
    const { data, error } = await supabase
        .from('Estudiantes') // Busca tu tabla
        .select('*')         // Trae todas las columnas

    if (error) {
        console.error('Error de Supabase:', error.message)
    } else {
        console.log('¡Éxito! Datos:', data)
    }
}

obtenerEstudiantes()