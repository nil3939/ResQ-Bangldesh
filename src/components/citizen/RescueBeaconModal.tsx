'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  LifeBuoy,
  Volume2,
  VolumeX,
  Flashlight,
  Radio,
  X,
  Copy,
  Check,
  MapPin,
  AlertOctagon,
  Eye,
  Activity
} from 'lucide-react';

interface RescueBeaconModalProps {
  isOpen: boolean;
  onClose: () => void;
  userLocation?: { lat: number; lng: number };
  userDistrict?: string;
  userAddress?: string;
}

export const RescueBeaconModal: React.FC<RescueBeaconModalProps> = ({
  isOpen,
  onClose,
  userLocation = { lat: 23.0159, lng: 91.3976 },
  userDistrict = 'Feni',
  userAddress = 'Feni Sadar, Ward 4'
}) => {
  const [strobeMode, setStrobeMode] = useState<'off' | 'rapid' | 'sos' | 'red-white'>('rapid');
  const [sirenActive, setSirenActive] = useState<boolean>(false);
  const [sirenSoundType, setSirenSoundType] = useState<'wail' | 'morse'>('wail');
  const [flashOn, setFlashOn] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Audio Context references for Web Audio API synthesizer
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const morseIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Visual Strobe Interval Effect
  useEffect(() => {
    if (!isOpen || strobeMode === 'off') {
      setFlashOn(false);
      return;
    }

    let intervalMs = 200;
    if (strobeMode === 'rapid') intervalMs = 150;
    else if (strobeMode === 'red-white') intervalMs = 250;
    else if (strobeMode === 'sos') intervalMs = 350;

    const interval = setInterval(() => {
      setFlashOn((prev) => !prev);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isOpen, strobeMode]);

  // Web Audio API Synthesizer (Zero External MP3 Dependency)
  const startSiren = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (sirenSoundType === 'wail') {
        // Continuous Frequency Sweep Siren (800 Hz to 1250 Hz)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(950, ctx.currentTime);

        // LFO sweeps frequency up and down every 1.2 seconds
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.85, ctx.currentTime);
        lfoGain.gain.setValueAtTime(300, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0.35, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        lfo.start();

        oscRef.current = osc;
        gainRef.current = gain;
        lfoRef.current = lfo;
      } else {
        // Morse Code SOS Audio Tone (... --- ...)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(750, ctx.currentTime);
        gain.gain.setValueAtTime(0, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscRef.current = osc;
        gainRef.current = gain;

        // Morse timings: dit=100ms, dah=300ms
        const pattern = [
          1, 0, 1, 0, 1, 0, 0, // S (... )
          2, 0, 2, 0, 2, 0, 0, // O (--- )
          1, 0, 1, 0, 1, 0, 0, 0, 0 // S (... )
        ];
        let step = 0;

        morseIntervalRef.current = setInterval(() => {
          if (!gainRef.current || !audioCtxRef.current) return;
          const curr = pattern[step % pattern.length];
          const g = curr > 0 ? 0.35 : 0.0;
          gainRef.current.gain.setValueAtTime(g, audioCtxRef.current.currentTime);
          step++;
        }, 150);
      }

      setSirenActive(true);
    } catch (e) {
      console.error('Audio synthesizer error:', e);
    }
  };

  const stopSiren = () => {
    if (morseIntervalRef.current) {
      clearInterval(morseIntervalRef.current);
      morseIntervalRef.current = null;
    }
    if (lfoRef.current) {
      try { lfoRef.current.stop(); lfoRef.current.disconnect(); } catch (e) {}
      lfoRef.current = null;
    }
    if (oscRef.current) {
      try { oscRef.current.stop(); oscRef.current.disconnect(); } catch (e) {}
      oscRef.current = null;
    }
    if (gainRef.current) {
      try { gainRef.current.disconnect(); } catch (e) {}
      gainRef.current = null;
    }
    setSirenActive(false);
  };

  const toggleSiren = () => {
    if (sirenActive) {
      stopSiren();
    } else {
      startSiren();
    }
  };

  const handleClose = () => {
    stopSiren();
    onClose();
  };

  const copyCoordinates = () => {
    const text = `SOS RESCUE NEEDED! My GPS Location: ${userLocation.lat.toFixed(6)}, ${userLocation.lng.toFixed(6)} (${userAddress}, ${userDistrict}). Marooned by flood water. Please dispatch boat immediately.`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!isOpen) return null;

  const getBackgroundColor = () => {
    if (strobeMode === 'off') return 'bg-gray-950 text-white';
    if (strobeMode === 'red-white') {
      return flashOn ? 'bg-red-600 text-white' : 'bg-white text-gray-900';
    }
    if (strobeMode === 'rapid') {
      return flashOn ? 'bg-white text-gray-900' : 'bg-gray-950 text-white';
    }
    // sos mode
    return flashOn ? 'bg-amber-500 text-gray-950' : 'bg-black text-white';
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col justify-between p-6 transition-colors duration-100 ${getBackgroundColor()}`}>
      
      {/* Top Header Controls */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600/30 backdrop-blur-md flex items-center justify-center border border-red-500/40">
            <AlertOctagon className="w-6 h-6 text-red-500 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-black tracking-wider uppercase">
              Emergency Rescue Beacon Active
            </h2>
            <p className="text-[11px] opacity-80">
              High-intensity screen strobe &amp; acoustic synthesizer for search boats
            </p>
          </div>
        </div>

        <button
          onClick={handleClose}
          className="p-3 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md transition text-current"
          aria-label="Exit Rescue Beacon"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Center Giant Distress Display */}
      <div className="text-center space-y-6 z-10 max-w-xl mx-auto my-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-black tracking-widest uppercase animate-bounce">
          <Radio className="w-4 h-4 animate-spin-slow" />
          <span>BROADCASTING DISTRESS SIGNAL</span>
        </div>

        <h1 className="text-6xl sm:text-8xl font-black tracking-tighter">
          SOS
        </h1>

        <p className="text-sm sm:text-base font-semibold max-w-md mx-auto opacity-90">
          Point your phone screen out the window or hold it upward toward rescue boats and UAV drones.
        </p>

        {/* GPS Coordinates HUD Card */}
        <div className="bg-black/40 backdrop-blur-md border border-white/20 p-4 rounded-3xl space-y-2 text-white max-w-md mx-auto">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-bold text-kutir-mint">
              <MapPin className="w-4 h-4 text-red-400" />
              <span>LIVE GPS PINPOINT</span>
            </span>
            <span className="text-[10px] font-mono text-gray-300">WGS84 High Accuracy</span>
          </div>

          <div className="text-lg font-mono font-black text-center py-1">
            {userLocation.lat.toFixed(6)}&deg; N, {userLocation.lng.toFixed(6)}&deg; E
          </div>

          <p className="text-xs text-gray-300 text-center truncate">
            {userAddress} &bull; {userDistrict}
          </p>

          <button
            onClick={copyCoordinates}
            className="w-full mt-2 py-2.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Coordinates Copied to Clipboard!' : 'Copy GPS Text for SMS / WhatsApp'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="z-10 max-w-2xl mx-auto w-full space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {/* Strobe Modes */}
          <button
            onClick={() => setStrobeMode('rapid')}
            className={`p-3 rounded-2xl text-xs font-bold transition border backdrop-blur-md flex flex-col items-center gap-1 ${
              strobeMode === 'rapid'
                ? 'bg-white text-gray-900 border-white shadow-lg'
                : 'bg-black/30 text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <Flashlight className="w-4 h-4" />
            <span>White Strobe</span>
          </button>

          <button
            onClick={() => setStrobeMode('red-white')}
            className={`p-3 rounded-2xl text-xs font-bold transition border backdrop-blur-md flex flex-col items-center gap-1 ${
              strobeMode === 'red-white'
                ? 'bg-red-600 text-white border-red-500 shadow-lg'
                : 'bg-black/30 text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <AlertOctagon className="w-4 h-4" />
            <span>Red Flash</span>
          </button>

          <button
            onClick={() => setStrobeMode('sos')}
            className={`p-3 rounded-2xl text-xs font-bold transition border backdrop-blur-md flex flex-col items-center gap-1 ${
              strobeMode === 'sos'
                ? 'bg-amber-500 text-gray-950 border-amber-400 shadow-lg'
                : 'bg-black/30 text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Morse Strobe</span>
          </button>

          {/* Acoustic Siren Trigger */}
          <button
            onClick={toggleSiren}
            className={`p-3 rounded-2xl text-xs font-black transition border backdrop-blur-md flex flex-col items-center gap-1 ${
              sirenActive
                ? 'bg-red-600 text-white border-red-400 animate-pulse shadow-lg'
                : 'bg-black/30 text-white border-white/20 hover:bg-white/10'
            }`}
          >
            {sirenActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{sirenActive ? 'Siren: BLARING' : 'Start Siren'}</span>
          </button>
        </div>

        <div className="flex items-center justify-between text-[11px] opacity-70 px-2">
          <span>Sound Mode: {sirenSoundType === 'wail' ? '800-1200Hz Wail Siren' : '750Hz Morse Code Beep'}</span>
          <button
            onClick={() => {
              if (sirenActive) stopSiren();
              setSirenSoundType((prev) => (prev === 'wail' ? 'morse' : 'wail'));
            }}
            className="underline font-bold hover:opacity-100"
          >
            Switch to {sirenSoundType === 'wail' ? 'Morse Code' : 'Wail Siren'}
          </button>
        </div>
      </div>

    </div>
  );
};
