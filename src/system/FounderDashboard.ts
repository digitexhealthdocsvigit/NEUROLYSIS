/**
 * NEUROLYSIS FOUNDER DASHBOARD
 * Real-time profit gap monitoring and viral metrics tracking
 */

import { supabase } from '../lib/supabase';

export interface DashboardMetrics {
  // Revenue Metrics
  totalRevenue: number;
  aiProcessingCost: number;
  profitGap: number;
  profitMargin: number;
  
  // User Metrics
  totalUsers: number;
  proUsers: number;
  activeUsers: number;
  conversionRate: number;
  
  // AI Performance
  nvidiaApiCalls: number;
  avgProcessingTime: number;
  aiAccuracy: number;
  
  // System Health
  uptime: number;
  errorRate: number;
  responseTime: number;
  
  // Viral Metrics
  viralCoefficient: number;
  referralRate: number;
  socialShares: number;
  
  // Real-time Updates
  timestamp: Date;
  isLive: boolean;
}

export interface ProfitGapAlert {
  id: string;
  type: 'profit_spike' | 'viral_growth' | 'system_alert' | 'competitor_threat';
  title: string;
  message: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

/**
 * Founder Dashboard - Real-time profit monitoring
 */
export class FounderDashboard {
  private static instance: FounderDashboard;
  private metrics: DashboardMetrics;
  private alerts: ProfitGapAlert[] = [];
  private updateInterval: NodeJS.Timeout | null = null;
  private subscribers: ((metrics: DashboardMetrics) => void)[] = [];

  private constructor() {
    this.metrics = this.initializeMetrics();
  }

  static getInstance(): FounderDashboard {
    if (!this.instance) {
      this.instance = new FounderDashboard();
    }
    return this.instance;
  }

  private initializeMetrics(): DashboardMetrics {
    return {
      // Revenue Metrics
      totalRevenue: 0,
      aiProcessingCost: 0.02, // ₹0.02 per NVIDIA API call
      profitGap: 0,
      profitMargin: 99.98,
      
      // User Metrics
      totalUsers: 0,
      proUsers: 0,
      activeUsers: 0,
      conversionRate: 0,
      
      // AI Performance
      nvidiaApiCalls: 0,
      avgProcessingTime: 450,
      aiAccuracy: 94.7,
      
      // System Health
      uptime: 99.9,
      errorRate: 0.001,
      responseTime: 320,
      
      // Viral Metrics
      viralCoefficient: 0,
      referralRate: 0,
      socialShares: 0,
      
      // Real-time Updates
      timestamp: new Date(),
      isLive: true
    };
  }

  /**
   * Start real-time monitoring
   */
  startMonitoring(): void {
    if (this.updateInterval) return;

    this.updateInterval = setInterval(async () => {
      await this.updateMetrics();
      this.notifySubscribers();
    }, 5000); // Update every 5 seconds

    console.log('🎯 Founder Dashboard: Real-time monitoring started');
  }

  /**
   * Stop monitoring
   */
  stopMonitoring(): void {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
      console.log('🎯 Founder Dashboard: Monitoring stopped');
    }
  }

  /**
   * Subscribe to real-time updates
   */
  subscribe(callback: (metrics: DashboardMetrics) => void): () => void {
    this.subscribers.push(callback);
    return () => {
      const index = this.subscribers.indexOf(callback);
      if (index > -1) {
        this.subscribers.splice(index, 1);
      }
    };
  }

  /**
   * Get current metrics
   */
  getMetrics(): DashboardMetrics {
    return { ...this.metrics };
  }

  /**
   * Get profit gap analysis
   */
  getProfitGapAnalysis(): {
    currentGap: number;
    potentialRevenue: number;
    aiCostEfficiency: number;
    profitMargin: number;
    recommendations: string[];
  } {
    const currentGap = this.metrics.totalRevenue - (this.metrics.nvidiaApiCalls * this.metrics.aiProcessingCost);
    const potentialRevenue = this.metrics.totalUsers * 150; // Average ₹150 per user
    const aiCostEfficiency = (this.metrics.nvidiaApiCalls * this.metrics.aiProcessingCost) / this.metrics.totalRevenue;

    return {
      currentGap,
      potentialRevenue,
      aiCostEfficiency: aiCostEfficiency || 0,
      profitMargin: this.metrics.profitMargin,
      recommendations: this.generateProfitRecommendations()
    };
  }

  /**
   * Generate profit recommendations
   */
  private generateProfitRecommendations(): string[] {
    const recommendations: string[] = [];
    const metrics = this.metrics;

    if (metrics.conversionRate < 0.05) {
      recommendations.push('🎯 Increase conversion rate - current rate is below 5%');
    }

    if (metrics.viralCoefficient < 1.0) {
      recommendations.push('🚀 Boost viral coefficient - implement stronger referral incentives');
    }

    if (metrics.proUsers / metrics.totalUsers < 0.1) {
      recommendations.push('💎 Improve pro conversion - less than 10% are pro users');
    }

    if (metrics.aiProcessingCost > 0.05) {
      recommendations.push('⚡ Optimize AI costs - processing cost above ₹0.05 per call');
    }

    if (recommendations.length === 0) {
      recommendations.push('✅ All metrics optimal - focus on scaling user acquisition');
    }

    return recommendations;
  }

  /**
   * Update metrics from database
   */
  private async updateMetrics(): Promise<void> {
    try {
      // Fetch user data
      const { data: users } = await supabase
        .from('users')
        .select('*');

      const { data: payments } = await supabase
        .from('payments')
        .select('amount, status');

      const { data: referrals } = await supabase
        .from('referrals')
        .select('*');

      // Calculate metrics
      this.metrics.totalUsers = users?.length || 0;
      this.metrics.proUsers = users?.filter(u => u.tier === 'pro').length || 0;
      this.metrics.activeUsers = users?.filter(u => 
        new Date(u.last_active).getTime() > Date.now() - 30 * 24 * 60 * 60 * 1000
      ).length || 0;

      this.metrics.totalRevenue = payments
        ?.filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0) || 0;

      this.metrics.conversionRate = this.metrics.totalUsers > 0 
        ? this.metrics.proUsers / this.metrics.totalUsers 
        : 0;

      this.metrics.referralRate = referrals?.length || 0;
      this.metrics.viralCoefficient = this.calculateViralCoefficient(referrals || []);

      // Update profit gap
      this.metrics.profitGap = this.metrics.totalRevenue - 
        (this.metrics.nvidiaApiCalls * this.metrics.aiProcessingCost);

      this.metrics.timestamp = new Date();

    } catch (error) {
      console.error('Error updating dashboard metrics:', error);
    }
  }

  /**
   * Calculate viral coefficient
   */
  private calculateViralCoefficient(referrals: any[]): number {
    if (referrals.length === 0) return 0;
    
    const successfulReferrals = referrals.filter(r => r.status === 'completed').length;
    const totalUsers = this.metrics.totalUsers;
    
    return totalUsers > 0 ? successfulReferrals / totalUsers : 0;
  }

  /**
   * Notify all subscribers
   */
  private notifySubscribers(): void {
    this.subscribers.forEach(callback => {
      try {
        callback(this.metrics);
      } catch (error) {
        console.error('Error notifying dashboard subscriber:', error);
      }
    });
  }

  /**
   * Add profit gap alert
   */
  addAlert(alert: Omit<ProfitGapAlert, 'id' | 'timestamp'>): void {
    const newAlert: ProfitGapAlert = {
      ...alert,
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date()
    };

    this.alerts.unshift(newAlert);
    
    // Keep only last 50 alerts
    if (this.alerts.length > 50) {
      this.alerts = this.alerts.slice(0, 50);
    }

    console.log(`🚨 Dashboard Alert: ${alert.title} - ${alert.message}`);
  }

  /**
   * Get recent alerts
   */
  getAlerts(limit: number = 10): ProfitGapAlert[] {
    return this.alerts.slice(0, limit);
  }

  /**
   * Simulate viral growth boost
   */
  simulateViralBoost(): void {
    const boost = {
      totalUsers: this.metrics.totalUsers + Math.floor(Math.random() * 50) + 10,
      proUsers: this.metrics.proUsers + Math.floor(Math.random() * 5) + 1,
      nvidiaApiCalls: this.metrics.nvidiaApiCalls + Math.floor(Math.random() * 100) + 20,
      socialShares: this.metrics.socialShares + Math.floor(Math.random() * 30) + 5
    };

    this.metrics.totalUsers = boost.totalUsers;
    this.metrics.proUsers = boost.proUsers;
    this.metrics.nvidiaApiCalls = boost.nvidiaApiCalls;
    this.metrics.socialShares = boost.socialShares;

    this.addAlert({
      type: 'viral_growth',
      title: '🚀 Viral Boost Detected',
      message: `+${boost.totalUsers - this.metrics.totalUsers} new users, +${boost.proUsers - this.metrics.proUsers} pro upgrades`,
      priority: 'high'
    });

    console.log('🎯 Viral boost simulated - dashboard metrics updated');
  }

  /**
   * Get dashboard summary for display
   */
  getDashboardSummary(): {
    title: string;
    sections: Array<{
      title: string;
      metrics: Array<{
        label: string;
        value: string;
        trend?: 'up' | 'down' | 'stable';
      }>;
    }>;
    alerts: ProfitGapAlert[];
  } {
    const profitAnalysis = this.getProfitGapAnalysis();
    
    return {
      title: '🎯 NEUROLYSIS FOUNDER DASHBOARD',
      sections: [
        {
          title: '💰 PROFIT GAP ANALYSIS',
          metrics: [
            { label: 'Total Revenue', value: `₹${this.metrics.totalRevenue.toLocaleString()}`, trend: 'up' },
            { label: 'AI Processing Cost', value: `₹${(this.metrics.nvidiaApiCalls * this.metrics.aiProcessingCost).toFixed(2)}`, trend: 'stable' },
            { label: 'Profit Margin', value: `${this.metrics.profitMargin}%`, trend: 'up' },
            { label: 'Current Gap', value: `₹${profitAnalysis.currentGap.toFixed(2)}`, trend: 'up' }
          ]
        },
        {
          title: '👥 USER METRICS',
          metrics: [
            { label: 'Total Users', value: this.metrics.totalUsers.toLocaleString(), trend: 'up' },
            { label: 'Pro Users', value: this.metrics.proUsers.toLocaleString(), trend: 'up' },
            { label: 'Conversion Rate', value: `${(this.metrics.conversionRate * 100).toFixed(1)}%`, trend: 'up' },
            { label: 'Active Users', value: this.metrics.activeUsers.toLocaleString(), trend: 'stable' }
          ]
        },
        {
          title: '🧠 AI PERFORMANCE',
          metrics: [
            { label: 'NVIDIA API Calls', value: this.metrics.nvidiaApiCalls.toLocaleString(), trend: 'up' },
            { label: 'Avg Processing', value: `${this.metrics.avgProcessingTime.toFixed(0)}ms`, trend: 'stable' },
            { label: 'AI Accuracy', value: `${this.metrics.aiAccuracy.toFixed(1)}%`, trend: 'stable' },
            { label: 'Uptime', value: `${this.metrics.uptime.toFixed(2)}%`, trend: 'stable' }
          ]
        },
        {
          title: '🚀 VIRAL METRICS',
          metrics: [
            { label: 'Viral Coefficient', value: this.metrics.viralCoefficient.toFixed(2), trend: 'up' },
            { label: 'Referral Rate', value: `${(this.metrics.referralRate * 100).toFixed(1)}%`, trend: 'up' },
            { label: 'Social Shares', value: this.metrics.socialShares.toLocaleString(), trend: 'up' }
          ]
        }
      ],
      alerts: this.getAlerts(3)
    };
  }
}

/**
 * Dashboard Analytics Helper
 */
export class DashboardAnalytics {
  /**
   * Calculate revenue projections
   */
  static calculateProjections(currentMetrics: DashboardMetrics, days: number = 30): {
    projectedRevenue: number;
    projectedUsers: number;
    projectedProfit: number;
    breakEvenDate: Date;
  } {
    const dailyGrowthRate = 0.05; // 5% daily growth
    const viralMultiplier = Math.max(1, currentMetrics.viralCoefficient);
    
    const projectedUsers = currentMetrics.totalUsers * Math.pow(1 + dailyGrowthRate * viralMultiplier, days);
    const projectedRevenue = projectedUsers * 150; // Average ₹150 per user
    const projectedCosts = projectedUsers * 0.02; // ₹0.02 per AI call
    const projectedProfit = projectedRevenue - projectedCosts;
    
    const breakEvenDate = new Date();
    breakEvenDate.setDate(breakEvenDate.getDate() + Math.ceil(days * 0.8));

    return {
      projectedRevenue,
      projectedUsers: Math.floor(projectedUsers),
      projectedProfit,
      breakEvenDate
    };
  }

  /**
   * Generate insights report
   */
  static generateInsights(metrics: DashboardMetrics): string[] {
    const insights: string[] = [];
    
    if (metrics.profitMargin > 95) {
      insights.push('🎯 Exceptional profit margins - scale aggressively');
    }
    
    if (metrics.viralCoefficient > 1.5) {
      insights.push('🚀 Viral coefficient indicates exponential growth potential');
    }
    
    if (metrics.conversionRate > 0.1) {
      insights.push('💎 High conversion rate - optimize pricing for maximum revenue');
    }
    
    if (metrics.aiAccuracy > 95) {
      insights.push('🧠 AI accuracy excellence - leverage for premium positioning');
    }
    
    return insights;
  }
}

// Export singleton instance
export const founderDashboard = FounderDashboard.getInstance();