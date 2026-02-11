# TRAE.AI PROMPT: RevenueCat + Razorpay Hybrid Payment System
# Copy this entire prompt into Trae.ai for execution

"""
🚀 TRAE.AI: Implement RevenueCat + Razorpay Hybrid Payment System for Neurolysis

PRIORITY: Create the complete payment infrastructure for the ₹29 "Event Pass" and enterprise subscriptions.

## REQUIREMENTS:

### 1. RevenueCat Integration (International)
- Set up RevenueCat SDK for iOS/Android
- Configure ₹29 "Event Pass" product
- Configure ₹299/month "Pro Subscription" 
- Configure ₹15,000 "Enterprise Audit" product
- Implement paywall UI with "Gold & Obsidian" theme

### 2. Razorpay Integration (India UPI)
- Set up Razorpay SDK for UPI payments
- Create fallback when RevenueCat fails
- Implement ₹29 UPI payment flow
- Add UPI intent handling

### 3. Hybrid Logic
```javascript
// Payment routing logic
if (userCountry === 'IN' && paymentAmount <= 1000) {
  // Use Razorpay for small amounts in India
  return razorpayPayment();
} else {
  // Use RevenueCat for international/large amounts
  return revenueCatPayment();
}
```

### 4. User Tier Management
- Free → Pro upgrade flow
- Pro → Enterprise upgrade flow
- Automatic tier detection
- Usage limits enforcement

### 5. Analytics & Tracking
- Revenue tracking per user
- Payment success/failure rates
- AI usage cost tracking
- LTV calculation

## IMPLEMENTATION STEPS:

### Step 1: Install Dependencies
```bash
npm install react-native-purchases@latest
npm install razorpay@latest
npm install @react-native-async-storage/async-storage
npm install react-native-device-info
```

### Step 2: Create Payment Service
Create `src/services/PaymentService.ts`:

```typescript
import Purchases from 'react-native-purchases';
import Razorpay from 'razorpay';
import { getUserCountry } from './DeviceService';

export class PaymentService {
  private static readonly REVENUECAT_API_KEY = 'your-revenuecat-key';
  private static readonly RAZORPAY_KEY_ID = 'your-razorpay-key-id';
  private static readonly RAZORPAY_KEY_SECRET = 'your-razorpay-secret';

  static async initialize() {
    // Configure RevenueCat
    Purchases.configure({
      apiKey: this.REVENUECAT_API_KEY,
      appUserID: null, // Let RevenueCat generate
    });

    // Configure Razorpay
    this.razorpay = new Razorpay({
      key_id: this.RAZORPAY_KEY_ID,
      key_secret: this.RAZORPAY_KEY_SECRET,
    });
  }

  static async purchaseEventPass(): Promise<boolean> {
    try {
      const country = await getUserCountry();
      
      if (country === 'IN') {
        // Use Razorpay for India
        return await this.purchaseViaRazorpay(2900, 'INR'); // ₹29
      } else {
        // Use RevenueCat for international
        return await this.purchaseViaRevenueCat('event_pass_29');
      }
    } catch (error) {
      console.error('Event pass purchase failed:', error);
      return false;
    }
  }

  static async purchaseProSubscription(): Promise<boolean> {
    try {
      const country = await getUserCountry();
      
      if (country === 'IN') {
        return await this.purchaseViaRazorpay(29900, 'INR'); // ₹299/month
      } else {
        return await this.purchaseViaRevenueCat('pro_monthly_299');
      }
    } catch (error) {
      console.error('Pro subscription failed:', error);
      return false;
    }
  }

  static async purchaseEnterpriseAudit(): Promise<boolean> {
    try {
      const country = await getUserCountry();
      
      if (country === 'IN') {
        return await this.purchaseViaRazorpay(1500000, 'INR'); // ₹15,000
      } else {
        return await this.purchaseViaRevenueCat('enterprise_audit_15000');
      }
    } catch (error) {
      console.error('Enterprise audit failed:', error);
      return false;
    }
  }

  private static async purchaseViaRazorpay(amount: number, currency: string): Promise<boolean> {
    return new Promise((resolve) => {
      const options = {
        description: 'Neurolysis AI Analysis',
        image: 'https://neurolysis.ai/logo.png',
        currency: currency,
        key: this.RAZORPAY_KEY_ID,
        amount: amount,
        name: 'Neurolysis',
        prefill: {
          email: 'user@example.com',
          contact: '9999999999',
          name: 'User Name'
        },
        theme: { color: '#FFD700' } // Gold theme
      };

      Razorpay.open(options, {
        success: (response: any) => {
          console.log('Razorpay success:', response);
          this.updateUserTier('pro');
          resolve(true);
        },
        error: (error: any) => {
          console.error('Razorpay error:', error);
          resolve(false);
        }
      });
    });
  }

  private static async purchaseViaRevenueCat(productId: string): Promise<boolean> {
    try {
      const offerings = await Purchases.getOfferings();
      const product = offerings.current?.availablePackages.find(p => p.identifier === productId);
      
      if (!product) {
        throw new Error(`Product ${productId} not found`);
      }

      const { customerInfo } = await Purchases.purchasePackage(product);
      
      // Update user tier based on entitlement
      if (customerInfo.entitlements.active['pro_features']) {
        await this.updateUserTier('pro');
      } else if (customerInfo.entitlements.active['enterprise_features']) {
        await this.updateUserTier('enterprise');
      }

      return true;
    } catch (error) {
      console.error('RevenueCat purchase error:', error);
      
      // Fallback to Razorpay if RevenueCat fails
      if (await getUserCountry() === 'IN') {
        console.log('Falling back to Razorpay...');
        const amount = this.getRazorpayAmount(productId);
        return await this.purchaseViaRazorpay(amount.amount, amount.currency);
      }
      
      return false;
    }
  }

  private static getRazorpayAmount(productId: string): { amount: number; currency: string } {
    const amounts = {
      'event_pass_29': { amount: 2900, currency: 'INR' },
      'pro_monthly_299': { amount: 29900, currency: 'INR' },
      'enterprise_audit_15000': { amount: 1500000, currency: 'INR' }
    };
    return amounts[productId] || { amount: 2900, currency: 'INR' };
  }

  private static async updateUserTier(tier: 'free' | 'pro' | 'enterprise') {
    // Update user tier in Supabase
    const { error } = await supabase
      .from('users')
      .update({ tier })
      .eq('id', getCurrentUserId());

    if (error) {
      console.error('Failed to update user tier:', error);
    } else {
      console.log(`User tier updated to: ${tier}`);
    }
  }
}
```

### Step 3: Create Payment UI Components
Create `src/components/PaymentWall.tsx`:

```typescript
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { PaymentService } from '../services/PaymentService';
import { Brain, Crown, Zap, Sparkles } from 'lucide-react-native';

interface PaymentWallProps {
  onPurchaseComplete: (tier: 'pro' | 'enterprise') => void;
  currentTier: 'free' | 'pro' | 'enterprise';
}

export const PaymentWall: React.FC<PaymentWallProps> = ({ 
  onPurchaseComplete, 
  currentTier 
}) => {
  const [loading, setLoading] = useState(false);
  const [country, setCountry] = useState<string>('');

  useEffect(() => {
    // Detect user country
    getUserCountry().then(setCountry);
    PaymentService.initialize();
  }, []);

  const handlePurchase = async (type: 'event' | 'pro' | 'enterprise') => {
    setLoading(true);
    
    let success = false;
    
    switch (type) {
      case 'event':
        success = await PaymentService.purchaseEventPass();
        break;
      case 'pro':
        success = await PaymentService.purchaseProSubscription();
        break;
      case 'enterprise':
        success = await PaymentService.purchaseEnterpriseAudit();
        break;
    }

    setLoading(false);
    
    if (success) {
      onPurchaseComplete(type === 'event' ? 'pro' : type);
    }
  };

  if (currentTier !== 'free') {
    return null; // Don't show payment wall to existing subscribers
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Brain size={32} color="#FFD700" />
        <Text style={styles.title}>Unlock Premium AI</Text>
        <Text style={styles.subtitle}>Advanced neural analysis with thinking mode</Text>
      </View>

      <View style={styles.optionsContainer}>
        {/* Event Pass */}
        <TouchableOpacity 
          style={styles.optionCard} 
          onPress={() => handlePurchase('event')}
          disabled={loading}
        >
          <View style={styles.optionHeader}>
            <Zap size={24} color="#FFD700" />
            <Text style={styles.optionTitle}>Event Pass</Text>
            <Text style={styles.optionPrice}>
              ₹29{country === 'IN' ? ' (UPI)' : ''}
            </Text>
          </View>
          <Text style={styles.optionDescription}>
            • Advanced N-Score analysis{'\n'}
            • NVIDIA Kimi K2.5 AI{'\n'}
            • Thinking mode reasoning{'\n'}
            • Cultural context awareness
          </Text>
          {loading && (
            <ActivityIndicator color="#FFD700" style={styles.loader} />
          )}
        </TouchableOpacity>

        {/* Pro Subscription */}
        <TouchableOpacity 
          style={[styles.optionCard, styles.proCard]} 
          onPress={() => handlePurchase('pro')}
          disabled={loading}
        >
          <View style={styles.optionHeader}>
            <Crown size={24} color="#FFD700" />
            <Text style={styles.optionTitle}>Pro Monthly</Text>
            <Text style={styles.optionPrice}>
              ₹299{country === 'IN' ? ' (UPI)' : ''}/mo
            </Text>
          </View>
          <Text style={styles.optionDescription}>
            • Unlimited scans{'\n'}
            • All premium features{'\n'}
            • Priority support{'\n'}
            • Advanced analytics
          </Text>
          {loading && (
            <ActivityIndicator color="#FFD700" style={styles.loader} />
          )}
        </TouchableOpacity>

        {/* Enterprise */}
        <TouchableOpacity 
          style={[styles.optionCard, styles.enterpriseCard]} 
          onPress={() => handlePurchase('enterprise')}
          disabled={loading}
        >
          <View style={styles.optionHeader}>
            <Sparkles size={24} color="#FFD700" />
            <Text style={styles.optionTitle}>Enterprise Audit</Text>
            <Text style={styles.optionPrice}>
              ₹15,000{country === 'IN' ? ' (UPI)' : ''}
            </Text>
          </View>
          <Text style={styles.optionDescription}>
            • Full brand analysis{'\n'}
            • Exposed AI reasoning{'\n'}
            • Custom solutions{'\n'}
            • White-label options
          </Text>
          {loading && (
            <ActivityIndicator color="#FFD700" style={styles.loader} />
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        {country === 'IN' ? '💳 Secure UPI payments' : '🔒 Secure international payments'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginTop: 5,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 15,
  },
  optionCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  proCard: {
    borderColor: '#FFD700',
    backgroundColor: '#1a1a00',
  },
  enterpriseCard: {
    borderColor: '#FFD700',
    backgroundColor: '#1a0033',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
    marginLeft: 10,
    flex: 1,
  },
  optionPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  optionDescription: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  loader: {
    marginTop: 10,
  },
  footer: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
    fontSize: 12,
  },
});
```

### Step 4: Create RevenueCat Product Configuration
Create `src/config/revenuecat.ts`:

```typescript
export const REVENUECAT_PRODUCTS = {
  // Indian Market (₹ pricing)
  EVENT_PASS_INR: {
    identifier: 'event_pass_29',
    price: 29,
    currency: 'INR',
    description: 'One-time event analysis pass',
  },
  PRO_MONTHLY_INR: {
    identifier: 'pro_monthly_299', 
    price: 299,
    currency: 'INR',
    description: 'Monthly pro subscription',
  },
  ENTERPRISE_AUDIT_INR: {
    identifier: 'enterprise_audit_15000',
    price: 15000,
    currency: 'INR', 
    description: 'Enterprise brand audit',
  },
  
  // International Market ($ pricing)
  EVENT_PASS_USD: {
    identifier: 'event_pass_0.99',
    price: 0.99,
    currency: 'USD',
    description: 'One-time event analysis pass',
  },
  PRO_MONTHLY_USD: {
    identifier: 'pro_monthly_4.99',
    price: 4.99,
    currency: 'USD',
    description: 'Monthly pro subscription',
  },
  ENTERPRISE_AUDIT_USD: {
    identifier: 'enterprise_audit_199',
    price: 199,
    currency: 'USD',
    description: 'Enterprise brand audit',
  },
};

export const ENTITLEMENTS = {
  FREE_FEATURES: [
    'Basic N-Score calculation',
    'Simple improvement suggestions',
    'Groq AI responses',
    '5 scans per month',
  ],
  PRO_FEATURES: [
    'Advanced N-Score analysis',
    'NVIDIA Kimi K2.5 AI',
    'Thinking mode reasoning',
    'Cultural context awareness',
    'Unlimited scans',
    'Priority support',
  ],
  ENTERPRISE_FEATURES: [
    'Everything in Pro',
    'Exposed AI reasoning process',
    'Custom brand analysis',
    'Bulk processing',
    'White-label solutions',
    'Dedicated support',
  ],
};
```

### Step 5: Create Analytics Tracking
Create `src/services/PaymentAnalytics.ts`:

```typescript
import { supabase } from '../lib/supabase';

export class PaymentAnalytics {
  static async trackPurchase(
    userId: string,
    productId: string,
    amount: number,
    currency: string,
    provider: 'razorpay' | 'revenuecat',
    success: boolean
  ) {
    try {
      await supabase.from('payments').insert({
        user_id: userId,
        product_id: productId,
        amount,
        currency,
        provider,
        status: success ? 'completed' : 'failed',
        created_at: new Date().toISOString(),
      });

      // Update user revenue metrics
      if (success) {
        await this.updateUserRevenue(userId, amount);
      }
    } catch (error) {
      console.error('Payment tracking error:', error);
    }
  }

  static async getRevenueMetrics() {
    try {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .eq('status', 'completed')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      if (error) throw error;

      const totalRevenue = data.reduce((sum, payment) => sum + payment.amount, 0);
      const razorpayRevenue = data.filter(p => p.provider === 'razorpay').reduce((sum, p) => sum + p.amount, 0);
      const revenuecatRevenue = data.filter(p => p.provider === 'revenuecat').reduce((sum, p) => sum + p.amount, 0);

      return {
        totalRevenue,
        razorpayRevenue,
        revenuecatRevenue,
        totalTransactions: data.length,
        avgTransactionValue: totalRevenue / data.length,
      };
    } catch (error) {
      console.error('Revenue metrics error:', error);
      return null;
    }
  }
}
```

## TESTING INSTRUCTIONS:

### 1. Test Razorpay Integration
```bash
# Use Razorpay test keys
RAZORPAY_KEY_ID: rzp_test_xxxxxxxx
RAZORPAY_KEY_SECRET: xxxxxxxxxxxxxxxx

# Test UPI payment
Use UPI ID: success@razorpay
```

### 2. Test RevenueCat Integration
```bash
# Use RevenueCat sandbox mode
# Test with sandbox users
# Verify entitlements are granted
```

### 3. Test Hybrid Logic
```bash
# Mock different countries
# Verify routing works correctly
# Test fallback scenarios
```

## DEPLOYMENT CHECKLIST:

- [ ] RevenueCat products configured in dashboard
- [ ] Razorpay webhooks set up
- [ ] Production API keys configured
- [ ] Analytics tracking verified
- [ ] User tier management tested
- [ ] Payment success/failure flows tested

""" 

## 🎯 EXECUTION INSTRUCTIONS:

1. **Copy this entire prompt into Trae.ai**
2. **Execute the payment system implementation**
3. **Test with sandbox environments**
4. **Configure production keys**

This will complete your payment infrastructure for the ₹29 Event Pass and enterprise subscriptions! 🚀