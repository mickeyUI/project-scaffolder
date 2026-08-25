import { createClient } from "@supabase/supabase-js";

// Initialize the Supabase client
const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const signUpUser = async (email, password) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { data, error };
};

export const signInUser = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOutUser = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  return { user, error };
};

export const getRecords = async (tableName) => {
  const { data, error } = await supabase.from(tableName).select("*");
  return { data, error };
};

export const getRecordById = async (tableName, recordId) => {
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .eq("id", recordId)
    .single();
  return { data, error };
};

export const insertRecord = async (tableName, recordData) => {
  const { data, error } = await supabase
    .from(tableName)
    .insert(recordData)
    .select();
  return { data, error };
};

export const updateRecord = async (tableName, recordId, updates) => {
  const { data, error } = await supabase
    .from(tableName)
    .update(updates)
    .eq("id", recordId)
    .select();
  return { data, error };
};

export const deleteRecord = async (tableName, recordId) => {
  const { data, error } = await supabase
    .from(tableName)
    .delete()
    .eq("id", recordId);
  return { data, error };
};
