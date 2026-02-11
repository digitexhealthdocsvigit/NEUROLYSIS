/**
 * NEUROLYSIS VIRAL METRICS MONITORING SYSTEM
 * Real-time viral coefficient tracking with automated marketing boost triggers
 */

import { supabase } from '../lib/supabase';
import { founderDashboard } from './FounderDashboard';
import { ViralMarketingSystem } from '../marketing/ViralMarketingSystem';

export interface ViralMetrics {
  viralCoefficient: number;
  kFactor: number; // (invites sent * conversion rate)
  referralRate: number;
  socialShares: number;
  organicGrowth: number;
  paidGrowth: number;
  retentionRate: number;
  engagementScore: number;
  networkEffects: number;
  timestamp: Date;
}

export interface MarketingBoostTrigger {
  id: string;
  name: string;
  condition: (metrics: ViralMetrics) => boolean;
  action: () => Promise<void>;
  priority: 'low' | 'medium' | 'high' | 'critical';
  cooldown: number; // hours
  lastTriggered?: Date;
}

export class ViralMetricsMonitor {
  private static instance: ViralMetricsMonitor;
  private metrics: ViralMetrics;
  private triggers: MarketingBoostTrigger[] = [];
  private monitoringInterval: NodeJS.Timeout | null = null;
  private alertSubscribers: ((alert: string) => void)[] = [];
  private marketingSystem: ViralMarketingSystem;

  private constructor() {
    this.metrics = this.initializeMetrics();
    this.marketingSystem = new ViralMarketingSystem();
    this.initializeTriggers();
  }

  static getInstance(): ViralMetricsMonitor {
    if (!this.instance) {
      this.instance = new ViralMetricsMonitor();
    }
    return this.instance;
  }

  private initializeMetrics(): ViralMetrics {
    return {
      viralCoefficient: 0,
      kFactor: 0,
      referralRate: 0,
      socialShares: 0,
      organicGrowth: 0,
      paidGrowth: 0,
      retentionRate: 0,
      engagementScore: 0,
      networkEffects: 0,
      timestamp: new Date()
    };
  }

  /**
   * Initialize automated marketing boost triggers
   */
  private initializeTriggers(): void {
    this.triggers = [
      // Critical triggers - immediate action required
      {
        id: 'viral_explosion',
        name: '🚀 Viral Explosion Detected',
        condition: (metrics) => metrics.viralCoefficient > 2.0,
        action: async () => await this.handleViralExplosion(),
        priority: 'critical',
        cooldown: 1
      },
      {
        id: 'k_factor_breakthrough',
        name: '⚡ K-Factor Breakthrough',
        condition: (metrics) => metrics.kFactor > 1.5,
        action: async () => await this.handleKFactorBreakthrough(),
        priority: 'critical',
        cooldown: 2
      },
      // High priority triggers
      {
        id: 'referral_surge',
        name: '📈 Referral Surge Detected',
        condition: (metrics) => metrics.referralRate > 0.3,
        action: async () => await this.handleReferralSurge(),
        priority: 'high',
        cooldown: 4
      },
      {
        id: 'social_viral',
        name: '🔥 Social Media Viral',
        condition: (metrics) => metrics.socialShares > 1000,
        action: async () => await this.handleSocialViral(),
        priority: 'high',
        cooldown: 6
      },
      // Medium priority triggers
      {
        id: 'organic_boost',
        name: '🌱 Organic Growth Spike',
        condition: (metrics) => metrics.organicGrowth > 0.5,
        action: async () => await this.handleOrganicBoost(),
        priority: 'medium',
        cooldown: 12
      },
      {
        id: 'engagement_surge',
        name: '💎 Engagement Surge',
        condition: (metrics) => metrics.engagementScore > 80,
        action: async () => await this.handleEngagementSurge(),
        priority: 'medium',
        cooldown: 8
      },
      // Low priority triggers
      {
        id: 'network_effect',
        name: '🕸️ Network Effect Detected',
        condition: (metrics) => metrics.networkEffects > 0.7,
        action: async () => await this.handleNetworkEffect(),
        priority: 'low',
        cooldown: 24
      }
    ];
  }

  /**
   * Start real-time viral metrics monitoring
   */
  startMonitoring(): void {
    if (this.monitoringInterval) return;

    this.monitoringInterval = setInterval(async () => {
      await this.updateMetrics();
      await this.checkTriggers();
    }, 30000); // Check every 30 seconds

    console.log('🚀 Viral Metrics Monitor: Real-time monitoring started');
    this.addAlert('🎯 Viral monitoring system activated - tracking growth metrics');
  }

  /**
   * Stop monitoring
   */
  stopMonitoring(): void {
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
      console.log('🚀 Viral Metrics Monitor: Monitoring stopped');
    }
  }

  /**
   * Update viral metrics from database
   */
  private async updateMetrics(): Promise<void> {
    try {
      // Fetch user and referral data
      const { data: users } = await supabase
        .from('users')
        .select('*');

      const { data: referrals } = await supabase
        .from('referrals')
        .select('*');

      const { data: socialShares } = await supabase
        .from('social_shares')
        .select('*');

      const { data: sessions } = await supabase
        .from('user_sessions')
        .select('*');

      // Calculate viral metrics
      const totalUsers = users?.length || 0;
      const successfulReferrals = referrals?.filter(r => r.status === 'completed').length || 0;
      const totalReferrals = referrals?.length || 0;
      const totalShares = socialShares?.length || 0;

      // Calculate key viral metrics
      this.metrics.viralCoefficient = totalUsers > 0 ? successfulReferrals / totalUsers : 0;
      this.metrics.kFactor = totalReferrals > 0 ? successfulReferrals / totalReferrals : 0;
      this.metrics.referralRate = totalUsers > 0 ? totalReferrals / totalUsers : 0;
      this.metrics.socialShares = totalShares;
      
      // Calculate engagement and retention
      const activeUsers = sessions?.filter(s => 
        new Date(s.last_active).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
      ).length || 0;
      
      this.metrics.retentionRate = totalUsers > 0 ? activeUsers / totalUsers : 0;
      this.metrics.engagementScore = this.calculateEngagementScore(users || [], sessions || []);
      this.metrics.networkEffects = this.calculateNetworkEffects(referrals || []);
      
      this.metrics.timestamp = new Date();

      // Update founder dashboard
      founderDashboard.addAlert({
        type: 'viral_growth',
        title: '📊 Viral Metrics Updated',
        message: `Viral Coefficient: ${this.metrics.viralCoefficient.toFixed(2)}, K-Factor: ${this.metrics.kFactor.toFixed(2)}`,
        priority: this.metrics.viralCoefficient > 1.0 ? 'high' : 'low'
      });

    } catch (error) {
      console.error('Error updating viral metrics:', error);
      this.addAlert(`❌ Error updating viral metrics: ${error}`);
    }
  }

  /**
   * Calculate engagement score
   */
  private calculateEngagementScore(users: any[], sessions: any[]): number {
    if (users.length === 0) return 0;

    const avgSessionDuration = sessions.reduce((sum, s) => sum + (s.duration || 0), 0) / sessions.length;
    const activeUserRatio = sessions.filter(s => s.duration > 60).length / users.length;
    
    return Math.min(100, (avgSessionDuration / 10) * activeUserRatio * 100);
  }

  /**
   * Calculate network effects
   */
  private calculateNetworkEffects(referrals: any[]): number {
    if (referrals.length === 0) return 0;

    const referralChains = this.analyzeReferralChains(referrals);
    const avgChainLength = referralChains.reduce((sum, chain) => sum + chain.length, 0) / referralChains.length;
    
    return Math.min(1, avgChainLength / 5); // Normalize to 0-1
  }

  /**
   * Analyze referral chains
   */
  private analyzeReferralChains(referrals: any[]): any[][] {
    const chains: any[][] = [];
    const processed = new Set<string>();

    referrals.forEach(referral => {
      if (!processed.has(referral.id)) {
        const chain = this.buildReferralChain(referral, referrals, processed);
        if (chain.length > 1) {
          chains.push(chain);
        }
      }
    });

    return chains;
  }

  /**
   * Build individual referral chain
   */
  private buildReferralChain(referral: any, referrals: any[], processed: Set<string>): any[] {
    const chain = [referral];
    processed.add(referral.id);

    // Find referrals made by this user
    const childReferrals = referrals.filter(r => r.referrer_id === referral.user_id);
    
    childReferrals.forEach(child => {
      if (!processed.has(child.id)) {
        chain.push(...this.buildReferralChain(child, referrals, processed));
      }
    });

    return chain;
  }

  /**
   * Check and execute marketing boost triggers
   */
  private async checkTriggers(): Promise<void> {
    for (const trigger of this.triggers) {
      // Check cooldown
      if (trigger.lastTriggered) {
        const hoursSinceTrigger = (Date.now() - trigger.lastTriggered.getTime()) / (1000 * 60 * 60);
        if (hoursSinceTrigger < trigger.cooldown) continue;
      }

      // Check condition
      if (trigger.condition(this.metrics)) {
        try {
          await trigger.action();
          trigger.lastTriggered = new Date();
          
          this.addAlert(`🚀 ${trigger.name} - Marketing boost activated!`);
          founderDashboard.addAlert({
            type: 'viral_growth',
            title: trigger.name,
            message: `Automated marketing boost triggered - viral coefficient: ${this.metrics.viralCoefficient.toFixed(2)}`,
            priority: trigger.priority as any
          });

          console.log(`🎯 Trigger activated: ${trigger.name}`);
        } catch (error) {
          console.error(`Error executing trigger ${trigger.name}:`, error);
          this.addAlert(`❌ Error executing ${trigger.name}: ${error}`);
        }
      }
    }
  }

  /**
   * Handle viral explosion (critical trigger)
   */
  private async handleViralExplosion(): Promise<void> {
    console.log('🚀 VIRAL EXPLOSION DETECTED - Executing emergency growth protocol');
    
    // Launch maximum marketing campaigns
    await this.marketingSystem.createViralCampaign({
      name: 'Viral Explosion Response',
      type: 'emergency_boost',
      targetAudience: 'global',
      budgetMultiplier: 5,
      urgency: 'critical'
    });

    // Send alerts to founder dashboard
    founderDashboard.simulateViralBoost();
    
    this.addAlert('🚨 VIRAL EXPLOSION: Emergency marketing protocols activated');
  }

  /**
   * Handle K-factor breakthrough
   */
  private async handleKFactorBreakthrough(): Promise<void> {
    console.log('⚡ K-FACTOR BREAKTHROUGH - Scaling referral incentives');
    
    await this.marketingSystem.createViralCampaign({
      name: 'K-Factor Breakthrough Campaign',
      type: 'referral_boost',
      targetAudience: 'referrers',
      incentiveMultiplier: 3,
      urgency: 'high'
    });

    this.addAlert('⚡ K-Factor breakthrough detected - referral incentives scaled');
  }

  /**
   * Handle referral surge
   */
  private async handleReferralSurge(): Promise<void> {
    console.log('📈 REFERRAL SURGE - Activating referral optimization');
    
    await this.marketingSystem.createViralCampaign({
      name: 'Referral Surge Response',
      type: 'referral_optimization',
      targetAudience: 'high_value_users',
      incentiveMultiplier: 2,
      urgency: 'high'
    });

    this.addAlert('📈 Referral surge detected - optimization campaigns launched');
  }

  /**
   * Handle social media viral
   */
  private async handleSocialViral(): Promise<void> {
    console.log('🔥 SOCIAL MEDIA VIRAL - Maximizing social amplification');
    
    await this.marketingSystem.createViralCampaign({
      name: 'Social Viral Amplification',
      type: 'social_boost',
      targetAudience: 'social_media',
      budgetMultiplier: 4,
      urgency: 'high'
    });

    this.addAlert('🔥 Social media viral detected - amplification campaigns activated');
  }

  /**
   * Handle organic growth boost
   */
  private async handleOrganicBoost(): Promise<void> {
    console.log('🌱 ORGANIC GROWTH BOOST - Enhancing organic strategies');
    
    await this.marketingSystem.createViralCampaign({
      name: 'Organic Growth Enhancement',
      type: 'organic_boost',
      targetAudience: 'organic_users',
      budgetMultiplier: 1.5,
      urgency: 'medium'
    });

    this.addAlert('🌱 Organic growth boost detected - enhancement campaigns launched');
  }

  /**
   * Handle engagement surge
   */
  private async handleEngagementSurge(): Promise<void> {
    console.log('💎 ENGAGEMENT SURGE - Optimizing for retention');
    
    await this.marketingSystem.createViralCampaign({
      name: 'Engagement Surge Optimization',
      type: 'engagement_boost',
      targetAudience: 'engaged_users',
      incentiveMultiplier: 1.8,
      urgency: 'medium'
    });

    this.addAlert('💎 Engagement surge detected - retention optimization activated');
  }

  /**
   * Handle network effects
   */
  private async handleNetworkEffect(): Promise<void> {
    console.log('🕸️ NETWORK EFFECT - Strengthening network value');
    
    await this.marketingSystem.createViralCampaign({
      name: 'Network Effect Strengthening',
      type: 'network_value',
      targetAudience: 'network_users',
      budgetMultiplier: 1.3,
      urgency: 'low'
    });

    this.addAlert('🕸️ Network effect detected - value strengthening campaigns launched');
  }

  /**
   * Get current viral metrics
   */
  getMetrics(): ViralMetrics {
    return { ...this.metrics };
  }

  /**
   * Get viral health status
   */
  getViralHealthStatus(): {
    status: 'critical' | 'healthy' | 'viral' | 'explosive';
    score: number;
    recommendations: string[];
  } {
    const viralScore = (this.metrics.viralCoefficient * 40) + 
                      (this.metrics.kFactor * 30) + 
                      (this.metrics.referralRate * 100 * 20) + 
                      (this.metrics.engagementScore * 0.1);

    let status: 'critical' | 'healthy' | 'viral' | 'explosive';
    let recommendations: string[] = [];

    if (viralScore >= 80) {
      status = 'explosive';
      recommendations = [
        '🚀 MAXIMUM SCALE: Deploy all marketing resources',
        '💰 Increase server capacity for viral traffic',
        '📈 Launch premium pricing for exclusive access',
        '🔥 Amplify successful viral content'
      ];
    } else if (viralScore >= 60) {
      status = 'viral';
      recommendations = [
        '🎯 Scale marketing campaigns aggressively',
        '💎 Optimize referral incentives',
        '📊 Analyze successful viral patterns',
        '🚀 Prepare for exponential growth'
      ];
    } else if (viralScore >= 40) {
      status = 'healthy';
      recommendations = [
        '🌱 Focus on organic growth strategies',
        '👥 Enhance referral program incentives',
        '📱 Optimize social sharing features',
        '💡 Test new viral mechanics'
      ];
    } else {
      status = 'critical';
      recommendations = [
        '🚨 Emergency: Analyze growth bottlenecks',
        '🔧 Fix referral system issues',
        '📊 Deep dive into user behavior',
        '💡 Implement emergency viral features'
      ];
    }

    return { status, score: Math.round(viralScore), recommendations };
  }

  /**
   * Subscribe to viral alerts
   */
  subscribe(callback: (alert: string) => void): () => void {
    this.alertSubscribers.push(callback);
    return () => {
      const index = this.alertSubscribers.indexOf(callback);
      if (index > -1) {
        this.alertSubscribers.splice(index, 1);
      }
    };
  }

  /**
   * Add alert
   */
  private addAlert(message: string): void {
    this.alertSubscribers.forEach(callback => {
      try {
        callback(message);
      } catch (error) {
        console.error('Error notifying viral alert subscriber:', error);
      }
    });
  }

  /**
   * Generate viral growth report
   */
  generateViralReport(): string {
    const health = this.getViralHealthStatus();
    const projections = this.calculateGrowthProjections();
    
    return `
🚀 NEUROLYSIS VIRAL GROWTH REPORT
=====================================
📊 Current Metrics:
• Viral Coefficient: ${this.metrics.viralCoefficient.toFixed(2)}
• K-Factor: ${this.metrics.kFactor.toFixed(2)}
• Referral Rate: ${(this.metrics.referralRate * 100).toFixed(1)}%
• Social Shares: ${this.metrics.socialShares.toLocaleString()}
• Engagement Score: ${this.metrics.engagementScore.toFixed(1)}

🎯 Viral Health: ${health.status.toUpperCase()} (${health.score}/100)

📈 Growth Projections:
• 7-day users: ${projections.weekUsers.toLocaleString()}
• 30-day users: ${projections.monthUsers.toLocaleString()}
• 90-day users: ${projections.quarterUsers.toLocaleString()}

💡 Recommendations:
${health.recommendations.map(r => `• ${r}`).join('\n')}

⏰ Last Updated: ${this.metrics.timestamp.toLocaleString()}
`;
  }

  /**
   * Calculate growth projections
   */
  private calculateGrowthProjections(): {
    weekUsers: number;
    monthUsers: number;
    quarterUsers: number;
  } {
    const currentUsers = founderDashboard.getMetrics().totalUsers;
    const viralMultiplier = Math.max(1, this.metrics.viralCoefficient);
    
    return {
      weekUsers: Math.floor(currentUsers * Math.pow(1 + 0.1 * viralMultiplier, 7)),
      monthUsers: Math.floor(currentUsers * Math.pow(1 + 0.05 * viralMultiplier, 30)),
      quarterUsers: Math.floor(currentUsers * Math.pow(1 + 0.03 * viralMultiplier, 90))
    };
  }
}

// Export singleton instance
export const viralMetricsMonitor = ViralMetricsMonitor.getInstance();