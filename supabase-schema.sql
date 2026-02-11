-- Supabase Database Schema for Neurolysis
-- Run these SQL commands in your Supabase SQL editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  tier TEXT CHECK (tier IN ('free', 'pro', 'enterprise')) DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scans table to store all neural analyses
CREATE TABLE IF NOT EXISTS public.scans (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  scan_type TEXT CHECK (scan_type IN ('face', 'outfit', 'product', 'environment')) NOT NULL,
  image_url TEXT NOT NULL,
  n_score INTEGER CHECK (n_score >= 0 AND n_score <= 100),
  symmetry INTEGER CHECK (symmetry >= 0 AND symmetry <= 100),
  harmony INTEGER CHECK (harmony >= 0 AND harmony <= 100),
  fluency INTEGER CHECK (fluency >= 0 AND fluency <= 100),
  ai_advice TEXT NOT NULL,
  ai_provider TEXT CHECK (ai_provider IN ('groq', 'nvidia', 'fallback')) NOT NULL,
  event_context TEXT,
  user_goal TEXT,
  cultural_context TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI usage tracking for analytics and billing
CREATE TABLE IF NOT EXISTS public.ai_usage (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  provider TEXT CHECK (provider IN ('groq', 'nvidia', 'fallback')) NOT NULL,
  cost DECIMAL(10,4) DEFAULT 0,
  scan_type TEXT CHECK (scan_type IN ('face', 'outfit', 'product', 'environment')),
  request_duration_ms INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payments table for tracking transactions
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  status TEXT CHECK (status IN ('pending', 'completed', 'failed')) DEFAULT 'pending',
  provider TEXT CHECK (provider IN ('razorpay', 'stripe')) NOT NULL,
  transaction_id TEXT,
  payment_intent_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User secrets for API keys (encrypted storage)
CREATE TABLE IF NOT EXISTS public.user_secrets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE UNIQUE,
  nvidia_api_key TEXT ENCRYPTED,
  groq_api_key TEXT ENCRYPTED,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Share cards for viral marketing
CREATE TABLE IF NOT EXISTS public.share_cards (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  scan_id UUID REFERENCES public.scans(id) ON DELETE CASCADE,
  card_type TEXT CHECK (card_type IN ('before_after', 'n_score', 'comparison', 'achievement')) NOT NULL,
  share_url TEXT NOT NULL UNIQUE,
  click_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_scans_user_id ON public.scans(user_id);
CREATE INDEX IF NOT EXISTS idx_scans_created_at ON public.scans(created_at);
CREATE INDEX IF NOT EXISTS idx_ai_usage_user_id ON public.ai_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_usage_created_at ON public.ai_usage(created_at);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id);
CREATE INDEX IF NOT EXISTS idx_share_cards_user_id ON public.share_cards(user_id);
CREATE INDEX IF NOT EXISTS idx_share_cards_scan_id ON public.share_cards(scan_id);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_secrets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.share_cards ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own scans" ON public.scans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own scans" ON public.scans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own AI usage" ON public.ai_usage
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can create AI usage records" ON public.ai_usage
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own payments" ON public.payments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own payments" ON public.payments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage own secrets" ON public.user_secrets
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view share cards" ON public.share_cards
  FOR SELECT USING (true);

CREATE POLICY "Users can create own share cards" ON public.share_cards
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Functions for automatic updates
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON public.payments
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_secrets_updated_at BEFORE UPDATE ON public.user_secrets
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Grant permissions
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO postgres;

-- Insert sample data for testing
INSERT INTO public.users (id, email, tier) VALUES 
  ('00000000-0000-0000-0000-000000000001', 'demo@neurolysis.ai', 'pro'),
  ('00000000-0000-0000-0000-000000000002', 'free@neurolysis.ai', 'free')
ON CONFLICT (id) DO NOTHING;

-- Sample scan data
INSERT INTO public.scans (user_id, scan_type, image_url, n_score, symmetry, harmony, fluency, ai_advice, ai_provider, event_context, user_goal) VALUES
  ('00000000-0000-0000-0000-000000000001', 'outfit', 'https://example.com/wedding-outfit.jpg', 85, 82, 88, 85, 'Your wedding outfit shows excellent color harmony! The gold accessories perfectly complement the red saree, creating strong mOFC activation.', 'nvidia', 'South Indian Wedding', 'Look commanding and elegant'),
  ('00000000-0000-0000-0000-000000000002', 'face', 'https://example.com/portrait.jpg', 78, 85, 75, 75, 'Natural facial symmetry detected. Center-parted hair would enhance your features and boost your N-Score to 85+.', 'groq', 'Professional Headshot', 'Appear confident and approachable')
ON CONFLICT DO NOTHING;

-- Create analytics view
CREATE OR REPLACE VIEW public.user_analytics AS
SELECT 
  u.id,
  u.email,
  u.tier,
  COUNT(s.id) as total_scans,
  AVG(s.n_score) as avg_n_score,
  SUM(CASE WHEN s.ai_provider = 'nvidia' THEN 1 ELSE 0 END) as nvidia_scans,
  SUM(CASE WHEN s.ai_provider = 'groq' THEN 1 ELSE 0 END) as groq_scans,
  SUM(CASE WHEN s.ai_provider = 'fallback' THEN 1 ELSE 0 END) as fallback_scans,
  SUM(ai.cost) as total_ai_cost,
  u.created_at
FROM public.users u
LEFT JOIN public.scans s ON u.id = s.user_id
LEFT JOIN public.ai_usage ai ON u.id = ai.user_id
GROUP BY u.id, u.email, u.tier, u.created_at;

-- Create function to get user tier with caching
CREATE OR REPLACE FUNCTION public.get_user_tier(user_id UUID)
RETURNS TEXT AS $$
DECLARE
  user_tier TEXT;
BEGIN
  SELECT tier INTO user_tier
  FROM public.users
  WHERE id = user_id;
  
  RETURN COALESCE(user_tier, 'free');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to track AI usage with cost calculation
CREATE OR REPLACE FUNCTION public.track_ai_usage(
  p_user_id UUID,
  p_provider TEXT,
  p_scan_type TEXT,
  p_request_duration_ms INTEGER DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
  usage_id UUID;
  calculated_cost DECIMAL(10,4);
BEGIN
  -- Calculate cost based on provider
  IF p_provider = 'nvidia' THEN
    calculated_cost := 0.0200; -- ₹0.02 per NVIDIA request
  ELSE
    calculated_cost := 0.0000; -- Free for Groq/fallback
  END IF;
  
  INSERT INTO public.ai_usage (user_id, provider, cost, scan_type, request_duration_ms)
  VALUES (p_user_id, p_provider, calculated_cost, p_scan_type, p_request_duration_ms)
  RETURNING id INTO usage_id;
  
  RETURN usage_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_scans_user_tier ON public.scans(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_usage_date ON public.ai_usage(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_share_cards_clicks ON public.share_cards(click_count DESC);

-- Grant usage permissions to authenticated users
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.share_cards TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated;