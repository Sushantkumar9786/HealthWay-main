import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  Volume2,
  X,
  Activity,
  Hospital,
  Pill,
  PhoneCall
} from 'lucide-react';
import { voiceService } from '../../services/voiceService';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTranscriptCaptured?: (transcript: string) => void;
}

export default function VoiceAssistantModal({
  isOpen,
  onClose,
  onTranscriptCaptured
}: VoiceAssistantModalProps) {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [assistantReply, setAssistantReply] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    const unsubscribe = voiceService.subscribe((state) => {
      setIsListening(state.isListening);
      setIsSpeaking(state.isSpeaking);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTranscript('');
      setAssistantReply(null);
      voiceService.playWelcomePrompt('en');
      setStatusMessage('Tap the microphone to speak your question or health condition');
    } else {
      voiceService.stopSpeaking();
      voiceService.stopListening();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStartListening = () => {
    setTranscript('');
    setAssistantReply(null);
    setStatusMessage('Listening... please speak now');

    voiceService.startListening(
      (captured) => {
        setTranscript(captured);
        handleProcessVoiceInput(captured);
      },
      () => {
        setStatusMessage('Could not capture voice. Please try again.');
      },
      'en'
    );
  };

  const handleProcessVoiceInput = (input: string) => {
    const lower = input.toLowerCase();

    if (lower.includes('fever') || lower.includes('cough') || lower.includes('triage') || lower.includes('headache')) {
      const reply = 'Symptom noted. Transferring to the Digital Clinical Triage engine.';
      setAssistantReply(reply);
      voiceService.speak(reply, 'en');
      if (onTranscriptCaptured) onTranscriptCaptured(input);
      setTimeout(() => {
        onClose();
        navigate('/patient/triage');
      }, 2400);
    } else if (lower.includes('medicine') || lower.includes('stock') || lower.includes('metformin')) {
      const reply = 'Opening Medicine Stock Tracker to check live inventory across all PHCs.';
      setAssistantReply(reply);
      voiceService.speak(reply, 'en');
      setTimeout(() => {
        onClose();
        navigate('/patient/medicines');
      }, 2400);
    } else if (lower.includes('emergency') || lower.includes('108') || lower.includes('ambulance')) {
      const reply = '108 Emergency ambulance dispatch is being activated immediately.';
      setAssistantReply(reply);
      voiceService.speak(reply, 'en');
      setTimeout(() => {
        onClose();
        navigate('/patient/emergency');
      }, 2000);
    } else if (lower.includes('doctor') || lower.includes('consult') || lower.includes('appointment')) {
      const reply = 'Connecting to the PHC Teleconsultation desk for a doctor appointment.';
      setAssistantReply(reply);
      voiceService.speak(reply, 'en');
      setTimeout(() => {
        onClose();
        navigate('/patient/book');
      }, 2400);
    } else {
      const reply = `Received: "${input}". Please choose from the relevant options below.`;
      setAssistantReply(reply);
      voiceService.speak(reply, 'en');
      if (onTranscriptCaptured) onTranscriptCaptured(input);
    }
  };

  const quickVoicePrompts = [
    {
      en: 'I have severe fever and headache',
      icon: Activity
    },
    {
      en: 'Is Metformin diabetes medicine in stock?',
      icon: Pill
    },
    {
      en: 'Connect me with the PHC Medical Officer',
      icon: Hospital
    },
    {
      en: 'Dispatch 108 Emergency Ambulance now',
      icon: PhoneCall
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl border border-[#CFD8DC] shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#0E356A] text-white flex items-center justify-between border-b border-[#1A4B8C]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
              <Mic className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base leading-tight">
                HealthWay Voice Assistant
              </h3>
              <p className="text-[11px] text-blue-200">
                Hands-free voice navigation across portals
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition cursor-pointer"
            aria-label="Close voice assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Central Audio & Speech Visualizer */}
        <div className="p-6 text-center space-y-6 bg-[#F8FAFC]">
          <div className="relative inline-flex items-center justify-center">
            {isListening && (
              <>
                <span className="absolute w-28 h-28 rounded-full bg-red-400/30 animate-ping" />
                <span className="absolute w-24 h-24 rounded-full bg-red-500/20 animate-pulse" />
              </>
            )}
            {isSpeaking && (
              <>
                <span className="absolute w-28 h-28 rounded-full bg-blue-400/30 animate-ping" />
                <span className="absolute w-24 h-24 rounded-full bg-blue-500/20 animate-pulse" />
              </>
            )}

            <button
              type="button"
              onClick={handleStartListening}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition active:scale-95 cursor-pointer ${
                isListening
                  ? 'bg-red-600 hover:bg-red-700'
                  : isSpeaking
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-[#1A4B8C] hover:bg-[#0D3470]'
              }`}
              title="Click to speak"
            >
              {isListening ? (
                <Mic className="w-9 h-9 animate-bounce" />
              ) : isSpeaking ? (
                <Volume2 className="w-9 h-9 animate-pulse" />
              ) : (
                <Mic className="w-9 h-9" />
              )}
            </button>
          </div>

          <div>
            <p className="text-xs sm:text-sm font-bold text-[#1C2B3A]">
              {isListening
                ? 'Listening... please speak clearly'
                : isSpeaking
                ? 'Speaking response...'
                : statusMessage}
            </p>
            <p className="text-[11px] text-[#546E7A] mt-1">
              e.g. &quot;I have fever&quot;, &quot;check medicine&quot;, &quot;108 ambulance&quot;
            </p>
          </div>

          {/* Captured Transcript Box */}
          {transcript && (
            <div className="bg-white p-3.5 rounded-2xl border border-blue-200 text-left space-y-1 shadow-xs animate-fadeIn">
              <span className="text-[10px] font-bold text-[#1A4B8C] uppercase tracking-wider block">
                Voice Input:
              </span>
              <p className="text-xs font-semibold text-[#1C2B3A] italic">&quot;{transcript}&quot;</p>
            </div>
          )}

          {/* Assistant Speech Response Box */}
          {assistantReply && (
            <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-300 text-left space-y-1 shadow-xs animate-fadeIn">
              <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="w-3 h-3 text-blue-700" />
                Assistant Guidance:
              </span>
              <p className="text-xs text-blue-950 font-medium">{assistantReply}</p>
            </div>
          )}
        </div>

        {/* Quick Voice Shortcut Chips */}
        <div className="p-4 sm:p-5 bg-white border-t border-[#CFD8DC] space-y-2">
          <span className="text-[11px] font-bold text-[#546E7A] uppercase tracking-wider block">
            Or tap a quick command:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {quickVoicePrompts.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleProcessVoiceInput(item.en)}
                  className="p-2.5 rounded-xl border border-[#CFD8DC] hover:border-[#1A4B8C] hover:bg-[#E8F0FE]/50 text-left transition flex items-center gap-2 text-xs group cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#1A4B8C] flex items-center justify-center shrink-0 group-hover:bg-[#1A4B8C] group-hover:text-white transition">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#1C2B3A] font-medium leading-snug line-clamp-2">
                    {item.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
