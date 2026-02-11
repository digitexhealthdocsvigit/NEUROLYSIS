# 🚀 Neurolysis NVIDIA API Integration - Complete Setup Guide

## 📋 Prerequisites

1. **NVIDIA API Key** - Get from [build.nvidia.com](https://build.nvidia.com)
2. **Supabase Account** - Project: `duyvngaaxkcecngymosj`
3. **Node.js 18+** and **npm**

## 🔧 Step 1: Environment Setup

### Create `.env.local` file:
```bash
# Copy the example file
cp .env.example .env.local

# Add your keys:
echo "VITE_NVIDIA_API_KEY=nvapi-your-key-here" >> .env.local
echo "VITE_SUPABASE_URL=https://duyvngaaxkcecngymosj.supabase.co" >> .env.local
echo "VITE_SUPABASE_ANON_KEY=your-anon-key" >> .env.local
```

### Install Dependencies:
```bash
npm install @supabase/supabase-js
npm install axios
```

## 🗄️ Step 2: Database Setup

### Run the Supabase Schema:
1. Go to [Supabase Dashboard](https://app.supabase.com/project/duyvngaaxkcecngymosj)
2. Navigate to **SQL Editor**
3. Copy contents of `supabase-schema.sql`
4. Run the entire script

### Verify Setup:
```sql
-- Test query to verify tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

## 🔑 Step 3: Get Your API Keys

### NVIDIA API Key:
1. Visit [build.nvidia.com](https://build.nvidia.com)
2. Sign up / Login
3. Go to **API Keys** section
4. Create new key: `nvapi-xxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Supabase Keys:
1. Go to [Supabase Project Settings](https://app.supabase.com/project/duyvngaaxkcecngymosj/settings/api)
2. Copy **Project URL**: `https://duyvngaaxkcecngymosj.supabase.co`
3. Copy **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 🧪 Step 4: Test the Integration

### Option 1: Browser Console Test
```javascript
// Open browser console on your app
testCompleteIntegration()
```

### Option 2: Component Demo
1. Start your dev server: `npm run dev`
2. Navigate to your app
3. Scroll to **Neural AI Advice Demo** section
4. Test different tiers and scan types

### Option 3: Manual Test
```typescript
import { NvidiaServiceSecure } from '@/services/NvidiaServiceSecure';

const result = await NvidiaServiceSecure.generateNeuralAdvice(
  '00000000-0000-0000-0000-000000000001', // Pro user
  { symmetry: 82, harmony: 85, fluency: 88, nScore: 85 },
  { 
    scanType: 'outfit', 
    event: 'Wedding',
    userGoal: 'Look elegant',
    culturalContext: 'South Indian wedding'
  }
);

console.log('Advice:', result.advice);
console.log('Provider:', result.provider);
console.log('Cost: ₹', result.cost);
```

## 📊 Step 5: Verify Everything Works

### Check Database Records:
```sql
-- Check recent scans
SELECT * FROM scans ORDER BY created_at DESC LIMIT 5;

-- Check AI usage
SELECT * FROM ai_usage ORDER BY created_at DESC LIMIT 5;

-- Check user analytics
SELECT * FROM user_analytics;
```

### Expected Results:
- ✅ Pro users get NVIDIA Kimi K2.5 responses
- ✅ Free users get Groq fallback responses  
- ✅ All scans saved to database
- ✅ AI usage tracked with costs
- ✅ User tier authentication working

## 🚀 Step 6: Deploy to Production

### Deploy to Vercel:
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (will ask for environment variables)
vercel

# Set environment variables in Vercel dashboard:
# VITE_NVIDIA_API_KEY=nvapi-your-key
# VITE_SUPABASE_URL=https://duyvngaaxkcecngymosj.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Alternative: Netlify Deployment:
```bash
# Build your app
npm run build

# Deploy to Netlify (drag dist folder to netlify.com)
```

## 💰 Cost Analysis

### Monthly Projections (10K users):
```
Free Users (9,000): 
  - Scans: 27,000 (3 per user)
  - Cost: ₹0 (Groq free tier)
  - Revenue: ₹0

Pro Users (1,000):
  - Scans: 3,000 (3 per user) 
  - Cost: ₹60 (₹0.02 × 3,000)
  - Revenue: ₹29,000 (₹29 × 1,000)

Total:
  - Revenue: ₹29,000/month
  - AI Cost: ₹60/month
  - Net Profit: ₹28,940/month (99.8% margin!)
```

## 🔧 Troubleshooting

### Common Issues:

#### 1. "Unauthorized" Error
```bash
# Check your Supabase anon key
echo $VITE_SUPABASE_ANON_KEY

# Verify in Supabase dashboard: Settings > API
```

#### 2. NVIDIA API Not Working
```bash
# Test connection
curl -X POST "https://integrate.api.nvidia.com/v1/chat/completions" \
  -H "Authorization: Bearer YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"moonshotai/kimi-k2.5","messages":[{"role":"user","content":"test"}]}'
```

#### 3. Database Connection Issues
```sql
-- Test database connection
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM scans;
```

#### 4. MCP Server Configuration
```json
// Add to VS Code settings.json
{
  "mcp.servers.supabase": {
    "command": "npx",
    "args": ["@supabase/mcp-server", "--project-ref", "duyvngaaxkcecngymosj"],
    "env": {
      "SUPABASE_ACCESS_TOKEN": "your-access-token"
    }
  }
}
```

## 🎯 Next Steps

### Immediate (This Week):
1. ✅ Get NVIDIA API key
2. ✅ Set up Supabase database
3. ✅ Test integration locally
4. ✅ Deploy to production

### Short Term (Next 2 Weeks):
1. 🔄 Add user authentication
2. 🔄 Implement payment integration (Razorpay)
3. 🔄 Create mobile app version
4. 🔄 Add share card generation

### Long Term (Next Month):
1. 📈 Scale to 10K users
2. 📊 Add analytics dashboard
3. 🚀 Launch marketing campaign
4. 💼 Acquire enterprise clients

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Verify all API keys are correct
3. Test database connection
4. Review this setup guide

**Ready to launch your AI-powered neural beauty platform!** 🚀

---

*Built with ❤️ for Neurolysis - The Universal Standard of Visual Value*