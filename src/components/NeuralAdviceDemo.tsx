import { useState } from 'react';
import { Brain, Zap, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AIRouter } from '@/services/AIRouter';

interface NeuralAdviceDemoProps {
  className?: string;
}

export function NeuralAdviceDemo({ className }: NeuralAdviceDemoProps) {
  const [advice, setAdvice] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [userTier, setUserTier] = useState<'free' | 'pro' | 'enterprise'>('pro');
  const [scanType, setScanType] = useState<'face' | 'outfit' | 'product' | 'environment'>('outfit');
  const [thinking, setThinking] = useState<string>('');

  const sampleAnalyses = {
    outfit: {
      symmetry: 78,
      harmony: 82,
      fluency: 85,
      nScore: 82
    },
    face: {
      symmetry: 85,
      harmony: 88,
      fluency: 90,
      nScore: 88
    },
    product: {
      symmetry: 72,
      harmony: 68,
      fluency: 75,
      nScore: 72
    },
    environment: {
      symmetry: 80,
      harmony: 85,
      fluency: 82,
      nScore: 82
    }
  };

  const generateAdvice = async () => {
    setIsLoading(true);
    setAdvice('');
    setThinking('');

    try {
      const imageAnalysis = sampleAnalyses[scanType];
      const context = {
        scanType,
        event: 'Wedding Reception',
        userGoal: 'Look commanding and elegant',
        culturalContext: 'South Indian wedding'
      };

      console.log(`🎯 Testing ${userTier} tier with ${scanType} scan...`);
      
      const result = await AIRouter.getAdvice(imageAnalysis, context, userTier);
      
      setAdvice(result);
      
      // Simulate thinking mode for demo
      if (userTier === 'pro' || userTier === 'enterprise') {
        setThinking('🧠 Analyzing visual harmony through mOFC reward pathways...');
        setTimeout(() => {
          setThinking('🎯 Identifying optimization opportunities...');
        }, 1000);
        setTimeout(() => {
          setThinking('✨ Generating personalized recommendations...');
        }, 2000);
        setTimeout(() => {
          setThinking('');
        }, 3000);
      }

    } catch (error) {
      console.error('❌ Failed to generate advice:', error);
      setAdvice('Sorry, AI service is temporarily unavailable. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'free': return 'bg-gray-500';
      case 'pro': return 'bg-yellow-500';
      case 'enterprise': return 'bg-purple-500';
      default: return 'bg-blue-500';
    }
  };

  const getTierFeatures = AIRouter.getTierFeatures(userTier);

  return (
    <Card className={`bg-gradient-to-br from-gray-900 to-black border-yellow-500/30 ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-white">
          <Brain className="w-5 h-5 text-yellow-500" />
          Neural AI Advice Demo
          <Badge className={`ml-auto ${getTierColor(userTier)}`}>
            {userTier.toUpperCase()} TIER
          </Badge>
        </CardTitle>
        <p className="text-sm text-gray-400 mt-2">
          Test the AI routing system with different user tiers and scan types
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              User Tier
            </label>
            <div className="flex gap-2">
              {(['free', 'pro', 'enterprise'] as const).map((tier) => (
                <Button
                  key={tier}
                  variant={userTier === tier ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setUserTier(tier)}
                  className={`${userTier === tier ? getTierColor(tier) : ''} text-white`}
                >
                  {tier}
                </Button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Scan Type
            </label>
            <select
              value={scanType}
              onChange={(e) => setScanType(e.target.value as any)}
              className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white"
            >
              <option value="outfit">Outfit Analysis</option>
              <option value="face">Face Analysis</option>
              <option value="product">Product Analysis</option>
              <option value="environment">Environment Analysis</option>
            </select>
          </div>
        </div>

        {/* Features */}
        <div className="bg-gray-800/50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-2">Available Features:</p>
          <div className="flex flex-wrap gap-2">
            {getTierFeatures.map((feature, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={generateAdvice}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold"
        >
          {isLoading ? (
            <>
              <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
              Analyzing with AI...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 mr-2" />
              Generate Neural Advice
            </>
          )}
        </Button>

        {/* Thinking Animation */}
        {thinking && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-yellow-500 animate-pulse" />
              <span className="text-sm text-yellow-400">{thinking}</span>
            </div>
          </div>
        )}

        {/* Advice Result */}
        {advice && (
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 border border-gray-600 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-yellow-400 mb-1">AI Recommendation:</p>
                <p className="text-white leading-relaxed">{advice}</p>
                <div className="mt-3 pt-3 border-t border-gray-600">
                  <p className="text-xs text-gray-400">
                    Provider: {userTier === 'free' ? 'Groq (Free)' : 'NVIDIA Kimi K2.5 (Premium)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}