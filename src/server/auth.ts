import { createClient } from '@/lib/supabase/server'; import { isSupabaseConfigured } from '@/lib/supabase/config';
export async function getAuthenticatedUser(){if(!isSupabaseConfigured())return null;const supabase=createClient();const {data:{user}}=await supabase.auth.getUser();return user?{supabase,user}:null}
export const unauthorized=()=>Response.json({ok:false,error:{code:'UNAUTHORIZED',message:'Autenticação necessária.'}},{status:401,headers:{'Cache-Control':'no-store, max-age=0'}});
