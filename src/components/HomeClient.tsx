'use client';

import { useState } from "react";
import Link from "next/link";
import CemeteryScene from "@/components/CemeteryScene";
import { DeadApi } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Ghost, Plus, Skull, ArrowRight, Search } from "lucide-react";
import AmbientAudio from "@/components/AmbientAudio";

export default function HomeClient({ deadApis }: { deadApis: DeadApi[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  // Extract unique death causes for filters
  const deathCauses = Array.from(new Set(deadApis.map(api => api.deathCause)));

  // Filter logic
  const filteredApis = deadApis.filter(api => {
    const matchesSearch = api.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          api.companySlug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter ? api.deathCause === activeFilter : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-white selection:text-black">
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Global Ambient Audio Player */}
      <AmbientAudio />

      <header className="fixed top-0 w-full z-40 backdrop-blur-md border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group cursor-pointer hover:bg-white/10 transition-colors">
              <Skull className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
            </div>
            <h1 className="text-sm font-black tracking-[0.3em] uppercase text-zinc-200">API Cemetery</h1>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            <Link href="/" className="hover:text-white transition-colors">Graveyard</Link>
            <Link href="/submit" className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all text-zinc-300 hover:text-white group">
              <Plus className="w-3 h-3 group-hover:rotate-90 transition-transform" />
              Submit Death
            </Link>
            <a href="#" className="hover:text-white transition-colors">Archive</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-8 pt-32 pb-24 space-y-24">
        <section className="relative py-20 text-center space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="space-y-4">
            <span className="text-[10px] font-black tracking-[0.5em] uppercase text-zinc-600 block">Digital Memorial</span>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
              REST IN <br />
              <span className="text-zinc-800">PIECES.</span>
            </h2>
          </motion.div>
          
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }} className="max-w-xl mx-auto text-zinc-500 text-lg font-medium leading-relaxed">
            A cinematic archive for the interfaces that shaped our web, 
            only to be retired, sunset, or brutally decommissioned.
          </motion.p>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px] -z-10"></div>
        </section>

        <motion.section initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Active Graveyard</h3>
            </div>
            <span className="text-[10px] font-mono text-zinc-700">{filteredApis.length} ENTRIES FOUND</span>
          </div>
          
          <CemeteryScene deadApis={filteredApis} />
        </motion.section>

        <section className="space-y-8 pt-12">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-white transition-colors" />
              <input 
                type="text" 
                placeholder="Search deceased APIs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-950/50 border border-white/10 rounded-full py-4 pl-12 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 focus:bg-white/5 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setActiveFilter(null)}
                className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${!activeFilter ? 'bg-white text-black' : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/5'}`}
              >
                All Entities
              </button>
              {deathCauses.map(cause => (
                <button 
                  key={cause}
                  onClick={() => setActiveFilter(cause)}
                  className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${activeFilter === cause ? 'bg-red-900/80 text-white border border-red-500/50' : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/5'}`}
                >
                  {cause.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900 to-transparent"></div>
          
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredApis.map((api) => (
                <motion.div
                  layout
                  key={api.slug}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link 
                    href={`/memorial/${api.slug}`}
                    className="group relative flex flex-col p-8 bg-zinc-950/40 border border-white/5 rounded-[2rem] hover:bg-zinc-900/40 hover:border-white/10 transition-all duration-500 overflow-hidden h-full"
                  >
                    <div className="absolute -inset-x-20 -top-20 h-40 bg-white/[0.01] blur-3xl group-hover:bg-white/[0.03] transition-colors duration-700"></div>

                    <div className="relative flex items-start justify-between mb-12">
                      <div className="space-y-1">
                        <h4 className="text-xl font-bold text-zinc-100 group-hover:text-white transition-colors">
                          {api.name}
                        </h4>
                        <p className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.2em]">
                          {api.companySlug}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center group-hover:border-white/20 transition-colors shrink-0">
                        <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-white transition-all -rotate-45 group-hover:rotate-0" />
                      </div>
                    </div>

                    <p className="relative text-sm text-zinc-500 line-clamp-2 mb-8 font-medium italic group-hover:text-zinc-400 transition-colors flex-grow">
                      &quot;{api.epitaph}&quot;
                    </p>

                    <div className="relative mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${api.severityScore > 8 ? 'bg-red-500' : 'bg-zinc-600'}`}></div>
                        <span className="text-[10px] font-mono text-zinc-600 uppercase">Severed {api.diedDate.split('-')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1 text-zinc-700 group-hover:text-zinc-400 transition-colors text-[10px] font-bold uppercase tracking-widest">
                        Severity {api.severityScore}/10
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
              
              {filteredApis.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full py-20 text-center space-y-4">
                  <Ghost className="w-12 h-12 text-zinc-800 mx-auto" />
                  <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">No matching souls found in the archive.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>

      <footer className="p-20 border-t border-white/5 text-center space-y-8">
        <div className="flex items-center justify-center gap-8">
          <Ghost className="w-4 h-4 text-zinc-800" />
          <Skull className="w-4 h-4 text-zinc-800" />
          <Ghost className="w-4 h-4 text-zinc-800" />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-700">
          © 2026 API Cemetery • Rest in Pieces
        </p>
      </footer>
    </div>
  );
}
