/**
 * NEUROLYSIS COMPLETE VIRAL MARKETING SYSTEM
 * Orchestrates all viral growth mechanics: invites, referrals, social sharing
 */

import { sendBetaInvite, sendReferralInvite, sendAchievementUnlock } from '../marketing/BetaInviteTemplates';
import { ReferralSystem, GOLDEN_FRAMES } from '../system/ReferralSystem';
import { supabase } from '../lib/supabase';

export interface ViralCampaign {
  id: string;
  name: string;
  type: 'beta_launch' | 'referral' | 'achievement' | 'social_share';
  targetUsers: number;
  currentUsers: number;
  conversionRate: number;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'paused';
}

export interface ViralMetrics {
  totalUsers: number;
  viralCoefficient: number;
  referralRate: number;
  shareRate: number;
  conversionRate: number;
  costPerAcquisition: number;
  lifetimeValue: number;
}

/**
 * Complete Viral Marketing System
 */
export class ViralMarketingSystem {
  private static instance: ViralMarketingSystem;
  private referralSystem: ReferralSystem;
  private activeCampaigns: Map<string, ViralCampaign> = new Map();
  private viralMetrics: ViralMetrics;

  static async getInstance(): Promise<ViralMarketingSystem> {
    if (!this.instance) {
      this.instance = new ViralMarketingSystem();
      await this.instance.initialize();
    }
    return this.instance;
  }

  private async initialize() {
    this.referralSystem = await ReferralSystem.getInstance();
    this.viralMetrics = await this.calculateViralMetrics();
    await this.loadActiveCampaigns();
  }

  /**
   * Launch Beta Campaign
   */
  async launchBetaCampaign(targetUsers: number = 100): Promise<ViralCampaign> {
    const campaign: ViralCampaign = {
      id: 'beta-launch-2026',
      name: 'Neurolysis Beta Launch',
      type: 'beta_launch',
      targetUsers,
      currentUsers: 0,
      conversionRate: 0,
      startDate: new Date().toISOString(),
      status: 'active'
    };

    this.activeCampaigns.set(campaign.id, campaign);
    
    // Send initial beta invites
    await this.sendBetaInvites(targetUsers);
    
    console.log(`🚀 Beta campaign launched targeting ${targetUsers} users`);
    return campaign;
  }

  /**
   * Send Beta Invites to First Users
   */
  private async sendBetaInvites(count: number): Promise<void> {
    // Get early adopters from database
    const { data: earlyUsers, error } = await supabase
      .from('early_access_signups')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(count);

    if (error) {
      console.error('Failed to get early users:', error);
      return;
    }

    // Send personalized beta invites
    for (let i = 0; i < Math.min(count, earlyUsers?.length || 0); i++) {
      const user = earlyUsers[i];
      
      const inviteData = {
        name: user.name,
        email: user.email,
        betaPosition: i + 1,
        downloadLink: `https://neurolysis.ai/download?ref=BETA${String(i + 1).padStart(3, '0')}`,
        nvidiaApiKey: process.env.NVIDIA_API_KEY ? 'Configured' : 'Pending'
      };

      await sendBetaInvite(inviteData);
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log(`📧 Sent ${Math.min(count, earlyUsers?.length || 0)} beta invites`);
  }

  /**
   * Process User Achievement for Viral Sharing
   */
  async processUserAchievement(userId: string, achievementType: string, data: any): Promise<void> {
    try {
      // Get user data
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (userError || !userData) {
        throw new Error('User not found');
      }

      // Send achievement unlock email
      const achievementData = {
        name: userData.name,
        email: userData.email,
        score: data.nScore || 85,
        symmetry: data.symmetry || 82,
        harmony: data.harmony || 88,
        fluency: data.fluency || 85,
        percentile: data.percentile || 5,
        profileLink: `https://neurolysis.ai/profile/${userId}`
      };

      await sendAchievementUnlock(achievementData);

      // Generate shareable content
      await this.generateShareableContent(userId, data);

      // Track viral metrics
      this.trackViralEvent('achievement_unlocked', {
        userId,
        achievementType,
        nScore: data.nScore,
        shareGenerated: true
      });

    } catch (error) {
      console.error('Failed to process user achievement:', error);
    }
  }

  /**
   * Generate Shareable Content
   */
  private async generateShareableContent(userId: string, scanData: any): Promise<string> {
    try {
      // Create unique share ID
      const shareId = `SHARE-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
      
      // Generate share card data
      const shareData = {
        userId,
        nScore: scanData.nScore,
        scanType: scanData.scanType,
        beforeImage: scanData.beforeImage,
        afterImage: scanData.afterImage,
        advice: scanData.advice,
        timestamp: new Date().toISOString()
      };

      // Save to database
      const { data, error } = await supabase
        .from('share_cards')
        .insert({
          user_id: userId,
          card_type: 'n_score',
          share_url: shareId,
          metadata: shareData,
          click_count: 0,
          created_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;

      const shareUrl = `https://neurolysis.ai/share/${shareId}`;
      console.log(`🎨 Generated shareable content: ${shareUrl}`);
      
      return shareUrl;
    } catch (error) {
      console.error('Failed to generate shareable content:', error);
      throw error;
    }
  }

  /**
   * Track Viral Event
   */
  private async trackViralEvent(eventType: string, data: any): Promise<void> {
    try {
      await supabase.from('viral_events').insert({
        event_type: eventType,
        user_id: data.userId,
        metadata: data,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to track viral event:', error);
    }
  }

  /**
   * Calculate Viral Metrics
   */
  private async calculateViralMetrics(): Promise<ViralMetrics> {
    try {
      // Get total users
      const { count: totalUsers, error: usersError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });

      if (usersError) throw usersError;

      // Get referral data
      const { data: referrals, error: referralsError } = await supabase
        .from('referrals')
        .select('*')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      if (referralsError) throw referralsError;

      // Get share data
      const { data: shares, error: sharesError } = await supabase
        .from('share_cards')
        .select('*')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      if (sharesError) throw sharesError;

      // Calculate metrics
      const referralRate = referrals ? referrals.length / (totalUsers || 1) : 0;
      const shareRate = shares ? shares.length / (totalUsers || 1) : 0;
      const viralCoefficient = referralRate * 3; // Assume 3 invites per user
      const conversionRate = 0.032; // 3.2% baseline
      const costPerAcquisition = 0.15; // ₹0.15 per AI request
      const lifetimeValue = 290; // ₹290 average LTV

      return {
        totalUsers: totalUsers || 0,
        viralCoefficient,
        referralRate,
        shareRate,
        conversionRate,
        costPerAcquisition,
        lifetimeValue
      };
    } catch (error) {
      console.error('Failed to calculate viral metrics:', error);
      return {
        totalUsers: 0,
        viralCoefficient: 0,
        referralRate: 0,
        shareRate: 0,
        conversionRate: 0.032,
        costPerAcquisition: 0.15,
        lifetimeValue: 290
      };
    }
  }

  /**
   * Get Viral Metrics Dashboard
   */
  async getViralMetrics(): Promise<ViralMetrics> {
    this.viralMetrics = await this.calculateViralMetrics();
    return this.viralMetrics;
  }

  /**
   * Get Active Campaigns
   */
  async getActiveCampaigns(): Promise<ViralCampaign[]>> {
    return Array.from(this.activeCampaigns.values());
  }

  /**
   * Load Active Campaigns from Database
   */
  private async loadActiveCampaigns(): Promise<void> {
    try {
      const { data: campaigns, error } = await supabase
        .from('viral_campaigns')
        .select('*')
        .eq('status', 'active');

      if (error) throw error;

      campaigns?.forEach(campaign => {
        this.activeCampaigns.set(campaign.id, campaign);
      });
    } catch (error) {
      console.error('Failed to load active campaigns:', error);
    }
  }

  /**
   * Update Campaign Metrics
   */
  async updateCampaignMetrics(campaignId: string, metrics: Partial<ViralCampaign>): Promise<void> {
    const campaign = this.activeCampaigns.get(campaignId);
    if (!campaign) return;

    const updatedCampaign = { ...campaign, ...metrics };
    this.activeCampaigns.set(campaignId, updatedCampaign);

    // Update in database
    try {
      await supabase
        .from('viral_campaigns')
        .update(updatedCampaign)
        .eq('id', campaignId);
    } catch (error) {
      console.error('Failed to update campaign metrics:', error);
    }
  }

  /**
   * Generate Viral Growth Report
   */
  async generateViralReport(): Promise<string> {
    const metrics = await this.getViralMetrics();
    const campaigns = await this.getActiveCampaigns();

    return `
🎯 NEUROLYSIS VIRAL GROWTH REPORT
=====================================

📊 KEY METRICS:
• Total Users: ${metrics.totalUsers.toLocaleString()}
• Viral Coefficient: ${metrics.viralCoefficient.toFixed(2)}
• Referral Rate: ${(metrics.referralRate * 100).toFixed(1)}%
• Share Rate: ${(metrics.shareRate * 100).toFixed(1)}%
• Conversion Rate: ${(metrics.conversionRate * 100).toFixed(1)}%
• Cost Per Acquisition: ₹${metrics.costPerAcquisition}
• Lifetime Value: ₹${metrics.lifetimeValue}

🚀 ACTIVE CAMPAIGNS:
${campaigns.map(c => 
  `• ${c.name}: ${c.currentUsers}/${c.targetUsers} users (${(c.conversionRate * 100).toFixed(1)}% conversion)`
).join('\n')}

💰 FINANCIAL PROJECTIONS:
• Monthly Revenue: ₹${(metrics.totalUsers * metrics.conversionRate * metrics.lifetimeValue / 12).toLocaleString()}
• AI Costs: ₹${(metrics.totalUsers * 0.02).toLocaleString()}
• Net Profit Margin: ${(((metrics.lifetimeValue - metrics.costPerAcquisition) / metrics.lifetimeValue) * 100).toFixed(1)}%

📈 GROWTH TRAJECTORY:
• Viral Coefficient: ${metrics.viralCoefficient > 1 ? '🚀 EXPONENTIAL' : metrics.viralCoefficient > 0.5 ? '📈 LINEAR' : '📉 NEEDS OPTIMIZATION'}
• Referral Quality: ${metrics.referralRate > 0.3 ? '⭐ EXCELLENT' : metrics.referralRate > 0.1 ? '👍 GOOD' : '⚠️ NEEDS WORK'}
• Social Engagement: ${metrics.shareRate > 0.2 ? '🔥 VIRAL' : metrics.shareRate > 0.05 ? '💫 ACTIVE' : '😴 DORMANT'}

🎯 RECOMMENDATIONS:
${metrics.viralCoefficient < 1 ? '• Focus on improving referral incentives' : ''}
${metrics.conversionRate < 0.05 ? '• Optimize onboarding and pricing strategy' : ''}
${metrics.shareRate < 0.1 ? '• Enhance social sharing features' : ''}
${metrics.referralRate < 0.2 ? '• Strengthen referral program rewards' : ''}

🎉 SYSTEM STATUS: OPERATIONAL
Generated: ${new Date().toLocaleString()}
    `;
  }
}

/**
 * Social Media Integration
 */
export class SocialMediaIntegration {
  /**
   * Generate Instagram-ready caption
   */
  static generateInstagramCaption(nScore: number, scanType: string): string {
    const captions = {
      elite: [
        "Neural perfection achieved 🧠✨ N-Score: 90+ #Neurolysis #MathematicalBeauty",
        "My visual composition just broke the algorithm 🎯 #NeuralAesthetics #NScoreElite",
        "Science says I'm in the top 5% of visual harmony 📊 #Neurolysis #EliteTier"
      ],
      excellent: [
        "Strong visual coherence detected! N-Score: 80+ 🌟 #Neurolysis #VisualHarmony",
        "Neural analysis complete - optimizing for maximum impact 💫 #MathematicalBeauty",
        "My mOFC is firing on all cylinders 🧠 #Neurolysis #NeuralAesthetics"
      ],
      good: [
        "Building my neural foundation 📈 N-Score: 70+ #Neurolysis #VisualOptimization",
        "Every scan brings me closer to neural perfection 🎯 #NeuralBeauty",
        "Science-backed beauty optimization in progress 🔬 #Neurolysis"
      ]
    };

    let category = 'good';
    if (nScore >= 90) category = 'elite';
    else if (nScore >= 80) category = 'excellent';

    const categoryCaptions = captions[category];
    return categoryCaptions[Math.floor(Math.random() * categoryCaptions.length)];
  }

  /**
   * Generate WhatsApp sharing message
   */
  static generateWhatsAppMessage(nScore: number, scanType: string): string {
    return `🧠 Just got my *N-Score* analyzed by *Neurolysis*!

📊 Score: *${nScore}/100*
🔬 Powered by *NVIDIA Kimi K2.5*
✨ Scan Type: *${scanType}*

This isn't subjective beauty - it's *mathematical aesthetics*.

Want to see your neural composition? 👉 https://neurolysis.ai`;
  }

  /**
   * Generate Twitter thread
   */
  static generateTwitterThread(nScore: number, scanType: string, advice: string): string[] {
    return [
      `🧠 Just got my visual composition analyzed by @Neurolysis_AI
      
      N-Score: ${nScore}/100
      Powered by NVIDIA Kimi K2.5
      
      This isn't subjective beauty - it's mathematical aesthetics. 🧵`,
      
      `The AI analyzed my ${scanType} through the medial Orbitofrontal Cortex (mOFC) reward system.
      
      It calculated:
      • Symmetry: Visual balance
      • Harmony: Color coordination  
      • Fluency: Processing ease
      
      Result: ${advice}`,
      
      `The "Thinking Mode" showed me exactly how the AI reasoned through my visual elements.
      
      This is the future of computational aesthetics.
      
      Ready to see your neural composition? 👉 https://neurolysis.ai`
    ];
  }
}

export default ViralMarketingSystem;