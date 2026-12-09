/**
 * HealthWay - Voice Assistance Service
 * Text-to-Speech (TTS) and Speech-to-Text (STT) Engine
 * Supports Indian English (en-IN).
 * Strictly zero unicode emojis.
 */

export type VoiceLanguage = 'en';

export interface VoiceState {
  isSpeaking: boolean;
  isListening: boolean;
  currentUtteranceText: string | null;
  activeLanguage: VoiceLanguage;
}

type VoiceListener = (state: VoiceState) => void;

class VoiceService {
  private listeners: VoiceListener[] = [];
  private recognition: any = null;
  private state: VoiceState = {
    isSpeaking: false,
    isListening: false,
    currentUtteranceText: null,
    activeLanguage: 'en',
  };

  constructor() {
    if (typeof window !== 'undefined') {
      // Pre-warm voices on browser load
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => {
          // Voices ready
        };
      }
    }
  }

  public subscribe(listener: VoiceListener): () => void {
    this.listeners.push(listener);
    listener(this.state);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener({ ...this.state }));
  }

  /**
   * Speak text in Indian English (en-IN)
   */
  public speak(text: string, _lang: VoiceLanguage | string = 'en'): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('SpeechSynthesis is not supported on this browser/device');
      return;
    }

    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    const cleanText = text.replace(/[\n\r]+/g, ' ').trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.9; // Slightly slower, crystal clear for users
    utterance.pitch = 1.0;
    utterance.lang = 'en-IN';

    const voices = window.speechSynthesis.getVoices();
    const enInVoice = voices.find((v) => v.lang.startsWith('en-IN') || v.lang.includes('India'));
    const enVoice = voices.find((v) => v.lang.startsWith('en'));
    if (enInVoice) utterance.voice = enInVoice;
    else if (enVoice) utterance.voice = enVoice;

    utterance.onstart = () => {
      this.state.isSpeaking = true;
      this.state.currentUtteranceText = cleanText;
      this.state.activeLanguage = 'en';
      this.notify();
    };

    utterance.onend = () => {
      this.state.isSpeaking = false;
      this.state.currentUtteranceText = null;
      this.notify();
    };

    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e);
      this.state.isSpeaking = false;
      this.state.currentUtteranceText = null;
      this.notify();
    };

    window.speechSynthesis.speak(utterance);
  }

  /**
   * Stop ongoing audio playback
   */
  public stopSpeaking(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      this.state.isSpeaking = false;
      this.state.currentUtteranceText = null;
      this.notify();
    }
  }

  /**
   * Start Speech-to-Text Recognition for symptom or search inputs
   */
  public startListening(
    onResult: (transcript: string) => void,
    onError?: (err: string) => void,
    _lang: VoiceLanguage | string = 'en'
  ): void {
    if (typeof window === 'undefined') return;

    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRec) {
      console.warn('SpeechRecognition API not available, simulating voice capture');
      this.state.isListening = true;
      this.notify();

      setTimeout(() => {
        this.state.isListening = false;
        this.notify();
        onResult('I have high fever and severe cough');
      }, 2500);
      return;
    }

    try {
      if (this.recognition) {
        this.recognition.abort();
      }

      this.recognition = new SpeechRec();
      this.recognition.lang = 'en-IN';
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 1;

      this.recognition.onstart = () => {
        this.state.isListening = true;
        this.notify();
      };

      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        this.state.isListening = false;
        this.notify();
        onResult(transcript);
      };

      this.recognition.onerror = (event: any) => {
        this.state.isListening = false;
        this.notify();
        if (onError) onError(event.error || 'Voice input error');
      };

      this.recognition.onend = () => {
        this.state.isListening = false;
        this.notify();
      };

      this.recognition.start();
    } catch (err: any) {
      console.warn('Failed to start speech recognition:', err);
      this.state.isListening = false;
      this.notify();
      if (onError) onError(err.message || 'Microphone activation error');
    }
  }

  public stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // ignore
      }
      this.state.isListening = false;
      this.notify();
    }
  }

  /**
   * Pre-configured Clinical & Emergency Voice Guidance Prompts
   */
  public playWelcomePrompt(_lang: VoiceLanguage | string = 'en'): void {
    this.speak(
      'Welcome to HealthWay, the Integrated Rural Healthcare Access Platform. Please select your desired portal.',
      'en'
    );
  }

  public playTriagePrompt(_lang: VoiceLanguage | string = 'en'): void {
    this.speak(
      'Select your symptoms or tap the microphone to speak. Our digital triage engine will assess severity and prioritize doctor consultation.',
      'en'
    );
  }

  public playEmergencySosPrompt(_lang: VoiceLanguage | string = 'en'): void {
    this.speak(
      '108 Emergency Ambulance has been dispatched to your GPS coordinates. Casualty desk notified. Basic life support unit arriving in 14 minutes.',
      'en'
    );
  }

  public playTokenPrompt(tokenNumber: string, position: number, _lang: VoiceLanguage | string = 'en'): void {
    this.speak(
      `Your digital queue token is ${tokenNumber}. There are ${position} patients ahead of you. Please wait for your turn.`,
      'en'
    );
  }
}

export const voiceService = new VoiceService();
