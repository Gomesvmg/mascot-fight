import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = env('SUPABASE_ANON_KEY')