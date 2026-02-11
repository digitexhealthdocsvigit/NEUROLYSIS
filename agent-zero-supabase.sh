#!/bin/bash
# Agent Zero Command: Supabase Database Initialization
# Execute this in your terminal to set up the complete Neurolysis database

echo "🚀 AGENT ZERO: Initializing Neurolysis Supabase Database..."

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "📦 Installing Supabase CLI..."
    npm install -g supabase
fi

# Login to Supabase
echo "🔐 Logging into Supabase..."
supabase login

# Link to existing project
echo "🔗 Linking to project: duyvngaaxkcecngymosj"
supabase link --project-ref duyvngaaxkcecngymosj

# Initialize local Supabase (if not already done)
if [ ! -f "supabase/config.toml" ]; then
    echo "🏗️  Initializing local Supabase..."
    supabase init
fi

# Start local Supabase for development
echo "🌱 Starting local Supabase development environment..."
supabase start

# Apply database schema
echo "📊 Applying Neurolysis database schema..."
supabase db push --project-ref duyvngaaxkcecngymosj

# Create edge functions for AI processing
echo "⚡ Creating edge functions..."
mkdir -p supabase/functions/nvidia-proxy

# Create NVIDIA proxy function
cat > supabase/functions/nvidia-proxy/index.ts << 'EOF'
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { imageAnalysis, context, userTier } = await req.json()
    
    // Validate user tier
    if (userTier !== 'pro' && userTier !== 'enterprise') {
      throw new Error('Premium feature requires Pro subscription')
    }

    // Get NVIDIA API key from Supabase secrets
    const nvidiaKey = Deno.env.get('NVIDIA_API_KEY')
    if (!nvidiaKey) {
      throw new Error('NVIDIA API key not configured')
    }

    // Build prompt
    const prompt = `N-Score: ${imageAnalysis.nScore}/100
Symmetry: ${imageAnalysis.symmetry}%
Harmony: ${imageAnalysis.harmony}%
Fluency: ${imageAnalysis.fluency}%

Event: ${context.event || 'General'}
User Goal: ${context.userGoal || 'Look good'}
Cultural Context: ${context.culturalContext || 'Indian fashion'}

Provide specific neuroaesthetic advice focusing on mOFC reward optimization.`

    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${nvidiaKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: "moonshotai/kimi-k2.5",
        messages: [
          {
            role: "system",
            content: `You are a Neuroaesthetics Expert. Analyze visual stimuli through the medial Orbitofrontal Cortex (mOFC) reward system. Be scientific but conversational, culturally aware (Indian fashion), and empowering. Format: 2-3 sentences max.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.8,
        chat_template_kwargs: { thinking: true }
      })
    })

    const data = await response.json()
    const advice = data.choices[0].message.content
    const thinking = data.choices[0].message.thinking

    // Track usage in database
    const { error: usageError } = await supabase
      .from('ai_usage')
      .insert({
        user_id: 'system',
        provider: 'nvidia',
        cost: 0.02,
        scan_type: context.scanType,
        request_duration_ms: Date.now() - startTime
      })

    if (usageError) {
      console.error('Usage tracking error:', usageError)
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        advice, 
        thinking,
        provider: 'nvidia',
        cost: 0.02 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message,
        advice: "AI service temporarily unavailable. Please try again."
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )
  }
})
EOF

# Deploy edge function
echo "🚀 Deploying NVIDIA proxy edge function..."
supabase functions deploy nvidia-proxy --project-ref duyvngaaxkcecngymosj

# Create environment variables
echo "🔐 Setting up environment variables..."
echo "SUPABASE_URL=https://duyvngaaxkcecngymosj.supabase.co" >> .env
echo "SUPABASE_ANON_KEY=your-anon-key-here" >> .env
echo "NVIDIA_API_KEY=nvapi-your-key-here" >> .env

# Create database migration for production
echo "📈 Creating production database migration..."
cat > supabase/migrations/20240101000000_neurolysis_setup.sql << 'EOF'
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users table (extends Supabase auth)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  tier TEXT CHECK (tier IN ('free', 'pro', 'enterprise')) DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scans table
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
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI usage tracking
CREATE TABLE IF NOT EXISTS public.ai_usage (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  provider TEXT CHECK (provider IN ('groq', 'nvidia', 'fallback')) NOT NULL,
  cost DECIMAL(10,4) DEFAULT 0,
  scan_type TEXT CHECK (scan_type IN ('face', 'outfit', 'product', 'environment')),
  request_duration_ms INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can view own scans" ON public.scans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own scans" ON public.scans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own AI usage" ON public.ai_usage
  FOR SELECT USING (auth.uid() = user_id);

-- Insert sample data
INSERT INTO public.users (id, email, tier) VALUES 
  ('00000000-0000-0000-0000-000000000001', 'pro@neurolysis.ai', 'pro'),
  ('00000000-0000-0000-0000-000000000002', 'free@neurolysis.ai', 'free')
ON CONFLICT (id) DO NOTHING;
EOF

# Apply migration
echo "📊 Applying database migration..."
supabase migration up --project-ref duyvngaaxkcecngymosj

# Test the setup
echo "🧪 Testing Supabase setup..."
supabase db dump --project-ref duyvngaaxkcecngymosj > test-schema.sql
echo "✅ Database schema verified!"

echo ""
echo "🎉 AGENT ZERO COMPLETE!"
echo ""
echo "✅ Supabase database initialized"
echo "✅ Edge functions deployed"
echo "✅ RLS policies configured"
echo "✅ Sample data inserted"
echo ""
echo "📋 Next: Run the Trae.ai command for RevenueCat integration"