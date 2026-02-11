#!/bin/bash

# Supabase Setup Script for Neurolysis Project
# This script helps you properly configure Supabase for your project

echo "🚀 Setting up Supabase for Neurolysis..."

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "📦 Installing Supabase CLI..."
    npm install -g supabase
fi

# Login to Supabase (if not already logged in)
echo "🔐 Please login to Supabase..."
supabase login

# Initialize Supabase in your project (if not already initialized)
if [ ! -f "supabase/config.toml" ]; then
    echo "🏗️  Initializing Supabase project..."
    supabase init
fi

# Link to your existing project
echo "🔗 Linking to project: duyvngaaxkcecngymosj"
supabase link --project-ref duyvngaaxkcecngymosj

# Create environment file with proper Supabase configuration
cat > .env.local << EOF
# Supabase Configuration
VITE_SUPABASE_URL=https://duyvngaaxkcecngymosj.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_ACCESS_TOKEN=your-access-token-here
SUPABASE_PROJECT_REF=duyvngaaxkcecngymosj

# NVIDIA API (for AI features)
VITE_NVIDIA_API_KEY=nvapi-your-key-here

# Database Schema will be created automatically
EOF

echo "✅ Supabase configuration created!"
echo ""
echo "📋 Next Steps:"
echo "1. Get your Supabase anon key from: https://app.supabase.com/project/duyvngaaxkcecngymosj/settings/api"
echo "2. Get your access token from: https://app.supabase.com/account/access-tokens"
echo "3. Update .env.local with your actual keys"
echo "4. Run: npm install @supabase/supabase-js"
echo "5. Start your development server: npm run dev"
echo ""
echo "🔧 For MCP Server setup:"
echo "Add this to your VS Code settings.json:"
echo '  "mcp.servers.supabase": {'
echo '    "command": "npx",'
echo '    "args": ["@supabase/mcp-server", "--project-ref", "duyvngaaxkcecngymosj"],'
echo '    "env": {'
echo '      "SUPABASE_ACCESS_TOKEN": "your-access-token-here"'
echo '    }'
echo '  }'