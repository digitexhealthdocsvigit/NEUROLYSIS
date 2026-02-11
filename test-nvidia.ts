// Test script for NVIDIA API integration
import { NvidiaService } from './src/services/NvidiaService';
import { AIRouter } from './src/services/AIRouter';

async function testNVIDIAIntegration() {
  console.log('🚀 Testing NVIDIA API Integration for Neurolysis...\n');

  // Test data
  const testAnalysis = {
    symmetry: 78,
    harmony: 82,
    fluency: 85,
    nScore: 82
  };

  const testContext = {
    scanType: 'outfit' as const,
    event: 'Wedding Reception',
    userGoal: 'Look commanding and elegant',
    culturalContext: 'South Indian wedding'
  };

  console.log('📊 Test Data:');
  console.log(`- N-Score: ${testAnalysis.nScore}/100`);
  console.log(`- Symmetry: ${testAnalysis.symmetry}%`);
  console.log(`- Harmony: ${testAnalysis.harmony}%`);
  console.log(`- Event: ${testContext.event}`);
  console.log(`- Cultural Context: ${testContext.culturalContext}\n`);

  // Test 1: Direct NVIDIA Service
  console.log('🧪 Test 1: Direct NVIDIA Service');
  try {
    const nvidiaAdvice = await NvidiaService.generateNeuralAdvice(testAnalysis, testContext);
    console.log('✅ NVIDIA Response:', nvidiaAdvice);
  } catch (error) {
    console.log('❌ NVIDIA failed, using fallback');
  }
  console.log('');

  // Test 2: AI Router - Free Tier
  console.log('🎯 Test 2: AI Router - Free Tier');
  const freeAdvice = await AIRouter.getAdvice(testAnalysis, testContext, 'free');
  console.log('✅ Free Tier Response:', freeAdvice);
  console.log('');

  // Test 3: AI Router - Pro Tier
  console.log('🎯 Test 3: AI Router - Pro Tier (NVIDIA)');
  const proAdvice = await AIRouter.getAdvice(testAnalysis, testContext, 'pro');
  console.log('✅ Pro Tier Response:', proAdvice);
  console.log('');

  // Test 4: AI Router - Enterprise Tier
  console.log('🎯 Test 4: AI Router - Enterprise Tier (NVIDIA)');
  const enterpriseAdvice = await AIRouter.getAdvice(testAnalysis, testContext, 'enterprise');
  console.log('✅ Enterprise Tier Response:', enterpriseAdvice);
  console.log('');

  // Test 5: Connection Test
  console.log('🔌 Test 5: Connection Test');
  const isConnected = await NvidiaService.testConnection();
  console.log(`✅ NVIDIA API Connection: ${isConnected ? 'SUCCESS' : 'FAILED'}`);
  console.log('');

  // Cost Analysis
  console.log('💰 Cost Analysis:');
  console.log(`- Free tier cost: ₹${AIRouter.getCostPerRequest('groq')} per request`);
  console.log(`- Pro tier cost: ₹${AIRouter.getCostPerRequest('nvidia')} per request`);
  console.log(`- For 10K Pro users (3 requests each): ₹${(30000 * 0.02).toLocaleString()}/month`);
  console.log(`- Revenue from 10K Pro users: ₹${(10000 * 29).toLocaleString()}/month`);
  console.log(`- Net profit: ₹${(290000 - 600).toLocaleString()}/month`);
  console.log('');

  console.log('🎉 All tests completed! Check the browser console for detailed logs.');
}

// Run tests if this file is executed directly
if (typeof window !== 'undefined') {
  // Browser environment - add to global scope for easy testing
  (window as any).testNVIDIA = testNVIDIAIntegration;
  console.log('🧪 NVIDIA Integration Test Ready!');
  console.log('Run: testNVIDIA() in browser console to test the integration.');
}

export { testNVIDIAIntegration };