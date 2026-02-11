import { NvidiaService } from './NvidiaService';

// Fallback service for free users
class GroqService {
  static async generateAdvice(imageAnalysis: any, context: any): Promise<string> {
    const { symmetry, harmony, fluency, nScore } = imageAnalysis;
    
    // Simple template-based responses for free tier
    if (context.scanType === 'outfit') {
      if (harmony < 70) {
        return `Your outfit harmony is ${harmony}%. Try adding complementary colors to boost your N-Score from ${nScore} to 85+.`;
      } else {
        return `Great harmony at ${harmony}%! Your N-Score of ${nScore} is solid for this occasion.`;
      }
    }
    
    return `Your N-Score is ${nScore}. Focus on symmetry and harmony for better results.`;
  }
}

export class AIRouter {
  /**
   * Intelligently route to best AI provider based on user tier
   */
  static async getAdvice(
    imageAnalysis: any,
    context: any,
    userTier: 'free' | 'pro' | 'enterprise' = 'free'
  ): Promise<string> {
    
    console.log(`🎯 AI Router: ${userTier} user requesting ${context.scanType} advice`);
    
    // Enterprise & Pro users get premium NVIDIA with thinking mode
    if (userTier === 'pro' || userTier === 'enterprise') {
      try {
        console.log('🚀 Using NVIDIA Kimi K2.5 with thinking mode...');
        return await NvidiaService.generateNeuralAdvice(imageAnalysis, context);
      } catch (error) {
        console.warn('⚠️ NVIDIA failed, falling back to Groq');
        // Fallback to Groq if NVIDIA fails
        return await GroqService.generateAdvice(imageAnalysis, context);
      }
    }
    
    // Free users get Groq (zero cost)
    console.log('💰 Using Groq for free tier...');
    return await GroqService.generateAdvice(imageAnalysis, context);
  }
  
  /**
   * Get premium features available for each tier
   */
  static getTierFeatures(tier: 'free' | 'pro' | 'enterprise'): string[] {
    const features = {
      free: [
        'Basic N-Score analysis',
        'Simple improvement suggestions',
        'Standard AI responses'
      ],
      pro: [
        'Advanced N-Score analysis',
        'NVIDIA Kimi K2.5 AI',
        'Thinking mode reasoning',
        'Cultural context awareness',
        'Event-specific advice',
        'N-Score improvement predictions'
      ],
      enterprise: [
        'Everything in Pro',
        'Exposed reasoning process',
        'Custom brand analysis',
        'Bulk processing',
        'API access',
        'White-label solutions'
      ]
    };
    
    return features[tier];
  }
  
  /**
   * Check if NVIDIA API is available and working
   */
  static async isNvidiaAvailable(): Promise<boolean> {
    try {
      return await NvidiaService.testConnection();
    } catch {
      return false;
    }
  }
  
  /**
   * Get cost per request for each provider
   */
  static getCostPerRequest(provider: 'nvidia' | 'groq'): number {
    const costs = {
      nvidia: 0.02, // ₹0.02 per request (₹20 for 1000 requests)
      groq: 0.00     // Free (with rate limits)
    };
    return costs[provider];
  }
}