import { useState } from 'react';

// Global mute state so it persists across hook instances
let globalMuted = false;

// Attempt to load initial state from localStorage if available
try {
  const saved = localStorage.getItem('sygnifix_os_muted');
  if (saved !== null) {
    globalMuted = JSON.parse(saved);
  }
} catch (e) {
  // Ignore localStorage errors
}

export function useSound() {
  const [muted, setMutedState] = useState(globalMuted);

  const setMuted = (value: boolean) => {
    globalMuted = value;
    setMutedState(value);
    try {
      localStorage.setItem('sygnifix_os_muted', JSON.stringify(value));
    } catch (e) {
      // Ignore localStorage errors
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (!nextMuted) {
      // Play a tiny confirmation sound after unmuting
      setTimeout(() => {
        playTone(600, 'sine', 0.05, 0.05);
      }, 50);
    }
  };

  const getAudioContext = (): AudioContext | null => {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return null;
    return new AudioContextClass();
  };

  const playTone = (
    frequency: number,
    type: OscillatorType = 'sine',
    duration = 0.1,
    volume = 0.1,
    glideTo?: number
  ) => {
    if (globalMuted) return;

    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      if (glideTo) {
        osc.frequency.exponentialRampToValueAtTime(glideTo, ctx.currentTime + duration);
      }

      // Smooth volume envelope to prevent clicking
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (error) {
      console.warn('AudioContext error:', error);
    }
  };

  // 1. Mechanical Keyboard Click (filtered noise burst)
  const playKeyClick = () => {
    if (globalMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const bufferSize = ctx.sampleRate * 0.015; // 15ms white noise
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.012);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
    } catch (e) {
      // Fallback
      playTone(1600, 'sine', 0.01, 0.01);
    }
  };

  // 2. Mechanical Enter (double tactile click)
  const playEnterClick = () => {
    playTone(280, 'triangle', 0.04, 0.06);
    setTimeout(() => {
      playTone(420, 'sine', 0.02, 0.05);
    }, 15);
  };

  // 3. Success sound
  const playSuccess = () => {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6
    notes.forEach((note, index) => {
      setTimeout(() => {
        playTone(note, 'sine', 0.12, 0.04);
      }, index * 70);
    });
  };

  // 4. Error/Access Denied sound
  const playError = () => {
    playTone(140, 'sawtooth', 0.22, 0.06, 90);
  };

  // 5. System Boot sound
  const playBoot = () => {
    const ctx = getAudioContext();
    if (!ctx || globalMuted) return;

    try {
      const sweep = (freqStart: number, freqEnd: number, delay: number, dur: number) => {
        setTimeout(() => {
          playTone(freqStart, 'triangle', dur, 0.04, freqEnd);
        }, delay);
      };

      sweep(110, 880, 0, 0.45);
      sweep(220, 1100, 180, 0.45);
      setTimeout(() => {
        playTone(880, 'sine', 0.18, 0.03);
        playTone(1320, 'sine', 0.22, 0.03);
      }, 450);
    } catch (e) {
      playTone(330, 'sine', 0.4, 0.04, 880);
    }
  };

  // 6. Security firewall hacking sound
  const playHack = () => {
    const notes = [700, 1100, 900, 1400, 1200, 1700];
    notes.forEach((note, index) => {
      setTimeout(() => {
        playTone(note, 'square', 0.04, 0.015);
      }, index * 45);
    });
  };

  return {
    muted,
    setMuted,
    toggleMute,
    playKeyClick,
    playEnterClick,
    playSuccess,
    playError,
    playBoot,
    playHack,
  };
}
