import { createClient } from '@supabase/supabase-js';

// Supabase client configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://duyvngaaxkcecngymosj.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseAnonKey) {
  console.warn('⚠️ Supabase anon key not found. Some features may not work.');
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey || 'dummy-key-for-development');

// Database schema types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          tier: 'free' | 'pro' | 'enterprise';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          tier?: 'free' | 'pro' | 'enterprise';
        };
        Update: {
          email?: string;
          tier?: 'free' | 'pro' | 'enterprise';
        };
      };
      scans: {
        Row: {
          id: string;
          user_id: string;
          scan_type: 'face' | 'outfit' | 'product' | 'environment';
          image_url: string;
          n_score: number;
          symmetry: number;
          harmony: number;
          fluency: number;
          ai_advice: string;
          ai_provider: 'groq' | 'nvidia' | 'fallback';
          created_at: string;
        };
        Insert: {
          user_id: string;
          scan_type: 'face' | 'outfit' | 'product' | 'environment';
          image_url: string;
          n_score: number;
          symmetry: number;
          harmony: number;
          fluency: number;
          ai_advice: string;
          ai_provider: 'groq' | 'nvidia' | 'fallback';
        };
        Update: {
          ai_advice?: string;
          ai_provider?: 'groq' | 'nvidia' | 'fallback';
        };
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          currency: string;
          status: 'pending' | 'completed' | 'failed';
          provider: 'razorpay' | 'stripe';
          created_at: string;
        };
        Insert: {
          user_id: string;
          amount: number;
          currency: string;
          status: 'pending' | 'completed' | 'failed';
          provider: 'razorpay' | 'stripe';
        };
        Update: {
          status?: 'pending' | 'completed' | 'failed';
        };
      };
    };
  };
}

// Helper functions
export async function getCurrentUser() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

export async function getUserTier(userId: string): Promise<'free' | 'pro' | 'enterprise'> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('tier')
      .eq('id', userId)
      .single();
    
    if (error) {
      console.error('Error getting user tier:', error);
      return 'free';
    }
    
    return data?.tier || 'free';
  } catch (error) {
    console.error('Error getting user tier:', error);
    return 'free';
  }
}

export async function saveScan(
  userId: string,
  scanData: {
    scan_type: 'face' | 'outfit' | 'product' | 'environment';
    image_url: string;
    n_score: number;
    symmetry: number;
    harmony: number;
    fluency: number;
    ai_advice: string;
    ai_provider: 'groq' | 'nvidia' | 'fallback';
  }
) {
  try {
    const { data, error } = await supabase
      .from('scans')
      .insert([{
        user_id: userId,
        ...scanData
      }])
      .select()
      .single();
    
    if (error) {
      console.error('Error saving scan:', error);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Error saving scan:', error);
    return null;
  }
}

export async function getUserScans(userId: string, limit: number = 10) {
  try {
    const { data, error } = await supabase
      .from('scans')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) {
      console.error('Error getting user scans:', error);
      return [];
    }
    
    return data || [];
  } catch (error) {
    console.error('Error getting user scans:', error);
    return [];
  }
}