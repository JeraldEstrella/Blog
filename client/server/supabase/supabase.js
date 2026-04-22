import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

class dataBase {
  isConnected = { connection: null };

  supabase = createClient(supabaseUrl, supabaseKey);
}

export default new dataBase();
