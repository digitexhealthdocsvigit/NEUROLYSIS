/**
 * NEUROLYSIS COMPLETE INTEGRATION SYSTEM
 * Master orchestrator for all viral growth and marketing systems
 */

import { founderDashboard } from './FounderDashboard';
import { viralMetricsMonitor } from './ViralMetricsMonitor';
import { automatedMarketingBoost } from './AutomatedMarketingBoost';
import { ViralMarketingSystem } from '../marketing/ViralMarketingSystem';
import { supabase } from '../lib/supabase';

export interface IntegrationStatus {
  dashboard: boolean;
  viralMonitor: boolean;
  autoMarketing: boolean;
  marketingSystem: boolean;
  database: boolean;
  overall: boolean;
}

export interface SystemHealth {
  status: 'healthy' | 'warning' | 'critical';
  uptime: number;
  lastCheck: Date;
  components: {
    dashboard: { status: string; latency: number };
    viralMonitor: { status: string; lastUpdate: Date };
    autoMarketing: { status: string; activeRules: number };
    database: { status: string; connectionTime: number };
  };
}

/**
 * Complete Integration System - Master Orchestrator
 */
export class CompleteIntegration {
  private static instance: CompleteIntegration;
  private marketingSystem: ViralMarketingSystem;
  private isInitialized: boolean = false;
  private healthCheckInterval: NodeJS.Timeout | null = null;
  private systemStartTime: Date;
  private statusCallbacks: ((status: IntegrationStatus) => void)[] = [];

  private constructor() {
    this.marketingSystem = new ViralMarketingSystem();
    this.systemStartTime = new Date();
  }

  static getInstance(): CompleteIntegration {
    if (!this.instance) {
      this.instance = new CompleteIntegration();
    }
    return this.instance;
  }

  /**
   * Initialize all systems
   */
  async initialize(): Promise<IntegrationStatus> {
    if (this.isInitialized) {
      return this.getStatus();
    }

    console.log('🎯 NEUROLYSIS: Initializing complete integration system...');

    try {
      // Step 1: Initialize Founder Dashboard
      console.log('📊 Initializing Founder Dashboard...');
      founderDashboard.startMonitoring();
      
      // Step 2: Initialize Viral Metrics Monitor
      console.log('🚀 Initializing Viral Metrics Monitor...');
      viralMetricsMonitor.startMonitoring();
      
      // Step 3: Initialize Automated Marketing Boost
      console.log('🤖 Initializing Automated Marketing Boost...');
      automatedMarketingBoost.startAutomatedBoosts();
      
      // Step 4: Initialize Marketing System
      console.log('📈 Initializing Viral Marketing System...');
      await this.marketingSystem.initialize();
      
      // Step 5: Test database connection
      console.log('🗄️ Testing database connection...');
      await this.testDatabaseConnection();
      
      // Step 6: Start health monitoring
      console.log('🏥 Starting system health monitoring...');
      this.startHealthMonitoring();
      
      this.isInitialized = true;
      
      // Send initial system alert
      founderDashboard.addAlert({
        type: 'system_alert',
        title: '🎯 NEUROLYSIS SYSTEMS ONLINE',
        message: 'All viral growth and marketing systems initialized successfully',
        priority: 'high'
      });

      console.log('✅ NEUROLYSIS: Complete integration system initialized successfully!');
      
      return this.getStatus();

    } catch (error) {
      console.error('❌ NEUROLYSIS: Failed to initialize integration system:', error);
      
      founderDashboard.addAlert({
        type: 'system_alert',
        title: '❌ System Initialization Failed',
        message: `Error: ${error}`,
        priority: 'critical'
      });
      
      throw error;
    }
  }

  /**
   * Start complete system orchestration
   */
  async start(): Promise<void> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    console.log('🎯 NEUROLYSIS: Starting complete system orchestration...');

    // Start viral growth monitoring
    viralMetricsMonitor.startMonitoring();
    
    // Start automated marketing
    automatedMarketingBoost.startAutomatedBoosts();
    
    // Start founder dashboard
    founderDashboard.startMonitoring();
    
    // Generate initial reports
    await this.generateInitialReports();
    
    console.log('🚀 NEUROLYSIS: Complete system orchestration started!');
    
    founderDashboard.addAlert({
      type: 'system_alert',
      title: '🚀 NEUROLYSIS SYSTEMS FULLY OPERATIONAL',
      message: 'Viral growth engine, marketing automation, and profit monitoring active',
      priority: 'high'
    });
  }

  /**
   * Stop all systems
   */
  stop(): void {
    console.log('🛑 NEUROLYSIS: Stopping all systems...');
    
    // Stop monitoring systems
    viralMetricsMonitor.stopMonitoring();
    automatedMarketingBoost.stopAutomatedBoosts();
    founderDashboard.stopMonitoring();
    
    // Stop health monitoring
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
    }
    
    this.isInitialized = false;
    
    console.log('🛑 NEUROLYSIS: All systems stopped');
  }

  /**
   * Get system status
   */
  getStatus(): IntegrationStatus {
    return {
      dashboard: founderDashboard !== null,
      viralMonitor: viralMetricsMonitor !== null,
      autoMarketing: automatedMarketingBoost !== null,
      marketingSystem: this.marketingSystem !== null,
      database: this.testDatabaseConnection !== null,
      overall: this.isInitialized
    };
  }

  /**
   * Get comprehensive system health
   */
  async getSystemHealth(): Promise<SystemHealth> {
    const startTime = Date.now();
    
    try {
      // Test database connection
      const dbStart = Date.now();
      await supabase.from('users').select('id').limit(1);
      const dbConnectionTime = Date.now() - dbStart;
      
      // Get dashboard metrics
      const dashboardStart = Date.now();
      const metrics = founderDashboard.getMetrics();
      const dashboardLatency = Date.now() - dashboardStart;
      
      // Get viral metrics
      const viralMetrics = viralMetricsMonitor.getMetrics();
      
      // Get automation status
      const autoMarketingStatus = automatedMarketingBoost.getAnalytics();
      
      // Calculate overall status
      const components = {
        dashboard: {
          status: dashboardLatency < 1000 ? 'healthy' : 'warning',
          latency: dashboardLatency
        },
        viralMonitor: {
          status: viralMetrics.viralCoefficient >= 0 ? 'healthy' : 'warning',
          lastUpdate: viralMetrics.timestamp
        },
        autoMarketing: {
          status: autoMarketingStatus.activeCampaigns > 0 ? 'healthy' : 'warning',
          activeRules: autoMarketingStatus.automationRules.length
        },
        database: {
          status: dbConnectionTime < 2000 ? 'healthy' : 'warning',
          connectionTime: dbConnectionTime
        }
      };
      
      const criticalComponents = Object.values(components).filter(c => c.status === 'critical').length;
      const warningComponents = Object.values(components).filter(c => c.status === 'warning').length;
      
      let status: 'healthy' | 'warning' | 'critical';
      if (criticalComponents > 0) status = 'critical';
      else if (warningComponents > 0) status = 'warning';
      else status = 'healthy';
      
      const uptime = ((Date.now() - this.systemStartTime.getTime()) / (1000 * 60 * 60)); // hours
      
      return {
        status,
        uptime,
        lastCheck: new Date(),
        components
      };
      
    } catch (error) {
      console.error('Health check failed:', error);
      
      return {
        status: 'critical',
        uptime: 0,
        lastCheck: new Date(),
        components: {
          dashboard: { status: 'critical', latency: -1 },
          viralMonitor: { status: 'critical', lastUpdate: new Date() },
          autoMarketing: { status: 'critical', activeRules: 0 },
          database: { status: 'critical', connectionTime: -1 }
        }
      };
    }
  }

  /**
   * Test database connection
   */
  private async testDatabaseConnection(): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id')
        .limit(1);
      
      return !error;
    } catch (error) {
      console.error('Database connection test failed:', error);
      return false;
    }
  }

  /**
   * Start health monitoring
   */
  private startHealthMonitoring(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
    }
    
    this.healthCheckInterval = setInterval(async () => {
      const health = await this.getSystemHealth();
      
      if (health.status === 'critical') {
        founderDashboard.addAlert({
          type: 'system_alert',
          title: '🚨 CRITICAL: System Health Check Failed',
          message: 'One or more system components are not responding',
          priority: 'critical'
        });
      } else if (health.status === 'warning') {
        founderDashboard.addAlert({
          type: 'system_alert',
          title: '⚠️ WARNING: System Performance Degraded',
          message: 'Some system components showing performance issues',
          priority: 'medium'
        });
      }
      
      // Update dashboard with health metrics
      founderDashboard.addAlert({
        type: 'system_alert',
        title: '🏥 System Health Check',
        message: `Status: ${health.status.toUpperCase()}, Uptime: ${health.uptime.toFixed(1)}h`,
        priority: 'low'
      });
      
    }, 300000); // Check every 5 minutes
  }

  /**
   * Generate initial system reports
   */
  private async generateInitialReports(): Promise<void> {
    console.log('📊 Generating initial system reports...');
    
    // Generate viral metrics report
    const viralReport = viralMetricsMonitor.generateViralReport();
    console.log(viralReport);
    
    // Generate marketing automation report
    const marketingReport = automatedMarketingBoost.generateAutomationReport();
    console.log(marketingReport);
    
    // Generate founder dashboard summary
    const dashboardSummary = founderDashboard.getDashboardSummary();
    console.log('📊 Dashboard Summary:', dashboardSummary.title);
    
    // Save reports to database
    try {
      await supabase.from('system_reports').insert([
        {
          type: 'viral_metrics',
          content: viralReport,
          timestamp: new Date()
        },
        {
          type: 'marketing_automation',
          content: marketingReport,
          timestamp: new Date()
        }
      ]);
      
      console.log('📊 Initial reports saved to database');
    } catch (error) {
      console.error('Error saving reports:', error);
    }
  }

  /**
   * Subscribe to status updates
   */
  subscribe(callback: (status: IntegrationStatus) => void): () => void {
    this.statusCallbacks.push(callback);
    return () => {
      const index = this.statusCallbacks.indexOf(callback);
      if (index > -1) {
        this.statusCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Notify status callbacks
   */
  private notifyStatus(status: IntegrationStatus): void {
    this.statusCallbacks.forEach(callback => {
      try {
        callback(status);
      } catch (error) {
        console.error('Error notifying status callback:', error);
      }
    });
  }

  /**
   * Get system statistics
   */
  getSystemStats(): {
    totalUsers: number;
    totalRevenue: number;
    viralCoefficient: number;
    activeCampaigns: number;
    systemUptime: number;
    lastViralReport: string;
    lastMarketingReport: string;
  } {
    const metrics = founderDashboard.getMetrics();
    const viralMetrics = viralMetricsMonitor.getMetrics();
    const marketingStats = automatedMarketingBoost.getAnalytics();
    const uptime = ((Date.now() - this.systemStartTime.getTime()) / (1000 * 60 * 60));
    
    return {
      totalUsers: metrics.totalUsers,
      totalRevenue: metrics.totalRevenue,
      viralCoefficient: viralMetrics.viralCoefficient,
      activeCampaigns: marketingStats.activeCampaigns,
      systemUptime: uptime,
      lastViralReport: viralMetricsMonitor.generateViralReport(),
      lastMarketingReport: automatedMarketingBoost.generateAutomationReport()
    };
  }
}

// Export singleton instance
export const completeIntegration = CompleteIntegration.getInstance();