import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { 
  Shield, 
  Workflow, 
  Cpu, 
  Globe, 
  Fingerprint, 
  Zap, 
  CheckCircle,
  Database,
  ArrowRight
} from 'lucide-react';

export default function BentoFeatures() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chipsContainerRef = useRef<HTMLDivElement>(null);
  const [activeLatencyNode, setActiveLatencyNode] = useState('US_EAST');

  const integrations = [
    { label: 'Stripe', logo: '💳', bg: 'bg-emerald-500/10 text-emerald-300' },
    { label: 'GitHub', logo: '🐙', bg: 'bg-slate-500/10 text-slate-300' },
    { label: 'Jira', logo: '📘', bg: 'bg-blue-500/10 text-blue-300' },
    { label: 'Discord', logo: '👾', bg: 'bg-indigo-500/10 text-indigo-300' },
    { label: 'Slack', logo: '💬', bg: 'bg-pink-500/10 text-pink-300' },
    { label: 'HubSpot', logo: '🦊', bg: 'bg-orange-500/10 text-orange-300' },
    { label: 'Notion', logo: '📝', bg: 'bg-zinc-500/10 text-zinc-300' },
    { label: 'Postgres', logo: '🐘', bg: 'bg-sky-500/10 text-sky-300' },
  ];

  useEffect(() => {
    // Elegant micro-float animation on integration chips using GSAP
    if (!chipsContainerRef.current) return;
    const chips = chipsContainerRef.current.children;

    const ctx = gsap.context(() => {
      Array.from(chips).forEach((chip, i) => {
        const el = chip as HTMLElement;
        gsap.to(el, {
          y: 'random(-6, 6)',
          x: 'random(-4, 4)',
          duration: `random(3, 5)`,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: i * 0.15,
        });
      });
    }, chipsContainerRef);

    return () => ctx.revert();
  }, []);

  const latencyTable = [
    { id: 'US_EAST', location: 'N. Virginia, USA', latency: '4.8ms', status: 'Optimal' },
    { id: 'EU_WEST', location: 'Frankfurt, DE', latency: '12.4ms', status: 'Optimal' },
    { id: 'AP_SOUTH', location: 'Singapore', latency: '22.1ms', status: 'Optimal' },
    { id: 'SA_EAST', location: 'São Paulo, BR', latency: '28.5ms', status: 'Nominal' },
  ];

  return (
    <div ref={containerRef} className="w-full">
      {/* Block Headline */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-semibold tracking-widest text-[#06b6d4] uppercase bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/25">
          CORE UTILITIES
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight">
          Engineered for Extreme Velocity
        </h2>
        <p className="text-[#94A3B8] text-sm mt-3 font-sans font-light leading-relaxed">
          Behind our pristine glass surfaces sits an industrial automation framework designed to handle mission-critical corporate infrastructure at speed.
        </p>
      </div>

      {/* Grid Layout (Bento Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[280px]">
        
        {/* Box 1 (Triple Height / Double Column or simple layout - let's make it nicely proportioned) */}
        {/* Card 1: Main Platform Security (Double Column wide, standard height) */}
        <div className="md:col-span-2 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-950/60 p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-lg group hover:border-indigo-500/40 transition-all duration-300">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Shield className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-mono tracking-widest text-indigo-400 font-semibold uppercase">SECURE PROTOCOLS</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">Enterprise Compliance Guard</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-lg font-sans font-light leading-relaxed">
              Every workflow executes in isolated, hardware-virtualized sandboxes. Zero-Trust Access models safeguard proprietary corporate parameters, database connection details, and API authentication state.
            </p>
          </div>

          {/* Decortive checklist */}
          <div className="grid grid-cols-2 gap-2 mt-4 max-w-md relative z-10 font-mono text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>SOC-2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>GDPR Compliance Model</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>TLS 1.3 / AES-256</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>Multi-Factor IAM Roles</span>
            </div>
          </div>
        </div>

        {/* Card 2: Latency Status Table (Single Column wide, Double Height) */}
        <div className="row-span-1 md:row-span-2 rounded-2xl border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-lg group hover:border-cyan-500/40 transition-all duration-300">
          <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-cyan-500 to-blue-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Globe className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-mono tracking-widest text-cyan-400 font-semibold uppercase">GLOBAL LATENCY</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">Ultra-low Edge Routing</h3>
            <p className="text-slate-400 text-xs mt-2 font-sans font-light leading-relaxed">
              Vortex workflow kernels deploy across 12 distributed regional points of presence (PoPs), executing events right next to your API clients.
            </p>
          </div>

          {/* Interactive Latency list */}
          <div className="space-y-2 mt-4 font-mono text-[11px] flex-1 flex flex-col justify-center">
            {latencyTable.map((item) => (
              <div 
                key={item.id}
                onMouseEnter={() => setActiveLatencyNode(item.id)}
                className={`p-2 rounded-lg border flex items-center justify-between transition ${
                  activeLatencyNode === item.id 
                  ? 'border-cyan-500/30 bg-cyan-950/15 text-white' 
                  : 'border-white/5 bg-slate-900/40 text-slate-400 hover:border-white/10 hover:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${activeLatencyNode === item.id ? 'bg-cyan-400 animate-ping' : 'bg-slate-600'}`} />
                  <span className="truncate">{item.location}</span>
                </div>
                <div className="flex items-center gap-3 font-semibold text-right">
                  <span className={activeLatencyNode === item.id ? 'text-cyan-300' : 'text-slate-300'}>{item.latency}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[10px] text-slate-500 font-mono text-center pt-3 border-t border-white/5">
            Avg. Concurrency Response: 12ms
          </div>
        </div>

        {/* Card 3: Integrations Board (Double Column wide, standard height) */}
        <div className="md:col-span-2 rounded-2xl border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-lg group hover:border-pink-500/40 transition-all duration-300">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pink-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />

          {/* Side Grids background pattern */}
          <div className="absolute right-0 top-0 w-1/3 h-full pointer-events-none opacity-20 [mask-image:linear-gradient(to_left,white,transparent)]" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                  <Workflow className="w-4.5 h-4.5" />
                </div>
                <span className="text-xs font-mono tracking-widest text-pink-400 font-semibold uppercase">INTEGRATIONS</span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Connect Any Service</h3>
              <p className="text-slate-400 text-xs mt-2 font-sans font-light leading-relaxed">
                Wire up triggers and responses to external tools in seconds. Vortex ships with native connection pipelines to core developer tools, databases, custom webhooks, and billing gateways.
              </p>
            </div>

            {/* GSAP animated floating integration chips */}
            <div 
              ref={chipsContainerRef}
              className="flex flex-wrap gap-2.5 max-h-[160px] overflow-hidden select-none py-2 justify-center pl-2"
            >
              {integrations.map((item, index) => (
                <div 
                  key={index}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border border-white/5 backdrop-blur-md flex items-center gap-2 shadow-lg transition duration-200 hover:border-pink-500/30 cursor-default ${item.bg}`}
                >
                  <span className="text-sm">{item.logo}</span>
                  <span className="font-mono">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 4: Gemini Core Engine (Single Column wide, standard height) */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#11121d] to-[#0d0e16] p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-lg group hover:border-purple-500/40 transition-all duration-300">
          <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-purple-500/10 blur-[40px] rounded-full pointer-events-none group-hover:bg-purple-500/20 transition-colors" />

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Cpu className="w-4.5 h-4.5 animate-pulse" />
              </div>
              <span className="text-xs font-mono tracking-widest text-purple-400 font-semibold uppercase">AI DRIVER</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">Gemini Autonomy</h3>
            <p className="text-slate-400 text-xs mt-2 font-sans font-light leading-relaxed">
              Every workflow has direct native access to full-range Gemini generative parsing. Generate structured outputs, translate emails, and route events instantly based on textual intention.
            </p>
          </div>

          <div className="text-[11px] font-mono text-purple-300 flex items-center gap-1.5 font-semibold group-hover:underline cursor-pointer">
            <span>Query API guidelines</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 5: Performance Core (Single Column wide, standard height) */}
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-lg group hover:border-indigo-500/40 transition-all duration-300">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Zap className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-mono tracking-widest text-orange-400 font-semibold uppercase">CRON SPEED</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">Async Pipeline Loop</h3>
            <p className="text-slate-400 text-xs mt-2 font-sans font-light leading-relaxed">
              Built on lightweight V8 isolate runtimes, our async loop eliminates normal API cold-start penalties altogether. Triggers fire instantly and run immediately.
            </p>
          </div>

          <div className="text-[10px] text-slate-500 font-mono border-t border-white/5 pt-3 flex justify-between items-center">
            <span>Execution Latency</span>
            <span className="text-white bg-slate-900 border border-white/10 px-1.5 py-0.5 rounded text-[9px]">0.08ms Overhead</span>
          </div>
        </div>

      </div>
    </div>
  );
}
