import { createClient } from '@supabase/supabase-js';

// 1. PASTE YOUR URL INSIDE THE QUOTES
const supabaseUrl = "https://smmpjuikcxfqemacrmym.supabase.co"; 

// 2. PASTE YOUR LONG KEY INSIDE THE QUOTES
const supabaseKey = "sb_publishable_KZ1GIMaquEhWgrMBIJvn9g_Q2KLGfOo"; 

export const supabase = createClient(supabaseUrl, supabaseKey);
