import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv';
dotenv.config();

// Create a single supabase client for interacting with your database
const supabase = createClient(process.env.supabaseUrl, process.env.supabaseKey)


export default supabase;