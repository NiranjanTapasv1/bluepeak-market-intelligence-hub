import { createClient } from '@supabase/supabase-js';
import type { ResearchReport } from './types';

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error('Missing Supabase env vars');
}

export const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false }
});

export async function createResearch(query: string) {
  const { data, error } = await supabase
    .from('research')
    .insert({ query, status: 'pending', progress: 0 })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getResearch(id: string) {
  const { data, error } = await supabase
    .from('research')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}

export async function updateResearch(
  id: string,
  values: Partial<{ status: string; progress: number; result: ResearchReport; error?: string }>
) {
  const { data, error } = await supabase
    .from('research')
    .update(values)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}
