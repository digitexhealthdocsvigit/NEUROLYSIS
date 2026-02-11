import axios from 'axios';

export class NvidiaService {
  private static readonly API_URL = "https://integrate.api.nvidia.com/v1/chat/completions";
  private static readonly API_KEY = import.meta.env.VITE_NVIDIA_API_KEY;
  
  /**
   * Generate Neural Advice using Kimi K2.5 with thinking mode
   */
  static async generateNeuralAdvice(
    imageAnalysis: {
      symmetry: number;
      harmony: number;
      fluency: number;
      nScore: number;
    },
    context: {
      scanType: 'face' | 'outfit' | 'product' | 'environment';
      event?: string; // e.g., "Wedding", "Diwali", "First Date"
      userGoal?: string; // e.g., "Look commanding", "Appear approachable"
      culturalContext?: string; // e.g., "South Indian wedding", "Corporate meeting"
    }
  ): Promise<string> {
    
    const prompt = this.buildPrompt(imageAnalysis, context);
    
    try {
      const response = await axios.post(
        this.API_URL,
        {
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
          max_tokens: 300, // Keep responses concise
          temperature: 0.8, // Slightly creative but consistent
          top_p: 0.9,
          stream: false,
          chat_template_kwargs: { thinking: true } // Enable reasoning mode!
        },
        {
          headers: {
            "Authorization": `Bearer ${this.API_KEY}`,
            "Accept": "application/json",
            "Content-Type": "application/json"
          },
          timeout: 8000 // 8 second timeout
        }
      );
      
      const advice = response.data.choices[0].message.content;
      
      // Log thinking process (for debugging/optimization)
      if (response.data.choices[0].message.thinking) {
        console.log('🧠 Kimi Reasoning:', response.data.choices[0].message.thinking);
      }
      
      return advice;
      
    } catch (error: any) {
      console.error('❌ NVIDIA API failed:', error.message);
      
      // Fallback to local template
      return this.getFallbackAdvice(imageAnalysis, context);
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
   * Test the NVIDIA API connection
   */
  static async testConnection(): Promise<boolean> {
    try {
      const response = await axios.post(
        this.API_URL,
        {
          model: "moonshotai/kimi-k2.5",
          messages: [{ role: "user", content: "Test connection for Neurolysis" }],
          max_tokens: 10
        },
        {
          headers: {
            "Authorization": `Bearer ${this.API_KEY}`,
            "Accept": "application/json",
            "Content-Type": "application/json"
          },
          timeout: 5000
        }
      );
      
      console.log('✅ NVIDIA API connected successfully');
      return true;
      
    } catch (error: any) {
      console.error('❌ NVIDIA API test failed:', error.message);
      return false;
    }
  }
}