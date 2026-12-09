import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { voiceService } from '../../services/voiceService';

interface AudioGuidanceButtonProps {
  textEn?: string;
  labelEn?: string;
  text?: string;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
  variant?: 'primary' | 'secondary' | 'ghost';
}

export default function AudioGuidanceButton({
  textEn,
  labelEn,
  text,
  label,
  className = '',
  size = 'sm',
  variant = 'ghost'
}: AudioGuidanceButtonProps) {
  const [isSpeakingThis, setIsSpeakingThis] = useState(false);

  const activeText = textEn ?? text ?? '';
  const activeLabel = labelEn ?? label ?? 'Listen';

  useEffect(() => {
    const unsubscribe = voiceService.subscribe((state) => {
      setIsSpeakingThis(state.isSpeaking && state.currentUtteranceText === activeText);
    });
    return unsubscribe;
  }, [activeText]);

  const handleToggleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeakingThis) {
      voiceService.stopSpeaking();
    } else if (activeText) {
      voiceService.speak(activeText, 'en');
    }
  };

  const baseStyle = 'inline-flex items-center gap-1.5 rounded-full font-semibold transition active:scale-95 cursor-pointer';

  const sizeStyle = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs';

  const variantStyle = {
    primary: 'bg-[#1A4B8C] text-white hover:bg-[#0D3470] shadow-xs',
    secondary: 'bg-blue-50 text-[#1A4B8C] border border-blue-200 hover:bg-blue-100',
    ghost: isSpeakingThis
      ? 'bg-amber-100 text-amber-900 border border-amber-300'
      : 'text-[#546E7A] hover:text-[#1A4B8C] hover:bg-slate-100'
  }[variant];

  return (
    <button
      type="button"
      onClick={handleToggleSpeak}
      className={`${baseStyle} ${sizeStyle} ${variantStyle} ${className}`}
      title={isSpeakingThis ? 'Stop audio' : 'Listen in audio'}
      aria-label="Audio voice guidance"
    >
      {isSpeakingThis ? (
        <>
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          <VolumeX className="w-3.5 h-3.5 text-amber-700" />
          <span>Stop</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#1A4B8C]" />
          <span>{activeLabel}</span>
        </>
      )}
    </button>
  );
}
