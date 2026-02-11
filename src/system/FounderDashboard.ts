/**
 * NEUROLYSIS FOUNDER DASHBOARD
 * Real-time profit gap tracking and viral metrics monitoring
 * Mobile-optimized for founder oversight
 */

import { supabase } from '../lib/supabase';
import { ViralMarketingSystem } from '../marketing/ViralMarketingSystem';

export interface FounderMetrics {
  // Financial Metrics
  totalRevenue: number;
  nvidiaCosts: number;
  netProfit: number;
  profitMargin: number;
  dailyRevenue: number;
  monthlyRevenue: number;
  
  // User Metrics
  totalUsers: number;
  activeUsers: number;
  proUsers: number;
  enterpriseUsers: number;
  
  // Viral Metrics
  viralCoefficient: number;
  referralRate: number;
  shareRate: number;
  conversionRate: number;
  
  // AI Metrics
  nvidiaApiCalls: number;
  groqApiCalls: number;
  avgProcessingTime: number;
  aiAccuracy: number;
  
  // Performance Metrics
  uptime: number;
  errorRate: number;
  responseTime: number;
}

export interface ProfitGapData {
  timestamp: string;
  revenue: number;
  costs: number;
  profit: number;
  margin: number;
}

export class FounderDashboard {
  private static instance: FounderDashboard;
  private metrics: FounderMetrics;
  private profitGapHistory: ProfitGapData[] = [];
  private alerts: string[] = [];
  private isMonitoring: boolean = false;

  static async getInstance(): Promise<FounderDashboard> {
    if (!this.instance) {
      this.instance = new FounderDashboard();
      await this.instance.initialize();
    }
    return this.instance;
  }

  private async initialize() {
    console.log('🎯 Initializing Founder Dashboard...');
    await this.loadCurrentMetrics();
    this.startMonitoring();
  }

  /**
   * Load current metrics from database
   */
  private async loadCurrentMetrics(): Promise<void> {
    try {
      // Get financial metrics
      const financialMetrics = await this.getFinancialMetrics();
      
      // Get user metrics
      const userMetrics = await this.getUserMetrics();
      
      // Get viral metrics
      const viralMetrics = await this.getViralMetrics();
      
      // Get AI metrics
      const aiMetrics = await this.getAIMetrics();
      
      // Get performance metrics
      const performanceMetrics = await this.getPerformanceMetrics();

      this.metrics = {
        ...financialMetrics,
        ...userMetrics,
        ...viralMetrics,
        ...aiMetrics,
        ...performanceMetrics
      };

      // Calculate profit gap
      await this.updateProfitGap();
      
    } catch (error) {
      console.error('Failed to load metrics:', error);
      this.setDefaultMetrics();
    }
  }

  /**
   * Get financial metrics
   */
  private async getFinancialMetrics() {
    try {
      // Get revenue data
      const { data: revenueData } = await supabase
        .from('payments')
        .select('amount, currency, created_at')
        .eq('status', 'completed');

      const totalRevenue = revenueData?.reduce((sum, payment) => sum + payment.amount, 0) || 0;
      const monthlyRevenue = revenueData?.filter(p => 
        new Date(p.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      ).reduce((sum, payment) => sum + payment.amount, 0) || 0;
      
      const dailyRevenue = revenueData?.filter(p => 
        new Date(p.created_at) > new Date(Date.now() - 24 * 60 * 60 * 1000)
      ).reduce((sum, payment) => sum + payment.amount, 0) || 0;

      // Get AI costs
      const { data: aiUsageData } = await supabase
        .from('ai_usage')
        .select('cost, provider, created_at');

      const nvidiaCosts = aiUsageData?.filter(u => u.provider === 'nvidia').reduce((sum, u) => sum + u.cost, 0) || 0;
      const netProfit = totalRevenue - nvidiaCosts;
      const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

      return {
        totalRevenue,
        nvidiaCosts,
        netProfit,
        profitMargin,
        dailyRevenue,
        monthlyRevenue
      };
    } catch (error) {
      console.error('Failed to get financial metrics:', error);
      return {
        totalRevenue: 0,
        nvidiaCosts: 0,
        netProfit: 0,
        profitMargin: 0,
        dailyRevenue: 0,
        monthlyRevenue: 0
      };
    }
  }

  /**
   * Get user metrics
   */
  private async getUserMetrics() {
    try {
      const { count: totalUsers } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });

      const { count: proUsers } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('tier', 'pro');

      const { count: enterpriseUsers } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('tier', 'enterprise');

      // Get active users (last 30 days)
      const { count: activeUsers } = await supabase
        .from('scans')
        .select('user_id', { count: 'exact', head: true })
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      return {
        totalUsers: totalUsers || 0,
        activeUsers: activeUsers || 0,
        proUsers: proUsers || 0,
        enterpriseUsers: enterpriseUsers || 0
      };
    } catch (error) {
      console.error('Failed to get user metrics:', error);
      return {
        totalUsers: 0,
        activeUsers: 0,
        proUsers: 0,
        enterpriseUsers: 0
      };
    }
  }

  /**
   * Get viral metrics
   */
  private async getViralMetrics() {
    try {
      const viralMarketing = await ViralMarketingSystem.getInstance();
      const metrics = await viralMarketing.getViralMetrics();
      return metrics;
    } catch (error) {
      console.error('Failed to get viral metrics:', error);
      return {
        totalUsers: 0,
        viralCoefficient: 0,
        referralRate: 0,
        shareRate: 0,
        conversionRate: 0,
        costPerAcquisition: 0,
        lifetimeValue: 290
      };
    }
  }

  /**
   * Get AI metrics
   */
  private async getAIMetrics() {
    try {
      // Get AI usage data
      const { data: aiUsage } = await supabase
        .from('ai_usage')
        .select('*')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const nvidiaApiCalls = aiUsage?.filter(u => u.provider === 'nvidia').length || 0;
      const groqApiCalls = aiUsage?.filter(u => u.provider === 'groq').length || 0;
      
      // Calculate average processing time
      const avgProcessingTime = aiUsage?.reduce((sum, u) => sum + (u.request_duration_ms || 0), 0) / (aiUsage?.length || 1) || 0;

      // Calculate AI accuracy (based on user feedback)
      const { data: feedbackData } = await supabase
        .from('user_feedback')
        .select('rating')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const aiAccuracy = feedbackData?.reduce((sum, f) => sum + (f.rating || 0), 0) / (feedbackData?.length || 1) || 0;

      return {
        nvidiaApiCalls,
        groqApiCalls,
        avgProcessingTime,
        aiAccuracy
      };
    } catch (error) {
      console.error('Failed to get AI metrics:', error);
      return {
        nvidiaApiCalls: 0,
        groqApiCalls: 0,
        avgProcessingTime: 0,
        aiAccuracy: 0
      };
    }
  }

  /**
   * Get performance metrics
   */
  private async getPerformanceMetrics() {
    try {
      // Get system health data
      const { data: healthData } = await supabase
        .from('system_health')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(100);

      const uptime = healthData?.reduce((sum, h) => sum + (h.uptime || 0), 0) / (healthData?.length || 1) || 99.9;
      const errorRate = healthData?.reduce((sum, h) => sum + (h.error_rate || 0), 0) / (healthData?.length || 1) || 0;
      const responseTime = healthData?.reduce((sum, h) => sum + (h.response_time || 0), 0) / (healthData?.length || 1) || 0;

      return {
        uptime,
        errorRate,
        responseTime
      };
    } catch (error) {
      console.error('Failed to get performance metrics:', error);
      return {
        uptime: 99.9,
        errorRate: 0,
        responseTime: 0
      };
    }
  }

  /**
   * Update profit gap data
   */
  private async updateProfitGap(): Promise<void> {
    const now = new Date().toISOString();
    const profitGapData: ProfitGapData = {
      timestamp: now,
      revenue: this.metrics.dailyRevenue,
      costs: this.metrics.nvidiaCosts,
      profit: this.metrics.netProfit,
      margin: this.metrics.profitMargin
    };

    this.profitGapHistory.push(profitGapData);

    // Keep only last 30 days
    if (this.profitGapHistory.length > 30) {
      this.profitGapHistory = this.profitGapHistory.slice(-30);
    }

    // Check for alerts
    this.checkProfitGapAlerts(profitGapData);
  }

  /**
   * Check profit gap alerts
   */
  private checkProfitGapAlerts(data: ProfitGapData): void {
    // Alert if profit margin drops below 95%
    if (data.margin < 95) {
      this.addAlert(`🚨 PROFIT MARGIN ALERT: Margin dropped to ${data.margin.toFixed(2)}%`);
    }

    // Alert if NVIDIA costs exceed ₹1000/day
    if (data.costs > 1000) {
      this.addAlert(`💰 HIGH AI COSTS: Daily costs at ₹${data.costs.toFixed(2)}`);
    }

    // Alert if revenue drops significantly
    if (data.revenue < this.metrics.monthlyRevenue / 30 * 0.5) {
      this.addAlert(`📉 REVENUE DROP: Daily revenue 50% below monthly average`);
    }
  }

  /**
   * Add alert
   */
  private addAlert(alert: string): void {
    this.alerts.unshift({
      message: alert,
      timestamp: new Date().toISOString(),
      type: 'warning'
    });

    // Keep only last 10 alerts
    if (this.alerts.length > 10) {
      this.alerts = this.alerts.slice(0, 10);
    }

    console.log(`🎯 DASHBOARD ALERT: ${alert}`);
  }

  /**
   * Start monitoring
   */
  private startMonitoring(): void {
    if (this.isMonitoring) return;

    this.isMonitoring = true;
    console.log('🎯 Starting dashboard monitoring...');

    // Update metrics every 5 minutes
    setInterval(async () => {
      await this.loadCurrentMetrics();
    }, 5 * 60 * 1000);

    // Check viral health every hour
    setInterval(async () => {
      await this.checkViralHealth();
    }, 60 * 60 * 1000);
  }

  /**
   * Check viral health
   */
  private async checkViralHealth(): Promise<void> {
    if (this.metrics.viralCoefficient < 1.2) {
      this.addAlert(`🔄 VIRAL HEALTH: Coefficient at ${this.metrics.viralCoefficient.toFixed(2)} - consider marketing boost`);
      await this.triggerMarketingBoost();
    }

    if (this.metrics.conversionRate < 0.02) {
      this.addAlert(`📊 CONVERSION LOW: Rate at ${(this.metrics.conversionRate * 100).toFixed(1)}% - optimize pricing/funnel`);
    }
  }

  /**
   * Trigger marketing boost
   */
  private async triggerMarketingBoost(): Promise<void> {
    try {
      const viralMarketing = await ViralMarketingSystem.getInstance();
      
      // Send additional golden tickets to high-performing users
      const { data: highUsers } = await supabase
        .from('users')
        .select('id, email, n_score')
        .gte('n_score', 85)
        .limit(50);

      if (highUsers && highUsers.length > 0) {
        // Send extra golden tickets
        for (const user of highUsers) {
          await viralMarketing.processUserAchievement(user.id, 'viral_boost', {
            nScore: user.n_score,
            bonusTickets: 2
          });
        }
        
        this.addAlert(`🚀 MARKETING BOOST: Sent extra tickets to ${highUsers.length} high-performing users`);
      }
    } catch (error) {
      console.error('Failed to trigger marketing boost:', error);
    }
  }

  /**
   * Get current metrics
   */
  getMetrics(): FounderMetrics {
    return this.metrics;
  }

  /**
   * Get profit gap history
   */
  getProfitGapHistory(): ProfitGapData[] {
    return this.profitGapHistory;
  }

  /**
   * Get alerts
   */
  getAlerts(): any[] {
    return this.alerts;
  }

  /**
   * Get dashboard summary
   */
  getDashboardSummary(): string {
    return `
🎯 NEUROLYSIS FOUNDER DASHBOARD
=====================================

💰 FINANCIAL METRICS:
• Total Revenue: ₹${this.metrics.totalRevenue.toLocaleString()}
• NVIDIA Costs: ₹${this.metrics.nvidiaCosts.toLocaleString()}
• Net Profit: ₹${this.metrics.netProfit.toLocaleString()}
• Profit Margin: ${this.metrics.profitMargin.toFixed(2)}%
• Daily Revenue: ₹${this.metrics.dailyRevenue.toLocaleString()}

👥 USER METRICS:
• Total Users: ${this.metrics.totalUsers.toLocaleString()}
• Active Users: ${this.metrics.activeUsers.toLocaleString()}
• Pro Users: ${this.metrics.proUsers.toLocaleString()}
• Enterprise Users: ${this.metrics.enterpriseUsers.toLocaleString()}

🔄 VIRAL METRICS:
• Viral Coefficient: ${this.metrics.viralCoefficient.toFixed(2)}
• Referral Rate: ${(this.metrics.referralRate * 100).toFixed(1)}%
• Conversion Rate: ${(this.metrics.conversionRate * 100).toFixed(1)}%

🧠 AI METRICS:
• NVIDIA API Calls: ${this.metrics.nvidiaApiCalls.toLocaleString()}
• Groq API Calls: ${this.metrics.groqApiCalls.toLocaleString()}
• Avg Processing Time: ${this.metrics.avgProcessingTime.toFixed(0)}ms
• AI Accuracy: ${this.metrics.aiAccuracy.toFixed(1)}%

⚡ PERFORMANCE:
• Uptime: ${this.metrics.uptime.toFixed(2)}%
• Error Rate: ${this.metrics.errorRate.toFixed(4)}%
• Response Time: ${this.metrics.responseTime.toFixed(0)}ms

📊 PROFIT GAP:
• Current Margin: ${this.metrics.profitMargin.toFixed(2)}%
• Target: >95%
• Status: ${this.metrics.profitMargin >= 95 ? '🟢 EXCELLENT' : this.metrics.profitMargin >= 90 ? '🟡 GOOD' : '🔴 NEEDS ATTENTION'}

Last Updated: ${new Date().toLocaleString()}
    `;
  }

  /**
   * Set default metrics
   */
  private setDefaultMetrics(): void {
    this.metrics = {
      totalRevenue: 0,
      nvidiaCosts: 0,
      netProfit: 0,
      profitMargin: 0,
      dailyRevenue: 0,
      monthlyRevenue: 0,
      totalUsers: 0,
      activeUsers: 0,
      proUsers: 0,
      enterpriseUsers: 0,
      viralCoefficient: 0,
      referralRate: 0,
      shareRate: 0,
      conversionRate: 0.032,
      nvidiaApiCalls: 0,
      groqApiCalls: 0,
      avgProcessingTime: 800,
      aiAccuracy: 85,
      uptime: 99.9,
      errorRate: 0,
      responseTime: 0
    };
  }
}

/**
 * Dashboard UI Component
 */
export const FounderDashboardComponent = ({ metrics }: { metrics: FounderMetrics }) => {
  const getProfitGapColor = (margin: number) => {
    if (margin >= 95) return '#00ff88'; // Green
    if (margin >= 90) return '#ffaa00'; // Orange
    return '#ff0088'; // Pink
  };

  const getViralHealthColor = (coefficient: number) => {
    if (coefficient >= 1.5) return '#00ff88'; // Green
    if (coefficient >= 1.2) return '#ffaa00'; // Orange
    return '#ff0088'; // Pink
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🎯 FOUNDER DASHBOARD</Text>
        <Text style={styles.subtitle}>Neural Beauty Empire</Text>
      </View>

      {/* Profit Gap - The Key Metric */}
      <View style={styles.profitGapContainer}>
        <Text style={styles.sectionTitle}>💰 PROFIT GAP</Text>
        <View style={styles.profitCircle}>
          <Text style={[styles.profitPercentage, { color: getProfitGapColor(metrics.profitMargin) }]}>
            {metrics.profitMargin.toFixed(1)}%
          </Text>
          <Text style={styles.profitLabel}>MARGIN</Text>
        </View>
        <View style={styles.profitDetails}>
          <View style={styles.profitRow}>
            <Text style={styles.profitLabel}>Revenue</Text>
            <Text style={styles.profitValue}>₹{metrics.dailyRevenue.toLocaleString()}</Text>
          </View>
          <View style={styles.profitRow}>
            <Text style={styles.profitLabel}>NVIDIA Costs</Text>
            <Text style={styles.profitValue}>₹{metrics.nvidiaCosts.toLocaleString()}</Text>
          </View>
          <View style={styles.profitRow}>
            <Text style={styles.profitLabel}>Net Profit</Text>
            <Text style={styles.profitValue}>₹{metrics.netProfit.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      {/* Viral Health */}
      <View style={styles.viralContainer}>
        <Text style={styles.sectionTitle}>🔄 VIRAL HEALTH</Text>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Viral Coefficient</Text>
          <Text style={[styles.metricValue, { color: getViralHealthColor(metrics.viralCoefficient) }]}>
            {metrics.viralCoefficient.toFixed(2)}
          </Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Referral Rate</Text>
          <Text style={styles.metricValue}>{(metrics.referralRate * 100).toFixed(1)}%</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Conversion Rate</Text>
          <Text style={styles.metricValue}>{(metrics.conversionRate * 100).toFixed(1)}%</Text>
        </View>
      </View>

      {/* User Growth */}
      <View style={styles.usersContainer}>
        <Text style={styles.sectionTitle}>👥 USER GROWTH</Text>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Total Users</Text>
          <Text style={styles.metricValue}>{metrics.totalUsers.toLocaleString()}</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Pro Users</Text>
          <Text style={styles.metricValue}>{metrics.proUsers.toLocaleString()}</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Active (30d)</Text>
          <Text style={styles.metricValue}>{metrics.activeUsers.toLocaleString()}</Text>
        </View>
      </View>

      {/* AI Performance */}
      <View style={styles.aiContainer}>
        <Text style={styles.sectionTitle}>🧠 AI PERFORMANCE</Text>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>NVIDIA Calls</Text>
          <Text style={styles.metricValue}>{metrics.nvidiaApiCalls.toLocaleString()}</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Avg Processing</Text>
          <Text style={styles.metricValue}>{metrics.avgProcessingTime.toFixed(0)}ms</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>AI Accuracy</Text>
          <Text style={styles.metricValue}>{metrics.aiAccuracy.toFixed(1)}%</Text>
        </View>
      </View>

      {/* System Health */}
      <View style={styles.systemContainer}>
        <Text style={styles.sectionTitle}>⚡ SYSTEM HEALTH</Text>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Uptime</Text>
          <Text style={styles.metricValue}>{metrics.uptime.toFixed(2)}%</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Error Rate</Text>
          <Text style={styles.metricValue}>{(metrics.errorRate * 100).toFixed(4)}%</Text>
        </View>
        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Response Time</Text>
          <Text style={styles.metricValue}>{metrics.responseTime.toFixed(0)}ms</Text>
        </View>
      </View>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 16
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333'
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFD700',
    letterSpacing: 2,
    marginBottom: 4
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    letterSpacing: 1
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 12,
    letterSpacing: 1
  },
  profitGapContainer: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)'
  },
  profitCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 16
  },
  profitPercentage: {
    fontSize: 32,
    fontWeight: '900',
    fontFamily: 'monospace'
  },
  profitLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
    letterSpacing: 1
  },
  profitDetails: {
    marginTop: 16
  },
  profitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  profitLabel: {
    fontSize: 14,
    color: '#ccc'
  },
  profitValue: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: 'bold',
    fontFamily: 'monospace'
  },
  viralContainer: {
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.3)'
  },
  usersContainer: {
    backgroundColor: 'rgba(255, 170, 0, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 170, 0, 0.3)'
  },
  aiContainer: {
    backgroundColor: 'rgba(255, 0, 136, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 136, 0.3)'
  },
  systemContainer: {
    backgroundColor: 'rgba(102, 102, 102, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(102, 102, 102, 0.3)'
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  metricLabel: {
    fontSize: 14,
    color: '#ccc'
  },
  metricValue: {
    fontSize: 14,
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: 'monospace'
  }
};

export default FounderDashboard;