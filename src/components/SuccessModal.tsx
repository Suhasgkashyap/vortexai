import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Check, X, BookmarkCheck, ArrowRight, ExternalLink } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  leadDetails?: {
    email: string;
    plan?: string;
    computedCost?: number;
    proposal?: string;
  } | null;
}

export default function SuccessModal({ isOpen, onClose, title = 'Application Provisioned Successfully', leadDetails }: SuccessModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Zoom and fade intro for the main card using GSAP
    gsap.fromTo(modalRef.current,
      { scale: 0.85, opacity: 0, y: 30 },
      { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }
    );

    gsap.fromTo(backgroundRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3 }
    );

    // 2. Confetti elements GSAP physical trigger
    if (!particleContainerRef.current) return;
    const particles = particleContainerRef.current.children;

    Array.from(particles).forEach((dot) => {
      const el = dot as HTMLElement;
      // Set random initial states directly
      gsap.set(el, { x: 0, y: 0, scale: 'random(0.5, 1.2)', opacity: 1 });
      
      // Explosion outwards randomly
      gsap.to(el, {
        x: 'random(-140, 140)',
        y: 'random(-120, 120)',
        rotation: 'random(-360, 360)',
        opacity: 0,
        scale: 0.2,
        duration: 'random(1.2, 2)',
        ease: 'power3.out',
        delay: 'random(0.1, 0.3)',
      });
    });

  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Heavy Blur Backdrop */}
      <div 
        ref={backgroundRef}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-lg cursor-pointer" 
      />

      {/* Confetti Spawner container */}
      <div ref={particleContainerRef} className="absolute pointer-events-none z-10 w-2 h-2">
        {Array.from({ length: 32 }).map((_, i) => (
          <div 
            key={i} 
            className={`absolute w-3 h-3 rounded-full opacity-0 ${
              i % 4 === 0 ? 'bg-indigo-400 shadow-[0_0_10px_#6366f1]' : 
              i % 4 === 1 ? 'bg-purple-400 shadow-[0_0_10px_#a855f7]' : 
              i % 4 === 2 ? 'bg-pink-400 shadow-[0_0_10px_#ec4899]' : 
              'bg-teal-400 shadow-[0_0_10px_#14b8a6]'
            }`} 
          />
        ))}
      </div>

      {/* Modal Card content */}
      <div 
        ref={modalRef}
        className="relative max-w-md w-full rounded-2xl border border-white/10 bg-slate-900/90 p-6 backdrop-blur-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] z-20 flex flex-col justify-between overflow-hidden text-center select-none"
      >
        {/* Glow sheen overhead */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        
        {/* Close Button absolute */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 bg-slate-950/40 text-slate-400 hover:text-white hover:border-white/10 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Checked confirmation Icon Badge */}
        <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 relative mt-3">
          <Check className="w-5.5 h-5.5 animate-pulse" />
          <span className="absolute inset-0 rounded-full bg-emerald-500/5 animate-ping" />
        </div>

        {/* Copy text variables */}
        <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
        
        <p className="text-slate-400 text-xs mt-3.5 font-sans leading-relaxed">
          The Vortex operating network successfully registered your lead variables. Our technical team is compiling sandbox specifications.
        </p>

        {/* Dynamic Details block */}
        {leadDetails && (
          <div className="mt-5 space-y-4">
            <div className="p-4 rounded-xl border border-white/5 bg-slate-950/60 text-left space-y-2 font-mono text-[11px]">
              <div className="flex justify-between border-b border-white/5 pb-1.5 text-slate-500">
                <span>PARAMETER RECORD</span>
                <span className="text-indigo-400">VERIFIED</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Client Handle:</span>
                <span className="text-white truncate max-w-[180px]" title={leadDetails.email}>{leadDetails.email}</span>
              </div>
              {leadDetails.plan && (
                <div className="flex justify-between text-slate-300">
                  <span>Selected Tier:</span>
                  <span className="text-purple-300">{leadDetails.plan}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-300">
                <span>Monthly Budget:</span>
                <span className="text-emerald-400">${leadDetails.computedCost || 0} USD</span>
              </div>
            </div>

            {leadDetails.proposal && (
              <div className="p-4 rounded-xl border border-indigo-500/15 bg-indigo-950/15 text-left space-y-3 font-sans text-xs">
                <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-indigo-500/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse animate-duration-1000" />
                  Vortex AI System Assessment
                </div>
                <div className="text-slate-300 leading-relaxed font-light space-y-2 max-h-48 overflow-y-auto pr-1 select-text">
                  {leadDetails.proposal.split('\n').map((line, idx) => {
                    const l = line.trim();
                    if (!l) return null;
                    if (l.startsWith('*') || l.startsWith('-')) {
                      const cleanItem = l.replace(/^[\*\-\s]+/, '');
                      return (
                        <div key={idx} className="flex gap-2 items-start text-[11px] leading-relaxed">
                          <span className="text-indigo-400 font-bold shrink-0 mt-1">▪</span>
                          <span className="text-slate-300 font-sans">{cleanItem}</span>
                        </div>
                      );
                    }
                    return <p key={idx} className="text-[11px] text-slate-400 font-sans">{l}</p>;
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10 mt-5 font-sans text-[10.5px] text-indigo-300 text-center">
          👉 We sent a custom operational brief to <strong className="font-semibold text-indigo-200">{leadDetails?.email || 'your email'}</strong>. Please verify security keys.
        </div>

        {/* Bottom actions */}
        <div className="mt-6 flex flex-col gap-2.5">
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-400 hover:to-purple-500 font-semibold text-white rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer transition shadow-[0_4px_20px_rgba(99,102,241,0.2)]"
          >
            <span>Proceed to Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-850/80 text-slate-400 hover:text-white rounded-xl text-xs font-medium cursor-pointer transition border border-slate-800"
          >
            Acknowledge System
          </button>
        </div>

      </div>
    </div>
  );
}
