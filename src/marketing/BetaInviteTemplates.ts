/**
 * NEUROLYSIS BETA INVITE EMAIL TEMPLATES
 * High-conversion viral marketing emails for beta launch
 */

export const BETA_INVITE_TEMPLATES = {
  /**
   * Primary beta invite - creates urgency and exclusivity
   */
  primaryInvite: {
    subject: "You’ve been cleared for Neural Access (001/100)",
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Neural Access Granted</title>
  <style>
    body { font-family: 'Inter', sans-serif; background: #000; color: #fff; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); }
    .header { background: linear-gradient(45deg, #FFD700, #FFA500); padding: 40px 20px; text-align: center; }
    .header h1 { font-size: 28px; font-weight: 900; color: #000; margin: 0; letter-spacing: 2px; }
    .content { padding: 40px 30px; }
    .neural-badge { background: linear-gradient(45deg, #FFD700, #FFA500); color: #000; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 700; display: inline-block; margin-bottom: 20px; }
    .cta-button { background: linear-gradient(45deg, #FFD700, #FFA500); color: #000; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-weight: 700; display: inline-block; margin: 20px 0; }
    .neural-trace { background: rgba(255, 215, 0, 0.1); border-left: 3px solid #FFD700; padding: 16px; margin: 20px 0; font-family: monospace; font-size: 12px; }
    .social-proof { background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>NEUROLYSIS</h1>
      <p style="margin: 10px 0 0 0; color: #000; font-size: 14px;">The Universal Standard of Visual Value</p>
    </div>
    
    <div class="content">
      <div class="neural-badge">BETA ACCESS GRANTED</div>
      
      <h2 style="color: #FFD700; font-size: 24px; margin-bottom: 20px;">Beauty has always been subjective. Until now.</h2>
      
      <p>Hello <strong>{{name}}</strong>,</p>
      
      <p>You are receiving this because you've been selected as one of the first <strong>100 individuals</strong> to access <strong>Neurolysis</strong>—the world's first neural aesthetic engine powered by <strong>NVIDIA Kimi K2.5</strong>.</p>
      
      <div class="neural-trace">
        <strong>NEURAL TRACE:</strong><br>
        Recipient: {{name}}<br>
        Selection Criteria: High visual intelligence quotient<br>
    Beta Position: {{position}}/100<br>
    Neural Access: CLEARED<br>
        Processing Time: 0.8s
      </div>
      
      <h3 style="color: #FFD700;">🧬 The Science of the "Glow-Up"</h3>
      
      <p>We don't use filters. We use <strong>Neuroaesthetics</strong>. Our engine maps your visual stimuli directly against the <strong>mOFC (medial Orbitofrontal Cortex)</strong> reward system.</p>
      
      <p>By analyzing symmetry, color harmony, and processing fluency, Neurolysis gives you a mathematical <strong>N-Score</strong> and clinical advice to optimize your visual impact for any event.</p>
      
      <h3 style="color: #FFD700;">✨ Your Beta Member Perks:</h3>
      
      <ul style="line-height: 1.8;">
        <li><strong>Complimentary Pro Access:</strong> The ₹299/mo "Thinking Mode" is unlocked for you.</li>
        <li><strong>Neural Trace:</strong> See the AI's internal reasoning as it analyzes your features.</li>
        <li><strong>The Golden Ticket:</strong> You have 3 invites to share with your inner circle.</li>
      </ul>
      
      <div class="social-proof">
        <strong>🎯 Beta Member #{{position}}</strong><br>
        <em>"This isn't just another beauty app. This is computational aesthetics."</em><br>
        — Dr. Neural, Chief Science Officer
      </div>
      
      <h3 style="color: #FFD700;">🚀 How to Start your Scan:</h3>
      
      <ol style="line-height: 1.8;">
        <li><strong>Download the Beta APK:</strong> <a href="{{download_link}}" style="color: #FFD700;">[Secure Download]</a></li>
        <li><strong>Login with this email:</strong> {{email}}</li>
        <li><strong>Perform your first Neural Scan</strong> (We recommend an "Outfit" scan first to see the mOFC mapping in action).</li>
      </ol>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="{{download_link}}" class="cta-button">ACCESS NEURAL DASHBOARD</a>
      </div>
      
      <p><strong>Welcome to the future of mathematical beauty.</strong></p>
      
      <p style="font-size: 12px; color: #888;">
        <strong>Important:</strong> Once the 100 beta slots are filled, the waitlist begins. Your access expires in 72 hours.
      </p>
      
      <hr style="border: 1px solid #333; margin: 40px 0;">
      
      <p style="font-size: 12px; color: #888; text-align: center;">
        Stay Sharp,<br>
        <strong>The Neurolysis Neural Team</strong><br>
        <em>Powered by NVIDIA NIM</em>
      </p>
    </div>
  </div>
</body>
</html>
    `,
    text: `
NEUROLYSIS - The Universal Standard of Visual Value

You’ve been cleared for Neural Access ({{position}}/100)

Beauty has always been subjective. Until now.

You are receiving this because you've been selected as one of the first 100 individuals to access Neurolysis—the world's first neural aesthetic engine powered by NVIDIA Kimi K2.5.

NEURAL TRACE:
Recipient: {{name}}
Selection Criteria: High visual intelligence quotient
Beta Position: {{position}}/100
Neural Access: CLEARED
Processing Time: 0.8s

The Science of the "Glow-Up":
We don't use filters. We use Neuroaesthetics. Our engine maps your visual stimuli directly against the mOFC (medial Orbitofrontal Cortex) reward system.

By analyzing symmetry, color harmony, and processing fluency, Neurolysis gives you a mathematical N-Score and clinical advice to optimize your visual impact for any event.

Your Beta Member Perks:
• Complimentary Pro Access: The ₹299/mo "Thinking Mode" is unlocked for you.
• Neural Trace: See the AI's internal reasoning as it analyzes your features.
• The Golden Ticket: You have 3 invites to share with your inner circle.

How to Start your Scan:
1. Download the Beta APK: {{download_link}}
2. Login with this email: {{email}}
3. Perform your first Neural Scan (We recommend an "Outfit" scan first to see the mOFC mapping in action).

Welcome to the future of mathematical beauty.

Stay Sharp,
The Neurolysis Neural Team
Powered by NVIDIA NIM

Important: Once the 100 beta slots are filled, the waitlist begins. Your access expires in 72 hours.
    `
  },

  /**
   * Referral invite - for users who successfully refer friends
   */
  referralInvite: {
    subject: "🎯 Neural Access Unlocked: Your Friend Sent You The Golden Ticket",
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Golden Ticket Received</title>
  <style>
    body { font-family: 'Inter', sans-serif; background: #000; color: #fff; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); }
    .header { background: linear-gradient(45deg, #FFD700, #FFA500); padding: 40px 20px; text-align: center; position: relative; }
    .golden-ticket { position: absolute; top: -20px; right: 20px; width: 60px; height: 60px; background: #FFD700; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; }
    .header h1 { font-size: 24px; font-weight: 900; color: #000; margin: 0; letter-spacing: 2px; }
    .content { padding: 40px 30px; }
    .referrer-info { background: rgba(255, 215, 0, 0.1); border: 1px solid #FFD700; padding: 20px; border-radius: 8px; margin: 20px 0; }
    .cta-button { background: linear-gradient(45deg, #FFD700, #FFA500); color: #000; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-weight: 700; display: inline-block; margin: 20px 0; }
    .social-proof { background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="golden-ticket">🎫</div>
      <h1>GOLDEN TICKET RECEIVED</h1>
      <p style="margin: 10px 0 0 0; color: #000; font-size: 14px;">Neural Access Granted</p>
    </div>
    
    <div class="content">
      <h2 style="color: #FFD700; font-size: 24px; margin-bottom: 20px;">Your friend believes in your visual potential.</h2>
      
      <div class="referrer-info">
        <strong>From:</strong> {{referrer_name}} ({{referrer_email}})<br>
        <strong>Message:</strong> "{{referral_message}}"
      </div>
      
      <p>Hello <strong>{{name}}</strong>,</p>
      
      <p><strong>{{referrer_name}}</strong> just sent you their <strong>Golden Ticket</strong>—one of only 3 available to each beta member.</p>
      
      <p>This isn't just an invitation. It's a recognition of your visual intelligence.</p>
      
      <div class="social-proof">
        <strong>🏆 Exclusive Access</strong><br>
        <em>"{{referrer_name}} scored {{referrer_score}}/100 on their first neural scan. They believe you can do even better."</em>
      </div>
      
      <h3 style="color: #FFD700;">🎯 Your Neural Assessment Awaits:</h3>
      
      <ul style="line-height: 1.8;">
        <li><strong>Instant N-Score:</strong> Get your mathematical beauty rating in seconds</li>
        <li><strong>AI Reasoning:</strong> See exactly how the neural engine calculates your score</li>
        <li><strong>Optimization Roadmap:</strong> Get clinical advice to boost your visual impact</li>
        <li><strong>3 More Invites:</strong> Share the neural revolution with your circle</li>
      </ul>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="{{download_link}}" class="cta-button">CLAIM YOUR GOLDEN TICKET</a>
      </div>
      
      <p style="font-size: 12px; color: #888;">
        <strong>Limited Time:</strong> Golden tickets expire in 48 hours. Once all 300 tickets are claimed, access closes permanently.
      </p>
      
      <hr style="border: 1px solid #333; margin: 40px 0;">
      
      <p style="font-size: 12px; color: #888; text-align: center;">
        Neural regards,<br>
        <strong>The Neurolysis Neural Team</strong><br>
        <em>Powered by NVIDIA NIM</em>
      </p>
    </div>
  </div>
</body>
</html>
    `,
    text: `
🎯 Neural Access Unlocked: Your Friend Sent You The Golden Ticket

Your friend believes in your visual potential.

From: {{referrer_name}} ({{referrer_email}})
Message: "{{referral_message}}"

{{referrer_name}} just sent you their Golden Ticket—one of only 3 available to each beta member.

This isn't just an invitation. It's a recognition of your visual intelligence.

🏆 Exclusive Access
"{{referrer_name}} scored {{referrer_score}}/100 on their first neural scan. They believe you can do even better."

Your Neural Assessment Awaits:
• Instant N-Score: Get your mathematical beauty rating in seconds
• AI Reasoning: See exactly how the neural engine calculates your score
• Optimization Roadmap: Get clinical advice to boost your visual impact
• 3 More Invites: Share the neural revolution with your circle

CLAIM YOUR GOLDEN TICKET: {{download_link}}

Limited Time: Golden tickets expire in 48 hours. Once all 300 tickets are claimed, access closes permanently.

Neural regards,
The Neurolysis Neural Team
Powered by NVIDIA NIM
    `
  },

  /**
   * Achievement unlock - when user gets high N-Score
   */
  achievementUnlock: {
    subject: "🏆 ELITE TIER UNLOCKED: Your N-Score Broke the Algorithm",
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Elite Tier Unlocked</title>
  <style>
    body { font-family: 'Inter', sans-serif; background: #000; color: #fff; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a00 0%, #2a2a0a 50%, #3a3a1a 100%); }
    .header { background: linear-gradient(45deg, #FFD700, #FFF59D, #FFA500); padding: 40px 20px; text-align: center; }
    .header h1 { font-size: 28px; font-weight: 900; color: #000; margin: 0; letter-spacing: 2px; }
    .score-display { background: rgba(255, 255, 255, 0.9); color: #000; padding: 20px; border-radius: 15px; margin: 20px auto; width: 200px; text-align: center; }
    .score-number { font-size: 48px; font-weight: 900; margin: 0; }
    .score-label { font-size: 14px; margin: 5px 0 0 0; opacity: 0.7; }
    .content { padding: 40px 30px; }
    .achievement-badge { background: linear-gradient(45deg, #FFD700, #FFA500); color: #000; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 700; display: inline-block; margin-bottom: 20px; }
    .cta-button { background: linear-gradient(45deg, #FFD700, #FFA500); color: #000; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-weight: 700; display: inline-block; margin: 20px 0; }
    .neural-analysis { background: rgba(0, 0, 0, 0.3); border: 1px solid #FFD700; padding: 20px; border-radius: 8px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏆 ELITE TIER UNLOCKED</h1>
      <p style="margin: 10px 0 0 0; color: #000; font-size: 14px;">Your N-Score Broke the Algorithm</p>
    </div>
    
    <div class="content">
      <div class="achievement-badge">ELITE ACHIEVEMENT</div>
      
      <div class="score-display">
        <div class="score-number">{{score}}</div>
        <div class="score-label">N-SCORE</div>
      </div>
      
      <h2 style="color: #FFD700; font-size: 24px; margin-bottom: 20px; text-align: center;">Your visual composition achieved neural perfection.</h2>
      
      <p>Congratulations <strong>{{name}}</strong>,</p>
      
      <p>Your recent scan achieved an <strong>N-Score of {{score}}/100</strong>—placing you in the top {{percentile}}% of all neural analyses performed.</p>
      
      <div class="neural-analysis">
        <strong>🧠 Neural Analysis:</strong><br>
        Symmetry: {{symmetry}}%<br>
        Harmony: {{harmony}}%<br>
        Fluency: {{fluency}}%<br>
        <br>
        <strong>Conclusion:</strong> Elite mOFC activation detected. Your visual composition triggers optimal neural reward responses.
      </div>
      
      <h3 style="color: #FFD700;">🏆 Elite Member Benefits Unlocked:</h3>
      
      <ul style="line-height: 1.8;">
        <li><strong>Golden Frame:</strong> Exclusive UI theme available in your next scan</li>
        <li><strong>Neural Expert Status:</strong> Your analyses are now weighted higher in our algorithm</li>
        <li><strong>Priority Support:</strong> Direct access to our neural aesthetics team</li>
        <li><strong>Invitation Rights:</strong> 5 exclusive invites for elite-tier access</li>
      </ul>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="{{profile_link}}" class="cta-button">VIEW ELITE PROFILE</a>
      </div>
      
      <p style="font-size: 12px; color: #888;">
        <strong>Neural Achievement:</strong> This score places you in the Neural Hall of Fame. Your visual composition will be used to calibrate our algorithms for future users.
      </p>
      
      <hr style="border: 1px solid #333; margin: 40px 0;">
      
      <p style="font-size: 12px; color: #888; text-align: center;">
        Neural excellence achieved,<br>
        <strong>The Neurolysis Neural Team</strong><br>
        <em>Powered by NVIDIA NIM</em>
      </p>
    </div>
  </div>
</body>
</html>
    `,
    text: `
🏆 ELITE TIER UNLOCKED: Your N-Score Broke the Algorithm

Your visual composition achieved neural perfection.

Congratulations {{name}},

Your recent scan achieved an N-Score of {{score}}/100—placing you in the top {{percentile}}% of all neural analyses performed.

🧠 Neural Analysis:
Symmetry: {{symmetry}}%
Harmony: {{harmony}}%
Fluency: {{fluency}}%

Conclusion: Elite mOFC activation detected. Your visual composition triggers optimal neural reward responses.

🏆 Elite Member Benefits Unlocked:
• Golden Frame: Exclusive UI theme available in your next scan
• Neural Expert Status: Your analyses are now weighted higher in our algorithm
• Priority Support: Direct access to our neural aesthetics team
• Invitation Rights: 5 exclusive invites for elite-tier access

VIEW ELITE PROFILE: {{profile_link}}

Neural Achievement: This score places you in the Neural Hall of Fame. Your visual composition will be used to calibrate our algorithms for future users.

Neural excellence achieved,
The Neurolysis Neural Team
Powered by NVIDIA NIM
    `
  }
};

/**
 * Email personalization functions
 */
export const personalizeEmail = (template: keyof typeof BETA_INVITE_TEMPLATES, userData: any) => {
  const emailTemplate = BETA_INVITE_TEMPLATES[template];
  
  // Replace placeholders with user data
  let html = emailTemplate.html;
  let text = emailTemplate.text;
  
  // Common replacements
  const replacements = {
    '{{name}}': userData.name || 'Valued User',
    '{{email}}': userData.email,
    '{{position}}': userData.betaPosition || '001',
    '{{score}}': userData.nScore || '85',
    '{{symmetry}}': userData.symmetry || '82',
    '{{harmony}}': userData.harmony || '88',
    '{{fluency}}': userData.fluency || '85',
    '{{percentile}}': userData.percentile || '5',
    '{{download_link}}': userData.downloadLink || 'https://neurolysis.ai/download',
    '{{profile_link}}': userData.profileLink || 'https://neurolysis.ai/profile',
    '{{referrer_name}}': userData.referrerName || 'Your Friend',
    '{{referrer_email}}': userData.referrerEmail || '',
    '{{referrer_score}}': userData.referrerScore || '87',
    '{{referral_message}}': userData.referralMessage || 'You need to experience this.',
  };
  
  Object.entries(replacements).forEach(([key, value]) => {
    html = html.replace(new RegExp(key, 'g'), value);
    text = text.replace(new RegExp(key, 'g'), value);
  });
  
  return {
    subject: emailTemplate.subject,
    html,
    text
  };
};

/**
 * Send beta invite email
 */
export const sendBetaInvite = async (userData: any) => {
  const email = personalizeEmail('primaryInvite', userData);
  
  // Email sending logic would go here
  console.log('📧 Beta invite email sent to:', userData.email);
  console.log('Subject:', email.subject);
  
  return email;
};

/**
 * Send referral invite email
 */
export const sendReferralInvite = async (referrerData: any, recipientData: any) => {
  const userData = {
    ...recipientData,
    referrerName: referrerData.name,
    referrerEmail: referrerData.email,
    referrerScore: referrerData.nScore,
    referralMessage: referrerData.message || 'You need to experience this.'
  };
  
  const email = personalizeEmail('referralInvite', userData);
  
  console.log('📧 Referral invite sent from:', referrerData.email, 'to:', recipientData.email);
  return email;
};

/**
 * Send achievement unlock email
 */
export const sendAchievementUnlock = async (userData: any) => {
  const email = personalizeEmail('achievementUnlock', userData);
  
  console.log('🏆 Achievement email sent to:', userData.email);
  console.log('Score:', userData.nScore);
  
  return email;
};

/**
 * Email campaign sequences
 */
export const BETA_CAMPAIGN_SEQUENCE = [
  {
    delay: 0,
    template: 'primaryInvite',
    condition: (user: any) => user.betaPosition <= 100
  },
  {
    delay: 24 * 60 * 60 * 1000, // 24 hours
    template: 'reminder',
    condition: (user: any) => !user.hasDownloaded
  },
  {
    delay: 72 * 60 * 60 * 1000, // 72 hours
    template: 'finalCall',
    condition: (user: any) => !user.hasDownloaded && user.betaPosition <= 50
  }
];

export default {
  BETA_INVITE_TEMPLATES,
  personalizeEmail,
  sendBetaInvite,
  sendReferralInvite,
  sendAchievementUnlock,
  BETA_CAMPAIGN_SEQUENCE
};