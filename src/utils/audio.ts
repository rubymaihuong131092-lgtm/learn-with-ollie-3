// Pure Web Audio API (AudioContext) synthesizer + Web Speech API (en-US) + SpeechRecognition

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.16,
  endFreq?: number,
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
  }
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

const PRAISE_PHRASES = [
  'Well done! WOW! So good!',
  'Nice job!',
  'Awesome! Love it!',
  'Good job!',
];
let praiseIndex = 0;

export function nextPraiseText(): string {
  const phrase = PRAISE_PHRASES[praiseIndex % PRAISE_PHRASES.length];
  praiseIndex += 1;
  return phrase;
}

export function playSuccessChime() {
  playTone(523.25, 0.13, 'triangle', 0, 0.18);
  playTone(659.25, 0.13, 'triangle', 0.08, 0.18);
  playTone(783.99, 0.16, 'triangle', 0.16, 0.2);
  playTone(1046.5, 0.3, 'sine', 0.24, 0.22);
}

export function playWrongSlide() {
  playTone(390, 0.32, 'sine', 0, 0.16, 200);
  playTone(195, 0.2, 'triangle', 0.2, 0.11, 140);
}

export function playCameraShutter() {
  const ctx = getAudioContext();
  if (ctx) {
    const length = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2600;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.045);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }
  playTone(1450, 0.04, 'square', 0.02, 0.08, 620);
}

export function playBubblePop() {
  playTone(340, 0.09, 'sine', 0, 0.2, 920);
  playTone(720, 0.06, 'triangle', 0.04, 0.12, 1280);
}

export function playCardFlip() {
  playTone(460, 0.06, 'sine', 0, 0.09, 640);
}

export function playVictoryFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  const times = [0, 0.1, 0.2, 0.3, 0.45, 0.56];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.42 : 0.15, 'triangle', times[idx], 0.18);
  });
}

export function playKaraokeBeat(step: number, songId: 'song1' | 'song2') {
  const scale =
    songId === 'song1'
      ? [523.25, 587.33, 659.25, 783.99, 659.25, 587.33]
      : [440, 523.25, 587.33, 659.25, 783.99, 659.25];
  const note = scale[step % scale.length];
  playTone(note, 0.24, 'sine', 0, 0.09);
  playTone(note / 2, 0.26, 'triangle', 0, 0.05);
}

// Web Speech API (en-US)
let speechSessionId = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function stopSpeaking() {
  speechSessionId += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakEnglish(
  text: string,
  options: {rate?: number; pitch?: number; cancelPrevious?: boolean} = {},
): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    const {rate = 0.88, pitch = 1.04, cancelPrevious = true} = options;
    const token = ++speechSessionId;
    if (cancelPrevious) {
      window.speechSynthesis.cancel();
    }
    let finished = false;
    let safetyTimer: number | null = null;
    const done = () => {
      if (safetyTimer !== null) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      if (!finished) {
        finished = true;
        resolve();
      }
    };

    window.setTimeout(() => {
      if (token !== speechSessionId) {
        done();
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = 1;

      const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang === 'en-US' &&
            /google us english|natural|samantha|jenny|aria|zira/i.test(v.name),
        ) ||
        voices.find((v) => v.lang === 'en-US') ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));

      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onend = done;
      utterance.onerror = done;

      const maxWait = Math.max(2000, Math.round((text.length * 95) / Math.max(0.65, rate)));
      safetyTimer = window.setTimeout(done, maxWait);

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        done();
      }
    }, cancelPrevious ? 45 : 0);
  });
}

export function announcePraise(phrase: string) {
  playSuccessChime();
  void speakEnglish(phrase, {rate: 0.96, pitch: 1.08});
}

export function announceMistake() {
  playWrongSlide();
  void speakEnglish('Ooops! Try again!', {rate: 0.9, pitch: 0.95});
}

// Speech Recognition configured strictly for kids' English speech
export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: {results: ArrayLike<ArrayLike<{transcript: string}>>}) => void) | null;
  onerror: ((event: {error?: string}) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function createKidsSpeechRecognizer(): SpeechRecognitionLike | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    (window as unknown as {SpeechRecognition?: new () => SpeechRecognitionLike}).SpeechRecognition ||
    (window as unknown as {webkitSpeechRecognition?: new () => SpeechRecognitionLike})
      .webkitSpeechRecognition;
  if (!Ctor) return null;
  const recognition = new Ctor();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  return recognition;
}
