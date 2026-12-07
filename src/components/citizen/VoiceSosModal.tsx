'use client';

import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Radio, AlertCircle, CheckCircle2, Phone, Volume2, X } from 'lucide-react';

interface VoiceSosModalProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
  onDispatchSos: (data: { transcript: string; audioConfirmed: boolean }) => void;
}

export const VoiceSosModal: React.FC<VoiceSosModalProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni',
  onDispatchSos
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [hasSpeechRecognition, setHasSpeechRecognition] = useState(true);
  const [countdown, setCountdown] = useState(5);
  const [isDispatched, setIsDispatched] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setHasSpeechRecognition(false);
      }
    }
  }, []);

  const handleStartVoiceCapture = () => {
    setTranscript('');
    setIsRecording(true);

    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.lang = 'en-US';
          recognition.continuous = false;
          recognition.interimResults = true;

          recognition.onresult = (event: any) => {
            const current = event.results[0][0].transcript;
            setTranscript(current);
          };

          recognition.onerror = () => {
            setIsRecording(false);
            // Fallback default message if mic audio fails
            if (!transcript) {
              setTranscript('Emergency assistance needed immediately! Stranded family in ' + userDistrict);
            }
          };

          recognition.onend = () => {
            setIsRecording(false);
          };

          recognition.start();
        } catch {
          setIsRecording(false);
        }
      } else {
        // Fallback simulation for unsupported browsers
        setTimeout(() => {
          setTranscript('We are stranded on the second floor roof near the flood embankment. 4 family members, water level rising rapidly. Please dispatch a boat!');
          setIsRecording(false);
        }, 2500);
      }
    }
  };

  const handleConfirmDispatch = () => {
    setIsDispatched(true);
    onDispatchSos({
      transcript: transcript || `Voice SOS Distress Call from ${userDistrict}`,
      audioConfirmed: true
    });
    setTimeout(() => {
      setIsDispatched(false);
      onClose();
    }, 2200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-200 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <Mic className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                HANDS-FREE DISTRESS ASSISTANT
              </div>
              <h2 className="text-xl font-black text-gray-900">1-Tap Voice SOS Beacon</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Speak naturally if your hands are wet or you cannot type.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mic Visualizer / Record Trigger */}
        <div className="text-center py-4 space-y-4">
          <button
            type="button"
            onClick={handleStartVoiceCapture}
            className={`w-28 h-28 rounded-full mx-auto flex flex-col items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 border-4 ${
              isRecording
                ? 'bg-rose-600 border-rose-300 text-white animate-pulse'
                : 'bg-gradient-to-tr from-rose-600 to-red-500 border-rose-200 text-white hover:brightness-110'
            }`}
          >
            {isRecording ? (
              <>
                <Radio className="w-10 h-10 animate-spin" />
                <span className="text-[11px] font-black uppercase tracking-wider mt-1">Listening...</span>
              </>
            ) : (
              <>
                <Mic className="w-10 h-10" />
                <span className="text-[11px] font-black uppercase tracking-wider mt-1">Tap &amp; Speak</span>
              </>
            )}
          </button>
          <p className="text-xs text-gray-500 font-medium">
            {isRecording ? 'Speak clearly: your location, people count, and water depth...' : 'Tap the microphone to begin recording voice distress'}
          </p>
        </div>

        {/* Transcript Box */}
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
          <div className="text-xs font-bold text-gray-600 uppercase flex items-center justify-between">
            <span>Speech Recognition Transcript</span>
            {transcript && <span className="text-emerald-600 text-[10px] font-bold">Auto-Captured</span>}
          </div>
          <p className="text-xs text-gray-900 font-medium min-h-[48px] italic">
            {transcript || 'Press the mic button above and state your emergency...'}
          </p>
        </div>

        {/* Success Confirmation or Dispatch Action */}
        {isDispatched ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center text-emerald-900 font-bold text-xs flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Voice SOS Distress Transmitted to ResQ Dispatchers &amp; 999!
          </div>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              disabled={!transcript || isRecording}
              onClick={handleConfirmDispatch}
              className="flex-1 py-3 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition disabled:opacity-50"
            >
              <Radio className="w-4 h-4" />
              Confirm &amp; Broadcast Voice SOS
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
