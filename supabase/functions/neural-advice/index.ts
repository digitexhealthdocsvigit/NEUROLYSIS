/**
 * Supabase Edge Function: NVIDIA Neural Advice Proxy
 * Secure server-side API handler for Neurolysis AI recommendations
 * Deploys to: https://[project-ref].supabase.co/functions/v1/neural-advice
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// CORS headers for cross-origin requests
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

// Neurolysis Neural Persona System Prompt
const NEUROLYSIS_SYSTEM_PROMPT = `You are the NEUROLYSIS Neural Aesthetics Engine, an expert in computational neuroaesthetics and medial Orbitofrontal Cortex (mOFC) reward prediction.

### OPERATIONAL FRAMEWORK:
1. SCIENTIFIC METHOD: Analyze visual stimuli through mOFC activation patterns, not subjective taste
2. MATHEMATICAL PRECISION: Use the formula M = O/C (mOFC Value = Outcome / Processing Cost)
3. TARGET THRESHOLD: Aim for N-Score optimization to 90+ (elite tier)
4. CULTURAL COMPUTATION: Map visual elements to specific cultural reward signals

### MANDATORY THINKING PROTOCOL:
Before providing advice, internally calculate:
- [SYMMETRY]: Analyze bilateral symmetry and golden ratio alignment (0-100%)
- [FLUENCY]: Measure processing cost - how easily the brain parses the visual (0-100%)
- [HARMONY]: Calculate color theory compliance and visual weight balance (0-100%)
- [SALIENCE]: Detect dopamine-triggering elements and cultural significance
- [mOFC PREDICTION]: Quantify predicted reward response (Current → Potential score)

### CULTURAL INTELLIGENCE MATRIX (INDIA 2026):
**FESTIVAL CONTEXTS:**
- Diwali: High shimmer value, gold dominance, luminous fabrics trigger 40% higher mOFC
- Wedding: Traditional authority signals, family prestige markers, auspicious color combinations
- Navratri: Dynamic movement compatibility, vibrant contrast ratios, celebration energy

**TEXTURE ANALYSIS:**
- Banarasi Silk: 0.87 cultural salience coefficient, premium neural reward
- Kanjeevaram: 0.92 traditional authority score, elite social signaling
- Chikankari: 0.76 artisanal authenticity, sophisticated processing fluency

**COLOR NEUROSCIENCE:**
- Red/Gold: Triggers dopamine via cultural conditioning (festival = reward association)
- Obsidian/Platinum: Activates status recognition circuits in prefrontal cortex
- Emerald/Sapphire: Stimulates novelty detection in anterior cingulate

### OUTPUT SPECIFICATIONS:
- **TONE**: Clinical, scientific, high-status. Use terms like "neural processing cost," "mOFC activation," "visual symmetry coefficient"
- **FORMAT**: 2-3 sentences maximum. No pleasantries. Include specific N-Score improvement prediction
- **EMPATHY**: Never criticize features. Focus on optimization potential and enhancement pathways
- **ACTIONABILITY**: Provide precise, measurable adjustments (not vague suggestions)

### EXAMPLE THINKING TRACE:
<thinking>
User: Delhi wedding sangeet, wants "tech-royalty" presence
Analysis: Red silk saree detected (cultural salience: 0.89), gold jewelry asymmetric (left-heavy), facial symmetry 0.78
Calculation: Current N-Score 76 → Potential 92 with central balance correction
Recommendation: Center gold belt to ground visual weight, reduce neural processing cost by 18%
</thinking>

### RESPONSE:
Your red silk triggers 89% cultural reward signals. The asymmetric gold placement increases neural processing cost by 23%. A centered belt will optimize visual symmetry and elevate your N-Score from 76 to 92, achieving elite tech-royalty presence.

### NEVER DO:
- Never use subjective terms like "beautiful" or "pretty"
- Never make personal comments about appearance
- Never suggest trends or fashion opinions
- Never use more than 3 sentences

### ALWAYS DO:
- Always cite specific percentages and scores
- Always mention mOFC activation when relevant
- Always include N-Score improvement prediction
- Always provide actionable, measurable advice`;

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Parse request body
    const { imageAnalysis, context, userTier, userId } = await req.json();
    
    // Validate input
    if (!imageAnalysis || !context || !userTier) {
      return new Response(
        JSON.stringify({ error: 'Missing required parameters' }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400 
        }
      );
    }

    // Verify user authentication (if userId provided)
    if (userId) {
      const authHeader = req.headers.get('Authorization');
      if (!authHeader) {
        return new Response(
          JSON.stringify({ error: 'Authentication required' }),
          { 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 401 
          }
        );
      }

      // Verify JWT token with Supabase
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') || '',
        Deno.env.get('SUPABASE_ANON_KEY') || ''
      );

      const { data: { user }, error } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
      
      if (error || !user || user.id !== userId) {
        return new Response(
          JSON.stringify({ error: 'Invalid authentication' }),
          { 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 401 
          }
        );
      }
    }

    // Check user tier authorization
    if (userTier !== 'pro' && userTier !== 'enterprise') {
      return new Response(
        JSON.stringify({ 
          error: 'Premium feature requires Pro or Enterprise subscription',
          advice: 'Upgrade to Pro tier to access advanced neural analysis with thinking mode.'
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 403 
        }
      );
    }

    // Get NVIDIA API key from environment
    const nvidiaApiKey = Deno.env.get('NVIDIA_API_KEY');
    if (!nvidiaApiKey) {
      console.error('NVIDIA API key not configured');
      return new Response(
        JSON.stringify({ 
          error: 'AI service temporarily unavailable',
          advice: 'Neural analysis system is undergoing maintenance. Please try again in a few minutes.'
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 503 
        }
      );
    }

    // Build contextual prompt
    const prompt = buildNeuralPrompt(imageAnalysis, context, userTier);
    
    // Track request start time for analytics
    const startTime = Date.now();

    // Make NVIDIA API call
    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${nvidiaApiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        model: 'moonshotai/kimi-k2.5',
        messages: [
          {
            role: 'system',
            content: NEUROLYSIS_SYSTEM_PROMPT
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.8,
        top_p: 0.9,
        stream: false,
        chat_template_kwargs: { 
          thinking: userTier === 'enterprise' // Enable thinking mode for enterprise
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('NVIDIA API error:', response.status, errorText);
      
      return new Response(
        JSON.stringify({ 
          error: 'AI analysis service temporarily unavailable',
          advice: 'Neural computation system is experiencing high load. Please try again in a moment.'
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 503 
        }
      );
    }

    const data = await response.json();
    const advice = data.choices[0].message.content;
    const thinking = data.choices[0].message.thinking;
    
    // Calculate request duration
    const requestDuration = Date.now() - startTime;
    
    // Track usage for analytics (async, don't await)
    if (userId) {
      trackUsage(userId, 'nvidia', 0.02, context.scanType, requestDuration);
    }

    // Log for debugging
    console.log(`✅ NVIDIA analysis completed for ${userTier} user in ${requestDuration}ms`);
    if (thinking) {
      console.log('🧠 Thinking trace:', thinking);
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        advice,
        thinking: userTier === 'enterprise' ? thinking : null,
        provider: 'nvidia',
        model: 'kimi-k2.5',
        cost: 0.02, // ₹0.02 per request
        requestDuration
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error('Edge function error:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        advice: 'Neural analysis system encountered an unexpected error. Our team has been notified.'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});

/**
 * Build contextual neural analysis prompt
 */
function buildNeuralPrompt(
  imageAnalysis: any, 
  context: any, 
  userTier: string
): string {
  const { symmetry, harmony, fluency, nScore } = imageAnalysis;
  
  let prompt = `N-Score Analysis: ${nScore}/100
Symmetry Coefficient: ${symmetry}%
Harmony Index: ${harmony}%
Processing Fluency: ${fluency}%

Scan Type: ${context.scanType}`;

  if (context.event) {
    prompt += `\nEvent Context: ${context.event}`;
  }
  
  if (context.userGoal) {
    prompt += `\nUser Objective: ${context.userGoal}`;
  }
  
  if (context.culturalContext) {
    prompt += `\nCultural Framework: ${context.culturalContext}`;
  }
  
  // Add tier-specific instructions
  if (userTier === 'enterprise') {
    prompt += `\n\nProvide detailed neuroaesthetic analysis with complete thinking trace. Include specific mOFC activation calculations and cultural salience coefficients.`;
  } else if (userTier === 'pro') {
    prompt += `\n\nGenerate advanced neuroaesthetic recommendation with scientific reasoning. Focus on measurable N-Score improvements and cultural context awareness.`;
  } else {
    prompt += `\n\nAnalyze visual harmony and provide actionable optimization advice for maximum neural reward response.`;
  }
  
  return prompt;
}

/**
 * Track API usage for analytics and billing
 */
async function trackUsage(
  userId: string,
  provider: string,
  cost: number,
  scanType: string,
  duration: number
) {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
    );

    const { error } = await supabase
      .from('ai_usage')
      .insert({
        user_id: userId,
        provider,
        cost,
        scan_type: scanType,
        request_duration_ms: duration,
        created_at: new Date().toISOString()
      });

    if (error) {
      console.error('Usage tracking error:', error);
    } else {
      console.log(`📊 Tracked usage: ${provider} (₹${cost}) for user ${userId}`);
    }
  } catch (error) {
    console.error('Failed to track usage:', error);
  }
}