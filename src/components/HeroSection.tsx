import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Play, Sparkles, Activity, Shield, Users, ArrowRight, Layers } from 'lucide-react';

interface HeroProps {
  onExplorePlayground: () => void;
  onExploreCalculator: () => void;
  onSignUpOpen: () => void;
}

export default function HeroSection({ onExplorePlayground, onExploreCalculator, onSignUpOpen }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  // Floating background blobs refs for GSAP
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);
  const blob4Ref = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<'analytics' | 'pipelines' | 'settings'>('analytics');
  const [metricProgress, setMetricProgress] = useState(78);

  useEffect(() => {
    // GSAP context to ensure safe animation cleanup
    const ctx = gsap.context(() => {
      // Background Orbs Random Drifting
      const animateBlob = (el: HTMLDivElement | null, targetX: number, targetY: number, duration: number) => {
        if (!el) return;
        gsap.to(el, {
          x: `random(-${targetX}, ${targetX})`,
          y: `random(-${targetY}, ${targetY})`,
          duration: duration,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      };

      animateBlob(blob1Ref.current, 120, 100, 8);
      animateBlob(blob2Ref.current, 140, 120, 11);
      animateBlob(blob3Ref.current, 100, 140, 9);
      animateBlob(blob4Ref.current, 150, 90, 13);

      // Hero content animations on load
      const tl = gsap.timeline();
      tl.fromTo(titleRef.current, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
      )
      .fromTo(subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 0.8, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(ctaRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.5'
      )
      .fromTo(dashboardRef.current,
        { y: 80, opacity: 0, rotateX: 12 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2, ease: 'power4.out' },
        '-=0.6'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Update mock metric preview dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      setMetricProgress(prev => {
        const next = prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 4);
        return Math.max(70, Math.min(98, next));
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Mouse move parallax effect on the Hero Glass Card Mockup
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dashboardRef.current) return;
    const { left, top, width, height } = dashboardRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    
    gsap.to(dashboardRef.current, {
      rotateY: x * 0.03,
      rotateX: -y * 0.03,
      transformPerspective: 1000,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    if (!dashboardRef.current) return;
    gsap.to(dashboardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  };

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 md:px-8 overflow-hidden bg-[#0A0B10] text-[#E4E6ED] pt-28 md:pt-32 pb-20"
    >
      {/* Mesh Gradient Background Circles with Glassmorphism Blend */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Grids overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-20" />
        
        {/* Floating gradient light orbs */}
        <div 
          ref={blob1Ref} 
          className="absolute top-1/4 left-1/4 w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-indigo-600/20 blur-[100px] md:blur-[130px]" 
        />
        <div 
          ref={blob2Ref} 
          className="absolute top-1/3 right-1/4 w-[280px] md:w-[450px] h-[280px] md:h-[450px] rounded-full bg-purple-600/15 blur-[90px] md:blur-[120px]" 
        />
        <div 
          ref={blob3Ref} 
          className="absolute bottom-1/4 left-1/3 w-[300px] md:w-[400px] h-[300px] md:h-[400px] rounded-full bg-teal-500/10 blur-[80px] md:blur-[110px]" 
        />
        <div 
          ref={blob4Ref} 
          className="absolute top-10 right-10 w-[200px] h-[200px] rounded-full bg-fuchsia-600/10 blur-[60px]" 
        />
        
        {/* Static subtle lighting */}
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[60%] h-[350px] bg-indigo-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative max-w-6xl w-full mx-auto text-center z-10 flex flex-col items-center">
        {/* Top Mini Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-950/40 text-xs text-indigo-300 font-medium tracking-wide mb-6 backdrop-blur-md animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Vortex AI 2.0 Engine is Live</span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
        </div>

        {/* Headline */}
        <h1 
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-7xl font-sans tracking-tight font-extrabold max-w-4xl text-transparent bg-clip-text bg-gradient-to-b from-white via-[#E2E8F0] to-[#94A3B8] leading-[1.1] mb-6 select-none"
        >
          Automate Beyond <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Human Speed
          </span>
        </h1>

        {/* Subtitle */}
        <p 
          ref={subtitleRef}
          className="text-lg md:text-xl text-[#94A3B8] max-w-2xl font-sans font-light leading-relaxed mb-10 text-center opacity-0"
        >
          An infinitely adaptable glassmorphic automation command center. Orchestrate LLMs, system workflows, and operational APIs in a single stunning sandbox.
        </p>

        {/* CTA Container */}
        <div 
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto opacity-0 mb-16"
        >
          <button
            onClick={onSignUpOpen}
            id="btn-hero-signup"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white font-medium hover:from-indigo-400 hover:to-purple-500 transition-all duration-300 shadow-[0_4px_30px_rgba(99,102,241,0.2)] hover:shadow-[0_4px_40px_rgba(99,102,241,0.4)] hover:-translate-y-0.5 border border-indigo-400/30 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Launch Command Center</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onExplorePlayground}
            id="btn-hero-playground"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#141521]/60 text-slate-300 hover:text-white transition-all duration-300 border border-slate-700/50 hover:border-indigo-500/50 backdrop-blur-xl flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-400 group-hover:fill-indigo-400 group-hover:text-indigo-400 transition-all" />
            <span>Interactive Demo</span>
          </button>
        </div>

        {/* Interactive Glassmorphic Preview Dashboard Mockup */}
        <div 
          ref={dashboardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full max-w-4xl rounded-2xl border border-white/10 bg-white/5 p-3 md:p-4 backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transform-gpu opacity-0 cursor-default select-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Card Glass Sheen Overlay */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none" />

          {/* Inner Content Area */}
          <div className="w-full rounded-xl bg-slate-950/80 overflow-hidden border border-white/5">
            {/* Window controls */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/60 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-[11px] text-slate-500 font-mono ml-3">vortex_command_system_v2.0</span>
              </div>
              
              {/* Fake Sub-tabs */}
              <div className="flex bg-slate-950 px-1 py-0.5 rounded-lg border border-white/5 text-[11px] font-medium font-mono text-slate-400">
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${activeTab === 'analytics' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-slate-200'}`}
                >
                  Metrics
                </button>
                <button
                  onClick={() => setActiveTab('pipelines')}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${activeTab === 'pipelines' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-slate-200'}`}
                >
                  Automations
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${activeTab === 'settings' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-slate-200'}`}
                >
                  System
                </button>
              </div>
            </div>

            {/* Display active tab content */}
            <div className="p-4 md:p-6 min-h-[220px] md:min-h-[280px]">
              {activeTab === 'analytics' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs text-slate-500 font-mono">CORE LATENCY</span>
                      <Activity className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="text-2xl font-bold font-mono tracking-tight text-white mb-1">2.41 ms</div>
                    <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                      <span>↓ 18.2% vs baseline</span>
                    </div>
                    {/* Tiny micro graphic */}
                    <div className="mt-3 h-[4px] w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: '42%' }}></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs text-slate-500 font-mono">LLM THROUGHPUT</span>
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="text-2xl font-bold font-mono tracking-tight text-white mb-1">{metricProgress}%</div>
                    <div className="text-[11px] text-indigo-300 flex items-center gap-1 font-mono">
                      <span>Active queue capacity</span>
                    </div>
                    {/* Dynamic graphic bar */}
                    <div className="mt-3 h-[4.5px] w-full bg-slate-800 rounded-full overflow-hidden transition-all duration-500">
                      <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{ width: `${metricProgress}%` }}></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs text-slate-500 font-mono">SUCCESS RATE</span>
                      <Shield className="w-4 h-4 text-teal-400" />
                    </div>
                    <div className="text-2xl font-bold font-mono tracking-tight text-white mb-1">99.992%</div>
                    <div className="text-[11px] text-teal-400 flex items-center gap-1 font-mono">
                      <span>Zero-fault operations</span>
                    </div>
                    <div className="mt-3 h-[4px] w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full" style={{ width: '99.9%' }}></div>
                    </div>
                  </div>

                  {/* Visual Chart Placeholder */}
                  <div className="col-span-1 md:col-span-3 mt-2 p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-slate-400 font-mono">REALTIME WORKFLOW CONCURRENCY</span>
                      <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                        841 Active Flows
                      </span>
                    </div>
                    {/* Simulated visual bar charts */}
                    <div className="h-20 flex items-end gap-1.5 md:gap-2 pt-2">
                      {[40, 55, 45, 60, 50, 75, 65, 80, 70, 95, 85, 90, 75, 60, 85, 90, 95, 100, 80, 85, 70, 75, 90, 98, 85, 92, 99].map((h, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-gradient-to-t from-indigo-900/40 via-indigo-600/60 to-purple-500 rounded-t-sm transition-all duration-700"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'pipelines' && (
                <div className="flex flex-col gap-3 max-w-lg mx-auto py-2">
                  <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-slate-900/80">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center border border-pink-500/30 text-pink-400">
                        ⚡
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Stripe Event Webhook</div>
                        <div className="text-[10px] text-slate-500">Trigger: On Payment Success</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">Active</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-slate-900/80">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 text-indigo-400">
                        💡
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Gemini Categorization Node</div>
                        <div className="text-[10px] text-slate-500">Action: Tag customer & summarize feedback</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">Active</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-slate-900/80">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center border border-teal-500/30 text-teal-400">
                        📣
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Slack Team Alert Router</div>
                        <div className="text-[10px] text-slate-500">Action: Broadcast summary report</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-mono border border-amber-500/20">Muted</span>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5 max-w-md mx-auto">
                  <span className="text-slate-500 text-[11px] font-mono block mb-3">CLUSTER_STATUS__OK</span>
                  <div className="flex justify-between items-center py-2 border-b border-slate-800">
                    <span className="text-xs text-slate-300">Global API Gateway</span>
                    <span className="text-xs text-emerald-400 font-mono">ONLINE (100%)</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-800">
                    <span className="text-xs text-slate-300">Database Read Replica</span>
                    <span className="text-xs text-emerald-400 font-mono">ONLINE (99.998%)</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-slate-300">Gemini Compute Clusters</span>
                    <span className="text-xs text-indigo-400 font-mono">HEALTHY (US-East)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Panel */}
            <div className="flex items-center justify-between px-6 py-2.5 bg-slate-950/90 border-t border-white/5 text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse" />
                Live Feed Secured
              </span>
              <span>VORTEX-ENGINE-24-H</span>
            </div>
          </div>
        </div>

        {/* Quick Links / Anchors */}
        <div className="flex items-center gap-4 text-xs font-mono text-[#64748B] mt-8 hover:text-[#94A3B8] transition-all cursor-pointer">
          <button onClick={onExploreCalculator} className="hover:underline cursor-pointer">Explore ROI Savings</button>
          <span>•</span>
          <button onClick={onExplorePlayground} className="hover:underline cursor-pointer">Play Workflow Sandbox</button>
        </div>
      </div>
    </section>
  );
}
