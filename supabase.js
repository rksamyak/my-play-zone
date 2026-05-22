/**
 * supabase.js
 * Supabase client initialization for PlayZone
 *
 * HOW TO GET YOUR CREDENTIALS:
 * 1. Go to https://supabase.com/dashboard
 * 2. Open your project
 * 3. Go to Settings → API
 * 4. Copy:
 *    - "Project URL"  → looks like https://abcdefgh.supabase.co
 *    - "anon / public" key → long string starting with eyJ...
 *
 * ⚠️  NEVER put your "service_role" secret key here.
 *     Only the anon/public key is safe for frontend use.
 */

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL  = "https://rj1jghvxlbpbqphtype.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1qbGpnaHZ4aWJwYmdwa3J0eXBlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0MjY2MjAsImV4cCI6MjA5NTAwMjYyMH0.ad48murZ6XjHoo76HOlJg-wTup5hykedClAOzGilypo";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

export default supabase;
