/**
 * NEUROLYSIS AUTOMATED MARKETING BOOST SYSTEM
 * Intelligent marketing automation with AI-driven campaign optimization
 */

import { supabase } from '../lib/supabase';
import { founderDashboard } from './FounderDashboard';
import { viralMetricsMonitor } from './ViralMetricsMonitor';
import { ViralMarketingSystem } from '../marketing/ViralMarketingSystem';

export interface MarketingBoostCampaign {
  id: string;
  name: string;
  type: 'viral' | 'referral' | 'social' | 'organic' | 'emergency';
  status: 'active' | 'paused' | 'completed';
  targetMetrics: {
    viralCoefficient?: number;
    kFactor?: number;
    referralRate?: number;
    engagementScore?: number;
  };
  budget: number;
  spend: number;
  reach: number;
  conversions: number;
  roi: number;
  startDate: Date;
  endDate?: Date;
  autoOptimize: boolean;
}

export interface BoostTriggerRule {
  id: string;
  name: string;
  conditions: Array<{
    metric: 'viralCoefficient' | 'kFactor' | 'referralRate' | 'engagementScore' | 'userGrowth' | 'revenue';
    operator: '>' | '<' | '=' | '>=' | '<=';
    value: number;
  }>;
  actions: Array<{
    type: 'launch_campaign' | 'increase_budget' | 'optimize_targeting' | 'pause_campaign' | 'emergency_boost';
    campaignId?: string;
    budgetIncrease?: number;
    targeting?: string;
  }>;
  priority: 'low' | 'medium' | 'high' | 'critical';
  cooldown: number; // hours
  lastTriggered?: Date;
  enabled: boolean;
}

export class AutomatedMarketingBoost {
  private static instance: AutomatedMarketingBoost;
  private campaigns: Map<string, MarketingBoostCampaign> = new Map();
  private rules: BoostTriggerRule[] = [];
  private monitoringInterval: NodeJS.Timeout | null = null;
  private marketingSystem: ViralMarketingSystem;
  private autoOptimizationInterval: NodeJS.Timeout | null = null;

  private constructor() {
    this.marketingSystem = new ViralMarketingSystem();
    this.initializeRules();
  }

  static getInstance(): AutomatedMarketingBoost {
    if (!this.instance) {
      this.instance = new AutomatedMarketingBoost();
    }
    return this.instance;
  }

  /**
   * Initialize AI-driven marketing boost rules
   */
  private initializeRules(): void {
    this.rules = [
      // Critical viral explosion rules
      {
        id: 'viral_explosion_rule',
        name: '🚀 Viral Explosion Detection',
        conditions: [
          { metric: 'viralCoefficient', operator: '>', value: 2.0 },
          { metric: 'kFactor', operator: '>', value: 1.5 }
        ],
        actions: [
          { type: 'emergency_boost', budgetIncrease: 10000 },
          { type: 'launch_campaign', targeting: 'global_viral' }
        ],
        priority: 'critical',
        cooldown: 1,
        enabled: true
      },
      {
        id: 'k_factor_breakthrough_rule',
        name: '⚡ K-Factor Breakthrough',
        conditions: [
          { metric: 'kFactor', operator: '>', value: 1.2 },
          { metric: 'referralRate', operator: '>', value: 0.3 }
        ],
        actions: [
          { type: 'increase_budget', budgetIncrease: 5000 },
          { type: 'optimize_targeting', targeting: 'high_value_referrers' }
        ],
        priority: 'critical',
        cooldown: 2,
        enabled: true
      },
      // High priority growth rules
      {
        id: 'referral_surge_rule',
        name: '📈 Referral Surge Response',
        conditions: [
          { metric: 'referralRate', operator: '>', value: 0.25 },
          { metric: 'engagementScore', operator: '>', value: 70 }
        ],
        actions: [
          { type: 'launch_campaign', targeting: 'referral_optimization' },
          { type: 'increase_budget', budgetIncrease: 3000 }
        ],
        priority: 'high',
        cooldown: 4,
        enabled: true
      },
      {
        id: 'engagement_breakthrough_rule',
        name: '💎 Engagement Breakthrough',
        conditions: [
          { metric: 'engagementScore', operator: '>', value: 85 },
          { metric: 'viralCoefficient', operator: '>', value: 1.0 }
        ],
        actions: [
          { type: 'launch_campaign', targeting: 'engagement_retention' },
          { type: 'optimize_targeting', targeting: 'high_engagement_users' }
        ],
        priority: 'high',
        cooldown: 6,
        enabled: true
      },
      // Medium priority optimization rules
      {
        id: 'steady_growth_rule',
        name: '📊 Steady Growth Optimization',
        conditions: [
          { metric: 'viralCoefficient', operator: '>', value: 0.8 },
          { metric: 'kFactor', operator: '>', value: 0.6 }
        ],
        actions: [
          { type: 'launch_campaign', targeting: 'growth_optimization' },
          { type: 'increase_budget', budgetIncrease: 1500 }
        ],
        priority: 'medium',
        cooldown: 12,
        enabled: true
      },
      // Low priority maintenance rules
      {
        id: 'maintenance_boost_rule',
        name: '🛠️ Maintenance Growth Boost',
        conditions: [
          { metric: 'viralCoefficient', operator: '<', value: 0.5 },
          { metric: 'engagementScore', operator: '<', value: 50 }
        ],
        actions: [
          { type: 'launch_campaign', targeting: 'user_reactivation' },
          { type: 'optimize_targeting', targeting: 'dormant_users' }
        ],
        priority: 'low',
        cooldown: 24,
        enabled: true
      }
    ];
  }

  /**
   * Start automated marketing boost monitoring
   */
  startAutomatedBoosts(): void {
    if (this.monitoringInterval) return;

    this.monitoringInterval = setInterval(async () => {
      await this.evaluateRules();
      if (this.autoOptimizationInterval === null) {
        this.startAutoOptimization();
      }
    }, 60000); // Check every minute

    console.log('🤖 Automated Marketing Boost: AI-driven monitoring activated');
    founderDashboard.addAlert({
      type: 'system_alert',
      title: '🤖 AI Marketing Automation Active',
      message: 'Automated boost triggers monitoring viral metrics every minute',
      priority: 'medium'
    });
  }

  /**
   * Stop automated monitoring
   */
  stopAutomatedBoosts(): void {
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
    }
    if (this.autoOptimizationInterval) {
      clearInterval(this.autoOptimizationInterval);
      this.autoOptimizationInterval = null;
    }
    console.log('🤖 Automated Marketing Boost: Monitoring stopped');
  }

  /**
   * Start auto-optimization for active campaigns
   */
  private startAutoOptimization(): void {
    this.autoOptimizationInterval = setInterval(async () => {
      await this.optimizeActiveCampaigns();
    }, 300000); // Optimize every 5 minutes

    console.log('🤖 Campaign Auto-Optimization: Started');
  }

  /**
   * Evaluate all trigger rules
   */
  private async evaluateRules(): Promise<void> {
    const currentMetrics = viralMetricsMonitor.getMetrics();
    
    for (const rule of this.rules) {
      if (!rule.enabled) continue;

      // Check cooldown
      if (rule.lastTriggered) {
        const hoursSinceTrigger = (Date.now() - rule.lastTriggered.getTime()) / (1000 * 60 * 60);
        if (hoursSinceTrigger < rule.cooldown) continue;
      }

      // Evaluate conditions
      const conditionsMet = this.evaluateConditions(rule.conditions, currentMetrics);
      
      if (conditionsMet) {
        await this.executeRuleActions(rule);
        rule.lastTriggered = new Date();
        
        console.log(`🤖 Rule triggered: ${rule.name}`);
        founderDashboard.addAlert({
          type: 'system_alert',
          title: `🤖 Marketing Rule: ${rule.name}`,
          message: `Automated boost triggered - priority: ${rule.priority}`,
          priority: rule.priority as any
        });
      }
    }
  }

  /**
   * Evaluate rule conditions
   */
  private evaluateConditions(conditions: BoostTriggerRule['conditions'], metrics: any): boolean {
    return conditions.every(condition => {
      const currentValue = metrics[condition.metric] || 0;
      
      switch (condition.operator) {
        case '>': return currentValue > condition.value;
        case '<': return currentValue < condition.value;
        case '=': return currentValue === condition.value;
        case '>=': return currentValue >= condition.value;
        case '<=': return currentValue <= condition.value;
        default: return false;
      }
    });
  }

  /**
   * Execute rule actions
   */
  private async executeRuleActions(rule: BoostTriggerRule): Promise<void> {
    for (const action of rule.actions) {
      try {
        switch (action.type) {
          case 'launch_campaign':
            await this.launchAutoCampaign(rule.name, action.targeting || 'auto', rule.priority);
            break;
          case 'increase_budget':
            await this.increaseCampaignBudget(action.campaignId, action.budgetIncrease || 1000);
            break;
          case 'optimize_targeting':
            await this.optimizeCampaignTargeting(action.campaignId, action.targeting || 'auto');
            break;
          case 'pause_campaign':
            await this.pauseCampaign(action.campaignId);
            break;
          case 'emergency_boost':
            await this.executeEmergencyBoost(action.budgetIncrease || 5000);
            break;
        }
      } catch (error) {
        console.error(`Error executing action ${action.type}:`, error);
      }
    }
  }

  /**
   * Launch automated campaign
   */
  private async launchAutoCampaign(ruleName: string, targeting: string, priority: string): Promise<void> {
    const campaign = await this.marketingSystem.createViralCampaign({
      name: `Auto: ${ruleName}`,
      type: this.getCampaignTypeFromPriority(priority),
      targetAudience: targeting,
      budgetMultiplier: this.getBudgetMultiplierFromPriority(priority),
      urgency: priority as any
    });

    this.campaigns.set(campaign.id, {
      ...campaign,
      budget: 2000,
      spend: 0,
      reach: 0,
      conversions: 0,
      roi: 0,
      startDate: new Date(),
      autoOptimize: true
    });

    console.log(`🤖 Auto campaign launched: ${campaign.name}`);
  }

  /**
   * Optimize active campaigns using AI
   */
  private async optimizeActiveCampaigns(): Promise<void> {
    for (const [campaignId, campaign] of this.campaigns) {
      if (campaign.status !== 'active' || !campaign.autoOptimize) continue;

      const metrics = viralMetricsMonitor.getMetrics();
      const optimization = this.calculateCampaignOptimization(campaign, metrics);

      if (optimization.shouldIncreaseBudget) {
        await this.increaseCampaignBudget(campaignId, optimization.budgetIncrease);
      }

      if (optimization.shouldAdjustTargeting) {
        await this.optimizeCampaignTargeting(campaignId, optimization.newTargeting);
      }

      if (optimization.shouldPause) {
        await this.pauseCampaign(campaignId);
      }

      // Update campaign metrics
      campaign.roi = optimization.currentROI;
      campaign.reach += optimization.estimatedReach;
      campaign.conversions += optimization.estimatedConversions;
    }
  }

  /**
   * Calculate AI-driven campaign optimization
   */
  private calculateCampaignOptimization(campaign: MarketingBoostCampaign, metrics: any): any {
    const viralHealth = viralMetricsMonitor.getViralHealthStatus();
    const basePerformance = campaign.conversions / Math.max(1, campaign.spend) * 1000;
    
    let shouldIncreaseBudget = false;
    let shouldAdjustTargeting = false;
    let shouldPause = false;
    let budgetIncrease = 0;
    let newTargeting = campaign.targetMetrics;
    let estimatedReach = 0;
    let estimatedConversions = 0;
    let currentROI = campaign.roi;

    // AI optimization logic
    if (viralHealth.status === 'explosive' && basePerformance > 2) {
      shouldIncreaseBudget = true;
      budgetIncrease = Math.min(10000, campaign.budget * 2);
      estimatedReach = campaign.reach * 3;
      estimatedConversions = campaign.conversions * 2.5;
      currentROI = Math.min(500, currentROI * 1.5);
    } else if (viralHealth.status === 'viral' && basePerformance > 1.5) {
      shouldIncreaseBudget = true;
      budgetIncrease = Math.min(5000, campaign.budget * 1.5);
      estimatedReach = campaign.reach * 2;
      estimatedConversions = campaign.conversions * 1.8;
      currentROI = Math.min(300, currentROI * 1.3);
    } else if (viralHealth.status === 'healthy' && basePerformance > 1) {
      shouldAdjustTargeting = true;
      newTargeting = { ...newTargeting, engagementScore: 70 };
      estimatedReach = campaign.reach * 1.5;
      estimatedConversions = campaign.conversions * 1.3;
      currentROI = Math.min(200, currentROI * 1.2);
    } else if (viralHealth.status === 'critical' || basePerformance < 0.5) {
      shouldPause = true;
    }

    return {
      shouldIncreaseBudget,
      shouldAdjustTargeting,
      shouldPause,
      budgetIncrease,
      newTargeting,
      estimatedReach,
      estimatedConversions,
      currentROI
    };
  }

  /**
   * Execute emergency marketing boost
   */
  private async executeEmergencyBoost(budget: number): Promise<void> {
    console.log(`🤖 Emergency boost: ₹${budget} marketing budget deployed`);
    
    // Launch multiple high-impact campaigns
    const emergencyCampaigns = [
      { name: 'Emergency Viral Boost', type: 'viral', targeting: 'global', budget: budget * 0.4 },
      { name: 'Emergency Referral Boost', type: 'referral', targeting: 'all_users', budget: budget * 0.3 },
      { name: 'Emergency Social Boost', type: 'social', targeting: 'social_media', budget: budget * 0.3 }
    ];

    for (const campaignConfig of emergencyCampaigns) {
      const campaign = await this.marketingSystem.createViralCampaign({
        name: campaignConfig.name,
        type: campaignConfig.type as any,
        targetAudience: campaignConfig.targeting,
        budgetMultiplier: 10,
        urgency: 'critical'
      });

      this.campaigns.set(campaign.id, {
        ...campaign,
        budget: campaignConfig.budget,
        spend: 0,
        reach: 0,
        conversions: 0,
        roi: 0,
        startDate: new Date(),
        autoOptimize: true
      });
    }

    founderDashboard.addAlert({
      type: 'system_alert',
      title: '🤖 Emergency Marketing Boost Deployed',
      message: `₹${budget} emergency budget allocated across viral channels`,
      priority: 'critical'
    });
  }

  /**
   * Helper methods
   */
  private getCampaignTypeFromPriority(priority: string): string {
    const typeMap: Record<string, string> = {
      'critical': 'emergency_boost',
      'high': 'viral_acceleration',
      'medium': 'growth_optimization',
      'low': 'maintenance_boost'
    };
    return typeMap[priority] || 'growth_optimization';
  }

  private getBudgetMultiplierFromPriority(priority: string): number {
    const multiplierMap: Record<string, number> = {
      'critical': 10,
      'high': 5,
      'medium': 2,
      'low': 1.2
    };
    return multiplierMap[priority] || 2;
  }

  private async increaseCampaignBudget(campaignId: string, amount: number): Promise<void> {
    const campaign = this.campaigns.get(campaignId);
    if (campaign) {
      campaign.budget += amount;
      console.log(`🤖 Campaign ${campaign.name} budget increased by ₹${amount}`);
    }
  }

  private async optimizeCampaignTargeting(campaignId: string, targeting: string): Promise<void> {
    const campaign = this.campaigns.get(campaignId);
    if (campaign) {
      // Update targeting logic here
      console.log(`🤖 Campaign ${campaign.name} targeting optimized: ${targeting}`);
    }
  }

  private async pauseCampaign(campaignId: string): Promise<void> {
    const campaign = this.campaigns.get(campaignId);
    if (campaign) {
      campaign.status = 'paused';
      campaign.endDate = new Date();
      console.log(`🤖 Campaign ${campaign.name} paused due to poor performance`);
    }
  }

  /**
   * Get marketing boost analytics
   */
  getAnalytics(): {
    totalCampaigns: number;
    activeCampaigns: number;
    totalBudget: number;
    totalSpend: number;
    averageROI: number;
    topPerformingCampaigns: MarketingBoostCampaign[];
    automationRules: BoostTriggerRule[];
  } {
    const campaigns = Array.from(this.campaigns.values());
    const activeCampaigns = campaigns.filter(c => c.status === 'active');
    const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
    const totalSpend = campaigns.reduce((sum, c) => sum + c.spend, 0);
    const averageROI = campaigns.length > 0 
      ? campaigns.reduce((sum, c) => sum + c.roi, 0) / campaigns.length 
      : 0;

    const topPerformingCampaigns = campaigns
      .sort((a, b) => b.roi - a.roi)
      .slice(0, 5);

    return {
      totalCampaigns: campaigns.length,
      activeCampaigns: activeCampaigns.length,
      totalBudget,
      totalSpend,
      averageROI,
      topPerformingCampaigns,
      automationRules: this.rules
    };
  }

  /**
   * Generate automation report
   */
  generateAutomationReport(): string {
    const analytics = this.getAnalytics();
    const viralHealth = viralMetricsMonitor.getViralHealthStatus();
    
    return `
🤖 NEUROLYSIS AUTOMATED MARKETING BOOST REPORT
===============================================

📊 Campaign Analytics:
• Total Campaigns: ${analytics.totalCampaigns}
• Active Campaigns: ${analytics.activeCampaigns}
• Total Budget: ₹${analytics.totalBudget.toLocaleString()}
• Total Spend: ₹${analytics.totalSpend.toLocaleString()}
• Average ROI: ${analytics.averageROI.toFixed(1)}%

🎯 Viral Health Status: ${viralHealth.status.toUpperCase()}
• Automation Rules: ${analytics.automationRules.length} active
• Top Campaign ROI: ${analytics.topPerformingCampaigns[0]?.roi.toFixed(1) || 0}%

⚡ AI Optimization Status: ACTIVE
• Real-time monitoring: 1-minute intervals
• Auto-optimization: 5-minute intervals
• Emergency boost: Ready

🚀 Next Actions:
• Monitor viral coefficient for trigger opportunities
• Optimize underperforming campaigns
• Scale successful campaigns automatically
`;
  }
}

// Export singleton instance
export const automatedMarketingBoost = AutomatedMarketingBoost.getInstance();