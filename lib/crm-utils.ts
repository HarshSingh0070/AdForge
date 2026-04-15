// Utility functions for Troopod AI Live Demo

export interface AdAnalysis {
  tone: 'luxury' | 'casual' | 'urgent' | 'professional';
  offer: string;
  urgencyLevel: number;
  colorScheme: 'red' | 'crimson' | 'amber' | 'rose';
  targetAudience: string;
}

export interface LandingPageContent {
  headline: string;
  subheadline: string;
  cta: string;
  ctaColor: string;
  imageUrl?: string;
  socialProof?: string;
}

// Sample landing pages for demo
export const sampleLandingPages = {
  skincare: {
    id: '1',
    name: 'Layout Alpha — Minimalist',
    headline: 'Redefining Your Daily Routine',
    subheadline: 'Crafted with precision for results you can feel from day one.',
    cta: 'Secure Your Access',
    ctaColor: 'red',
    socialProof: 'Trusted by 45,000+ active subscribers',
  },
  fashion: {
    id: '2',
    name: 'Layout Beta — High Impact',
    headline: 'Performance Meets Design',
    subheadline: 'Engineered for the modern workflow. Built to outlast the competition.',
    cta: 'Explore the Collection',
    ctaColor: 'crimson',
    socialProof: 'Rated 4.9/5 by industry leaders',
  },
  grooming: {
    id: '3',
    name: 'Layout Gamma — Direct Response',
    headline: 'Stop Settling for Average',
    subheadline: 'The only essential you need to upgrade your baseline today.',
    cta: 'Upgrade Now',
    ctaColor: 'amber',
    socialProof: 'Over £2M in verified sales this month',
  },
};

// Analyze uploaded ad image (mock/client-side)
export function analyzeAdCreative(file: File): AdAnalysis {
  const seed = file.name.charCodeAt(0) + file.size;
  const tones: ('luxury' | 'casual' | 'urgent' | 'professional')[] = [
    'luxury', 'casual', 'urgent', 'professional'
  ];
  const schemes: ('red' | 'crimson' | 'amber' | 'rose')[] = ['red', 'crimson', 'amber', 'rose'];
  const audiences = ['Ambitious Professionals', 'Design-Conscious Millennials', 'High-Performers', 'Founders'];

  return {
    tone: tones[seed % tones.length],
    offer: `Unlock ${15 + (seed % 35)}% Off Today`,
    urgencyLevel: (seed % 5) + 1,
    colorScheme: schemes[seed % schemes.length],
    targetAudience: audiences[seed % audiences.length],
  };
}

// Apply CRO principles to landing page
export function applyCROPrinciples(
  original: LandingPageContent,
  adAnalysis: AdAnalysis
): LandingPageContent {
  const urgencyElements = [
    'Offer expires at midnight.',
    'Only 14 units remaining in stock.',
    'Flash sale activated.',
    'Reserved exclusively for you.',
    'Final hours to claim.',
  ];

  const socialProofElements = [
    '🔥 Join 45,000+ high-performers',
    '✓ Verified 4.9-star average (3,400+ reviews)',
    '🏆 Featured in industry-leading publications',
    '🛡️ Backed by our Ironclad 60-Day Guarantee',
  ];

  return {
    headline:
      adAnalysis.tone === 'urgent'
        ? `${original.headline} — ${urgencyElements[adAnalysis.urgencyLevel % urgencyElements.length]}`
        : adAnalysis.tone === 'luxury'
          ? `The Exclusive Tier: ${original.headline}`
          : adAnalysis.tone === 'casual'
            ? `Finally, it's here: ${original.headline}`
            : original.headline,
    subheadline:
      adAnalysis.tone === 'urgent'
        ? `${original.subheadline} • ${adAnalysis.offer}`
        : `${original.subheadline} • Designed specifically for ${adAnalysis.targetAudience}.`,
    cta:
      adAnalysis.tone === 'urgent'
        ? '⚡ Claim Offer Instantly'
        : adAnalysis.tone === 'luxury'
          ? 'Request Priority Access'
          : 'Start Your Transformation',
    ctaColor: colorMappingForTone(adAnalysis.tone),
    socialProof: socialProofElements[adAnalysis.urgencyLevel % socialProofElements.length],
  };
}

function colorMappingForTone(tone: string): string {
  const mapping: Record<string, string> = {
    urgent: 'red',
    luxury: 'rose',
    casual: 'amber',
    professional: 'crimson',
  };
  return mapping[tone] || 'red';
}

// Generate personalized page HTML
export function generatePersonalizedPage(
  original: LandingPageContent,
  personalized: LandingPageContent,
  imageUrl?: string
): string {
  const colorToCss = (color: string) => {
    const colorMap: Record<string, { bg: string; text: string; border: string; gradient: string }> = {
      red: { 
        bg: '#dc2626', 
        text: '#fca5a5', 
        border: '#fecaca',
        gradient: 'linear-gradient(135deg, #b91c1c, #ef4444)'
      },
      crimson: { 
        bg: '#be123c', 
        text: '#fda4af', 
        border: '#ffe4e6',
        gradient: 'linear-gradient(135deg, #9f1239, #e11d48)'
      },
      amber: { 
        bg: '#d97706', 
        text: '#fcd34d', 
        border: '#fef3c7',
        gradient: 'linear-gradient(135deg, #b45309, #f59e0b)'
      },
      rose: { 
        bg: '#e11d48', 
        text: '#fecdd3', 
        border: '#ffe4e6',
        gradient: 'linear-gradient(135deg, #be123c, #f43f5e)'
      },
    };
    return colorMap[color] || colorMap.red;
  };

  const ctaColors = colorToCss(personalized.ctaColor);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${personalized.headline}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    ::selection { background: rgba(220,38,38,0.4); color: white; }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif;
      background: #070707;
      color: #ffffff;
      line-height: <1>.6;
      overflow-x: hidden;
    }

    .bg-grid {
      position: absolute; inset: 0; pointer-events: none; z-index: -1;
      background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    .hero-glow {
      position: absolute; top: -20%; left: 50%; transform: translateX(-50%);
      width: 600px; height: 600px; border-radius: 50%;
      background: radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 60%);
      pointer-events: none; z-index: -1;
    }

    .pri-button {
      background: ${ctaColors.gradient};
      color: white;
      border: 1px solid rgba(255,255,255,0.1);
      padding: 16px 36px;
      border-radius: 12px;
      font-size: 17px;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.23,1,0.32,1);
      box-shadow: 0 8px 30px rgba(${ctaColors.bg === '#dc2626' ? '220,38,38' : '159,18,57'}, 0.35);
      display: inline-flex; align-items: center; justify-content: center; gap: 10px;
      text-decoration: none;
    }

    .pri-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(${ctaColors.bg === '#dc2626' ? '220,38,38' : '159,18,57'}, 0.5);
    }

    .pri-button:active { transform: translateY(0); }

    .sec-button {
      background: rgba(255,255,255,0.03);
      color: #e2e8f0;
      border: 1px solid rgba(255,255,255,0.1);
      padding: 15px 32px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none; display: inline-flex; justify-content: center;
    }

    .sec-button:hover {
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,0.2);
    }

    .social-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(220,38,38,0.1);
      border: 1px solid rgba(220,38,38,0.3);
      color: #fca5a5;
      padding: 8px 16px;
      border-radius: 50px;
      font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;
    }

    .feature-card {
      background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06);
      padding: 32px;
      border-radius: 16px;
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      background: rgba(220,38,38,0.04);
      border-color: rgba(220,38,38,0.2);
      transform: translateY(-5px);
    }

    .hero-headline {
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: -0.03em;
      margin-bottom: 24px;
      background: linear-gradient(135deg, #ffffff, #94a3b8);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="hero-glow"></div>

  <nav style="padding: 24px; border-bottom: 1px solid rgba(255,255,255,0.05);">
    <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center;">
      <div style="font-size: 20px; font-weight: 900; letter-spacing: -0.02em;">
        BRAND<span style="color: ${ctaColors.text}">.</span>
      </div>
      <div style="font-size: 12px; font-weight: 700; color: #64748b; border: 1px solid rgba(255,255,255,0.1); padding: 6px 12px; border-radius: 20px;">
        Optimized by Troopod AI
      </div>
    </div>
  </nav>

  <main style="padding: 80px 24px 100px; text-align: center; position: relative;">
    <div style="max-width: 800px; margin: 0 auto;">
      
      <div class="social-badge" style="margin-bottom: 32px;">
        ${personalized.socialProof}
      </div>

      <h1 class="hero-headline">${personalized.headline}</h1>
      
      <p style="font-size: 20px; color: #94a3b8; margin-bottom: 40px; line-height: 1.7; max-width: 600px; margin-left: auto; margin-right: auto;">
        ${personalized.subheadline}
      </p>

      ${imageUrl ? `
      <div style="margin-bottom: 48px; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); position: relative;">
        <div style="position: absolute; inset: 0; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1); border-radius: 20px; z-index: 10 pointer-events: none;"></div>
        <img src="${imageUrl}" alt="Visual Context" style="width: 100%; max-height: 400px; object-fit: cover; display: block;" />
      </div>
      ` : ''}

      <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
        <button class="pri-button">
          ${personalized.cta} 
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
        <button class="sec-button">Explore Features</button>
      </div>
      <p style="margin-top: 16px; font-size: 13px; color: #475569; font-weight: 500;">Zero risk. Cancel anytime. 60-day guarantee.</p>
    </div>
  </main>

  <section style="background: rgba(220,38,38,0.03); border-top: 1px solid rgba(220,38,38,0.1); border-bottom: 1px solid rgba(220,38,38,0.1); padding: 40px 24px;">
     <div style="max-width: 1000px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 40px; text-align: center;">
        <div style="flex: 1; min-width: 200px;">
           <div style="font-size: 36px; font-weight: 900; color: ${ctaColors.text}; margin-bottom: 8px;">2.4x</div>
           <div style="font-size: 14px; font-weight: 600; color: #64748b; text-transform: uppercase;">Average ROI Lift</div>
        </div>
        <div style="flex: 1; min-width: 200px;">
           <div style="font-size: 36px; font-weight: 900; color: ${ctaColors.text}; margin-bottom: 8px;">98%</div>
           <div style="font-size: 14px; font-weight: 600; color: #64748b; text-transform: uppercase;">Satisfaction Rate</div>
        </div>
        <div style="flex: 1; min-width: 200px;">
           <div style="font-size: 36px; font-weight: 900; color: ${ctaColors.text}; margin-bottom: 8px;">24/7</div>
           <div style="font-size: 14px; font-weight: 600; color: #64748b; text-transform: uppercase;">Dedicated Support</div>
        </div>
     </div>
  </section>

  <footer style="padding: 60px 24px; text-align: center; border-top: 1px solid rgba(255,255,255,0.05); margin-top: 80px;">
    <p style="color: #475569; font-size: 14px; font-weight: 500;">© 2024 Generated by Troopod AI Engine. Designed for Conversion.</p>
  </footer>
</body>
</html>`;
}
