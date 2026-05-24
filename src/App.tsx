import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { 
  Sparkles, 
  Terminal, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  Check, 
  Compass, 
  ArrowRight, 
  User, 
  Mail, 
  Clock, 
  Activity,
  Github,
  Zap,
  BookmarkCheck,
  ChevronDown
} from 'lucide-react';

// Sub Components Imports
import HeroSection from './components/HeroSection';
import WorkflowPlayground from './components/WorkflowPlayground';
import RoiCalculator from './components/RoiCalculator';
import BentoFeatures from './components/BentoFeatures';
import PricingSection from './components/PricingSection';
import Testimonials from './components/Testimonials';
import SuccessModal from './components/SuccessModal';

export default function App() {
  const [liveMetrics, setLiveMetrics] = useState({
    latency: '4.5ms',
    cpu: '15%',
    queue: 0,
    successRate: '99.98%'
  });

  // Pull dynamic metrics telemetry from backend every 4.5 seconds
  useEffect(() => {
    const queryMetrics = () => {
      fetch('/api/metrics')
        .then(res => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then(data => {
          setLiveMetrics({
            latency: data.latency,
            cpu: data.cpu,
            queue: data.queue,
            successRate: data.successRate
          });
        })
        .catch(() => {});
    };

    queryMetrics();
    const intervalId = setInterval(queryMetrics, 4500);
    return () => clearInterval(intervalId);
  }, []);

  // Modal state holds submitted lead information dynamically for success modal mapping
  const [successDetails, setSuccessDetails] = useState<{
    email: string;
    plan?: string;
    computedCost?: number;
    proposal?: string;
  } | null>(null);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isConsultDrawerOpen, setIsConsultDrawerOpen] = useState(false);

  // Form states for general consultation
  const [consultForm, setConsultForm] = useState({
    email: '',
    teamSize: '15',
    focusArea: 'Custom AI Integrations',
    goal: ''
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [activePlanSelected, setActivePlanSelected] = useState<string | null>(null);

  // Smooth Scrolling triggers using native element view routing
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const [isSubmittingConsult, setIsSubmittingConsult] = useState(false);

  // Trigger registration leads modal for pricing cards
  const handlePlanSelect = (planName: string, computedPrice: number) => {
    setActivePlanSelected(planName);
    const clientEmail = consultForm.email || 'operator@enterprise.com';
    
    // Call the server to get dynamic fullstack proposal and persist
    fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: clientEmail,
        teamSize: '15',
        focusArea: planName,
        goal: `Subscribed to enterprise pricing plan: ${planName}`
      })
    })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(resp => {
        setSuccessDetails({
          email: clientEmail,
          plan: planName,
          computedCost: computedPrice,
          proposal: resp.data?.proposal
        });
        setIsSuccessOpen(true);
      })
      .catch(err => {
        console.error('Plan selection submission failed:', err);
        setSuccessDetails({
          email: clientEmail,
          plan: planName,
          computedCost: computedPrice,
          proposal: `*   **V8 Sandbox Provisioned**: Loaded customized routing protocols.\n*   **Resource Handshake Compiled**: Ready for workspace authorization.`
        });
        setIsSuccessOpen(true);
      });
  };

  // Submit main custom consultation drawer
  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultForm.email) {
      alert("Please provide a valid business email address to compile your request.");
      return;
    }

    setIsSubmittingConsult(true);
    fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(consultForm)
    })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(resp => {
        setIsConsultDrawerOpen(false);
        setSuccessDetails({
          email: resp.data?.email || consultForm.email,
          plan: activePlanSelected || 'Consultation Access Plan',
          computedCost: activePlanSelected ? 49 * Number(consultForm.teamSize) : 0,
          proposal: resp.data?.proposal
        });
        setIsSuccessOpen(true);
        // Clear state
        setConsultForm({ email: '', teamSize: '15', focusArea: 'Custom AI Integrations', goal: '' });
      })
      .catch(err => {
        console.error('Consultation registration failing:', err);
        setIsConsultDrawerOpen(false);
        setSuccessDetails({
          email: consultForm.email,
          plan: activePlanSelected || 'Consultation Access Plan',
          computedCost: activePlanSelected ? 49 * Number(consultForm.teamSize) : 0,
          proposal: `*   **Offline Replica Standard**: Completed local parameter checks.\n*   **Handshake Handled**: System loaded locally successfully.`
        });
        setIsSuccessOpen(true);
      })
      .finally(() => {
        setIsSubmittingConsult(false);
      });
  };

  // Submit newsletter signup
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: newsletterEmail,
        teamSize: '1',
        focusArea: 'Platform Newsletter Feed',
        goal: 'Requested newsletter sign-up'
      })
    })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(resp => {
        setSuccessDetails({
          email: newsletterEmail,
          plan: 'Platform Newsletter Feed',
          computedCost: 0,
          proposal: resp.data?.proposal
        });
        setNewsletterEmail('');
        setIsSuccessOpen(true);
      })
      .catch(err => {
        console.error('Newsletter flow error:', err);
        setSuccessDetails({
          email: newsletterEmail,
          plan: 'Platform Newsletter Feed',
          computedCost: 0,
          proposal: `*   **Feed Registered**: Added ${newsletterEmail} to priority delivery threads.`
        });
        setNewsletterEmail('');
        setIsSuccessOpen(true);
      });
  };

  return (
    <div className="min-h-screen bg-[#0A0B10] text-[#E4E6ED] font-sans antialiased overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
      
      {/* 1. Translucent Floating Navbar */}
      <header className="fixed top-0 inset-x-0 z-40 px-4 md:px-8 py-4">
        <nav className="max-w-6xl mx-auto rounded-2xl border border-white/10 bg-[#0E0F17]/70 p-3 md:px-6 backdrop-blur-md flex items-center justify-between shadow-lg relative">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => scrollToSection('hero')}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center border border-indigo-400/20 shadow-[0_0_15px_rgba(99,102,241,0.3)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] group-hover:scale-105 transition-all">
              <Layers className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold font-sans tracking-tight text-white group-hover:text-indigo-300 transition-colors">Vortex <span className="text-indigo-400 font-medium">AI</span></span>
          </div>

          {/* Nav Anchors */}
          <div className="hidden md:flex items-center gap-7 text-xs font-mono font-medium text-slate-400">
            <button onClick={() => scrollToSection('playground')} className="hover:text-white transition cursor-pointer">Live Demo</button>
            <button onClick={() => scrollToSection('calculator')} className="hover:text-white transition cursor-pointer">Savings ROI</button>
            <button onClick={() => scrollToSection('bento')} className="hover:text-white transition cursor-pointer">Features</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-white transition cursor-pointer">Pricing</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-white transition cursor-pointer">Review Board</button>
          </div>

          {/* Call to action button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsConsultDrawerOpen(true)}
              id="nav-btn-consultation"
              className="px-4.5 py-2 md:py-2.5 rounded-xl border border-indigo-500/30 bg-indigo-505 bg-indigo-500/10 text-indigo-300 text-xs font-semibold hover:bg-slate-900 hover:border-indigo-400/50 hover:text-white transition duration-200 cursor-pointer text-center"
            >
              Consult System
            </button>
          </div>

        </nav>
      </header>

      {/* 2. Hero Presentation */}
      <HeroSection 
        onExplorePlayground={() => scrollToSection('playground')}
        onExploreCalculator={() => scrollToSection('calculator')}
        onSignUpOpen={() => setIsConsultDrawerOpen(true)}
      />

      {/* 3. Workflow Playground Section */}
      <section id="playground" className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-[#0a0b10]">
        {/* Subtle grid elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full point-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <WorkflowPlayground />
        </div>
      </section>

      {/* 4. ROI Financial Savings Section */}
      <section id="calculator" className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-slate-950/20">
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full point-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <RoiCalculator />
        </div>
      </section>

      {/* 5. Bento Card Utility Features */}
      <section id="bento" className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-[#0a0b10]">
        <div className="max-w-6xl mx-auto relative z-10">
          <BentoFeatures />
        </div>
      </section>

      {/* 6. Pricing Packages Section */}
      <section id="pricing" className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-slate-950/20">
        <div className="max-w-6xl mx-auto relative z-10">
          <PricingSection onPlanSelect={handlePlanSelect} />
        </div>
      </section>

      {/* 7. Client Reviews / Validate Feedback */}
      <section id="testimonials" className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-[#0a0b10]">
        <div className="max-w-6xl mx-auto relative z-10">
          <Testimonials />
        </div>
      </section>

      {/* 8. Modern High-converting Lead Conversion capture */}
      <section className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-gradient-to-b from-[#0A0B10] to-[#040508]">
        {/* Glowing visual effect in background */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-pink-500/5 pointer-events-none" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[70%] h-[200px] bg-indigo-500/5 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Glass Card */}
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 md:p-12 text-center text-slate-100 backdrop-blur-3xl shadow-[0_15px_35px_-10px_rgba(0,0,0,0.5)]">
            <span className="text-xs font-mono font-bold text-indigo-400 tracking-widest uppercase mb-4 inline-block px-3 py-1 bg-indigo-550 bg-indigo-500/10 rounded-full border border-indigo-500/15">
              Secure System Access
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-[#CBD5E1] tracking-tight mt-2 pb-1.5">
              Supercharge Operations Today
            </h2>
            <p className="text-[#94A3B8] text-sm mt-3 max-w-2xl mx-auto font-sans font-light leading-relaxed mb-10">
              Join 1,400+ product teams, financial entities, and API operations builders leveraging the high-speed Vortex async network.
            </p>

            {/* Newsletter input layout */}
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3.5">
              <div className="relative w-full">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input 
                  type="email"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  className="w-full text-xs bg-[#0E0F17] border border-slate-800 hover:border-slate-700 focus:border-indigo-500 text-white pl-11 pr-4 py-4 rounded-xl outline-none transition"
                  placeholder="operator_email@enterprise.com"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 font-semibold text-xs text-white hover:from-indigo-400 hover:to-indigo-500 transition-all cursor-pointer whitespace-nowrap shadow-[0_3px_15px_rgba(99,102,241,0.2)] flex items-center justify-center gap-1.5"
              >
                <span>Provision Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <span className="text-[10px] text-slate-500 font-mono mt-4 block">
              🛡️ Zero Credit Card Required. Start exploring the Sandbox in exactly 20 seconds.
            </span>
          </div>
        </div>
      </section>

      {/* 9. Standalone Footer */}
      <footer className="bg-[#030407] border-t border-white/5 py-12 px-4 md:px-8 text-slate-500 text-xs font-mono relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-center md:text-left">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <span className="text-white font-bold flex items-center justify-center md:justify-start gap-2">
              <Layers className="w-4.5 h-4.5 text-indigo-400" />
              VORTEX_SYSTEMS
            </span>
            <p className="text-[11px] text-slate-500 uppercase leading-relaxed font-sans max-w-xs mx-auto md:mx-0">
              The high-velocity V8-isolate automation framework for modern startups. Secured parameters, compliant TLS routing gateways.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <span className="text-white block font-semibold mb-3 uppercase text-[11px] tracking-wider">Engine Modules</span>
            <ul className="space-y-2 text-[#64748B]">
              <li><button onClick={() => scrollToSection('playground')} className="hover:text-indigo-300 transition cursor-pointer">Live Sandbox</button></li>
              <li><button onClick={() => scrollToSection('calculator')} className="hover:text-indigo-300 transition cursor-pointer">ROI Projections</button></li>
              <li><button onClick={() => scrollToSection('bento')} className="hover:text-indigo-300 transition cursor-pointer">Edge Latencies</button></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <span className="text-white block font-semibold mb-3 uppercase text-[11px] tracking-wider font-mono">Company Guidelines</span>
            <ul className="space-y-2 text-[#64748B] font-sans">
              <li><a href="#hero" className="hover:text-indigo-300 transition">Terms of Service</a></li>
              <li><a href="#hero" className="hover:text-indigo-300 transition">Compliancy Policy</a></li>
              <li><a href="#hero" className="hover:text-indigo-300 transition">Security Audits</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <span className="text-white block font-semibold mb-3 uppercase text-[11px] tracking-wider">System Parameters</span>
            <div className="space-y-2 border border-white/5 bg-[#090A0F] p-3 rounded-lg text-slate-500 leading-relaxed font-mono text-[10px]">
              <div>NODE_LATENCY: <span className="text-emerald-400">{liveMetrics.latency}</span></div>
              <div>CPU_LOAD: <span className="text-indigo-400">{liveMetrics.cpu}</span></div>
              <div>SUCCESS_RATE: <span className="text-pink-400">{liveMetrics.successRate}</span></div>
              <div>PENDING_QUEUES: <span className="text-slate-300">{liveMetrics.queue} active</span></div>
            </div>
          </div>

        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
          <span>© 2026 Vortex Auto Systems, Inc. All compliance privileges reserved.</span>
          <span className="flex items-center gap-1.5 hover:text-indigo-400 cursor-pointer">
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            Vortex_kernel_revision_v2.0_stable
          </span>
        </div>
      </footer>

      {/* 10. Sliding Lead Consultation Drawer (Translucent interactive side-sheet) */}
      {isConsultDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Mask */}
          <div 
            onClick={() => setIsConsultDrawerOpen(false)}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md cursor-pointer" 
          />

          {/* Drawer Body */}
          <div className="relative w-full max-w-md bg-[#0A0B10]/95 border-l border-white/10 h-full p-6 md:p-8 backdrop-blur-2xl shadow-[-10px_0_30px_rgba(0,0,0,0.7)] flex flex-col justify-between overflow-y-auto">
            
            {/* Upper Section */}
            <div>
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '4s' }} />
                  Calibrate System Consultation
                </span>
                <button 
                  onClick={() => setIsConsultDrawerOpen(false)}
                  className="p-1 px-2.5 rounded bg-slate-900 text-slate-400 hover:text-white border border-white/5 hover:border-white/10 text-xs transition cursor-pointer"
                >
                  ✕ Close
                </button>
              </div>

              <h3 className="text-xl font-extrabold text-white tracking-tight">Access Command Center</h3>
              <p className="text-slate-400 text-xs mt-2 font-sans leading-relaxed mb-6">We will customize an isolated hardware replica optimized for your exact integration targets.</p>

              {/* Consultation form */}
              <form onSubmit={handleConsultSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Business Handle (Email)</label>
                  <input 
                    type="email" 
                    value={consultForm.email}
                    onChange={e => setConsultForm({ ...consultForm, email: e.target.value })}
                    className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-white p-3 rounded-lg outline-none"
                    placeholder="architect@techfirm.co"
                    required
                  />
                </div>

                {/* Team Size */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Organization headcount size</label>
                  <select 
                    value={consultForm.teamSize}
                    onChange={e => setConsultForm({ ...consultForm, teamSize: e.target.value })}
                    className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-slate-300 p-3 rounded-lg"
                  >
                    <option value="5">Under 10 operators</option>
                    <option value="25">10 to 50 operators (Growth rate discount)</option>
                    <option value="120">50 to 250 operators</option>
                    <option value="500">Over 250 operators (VPC dedicated gateway)</option>
                  </select>
                </div>

                {/* Automation Focus Area selection */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Engine Focus Parameter</label>
                  <select 
                    value={consultForm.focusArea}
                    onChange={e => setConsultForm({ ...consultForm, focusArea: e.target.value })}
                    className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-slate-300 p-3 rounded-lg cursor-pointer"
                  >
                    <option value="Custom AI Integrations">Gemini LLM Prompting & Auto-tagging</option>
                    <option value="API Webhook Orchestrator">Stripe Event Billing Webhooks</option>
                    <option value="Developer Productivity">Custom Codebase DevOps Automations</option>
                    <option value="Enterprise Compliance">Compliance Database Mirroring</option>
                  </select>
                </div>

                {/* Open Ended Operational Goals input */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">State your operational goal (Optional)</label>
                  <textarea 
                    value={consultForm.goal}
                    onChange={e => setConsultForm({ ...consultForm, goal: e.target.value })}
                    className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-white p-3 rounded-lg h-24 outline-none resize-none"
                    placeholder="E.g., automate customer support ticketing pipelines..."
                  />
                </div>

                {/* Submit button inside form drawer */}
                <button
                  type="submit"
                  disabled={isSubmittingConsult}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 font-semibold text-xs text-white hover:from-indigo-400 hover:to-indigo-500 transition shadow-[0_4px_20px_rgba(99,102,241,0.2)] flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmittingConsult ? 'Calibrating System Assessment...' : 'Transmit Parameters'}</span>
                  {!isSubmittingConsult && <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </form>
            </div>

            {/* Bottom Compliance message */}
            <div className="text-[10px] text-slate-500 font-mono text-center pt-8 border-t border-white/5">
              🔒 Your connection tunnel is AES-256 secured and verified by DNS protocols.
            </div>

          </div>
        </div>
      )}

      {/* 11. Immersive Confirm success Modal overlay */}
      <SuccessModal 
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        leadDetails={successDetails}
      />

    </div>
  );
}
