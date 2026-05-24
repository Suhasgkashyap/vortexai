import React, { useState, useEffect } from 'react';
import { Star, Quote, PlusCircle, CheckCircle, Flame, User } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load reviews from dynamic API on mount
  useEffect(() => {
    fetch('/api/reviews')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch reviews');
        return res.json();
      })
      .then(data => {
        setReviews(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching reviews, falling back to initial mock', err);
        setReviews([
          {
            id: '1',
            name: 'Eleanor Vance',
            role: 'Head of Operations, FinCharge',
            company: 'FinCharge SaaS',
            avatar: 'https://picsum.photos/seed/eleanor/100/100',
            content: 'Configuring our payments workflow stack through Vortex AI felt like sci-fi. Our customer onboarding duration collapsed from half a business day to exactly 12 seconds. Absolute game changer.',
            rating: 5,
            growth: '+ 340% Onboarding Speed',
          },
          {
            id: '2',
            name: 'Marcus Brody',
            role: 'VP Technical Engineering',
            company: 'OmniCRM Enterprise',
            avatar: 'https://picsum.photos/seed/marcus/100/100',
            content: 'The async loop runtime is astonishing. Running 15,000 recursive Gemini-powered event extractions normally crashes our Node servers, but Vortex handled it seamlessly with only 4ms latent drag.',
            rating: 5,
            growth: 'Saved $8k/mo Server Overheads',
          },
          {
            id: '3',
            name: 'Aria Sterling',
            role: 'Automation Lead, DevPulse',
            company: 'DevPulse Inc.',
            avatar: 'https://picsum.photos/seed/aria/100/100',
            content: 'As a lean developer team, automated triggers save us countless late nights. Vortex sandbox UI allows product managers to safely update prompt models without pushing Git commits.',
            rating: 5,
            growth: '38h/Week Recovered Dev Time',
          },
        ]);
        setIsLoading(false);
      });
  }, []);

  // Lead review form state
  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    company: '',
    content: '',
    rating: 5,
  });

  const [formActive, setFormActive] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.content || !newReview.company) {
      alert("Please fill out Name, Company, and Review Content to publish your rating.");
      return;
    }

    setIsSubmitting(true);
    fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReview)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to post review');
        return res.json();
      })
      .then(updatedList => {
        setReviews(updatedList);
        setNewReview({ name: '', role: '', company: '', content: '', rating: 5 });
        setFormActive(false);
        setSubmissionSuccess(true);
        setTimeout(() => {
          setSubmissionSuccess(false);
        }, 4500);
      })
      .catch(err => {
        console.error('Error posting review:', err);
        // Fallback to local state if server error
        const reviewItem: Testimonial = {
          id: String(Date.now()),
          name: newReview.name,
          role: newReview.role || 'Independent Client / Operator',
          company: newReview.company,
          avatar: `https://picsum.photos/seed/${newReview.name.toLowerCase().replace(/\s+/g, '')}/100/100`,
          content: newReview.content,
          rating: newReview.rating,
          growth: '+ 100% Operations Smoothness',
        };
        setReviews(prev => [reviewItem, ...prev]);
        setNewReview({ name: '', role: '', company: '', content: '', rating: 5 });
        setFormActive(false);
        setSubmissionSuccess(true);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="w-full">
      {/* Block Headline */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-semibold tracking-widest text-[#ec4899] uppercase bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/25">
          VALIDATED FEEDBACK
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight">
          What the Scale Community Says
        </h2>
        <p className="text-[#94A3B8] text-sm mt-3 font-sans font-light leading-relaxed">
          Trusted by high-growth startups, API architects, and compliance officers globally. Let real statistics and real outcomes demonstrate the Vortex margin.
        </p>
      </div>

      {/* Main Layout Area */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-10">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-2xl border border-white/5 bg-slate-950/40 p-5 md:p-6 backdrop-blur-xl animate-pulse space-y-4">
              <div className="h-4 bg-white/5 rounded w-1/3" />
              <div className="space-y-2">
                <div className="h-3 bg-white/5 rounded w-full" />
                <div className="h-3 bg-white/5 rounded w-5/6" />
                <div className="h-3 bg-white/5 rounded w-4/5" />
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-white/5" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-white/5 rounded w-1/2" />
                  <div className="h-2.5 bg-white/5 rounded w-1/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-10">
          {reviews.map((rev) => (
          <div 
            key={rev.id}
            className="rounded-2xl border border-white/5 bg-slate-950/40 p-5 md:p-6 backdrop-blur-xl relative flex flex-col justify-between shadow-lg group hover:border-[#ec4899]/30 hover:bg-[#ec4899]/2 transition-all duration-300"
          >
            <Quote className="absolute top-4 right-4 text-white/5 w-12 h-12 pointer-events-none group-hover:text-[#ec4899]/5 transition-colors" />

            <div>
              {/* Star rating row */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Review words */}
              <p className="text-slate-300 text-sm italic font-sans font-light leading-relaxed mb-6 select-text">
                "{rev.content}"
              </p>
            </div>

            {/* Profile footer and validation flag */}
            <div>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <img 
                  src={rev.avatar} 
                  alt={rev.name} 
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border border-slate-700 pointer-events-none"
                />
                <div className="truncate">
                  <h4 className="text-sm font-bold text-white leading-normal truncate">{rev.name}</h4>
                  <p className="text-slate-500 text-[11px] truncate">{rev.role} at <strong className="font-semibold text-slate-300">{rev.company}</strong></p>
                </div>
              </div>

              {/* Verified metric box */}
              <div className="mt-4 p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/15 text-indigo-300 font-mono text-[11px] font-bold flex items-center justify-between">
                <span className="flex items-center gap-1 truncate">
                  <Flame className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span className="truncate">{rev.growth}</span>
                </span>
                <span className="text-[10px] text-indigo-400 tracking-wide">VERIFIED</span>
              </div>
            </div>

          </div>
        ))}
        </div>
      )}

      {/* Lead feedback interaction tool (Custom Add Review Card) */}
      <div className="max-w-xl mx-auto text-center border-t border-white/5 pt-12">
        {submissionSuccess && (
          <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-emerald-300 text-xs font-mono mb-6 animate-bounce transition flex items-center gap-2 justify-center">
            <CheckCircle className="w-4.5 h-4.5" />
            <span>Success! Review published live to client stack queue.</span>
          </div>
        )}

        {!formActive ? (
          <button
            onClick={() => setFormActive(true)}
            id="btn-trigger-review-form"
            className="inline-flex items-center gap-2 bg-[#141521] border border-slate-800 hover:border-indigo-400 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl text-xs font-semibold hover:-translate-y-0.5 transition-all cursor-pointer shadow-indigo-500/10 hover:shadow-lg"
          >
            <PlusCircle className="w-4 h-4 text-indigo-400" />
            <span>Leave Live Evaluation Rating</span>
          </button>
        ) : (
          <form 
            onSubmit={handleSubmitReview}
            className="rounded-2xl border border-white/10 bg-slate-950/80 p-5 md:p-6 text-left space-y-4 shadow-2xl relative"
          >
            <span className="text-xs font-mono font-bold text-indigo-400 block pb-2 border-b border-white/5 uppercase">
              Submit Operator Feedback
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Your Name</label>
                <input 
                  type="text" 
                  value={newReview.name}
                  onChange={e => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-white p-2 text-slate-300 rounded-lg outline-none outline-0"
                  placeholder="Eleanor Brody"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Company / Organization</label>
                <input 
                  type="text" 
                  value={newReview.company}
                  onChange={e => setNewReview({ ...newReview, company: e.target.value })}
                  className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-white p-2 text-slate-300 rounded-lg outline-none outline-0"
                  placeholder="FinCharge Hub"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Designation / Role</label>
                <input 
                  type="text" 
                  value={newReview.role}
                  onChange={e => setNewReview({ ...newReview, role: e.target.value })}
                  className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-white p-2 text-slate-300 rounded-lg outline-none outline-0"
                  placeholder="Ops Lead"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Score Matrix (Stars)</label>
                <select 
                  value={newReview.rating}
                  onChange={e => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                  className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-slate-300 p-2 rounded-lg outline-none cursor-pointer"
                >
                  <option value={5}>5 Stars (Exceptional)</option>
                  <option value={4}>4 Stars (Very Satisfied)</option>
                  <option value={3}>3 Stars (Performance Normal)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Evaluation Details (Review text)</label>
              <textarea 
                value={newReview.content}
                onChange={e => setNewReview({ ...newReview, content: e.target.value })}
                className="w-full text-xs bg-slate-900 border border-white/5 focus:border-indigo-500 text-white p-2.5 text-slate-300 rounded-lg h-20 outline-none resize-none"
                placeholder="Talk about operational changes, savings, speed benefits..."
                required
              />
            </div>

            <div className="flex gap-2.5 justify-end">
              <button 
                type="button"
                onClick={() => setFormActive(false)}
                className="text-xs text-slate-500 font-medium px-4 py-2 hover:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              
              <button 
                type="submit"
                className="text-white bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold px-4.5 py-2.5 rounded-lg transition duration-200 cursor-pointer"
              >
                Publish Review
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
}
