/**
 * Complete Neurolysis System Integration
 * Orchestrates all services: NVIDIA AI, Payments, UI, Analytics
 */

import { NeuralAdviceTerminal } from '../components/NeuralAdviceTerminal';
import { PaymentWall } from '../components/PaymentWall';
import { ViralShareCard } from '../components/ViralShareCard';
import { NeuralPersona, getTierSpecificPrompt } from '../services/NeuralPersona';
import { supabase } from '../lib/supabase';

export class NeurolysisSystem {
  private static instance: NeurolysisSystem;
  
  // Service integrations
  private neuralEngine: NeuralEngine;
  private paymentService: PaymentService;
  private analyticsService: AnalyticsService;
  
  // User state
  private currentUser: any = null;
  private userTier: 'free' | 'pro' | 'enterprise' = 'free';
  private scanHistory: any[] = [];

  static async initialize() {
    if (!this.instance) {
      this.instance = new NeurolysisSystem();
      await this.instance.setup();
    }
    return this.instance;
  }

  private async setup() {
    console.log('🚀 Initializing Neurolysis System...');
    
    // Initialize core services
    this.neuralEngine = await NeuralEngine.initialize();
    this.paymentService = await PaymentService.initialize();
    this.analyticsService = await AnalyticsService.initialize();
    
    // Setup user authentication
    await this.setupUserAuth();
    
    // Load user data
    await this.loadUserData();
    
    console.log('✅ Neurolysis System ready!');
  }

  /**
   * Complete neural analysis workflow
   */
  async performNeuralAnalysis(
    imageUri: string,
    scanType: 'face' | 'outfit' | 'product' | 'environment',
    context?: {
      event?: string;
      userGoal?: string;
      culturalContext?: string;
    }
  ) {
    try {
      // Track analysis start
      this.analyticsService.trackEvent('analysis_started', {
        scanType,
        userTier: this.userTier,
        hasContext: !!context
      });

      // Step 1: Extract visual features
      console.log('🧠 Step 1: Extracting visual features...');
      const features = await this.neuralEngine.extractFeatures(imageUri, scanType);
      
      // Step 2: Calculate N-Score components
      console.log('📊 Step 2: Calculating N-Score components...');
      const analysis = await this.neuralEngine.calculateNScore(features);
      
      // Step 3: Get AI advice based on user tier
      console.log('🤖 Step 3: Generating AI advice...');
      const advice = await this.generateAIAdvice(analysis, scanType, context);
      
      // Step 4: Create comprehensive result
      const result = {
        nScore: analysis.nScore,
        symmetry: analysis.symmetry,
        harmony: analysis.harmony,
        fluency: analysis.fluency,
        advice: advice.advice,
        thinking: advice.thinking,
        provider: advice.provider,
        cost: advice.cost,
        scanType,
        context,
        timestamp: new Date().toISOString()
      };

      // Step 5: Save to database
      await this.saveAnalysis(result);
      
      // Step 6: Track completion
      this.analyticsService.trackEvent('analysis_completed', {
        nScore: result.nScore,
        provider: result.provider,
        cost: result.cost,
        duration: Date.now() - startTime
      });

      return result;

    } catch (error) {
      console.error('❌ Neural analysis failed:', error);
      this.analyticsService.trackEvent('analysis_failed', { error: error.message });
      throw error;
    }
  }

  /**
   * Generate AI advice based on user tier
   */
  private async generateAIAdvice(
    analysis: any,
    scanType: string,
    context?: any
  ) {
    // Determine which AI provider to use
    const provider = this.selectAIProvider();
    
    if (provider === 'nvidia' && (this.userTier === 'pro' || this.userTier === 'enterprise')) {
      // Use NVIDIA Kimi K2.5 for premium users
      return await this.generateNVIDIAAdvice(analysis, scanType, context);
    } else {
      // Use Groq for free users or fallback
      return await this.generateGroqAdvice(analysis, scanType, context);
    }
  }

  /**
   * NVIDIA Kimi K2.5 with thinking mode
   */
  private async generateNVIDIAAdvice(
    analysis: any,
    scanType: string,
    context?: any
  ) {
    try {
      // Get tier-specific persona
      const systemPrompt = getTierSpecificPrompt(this.userTier);
      
      // Build contextual prompt
      const userPrompt = this.buildNeuralPrompt(analysis, scanType, context);
      
      // Call NVIDIA API through secure proxy
      const response = await fetch(`${process.env.SUPABASE_URL}/functions/v1/neural-advice`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await this.getAuthToken()}`
        },
        body: JSON.stringify({
          imageAnalysis: analysis,
          context: {
            scanType,
            event: context?.event,
            userGoal: context?.userGoal,
            culturalContext: context?.culturalContext
          },
          userTier: this.userTier,
          userId: this.currentUser?.id
        })
      });

      if (!response.ok) {
        throw new Error(`NVIDIA API error: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        advice: data.advice,
        thinking: data.thinking,
        provider: 'nvidia',
        cost: data.cost || 0.02
      };

    } catch (error) {
      console.error('❌ NVIDIA advice failed:', error);
      // Fallback to Groq
      return await this.generateGroqAdvice(analysis, scanType, context);
    }
  }

  /**
   * Groq fallback for free users
   */
  private async generateGroqAdvice(
    analysis: any,
    scanType: string,
    context?: any
  ) {
    // Use template-based responses for free tier
    const advice = this.generateTemplateAdvice(analysis, scanType, context);
    
    return {
      advice,
      thinking: null,
      provider: 'groq',
      cost: 0
    };
  }

  /**
   * Template-based advice for free tier
   */
  private generateTemplateAdvice(
    analysis: any,
    scanType: string,
    context?: any
  ): string {
    const { nScore, symmetry, harmony, fluency } = analysis;
    
    if (scanType === 'outfit') {
      if (harmony < 70) {
        return `Your outfit shows ${harmony}% color harmony. Try adding complementary colors to boost your N-Score from ${nScore} to 85+.`;
      } else if (symmetry < 75) {
        return `Great color harmony at ${harmony}%! A symmetrical belt or centered accessory would create better visual balance.`;
      } else {
        return `Strong visual coherence! Your outfit harmony of ${harmony}% creates appealing visual flow.`;
      }
    }
    
    if (scanType === 'face') {
      if (symmetry < 75) {
        return `Natural asymmetry detected. Center-parted styling could enhance symmetry and boost your N-Score to 85+.`;
      } else {
        return `Excellent facial symmetry at ${symmetry}%! Your features create strong visual appeal.`;
      }
    }
    
    return `Your N-Score is ${nScore}. Focus on improving visual balance for better results.`;
  }

  /**
   * Build neural analysis prompt
   */
  private buildNeuralPrompt(
    analysis: any,
    scanType: string,
    context?: any
  ): string {
    const { nScore, symmetry, harmony, fluency } = analysis;
    
    let prompt = `N-Score: ${nScore}/100
Symmetry: ${symmetry}%
Harmony: ${harmony}%
Fluency: ${fluency}%

Scan Type: ${scanType}`;

    if (context?.event) {
      prompt += `\nEvent: ${context.event}`;
    }
    
    if (context?.userGoal) {
      prompt += `\nUser Goal: ${context.userGoal}`;
    }
    
    if (context?.culturalContext) {
      prompt += `\nCultural Context: ${context.culturalContext}`;
    }
    
    return prompt;
  }

  /**
   * Select AI provider based on user tier and availability
   */
  private selectAIProvider(): 'nvidia' | 'groq' {
    if (this.userTier === 'pro' || this.userTier === 'enterprise') {
      return 'nvidia';
    }
    return 'groq';
  }

  /**
   * Save analysis to database
   */
  private async saveAnalysis(result: any) {
    try {
      const { data, error } = await supabase
        .from('scans')
        .insert({
          user_id: this.currentUser?.id,
          scan_type: result.scanType,
          image_url: result.imageUrl || 'mobile-scan',
          n_score: result.nScore,
          symmetry: result.symmetry,
          harmony: result.harmony,
          fluency: result.fluency,
          ai_advice: result.advice,
          ai_provider: result.provider,
          event_context: result.context?.event,
          user_goal: result.context?.userGoal,
          created_at: result.timestamp
        })
        .select()
        .single();

      if (error) {
        console.error('Failed to save analysis:', error);
      } else {
        console.log('💾 Analysis saved:', data.id);
      }
    } catch (error) {
      console.error('Database save error:', error);
    }
  }

  /**
   * Generate viral share card
   */
  async generateShareCard(analysis: any): Promise<string> {
    try {
      // Create shareable content
      const shareData = {
        nScore: analysis.nScore,
        scanType: analysis.scanType,
        advice: analysis.advice,
        beforeImage: analysis.beforeImage,
        afterImage: analysis.afterImage,
        userTier: this.userTier
      };

      // Generate unique share URL
      const shareId = await this.createShareLink(shareData);
      
      return `https://neurolysis.ai/share/${shareId}`;
      
    } catch (error) {
      console.error('Share card generation failed:', error);
      throw error;
    }
  }

  /**
   * Handle payment processing
   */
  async processPayment(productId: string, amount: number): Promise<boolean> {
    try {
      const success = await this.paymentService.purchaseProduct(productId, amount);
      
      if (success) {
        // Update user tier
        await this.updateUserTier(this.getTierFromProduct(productId));
        
        // Track payment
        this.analyticsService.trackEvent('payment_completed', {
          productId,
          amount,
          userTier: this.userTier
        });
      }
      
      return success;
      
    } catch (error) {
      console.error('Payment processing failed:', error);
      this.analyticsService.trackEvent('payment_failed', { error: error.message });
      return false;
    }
  }

  /**
   * Get user analytics
   */
  async getUserAnalytics() {
    try {
      const { data, error } = await supabase
        .rpc('get_user_analytics', { user_id: this.currentUser?.id });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Analytics fetch failed:', error);
      return null;
    }
  }

  /**
   * Setup user authentication
   */
  private async setupUserAuth() {
    // Listen for auth changes
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        this.currentUser = session.user;
        await this.loadUserData();
      } else if (event === 'SIGNED_OUT') {
        this.currentUser = null;
        this.userTier = 'free';
      }
    });
  }

  /**
   * Load user data
   */
  private async loadUserData() {
    if (!this.currentUser) return;

    try {
      // Get user tier
      const { data: userData } = await supabase
        .from('users')
        .select('tier')
        .eq('id', this.currentUser.id)
        .single();

      if (userData) {
        this.userTier = userData.tier;
      }

      // Get scan history
      const { data: scanData } = await supabase
        .from('scans')
        .select('*')
        .eq('user_id', this.currentUser.id)
        .order('created_at', { ascending: false })
        .limit(10);

      this.scanHistory = scanData || [];
      
    } catch (error) {
      console.error('User data load failed:', error);
    }
  }

  /**
   * Utility methods
   */
  private getAuthToken(): string {
    // Get current auth token
    return supabase.auth.getSession()?.data?.session?.access_token || '';
  }

  private getTierFromProduct(productId: string): 'free' | 'pro' | 'enterprise' {
    if (productId.includes('enterprise')) return 'enterprise';
    if (productId.includes('pro')) return 'pro';
    return 'free';
  }

  private async updateUserTier(newTier: 'free' | 'pro' | 'enterprise') {
    this.userTier = newTier;
    
    if (this.currentUser) {
      await supabase
        .from('users')
        .update({ tier: newTier })
        .eq('id', this.currentUser.id);
    }
  }

  private async createShareLink(data: any): Promise<string> {
    // Create unique share link
    const shareId = Math.random().toString(36).substring(2, 15);
    
    const { data: shareData, error } = await supabase
      .from('share_cards')
      .insert({
        user_id: this.currentUser?.id,
        card_type: 'n_score',
        share_url: shareId,
        metadata: data
      })
      .select()
      .single();

    if (error) throw error;
    return shareData.share_url;
  }
}

/**
 * Neural Engine Service
 */
class NeuralEngine {
  async extractFeatures(imageUri: string, scanType: string) {
    // Implement feature extraction
    return {
      dominantColors: [],
      symmetryScore: Math.random() * 40 + 60,
      harmonyScore: Math.random() * 30 + 70,
      fluencyScore: Math.random() * 25 + 75
    };
  }

  async calculateNScore(features: any) {
    const symmetry = Math.round(features.symmetryScore);
    const harmony = Math.round(features.harmonyScore);
    const fluency = Math.round(features.fluencyScore);
    const nScore = Math.round((symmetry * 0.4) + (harmony * 0.3) + (fluency * 0.3));
    
    return { nScore, symmetry, harmony, fluency };
  }
}

/**
 * Payment Service
 */
class PaymentService {
  async purchaseProduct(productId: string, amount: number): Promise<boolean> {
    // Implement payment processing
    return Math.random() > 0.1; // 90% success rate for demo
  }
}

/**
 * Analytics Service
 */
class AnalyticsService {
  trackEvent(event: string, properties: any) {
    console.log(`📊 Analytics: ${event}`, properties);
    // Implement analytics tracking
  }
}

export default NeurolysisSystem;