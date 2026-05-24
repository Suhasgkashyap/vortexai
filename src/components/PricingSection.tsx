import { useState, useMemo } from 'react';
import { Check, Info, Users, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface PricingProps {
  onPlanSelect: (planName: string, computedPrice: number) => void;
}

export default function PricingSection({ onPlanSelect }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('annually');
  const [seatCount, setSeatCount] = useState(10);

  // Dynamic seat-based pricing model for Growth tier
  const calculatedGrowthPrice = useMemo(() => {
    const basePrice = billingCycle === 'monthly' ? 49 : 39;
    // Growth includes 5 seats base. Each extra seat adds $8 (monthly) or $6 (annually) with scale discount
    if (seatCount <= 5) return basePrice;
    
    const extraSeats = seatCount - 5;
    const pricePerExtraSeat = billingCycle === 'monthly' ? 8 : 6.4;
    
    // Bulk scale discount applied dynamically
    let discount = 1;
    if (seatCount > 50) discount = 0.75; // 25% bulk discount
    else if (seatCount > 20) discount = 0.85; // 15% bulk discount
    
    const finalExtraPrice = extraSeats * pricePerExtraSeat * discount;
    return Math.round(basePrice + finalExtraPrice);
  }, [billingCycle, seatCount]);

  const plans = [
    {
      id: 'free',
      name: 'Developer Core',
      description: 'Fully featured sandbox to stress-test your pipelines.',
      monthlyPrice: 0,
      annualPrice: 0,
      features: [
        'Up to 1,500 automation runs/mo',
        '3 Active Pipeline node sandboxes',
        'Standard community support channels',
        'Shared runtime instances (V8)',
        'Standard TLS-1.3 level safety',
      ],
      ctaText: 'Bootstrap Free Account',
      popular: false,
    },
    {
      id: 'growth',
      name: 'Scalable Growth',
      description: 'The standard workspace for growing teams & automations.',
      // Price is computed seat price above
      features: [
        `Includes ${seatCount} operational member seats`,
        'Up to 75,000 automation runs/mo',
        'Infinite node sandboxes & triggers',
        'Priority SLA email Support (under 3h)',
        'Isolated performance compute replicates',
        'Full Gemini 2.0 API model access',
        'Webhooks, Slack, Stripe & HubSpot Integrations',
      ],
      ctaText: 'Deploy Scalable Growth',
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise VIP',
      description: 'Mission-critical scale with hardware-level compliance.',
      monthlyPrice: 899,
      annualPrice: 719,
      features: [
        'Unlimited operations & workflows',
        'Hardwareisolated tenant runtimes',
        'Dedicated secure DB clustering',
        'Dynamic dedicated IP gateways',
        '99.999% Service Level Guarantees',
        'Direct 1:1 Slack ops communications',
        'Dedicated account optimization engineer',
      ],
      ctaText: 'Contact Enterprise Board',
      popular: false,
    },
  ];

  const handlePlanCtaClick = (planId: string, planName: string) => {
    let finalCost = 0;
    if (planId === 'free') finalCost = 0;
    else if (planId === 'growth') finalCost = calculatedGrowthPrice;
    else finalCost = billingCycle === 'monthly' ? 899 : 719;

    onPlanSelect(planName, finalCost);
  };

  return (
    <div className="w-full">
      {/* Block Headline */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-semibold tracking-widest text-[#6366f1] uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/25">
          SCALE METRIC RATES
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight">
          Flexible Rates, Infinite Coverage
        </h2>
        <p className="text-[#94A3B8] text-sm mt-3 font-sans font-light leading-relaxed">
          Zero surprise charges. Pay based on exact team scale. Start for free to test latency, AI prompt processing, and webhook routing limits.
        </p>
      </div>

      {/* Monthly/Annually Billing cycle Toggle */}
      <div className="flex items-center justify-center gap-4 mb-14">
        <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-500'}`}>Monthly Billing</span>
        
        <button 
          onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'annually' : 'monthly')}
          className="w-12 h-6 rounded-full bg-slate-800 border border-slate-700/80 p-0.5 relative flex items-center transition cursor-pointer"
        >
          <div className={`w-4.5 h-4.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all ${billingCycle === 'annually' ? 'translate-x-[24px]' : 'translate-x-0'}`} />
        </button>

        <div className="flex items-center gap-1.5">
          <span className={`text-sm font-medium ${billingCycle === 'annually' ? 'text-indigo-400' : 'text-slate-500'}`}>Yearly Billing</span>
          <span className="text-[10px] font-mono bg-indigo-500/15 text-indigo-300 font-bold px-1.5 py-0.5 rounded border border-indigo-500/20">SAVE 20%</span>
        </div>
      </div>

      {/* Dynamic Team Seat Calibration Tool (High Converting Feature) */}
      <div className="max-w-2xl mx-auto rounded-2xl border border-white/5 bg-slate-900/40 p-5 md:p-6 backdrop-blur-md mb-12 shadow-inner">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">Interactive Team Scale Slider</h4>
              <p className="text-slate-500 text-[11px] font-sans">Slide to adjust team seat counts for global license volume discount.</p>
            </div>
          </div>
          <div className="text-right font-mono">
            <span className="text-xs text-slate-400 font-normal">Active scale size:</span>
            <span className="text-sm font-bold text-indigo-300 ml-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded px-1.5 py-0.2">{seatCount} Seats</span>
          </div>
        </div>

        <input 
          type="range"
          min="1"
          max="80"
          value={seatCount}
          onChange={(e) => setSeatCount(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-400 hover:bg-slate-900"
        />
        
        <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-2">
          <span>1 Member</span>
          <span>Growth Limit: 80 Members</span>
        </div>
      </div>

      {/* Grid Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => {
          // Compute price for Growth dynamically
          const isGrowth = plan.id === 'growth';
          const finalPrice = isGrowth 
            ? calculatedGrowthPrice
            : (billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice);

          return (
            <div 
              key={plan.id}
              className={`rounded-2xl border flex flex-col justify-between p-6 relative transition-all duration-300 ${
                plan.popular 
                ? 'border-indigo-500/80 bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950 shadow-[0_15px_35px_rgba(99,102,241,0.15)] md:-translate-y-2.5 scale-102 hover:border-indigo-400' 
                : 'border-white/5 bg-slate-950/50 hover:border-white/10'
              }`}
            >
              {/* Most Popular Ribbon Badge */}
              {plan.popular && (
                <div className="absolute top-[-11px] right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-mono text-[9px] font-extrabold tracking-widest uppercase shadow">
                  <Sparkles className="w-2.5 h-2.5 text-white animate-spin" style={{ animationDuration: '4s' }} />
                  Most Popular Choice
                </div>
              )}

              {/* Title, rating, desc */}
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">{plan.name}</h3>
                <p className="text-slate-500 text-xs mt-2.5 font-sans leading-relaxed min-h-[40px]">{plan.description}</p>
                
                {/* Micro Price display */}
                <div className="mt-6 flex items-baseline gap-1.5 py-4 border-b border-white/5 mb-6">
                  <span className="text-3xl font-extrabold text-white font-mono">${finalPrice}</span>
                  <span className="text-xs text-slate-400 font-mono">/ {billingCycle === 'monthly' ? 'mo' : 'yr_annual'}</span>
                </div>

                {/* Checklist */}
                <span className="text-[10px] font-mono text-slate-400 block mb-3 font-semibold uppercase tracking-wider">Plan Inclusions:</span>
                <ul className="space-y-2.5 text-xs text-slate-300 font-sans font-light">
                  {plan.features.map((feat, index) => (
                    <li key={index} className="flex items-start gap-2.5 leading-normal">
                      <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA button at bottom */}
              <div className="mt-8 border-t border-white/5 pt-5">
                <button
                  onClick={() => handlePlanCtaClick(plan.id, plan.name)}
                  id={`btn-pricing-cta-${plan.id}`}
                  className={`w-full py-3.5 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5 ${
                    plan.popular
                    ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white border border-indigo-400 hover:shadow-[0_4px_20px_#6366f1]'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 hover:bg-slate-850 hover:text-white'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Enterprise compliance card footer overlay */}
      <div className="mt-12 p-4.5 rounded-xl border border-white/5 bg-slate-950/20 max-w-2xl mx-auto flex items-center gap-3 justify-center text-center backdrop-blur-sm shadow-md">
        <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0" />
        <span className="text-xs text-slate-400 font-mono">
          All client tiers are fully guarded by 256-bit encryption pipelines. SSL secured endpoints.
        </span>
      </div>

    </div>
  );
}
