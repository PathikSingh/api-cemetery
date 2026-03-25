'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeadApi } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Skull, 
  ArrowLeft, 
  AlertTriangle, 
  Users, 
  Heart,
  Share2,
  ChevronRight,
  TerminalSquare,
  Activity
} from "lucide-react";
import AmbientAudio from "@/components/AmbientAudio";

export default function MemorialPageClient({ api }: { api: DeadApi }) {
  const [respects, setRespects] = useState(0);
  const [isLiking, setIsLiking] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [typedJson, setTypedJson] = useState("");

  const handlePayRespects = () => {
    setIsLiking(true);
    setRespects(prev => prev + 1);
    setTimeout(() => setIsLiking(false), 1000);
  };

  useEffect(() => {
    if (showTerminal) {
      const rawData = JSON.stringify(api, null, 2);
      let i = 0;
      const interval = setInterval(() => {
        setTypedJson(rawData.substring(0, i));
        i += 5;
        if (i > rawData.length) clearInterval(interval);
      }, 10);
      return () => {
        clearInterval(interval);
        setTypedJson("");
      };
    }
  }, [showTerminal, api]);

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-white selection:text-black overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      <div className="fixed inset-0 pointer-events-none z-10 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      
      <AmbientAudio />

      <header className="fixed top-0 w-full z-40 backdrop-blur-md border-b border-white/5 bg-black/20">
        <div className="max-w-5xl mx-auto px-8 h-20 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Graveyard
          </Link>
          <div className="flex items-center gap-6">
            <button onClick={() => setShowTerminal(!showTerminal)} className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-colors ${showTerminal ? 'text-green-500' : 'text-zinc-500 hover:text-white'}`}>
              <TerminalSquare className="w-4 h-4" />
              {showTerminal ? 'Close Log' : 'Raw Log'}
            </button>
            <button className="text-zinc-500 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 pt-40 pb-32 relative z-20">
        
        <AnimatePresence>
          {showTerminal && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mb-12 p-6 bg-black/80 backdrop-blur-xl border border-green-500/30 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,255,0,0.1)] relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500/0 via-green-500 to-green-500/0 opacity-50"></div>
              <div className="flex items-center gap-2 mb-4 text-green-500">
                <Activity className="w-4 h-4 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest">System Log Extracted</span>
              </div>
              <pre className="text-green-500/80 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                {typedJson}
                <span className="animate-pulse">_</span>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="flex flex-col items-center text-center space-y-12">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="relative">
            <div className="relative w-48 h-64 mx-auto">
              <div className="absolute inset-0 bg-zinc-900 border border-white/20 rounded-t-[5rem] shadow-[0_0_50px_rgba(255,255,255,0.05)]"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <Skull className="w-12 h-12 mb-4 opacity-30 text-white" />
                <span className="text-[8px] font-black tracking-[0.4em] text-zinc-500 uppercase">Obituary</span>
              </div>
              <div className="absolute -inset-10 bg-white/[0.02] blur-3xl -z-10 rounded-full"></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }} className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">{api.name}</h2>
            <div className="flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
              <span className="text-white/80">{api.companySlug}</span>
              <div className="w-1 h-1 rounded-full bg-zinc-800"></div>
              <span>{api.category.replace(/_/g, ' ')}</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }} className="flex items-center justify-center gap-12 py-8 border-y border-white/10 w-full max-w-xl">
            <div className="space-y-1">
              <span className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest">Born</span>
              <span className="text-xl font-mono text-zinc-300">{api.bornDate?.split('-')[0] || "????"}</span>
            </div>
            <div className="h-12 w-px bg-white/10"></div>
            <div className="space-y-1">
              <span className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest">Died</span>
              <span className="text-xl font-mono text-red-500/90">{api.diedDate.split('-')[0]}</span>
            </div>
          </motion.div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-24">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-10 bg-zinc-950/50 border border-white/10 rounded-[2.5rem] space-y-6 hover:bg-zinc-900/50 transition-colors duration-500">
            <div className="flex items-center gap-4 text-red-500/80">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">Cause of Death</h3>
            </div>
            <div className="space-y-4">
              <p className="text-xl font-medium text-zinc-300 leading-relaxed">{api.deathDescription}</p>
              {api.officialNoticeUrl && (
                <a href={api.officialNoticeUrl} target="_blank" className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors group mt-4">
                  View Official Notice <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-10 bg-zinc-950/50 border border-white/10 rounded-[2.5rem] space-y-8 hover:bg-zinc-900/50 transition-colors duration-500">
            <div className="flex items-center gap-4 text-zinc-400">
              <Users className="w-5 h-5" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">Collateral Damage</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black text-white">{api.estimatedApps.toLocaleString()}</span>
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Apps Killed</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {api.knownAppsKilled.map((app) => (
                  <span key={app} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-zinc-300">{app}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <motion.section initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="mt-24 p-16 bg-gradient-to-b from-zinc-900/40 to-transparent border border-white/10 rounded-[3rem] text-center space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.5em]">The Epitaph</span>
          <p className="text-3xl md:text-5xl font-serif italic text-white leading-tight max-w-2xl mx-auto group-hover:scale-[1.02] transition-transform duration-700">
            &quot;{api.epitaph}&quot;
          </p>
        </motion.section>

        <section className="mt-32 border-t border-white/10 pt-20 flex flex-col items-center space-y-12">
          <div className="space-y-4 text-center">
            <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Leave your respects</h3>
            <div className="flex items-center gap-8">
              <button onClick={handlePayRespects} className="relative group flex flex-col items-center gap-4">
                <div className={`w-20 h-20 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 ${isLiking ? 'scale-125 bg-red-500/20 border-red-500' : 'hover:bg-white/10'}`}>
                  <Heart className={`w-8 h-8 transition-all ${isLiking ? 'text-red-500 fill-red-500' : 'text-zinc-400 group-hover:text-white'}`} />
                </div>
                <span className="text-xs font-bold text-zinc-400">{respects + 124} Respects Paid</span>
                <AnimatePresence>
                  {isLiking && (
                    <motion.div initial={{ opacity: 0, y: 0 }} animate={{ opacity: 1, y: -40 }} exit={{ opacity: 0 }} className="absolute top-0 text-red-500 font-bold text-2xl">
                      🕯️
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="p-20 border-t border-white/10 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Gone but not forgotten.</p>
      </footer>
    </div>
  );
}
