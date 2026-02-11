import { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';

// Secure server-side proxy for NVIDIA API
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  try {
    const { imageAnalysis, context, userTier } = req.body;

    // Validate input
    if (!imageAnalysis || !context) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    // Only process for Pro/Enterprise users
    if (userTier !== 'pro' && userTier !== 'enterprise') {
      return res.status(403).json({ error: 'Premium feature requires Pro subscription' });
    }

    // Build the prompt
    const prompt = buildPrompt(imageAnalysis, context);

    // Make NVIDIA API call with server-side API key
    const response = await axios.post(
      'https://integrate.api.nvidia.com/v1/chat/completions',
      {
        model: "moonshotai/kimi-k2.5",
        messages: [
          {
            role: "system",
            content: `You are a Neuroaesthetics Expert analyzing visual stimuli through the lens of the medial Orbitofrontal Cortex (mOFC) reward system.

Your responses must be:
1. Scientific but conversational (cite mOFC when relevant)
2. Actionable (specific improvements, not vague praise)
3. Culturally aware (understand Indian fashion, festivals, social contexts)
4. Empowering (focus on optimization, not criticism)

Format: 2-3 sentences max. No bullet points. Always include the specific N-Score improvement potential.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.8,
        top_p: 0.9,
        stream: false,
        chat_template_kwargs: { thinking: true }
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.NVIDIA_API_KEY}`,
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    const advice = response.data.choices[0].message.content;
    const thinking = response.data.choices[0].message.thinking;

    // Log for analytics
    console.log(`✅ NVIDIA API success for ${userTier} user`);
    if (thinking) {
      console.log('🧠 Thinking mode:', thinking);
    }

    return res.status(200).json({
      success: true,
      advice,
      thinking: thinking || null,
      provider: 'nvidia',
      model: 'kimi-k2.5'
    });

  } catch (error: any) {
    console.error('❌ NVIDIA API proxy error:', error.message);
    
    // Return fallback advice
    return res.status(200).json({
      success: false,
      advice: "AI service is temporarily unavailable. Please try again in a moment.",
      provider: 'fallback',
      error: error.message
    });
  }
}

function buildPrompt(imageAnalysis: any, context: any): string {
  const { symmetry, harmony, fluency, nScore } = imageAnalysis;
  
  let prompt = `N-Score: ${nScore}/100
Symmetry: ${symmetry}%
Harmony: ${harmony}%  
Fluency: ${fluency}%

Scan Type: ${context.scanType}`;

  if (context.event) {
    prompt += `\nEvent: ${context.event}`;
  }
  
  if (context.userGoal) {
    prompt += `\nUser Goal: ${context.userGoal}`;
  }
  
  if (context.culturalContext) {
    prompt += `\nCultural Context: ${context.culturalContext}`;
  }
  
  // Contextual instructions based on scan type
  if (context.scanType === 'outfit') {
    prompt += `\n\nProvide specific advice on how to optimize this outfit for maximum mOFC reward response. Focus on color harmony adjustments or accessory additions that could increase the N-Score by 10+ points.`;
  } else if (context.scanType === 'face') {
    prompt += `\n\nProvide gentle, empowering suggestions for highlighting natural symmetry through makeup, lighting, or photography angles. Never criticize features. Focus on optimization potential.`;
  } else if (context.scanType === 'product') {
    prompt += `\n\nAnalyze this product's market salience. What design tweaks would increase Processing Fluency for consumers and boost N-Score?`;
  } else if (context.scanType === 'environment') {
    prompt += `\n\nAnalyze this space's visual harmony. How could layout or color adjustments increase mOFC activation for better user experience?`;
  }
  
  return prompt;
}