'use client';

import { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      // Stop audio
      if (audioCtxRef.current) {
        audioCtxRef.current.suspend();
      }
      setIsPlaying(false);
    } else {
      // Start or resume audio
      if (!audioCtxRef.current) {
        // Initialize Web Audio API synth for a "dark space drone"
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Master gain
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0.05; // Very quiet ambient volume
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;

        // Create a low rumbling drone (chord)
        const frequencies = [55, 110, 164.81, 220]; // A1, A2, E3, A3
        
        frequencies.forEach(freq => {
          const osc = ctx.createOscillator();
          osc.type = 'sine'; // Smooth sound
          osc.frequency.value = freq;
          
          // Add some slow modulation (LFO) to volume for breathing effect
          const lfo = ctx.createOscillator();
          lfo.type = 'sine';
          lfo.frequency.value = 0.1 + Math.random() * 0.1; // Very slow
          
          const lfoGain = ctx.createGain();
          lfoGain.gain.value = 0.5;
          
          lfo.connect(lfoGain.gain);
          osc.connect(lfoGain);
          lfoGain.connect(masterGain);
          
          osc.start();
          lfo.start();
          oscillatorsRef.current.push(osc, lfo);
        });

        // Add some noise for "space wind"
        const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        
        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;
        
        // Filter the noise heavily so it sounds like low rumble/wind
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        
        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.02; // Very quiet
        
        noiseSource.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(masterGain);
        
        noiseSource.start();
      } else {
        audioCtxRef.current.resume();
      }
      setIsPlaying(true);
    }
  };

  return (
    <button 
      onClick={toggleAudio}
      className="fixed bottom-8 right-8 z-50 p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-all group"
      title={isPlaying ? "Mute Space Atmosphere" : "Play Space Atmosphere"}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
      
      {/* Tooltip hint */}
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        {isPlaying ? 'Disable Audio' : 'Enable Atmosphere'}
      </span>
    </button>
  );
}
