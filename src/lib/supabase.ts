import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://zlazwlcrlktkbuskzqem.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ijg3YjA4YTkwLWIzMmItNGFiYS04NGY4LWU1ZjAxMjFjYjI4YiJ9.eyJwcm9qZWN0SWQiOiJ6bGF6d2xjcmxrdGtidXNrenFlbSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY5MTkwMDIxLCJleHAiOjIwODQ1NTAwMjEsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.HYfm0Z8JBLQl06cSJ1DvisvR-4hpER6OXGDxSuVmiiE';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };