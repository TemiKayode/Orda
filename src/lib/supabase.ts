
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rfrpefvailtxhxagxeba.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmcnBlZnZhaWx0eGh4YWd4ZWJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE1NjQyNjYsImV4cCI6MjA2NzE0MDI2Nn0.QFZoGSrKB2xacYfX9mTHjuly7gBhqi6QxlEtV4CW_eU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
