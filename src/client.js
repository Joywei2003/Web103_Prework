import { createClient } from '@supabase/supabase-js';

const URL = 'https://fvnjmovpqnibjksbpdob.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2bmptb3ZwcW5pYmprc2JwZG9iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5MTM1OTMsImV4cCI6MjA3MTQ4OTU5M30.Ih4Ye9cNzUdUs0jYxlDKd3B6B_ZQhuvfehhk7N2_Js0';

export const supabase = createClient(URL, API_KEY);

