import { supabase, getUserTier } from '@/lib/supabase';

// Updated NVIDIA Service that integrates with Supabase for user authentication
export class NvidiaServiceSecure {
  private static readonly API_URL = "https://integrate.api.nvidia.com/v1/chat/completions";
  
  /**
   * Generate Neural Advice using NVIDIA API with user authentication
   */
  static async generateNeuralAdvice(
    userId: string,
    imageAnalysis: {
      symmetry: number;
      harmony: number;
      fluency: number;
      nScore: number;
    },
    context: {
      scanType: 'face' | 'outfit' | 'product' | 'environment';
      event?: string;
      userGoal?: string;
      culturalContext?: string;
      imageUrl?: string;
    }
  ): Promise<{
    advice: string;
    thinking?: string;
    provider: 'nvidia' | 'groq' | 'fallback';
    cost: number;
  }> {
    
    try {
      // Check user tier first
      const userTier = await getUserTier(userId);
      console.log(`🎯 User ${userId} tier: ${userTier}`);
      
      // Only Pro/Enterprise users get NVIDIA
      if (userTier !== 'pro' && userTier !== 'enterprise') {
        console.log('💰 Free user, using Groq fallback');
        return {
          advice: this.getFallbackAdvice(imageAnalysis, context),
          provider: 'groq',
          cost: 0
        };
      }
      
      // Get API key from Supabase secrets or environment
      const apiKey = await this.getNvidiaApiKey(userId);
      if (!apiKey) {
        console.log('⚠️ No NVIDIA API key, using fallback');
        return {
          advice: this.getFallbackAdvice(imageAnalysis, context),
          provider: 'fallback',
          cost: 0
        };
      }
      
      const prompt = this.buildPrompt(imageAnalysis, context);
      
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: "moonshotai/kimi-k2.5",
          messages: [
            {
              role: "system",
              content: `You are a Neuroaesthetics Expert analyzing visual stimuli through the lens of the medial Orbitofrontal Cortex (mOFC) reward system.

Your responses must be:
1. Scientific but conversational (cite mOFC when relevant)
2. Actionable (specific improvements, not vague praise)
3. Culturally aware (understand Indian fashion, festivals, social contexts)
4. Empowering (focus on optimization, not criticism)

Format: 2-3 sentences max. No bullet points. Always include the specific N-Score improvement potential.`
            },
            {
              role: "user",
              content: prompt
            }
          ],
          max_tokens: 300,
          temperature: 0.8,
          top_p: 0.9,
          stream: false,
          chat_template_kwargs: { thinking: true }
        })
      });

      if (!response.ok) {
        throw new Error(`NVIDIA API error: ${response.status}`);
      }

      const data = await response.json();
      const advice = data.choices[0].message.content;
      const thinking = data.choices[0].message.thinking;
      
      // Track usage and cost
      const cost = this.calculateCost(prompt, advice);
      await this.trackUsage(userId, 'nvidia', cost, context);
      
      // Save to database
      await this.saveScanToDatabase(userId, imageAnalysis, context, advice, 'nvidia');
      
      console.log(`✅ NVIDIA advice generated for ${userTier} user, cost: ₹${cost}`);
      
      return {
        advice,
        thinking,
        provider: 'nvidia',
        cost
      };
      
    } catch (error: any) {
      console.error('❌ NVIDIA API failed:', error.message);
      
      // Fallback to Groq/local
      return {
        advice: this.getFallbackAdvice(imageAnalysis, context),
        provider: 'fallback',
        cost: 0
      };
    }
  }
  
  /**
   * Get NVIDIA API key (from Supabase secrets or environment)
   */
  private static async getNvidiaApiKey(userId: string): Promise<string | null> {
    // First try environment variable (for development)
    if (import.meta.env.VITE_NVIDIA_API_KEY) {
      return import.meta.env.VITE_NVIDIA_API_KEY;
    }
    
    // Try to get from Supabase secrets (production)
    try {
      const { data, error } = await supabase
        .from('user_secrets')
        .select('nvidia_api_key')
        .eq('user_id', userId)
        .single();
      
      if (error || !data?.nvidia_api_key) {
        console.log('No user-specific NVIDIA key, using project default');
        // Return project default key if available
        return import.meta.env.VITE_NVIDIA_API_KEY || null;
      }
      
      return data.nvidia_api_key;
    } catch (error) {
      console.error('Error getting NVIDIA API key:', error);
      return import.meta.env.VITE_NVIDIA_API_KEY || null;
    }
  }
  
  /**
   * Build contextual prompt based on scan type and scores
   */
  private static buildPrompt(imageAnalysis: any, context: any): string {
    const { symmetry, harmony, fluency, nScore } = imageAnalysis;
    
    let prompt = `N-Score: ${nScore}/100
Symmetry: ${symmetry}%
Harmony: ${harmony}%  
Fluency: ${fluency}%

Scan Type: ${context.scanType}`;

    if (context.event) {
      prompt += `\nEvent: ${context.event}`;
    }
    
    if (context.userGoal) {
      prompt += `\nUser Goal: ${context.userGoal}`;
    }
    
    if (context.culturalContext) {
      prompt += `\nCultural Context: ${context.culturalContext}`;
    }
    
    // Contextual instructions based on scan type
    if (context.scanType === 'outfit') {
      prompt += `\n\nProvide specific advice on how to optimize this outfit for maximum mOFC reward response. Focus on color harmony adjustments or accessory additions that could increase the N-Score by 10+ points.`;
    } else if (context.scanType === 'face') {
      prompt += `\n\nProvide gentle, empowering suggestions for highlighting natural symmetry through makeup, lighting, or photography angles. Never criticize features. Focus on optimization potential.`;
    } else if (context.scanType === 'product') {
      prompt += `\n\nAnalyze this product's market salience. What design tweaks would increase Processing Fluency for consumers and boost N-Score?`;
    } else if (context.scanType === 'environment') {
      prompt += `\n\nAnalyze this space's visual harmony. How could layout or color adjustments increase mOFC activation for better user experience?`;
    }
    
    return prompt;
  }
  
  /**
   * Fallback advice if API fails (uses local templates)
   */
  private static getFallbackAdvice(imageAnalysis: any, context: any): string {
    const { symmetry, harmony, nScore } = imageAnalysis;
    
    if (context.scanType === 'outfit') {
      if (harmony < 70) {
        return `Your color palette shows mixed harmony (N-Score: ${nScore}). Try adding a gold accessory to unify the tones and boost your score to 85+.`;
      } else if (symmetry < 75) {
        return `Your outfit has high color harmony! A symmetrical belt or centered necklace would create better visual balance and push you to 90+.`;
      } else {
        return `Strong visual coherence! Your outfit triggers high mOFC reward signals (N-Score: ${nScore}). Perfect for this event.`;
      }
    }
    
    if (context.scanType === 'face') {
      if (symmetry < 75) {
        return `Natural asymmetry detected. Center-parted hair or balanced makeup could enhance symmetry and boost your N-Score to 85+.`;
      } else {
        return `Excellent facial symmetry! Your features trigger strong mOFC activation (N-Score: ${nScore}).`;
      }
    }
    
    // Default fallback
    return `Your N-Score is ${nScore}. Small refinements in symmetry or color harmony could push you into the elite tier (90+).`;
  }
  
  /**
   * Calculate approximate cost of API call
   */
  private static calculateCost(prompt: string, response: string): number {
    // Rough estimation: ~₹0.02 per request for typical usage
    const promptTokens = Math.ceil(prompt.length / 4); // Rough token estimation
    const responseTokens = Math.ceil(response.length / 4);
    const totalTokens = promptTokens + responseTokens;
    
    // NVIDIA pricing: ~$0.30 per 1M input tokens, $0.60 per 1M output tokens
    const costUSD = (promptTokens * 0.30 / 1000000) + (responseTokens * 0.60 / 1000000);
    const costINR = costUSD * 83; // Rough USD to INR conversion
    
    return Math.round(costINR * 100) / 100; // Round to 2 decimal places
  }
  
  /**
   * Track API usage for analytics and billing
   */
  private static async trackUsage(
    userId: string,
    provider: 'nvidia' | 'groq' | 'fallback',
    cost: number,
    context: any
  ) {
    try {
      const { error } = await supabase
        .from('ai_usage')
        .insert([{
          user_id: userId,
          provider,
          cost,
          scan_type: context.scanType,
          timestamp: new Date().toISOString()
        }]);
      
      if (error) {
        console.error('Error tracking usage:', error);
      } else {
        console.log(`📊 Tracked usage: ${provider} (₹${cost})`);
      }
    } catch (error) {
      console.error('Error tracking usage:', error);
    }
  }
  
  /**
   * Save scan results to database
   */
  private static async saveScanToDatabase(
    userId: string,
    imageAnalysis: any,
    context: any,
    advice: string,
    provider: 'nvidia' | 'groq' | 'fallback'
  ) {
    try {
      const { error } = await supabase
        .from('scans')
        .insert([{
          user_id: userId,
          scan_type: context.scanType,
          image_url: context.imageUrl || 'demo-image.jpg',
          n_score: imageAnalysis.nScore,
          symmetry: imageAnalysis.symmetry,
          harmony: imageAnalysis.harmony,
          fluency: imageAnalysis.fluency,
          ai_advice: advice,
          ai_provider: provider,
          created_at: new Date().toISOString()
        }]);
      
      if (error) {
        console.error('Error saving scan:', error);
      } else {
        console.log('💾 Scan saved to database');
      }
    } catch (error) {
      console.error('Error saving scan:', error);
    }
  }
}