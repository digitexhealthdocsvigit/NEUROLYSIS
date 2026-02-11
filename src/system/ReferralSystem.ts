/**
 * NEUROLYSIS REFERRAL SYSTEM
 * Golden Ticket invites with exclusive unlocks and viral growth mechanics
 */

import { supabase } from '../lib/supabase';
import { sendReferralInvite, sendAchievementUnlock } from '../marketing/BetaInviteTemplates';

export interface ReferralUser {
  id: string;
  email: string;
  name: string;
  nScore: number;
  tier: 'free' | 'pro' | 'enterprise';
  referralCode: string;
  referralsMade: number;
  goldenTickets: number;
  unlockedFrames: string[];
}

export interface ReferralReward {
  type: 'golden_frame' | 'pro_access' | 'enterprise_access' | 'nividia_credits';
  name: string;
  description: string;
  unlockCondition: (user: ReferralUser) => boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

/**
 * Golden Frame Collection - Exclusive UI themes
 */
export const GOLDEN_FRAMES: Record<string, ReferralReward> = {
  'neural_observer': {
    type: 'golden_frame',
    name: 'Neural Observer',
    description: 'Holographic interface with neural network visualization',
    unlockCondition: (user) => user.referralsMade >= 1,
    rarity: 'common'
  },
  'quantum_analyst': {
    type: 'golden_frame',
    name: 'Quantum Analyst',
    description: 'Quantum particle effects with probability wave animations',
    unlockCondition: (user) => user.referralsMade >= 3,
    rarity: 'rare'
  },
  'symmetry_master': {
    type: 'golden_frame',
    name: 'Symmetry Master',
    description: 'Golden ratio overlays with Fibonacci spiral effects',
    unlockCondition: (user) => user.nScore >= 90,
    rarity: 'epic'
  },
  'neural_sovereign': {
    type: 'golden_frame',
    name: 'Neural Sovereign',
    description: 'Platinum interface with crown jewel animations',
    unlockCondition: (user) => user.referralsMade >= 10 && user.nScore >= 95,
    rarity: 'legendary'
  },
  'algorithm_breaker': {
    type: 'golden_frame',
    name: 'Algorithm Breaker',
    description: 'Matrix-style code rain with neural computation visualization',
    unlockCondition: (user) => user.nScore >= 98,
    rarity: 'legendary'
  }
};

/**
 * Referral System Manager
 */
export class ReferralSystem {
  private static instance: ReferralSystem;
  private currentUser: ReferralUser | null = null;

  static async getInstance(): Promise<ReferralSystem> {
    if (!this.instance) {
      this.instance = new ReferralSystem();
      await this.instance.initialize();
    }
    return this.instance;
  }

  private async initialize() {
    // Load current user data
    await this.loadCurrentUser();
  }

  /**
   * Generate unique referral code
   */
  private generateReferralCode(): string {
    return 'NEURO' + Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  /**
   * Create new referral link
   */
  async createReferralLink(): Promise<string> {
    if (!this.currentUser) {
      throw new Error('User not authenticated');
    }

    const code = this.generateReferralCode();
    
    try {
      // Save referral code to database
      const { data, error } = await supabase
        .from('referral_codes')
        .insert({
          user_id: this.currentUser.id,
          code: code,
          created_at: new Date().toISOString(),
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
        })
        .select()
        .single();

      if (error) throw error;

      return `https://neurolysis.ai/join/${code}`;
    } catch (error) {
      console.error('Failed to create referral link:', error);
      throw error;
    }
  }

  /**
   * Process referral signup
   */
  async processReferralSignup(referralCode: string, newUserData: any): Promise<void> {
    try {
      // Validate referral code
      const { data: codeData, error: codeError } = await supabase
        .from('referral_codes')
        .select('user_id, code, expires_at')
        .eq('code', referralCode)
        .single();

      if (codeError || !codeData) {
        throw new Error('Invalid referral code');
      }

      // Check if code is expired
      if (new Date(codeData.expires_at) < new Date()) {
        throw new Error('Referral code expired');
      }

      // Create referral relationship
      const { error: referralError } = await supabase
        .from('referrals')
        .insert({
          referrer_id: codeData.user_id,
          referred_email: newUserData.email,
          referred_name: newUserData.name,
          status: 'completed',
          created_at: new Date().toISOString()
        });

      if (referralError) throw referralError;

      // Update referrer's stats
      await this.updateReferrerStats(codeData.user_id);

      // Check for unlocks
      await this.checkReferralUnlocks(codeData.user_id);

      // Send welcome email to referred user
      await this.sendWelcomeToReferred(newUserData, codeData.user_id);

      console.log('✅ Referral processed successfully');
    } catch (error) {
      console.error('Referral processing failed:', error);
      throw error;
    }
  }

  /**
   * Update referrer statistics
   */
  private async updateReferrerStats(referrerId: string): Promise<void> {
    try {
      // Get current referral count
      const { count, error } = await supabase
        .from('referrals')
        .select('*', { count: 'exact', head: true })
        .eq('referrer_id', referrerId)
        .eq('status', 'completed');

      if (error) throw error;

      // Update user stats
      const { error: updateError } = await supabase
        .from('users')
        .update({ referrals_made: count })
        .eq('id', referrerId);

      if (updateError) throw updateError;

      // Update local user data
      if (this.currentUser && this.currentUser.id === referrerId) {
        this.currentUser.referralsMade = count || 0;
      }
    } catch (error) {
      console.error('Failed to update referrer stats:', error);
      throw error;
    }
  }

  /**
   * Check for referral unlocks
   */
  private async checkReferralUnlocks(userId: string): Promise<string[]> {
    try {
      // Get current user data
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (userError || !userData) {
        throw new Error('User not found');
      }

      const unlockedFrames: string[] = [];

      // Check each frame for unlock conditions
      Object.entries(GOLDEN_FRAMES).forEach(([frameId, frame]) => {
        if (frame.unlockCondition(userData) && !userData.unlocked_frames?.includes(frameId)) {
          unlockedFrames.push(frameId);
        }
      });

      // Update unlocked frames
      if (unlockedFrames.length > 0) {
        const newUnlockedFrames = [...(userData.unlocked_frames || []), ...unlockedFrames];
        
        const { error: updateError } = await supabase
          .from('users')
          .update({ unlocked_frames: newUnlockedFrames })
          .eq('id', userId);

        if (updateError) throw updateError;

        // Send achievement unlock emails
        for (const frameId of unlockedFrames) {
          await this.sendFrameUnlockNotification(userId, frameId);
        }
      }

      return unlockedFrames;
    } catch (error) {
      console.error('Failed to check referral unlocks:', error);
      throw error;
    }
  }

  /**
   * Send frame unlock notification
   */
  private async sendFrameUnlockNotification(userId: string, frameId: string): Promise<void> {
    try {
      const frame = GOLDEN_FRAMES[frameId];
      
      // Get user email
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('email, name')
        .eq('id', userId)
        .single();

      if (userError || !userData) {
        throw new Error('User not found');
      }

      // Send achievement unlock email
      await sendAchievementUnlock({
        name: userData.name,
        email: userData.email,
        achievement: frame.name,
        description: frame.description,
        rarity: frame.rarity
      });

      console.log(`🏆 Frame unlocked: ${frame.name} for ${userData.email}`);
    } catch (error) {
      console.error('Failed to send frame unlock notification:', error);
    }
  }

  /**
   * Get user's referral statistics
   */
  async getReferralStats(): Promise<{
    totalReferrals: number;
    successfulReferrals: number;
    goldenTickets: number;
    unlockedFrames: string[];
    referralCode: string;
    referralLink: string;
  }> {
    if (!this.currentUser) {
      throw new Error('User not authenticated');
    }

    try {
      // Get referral stats
      const { data: referrals, error: referralsError } = await supabase
        .from('referrals')
        .select('*')
        .eq('referrer_id', this.currentUser.id);

      if (referralsError) throw referralsError;

      const successfulReferrals = referrals?.filter(r => r.status === 'completed').length || 0;

      return {
        totalReferrals: referrals?.length || 0,
        successfulReferrals,
        goldenTickets: this.currentUser.goldenTickets || 0,
        unlockedFrames: this.currentUser.unlockedFrames || [],
        referralCode: this.currentUser.referralCode || '',
        referralLink: `https://neurolysis.ai/join/${this.currentUser.referralCode}`
      };
    } catch (error) {
      console.error('Failed to get referral stats:', error);
      throw error;
    }
  }

  /**
   * Generate golden tickets for high-performing users
   */
  async generateGoldenTickets(userId: string, count: number): Promise<void> {
    try {
      const { error } = await supabase
        .from('users')
        .update({
          golden_tickets: supabase.sql`golden_tickets + ${count}`
        })
        .eq('id', userId);

      if (error) throw error;

      console.log(`🎫 Generated ${count} golden tickets for user ${userId}`);
    } catch (error) {
      console.error('Failed to generate golden tickets:', error);
      throw error;
    }
  }

  /**
   * Load current user data
   */
  private async loadCurrentUser(): Promise<void> {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) {
        this.currentUser = null;
        return;
      }

      // Get user profile data
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) {
        console.error('Failed to load user profile:', profileError);
        return;
      }

      this.currentUser = {
        id: user.id,
        email: user.email || '',
        name: profile.name || '',
        nScore: profile.n_score || 0,
        tier: profile.tier || 'free',
        referralCode: profile.referral_code || '',
        referralsMade: profile.referrals_made || 0,
        goldenTickets: profile.golden_tickets || 0,
        unlockedFrames: profile.unlocked_frames || []
      };
    } catch (error) {
      console.error('Failed to load current user:', error);
      this.currentUser = null;
    }
  }

  /**
   * Send welcome email to referred user
   */
  private async sendWelcomeToReferred(referredUser: any, referrerId: string): Promise<void> {
    try {
      // Get referrer info
      const { data: referrerData, error: referrerError } = await supabase
        .from('users')
        .select('name, email, n_score')
        .eq('id', referrerId)
        .single();

      if (referrerError || !referrerData) {
        throw new Error('Referrer not found');
      }

      await sendReferralInvite({
        name: referrerData.name,
        email: referrerData.email,
        nScore: referrerData.n_score
      }, referredUser);

    } catch (error) {
      console.error('Failed to send welcome to referred user:', error);
    }
  }
}

/**
 * Get frame display data for UI rendering
 */
export const getFrameDisplayData = (frameKey: string, isUnlocked: boolean = false) => {
  const frame = GOLDEN_FRAMES[frameKey];
  if (!frame) return null;

  const getRarityColor = () => {
    switch (frame.rarity) {
      case 'common': return '#9CA3AF';
      case 'rare': return '#3B82F6';
      case 'epic': return '#A855F7';
      case 'legendary': return '#F59E0B';
      default: return '#9CA3AF';
    }
  };

  const getFrameStyle = () => {
    switch (frame.rarity) {
      case 'common': return { backgroundColor: '#374151', borderColor: '#9CA3AF' };
      case 'rare': return { backgroundColor: '#1E3A8A', borderColor: '#3B82F6' };
      case 'epic': return { backgroundColor: '#581C87', borderColor: '#A855F7' };
      case 'legendary': return { backgroundColor: '#92400E', borderColor: '#F59E0B' };
      default: return { backgroundColor: '#374151', borderColor: '#9CA3AF' };
    }
  };

  return {
    frame,
    rarityColor: getRarityColor(),
    frameStyle: getFrameStyle(),
    isUnlocked
  };
};

// Frame display helper functions for UI components
export const getFrameRarityColor = (rarity: string): string => {
  switch (rarity) {
    case 'common': return '#9CA3AF';
    case 'rare': return '#3B82F6';
    case 'epic': return '#A855F7';
    case 'legendary': return '#F59E0B';
    default: return '#9CA3AF';
  }
};

export const getFrameStyle = (rarity: string) => {
  switch (rarity) {
    case 'common': return { backgroundColor: '#374151', borderColor: '#9CA3AF' };
    case 'rare': return { backgroundColor: '#1E3A8A', borderColor: '#3B82F6' };
    case 'epic': return { backgroundColor: '#581C87', borderColor: '#A855F7' };
    case 'legendary': return { backgroundColor: '#92400E', borderColor: '#F59E0B' };
    default: return { backgroundColor: '#374151', borderColor: '#9CA3AF' };
  }
};

export default ReferralSystem;