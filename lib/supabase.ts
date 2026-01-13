import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Vehicle = {
  id: string;
  vin: string;
  last_8_vin: string;
  year: string;
  make: string;
  model: string;
  warranty_id: string;
  created_at: string;
};

export async function searchVehicleByLast8(last8: string): Promise<Vehicle | null> {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('last_8_vin', last8.toUpperCase())
    .single();

  if (error) {
    console.error('Vehicle search error:', error);
    return null;
  }

  return data;
}