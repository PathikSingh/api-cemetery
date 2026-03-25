'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SubmitDeathPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, we would send this to the API
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-black text-zinc-100 font-sans flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
            <span className="text-4xl">🕊️</span>
          </div>
          <h2 className="text-3xl font-bold">Submission Received</h2>
          <p className="text-zinc-400">
            Thank you for helping us memorialize another fallen API. 
            Our digital undertakers will review the details shortly.
          </p>
          <Link 
            href="/" 
            className="inline-block px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-colors"
          >
            Return to Graveyard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans">
      <header className="p-8 flex items-center justify-between border-b border-zinc-900">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🪦</span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase">API Cemetery</h1>
        </Link>
        <Link href="/" className="text-sm text-zinc-400 hover:text-white transition-colors">
          Cancel
        </Link>
      </header>

      <main className="max-w-2xl mx-auto w-full p-8 py-16 space-y-12">
        <section className="space-y-4">
          <h2 className="text-4xl font-black text-white">Report a Death</h2>
          <p className="text-zinc-500">
            Found an API that&apos;s no longer with us? Provide the details below to ensure it&apos;s properly memorialized.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6 bg-zinc-950 p-8 border border-zinc-900 rounded-2xl">
            <h3 className="text-xs uppercase font-black tracking-widest text-zinc-600 border-b border-zinc-900 pb-2">API Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-400">API Name *</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Google Reader API"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-400">Company Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Google"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-400">Date of Death</label>
                <input 
                  type="date" 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-400">Cause of Death</label>
                <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors">
                  <option value="CORPORATE_DECISION">Corporate Decision</option>
                  <option value="COMPANY_SHUTDOWN">Company Shutdown</option>
                  <option value="ACQUISITION">Acquisition</option>
                  <option value="COST_CUTTING">Cost Cutting</option>
                  <option value="TECHNICAL_DEBT">Technical Debt</option>
                  <option value="UNKNOWN">Unknown</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-400">Description / Epitaph</label>
              <textarea 
                rows={4}
                placeholder="What happened? What were its last words?"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-400">Official Notice URL</label>
              <input 
                type="url" 
                placeholder="https://..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-6 bg-zinc-950 p-8 border border-zinc-900 rounded-2xl">
            <h3 className="text-xs uppercase font-black tracking-widest text-zinc-600 border-b border-zinc-900 pb-2">Your Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-400">Name</label>
                <input 
                  type="text" 
                  placeholder="Anonymous"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-400">Email (Private)</label>
                <input 
                  type="email" 
                  placeholder="your@email.com"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-all shadow-lg hover:shadow-white/10"
          >
            Submit to the Graveyard
          </button>
        </form>
      </main>

      <footer className="p-12 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>© 2026 API Cemetery. Ashes to ashes, dust to data.</p>
      </footer>
    </div>
  );
}
