import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://ytghfiataoantyoebzfu.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjgyZTcyY2VlLTE2MWItNDFmYS04MTE1LWYzMGUyNmU1ODc3YyJ9.eyJwcm9qZWN0SWQiOiJ5dGdoZmlhdGFvYW50eW9lYnpmdSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY1ODUzMzM0LCJleHAiOjIwODEyMTMzMzQsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.It1WFDbRRMyrV2VD_XmcNbILlQ-LLNd484NwJgaVGHc';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };