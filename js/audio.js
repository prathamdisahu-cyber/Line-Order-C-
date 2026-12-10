/**
 * Line Order – C++ Coding Challenge
 * Procedural Web Audio Synthesizer (Music + SFX) & Natural English Voice Coach
 */
(function (global) {
  'use strict';

  class SoundManager {
    constructor(storage) {
      this.storage = storage;
      this.ctx = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.musicTimer = null;
      this.musicStep = 0;
      this.isMusicRunning = false;
      this.preferredVoice = null;

      this.initSpeechVoice();
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.musicGain.connect(this.ctx.destination);
        this.sfxGain.connect(this.ctx.destination);
        this.applyVolumes();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    applyVolumes() {
      if (!this.ctx) return;
      const s = this.storage.getSettings();
      const now = this.ctx.currentTime;
      const mVol = s.soundEnabled && s.musicEnabled ? s.musicVolume * 0.16 : 0;
      const sVol = s.soundEnabled ? s.sfxVolume : 0;
      this.musicGain.gain.setTargetAtTime(mVol, now, 0.05);
      this.sfxGain.gain.setTargetAtTime(sVol, now, 0.03);
    }

    startMusicLoop() {
      const s = this.storage.getSettings();
      if (!s.soundEnabled || !s.musicEnabled || this.isMusicRunning) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      this.isMusicRunning = true;
      // Gentle futuristic ambient arpeggio notes (C major 9 / A minor 9 feel)
      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 392.0]
      ];

      const playStep = () => {
        const cfg = this.storage.getSettings();
        if (!cfg.soundEnabled || !cfg.musicEnabled) return;
        if (!this.ctx || this.ctx.state !== 'running') return;

        const chord = chords[Math.floor(this.musicStep / 4) % chords.length];
        const freq = chord[this.musicStep % 4];
        this.musicStep++;

        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        const now = this.ctx.currentTime;
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.linearRampToValueAtTime(0.22, now + 0.12);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

        osc.connect(noteGain);
        noteGain.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 1.4);
      };

      playStep();
      this.musicTimer = setInterval(playStep, 700);
    }

    stopMusicLoop() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      this.isMusicRunning = false;
    }

    playTone(freq, duration, type = 'sine', volume = 0.25, delay = 0) {
      const s = this.storage.getSettings();
      if (!s.soundEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(volume, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    }

    playClick() {
      this.playTone(620, 0.07, 'triangle', 0.22);
    }

    playPickup() {
      this.playTone(440, 0.08, 'sine', 0.2);
      this.playTone(587, 0.08, 'sine', 0.16, 0.04);
    }

    playDrop() {
      this.playTone(523.25, 0.09, 'triangle', 0.24);
      this.playTone(659.25, 0.09, 'sine', 0.2, 0.04);
    }

    playSwap() {
      this.playTone(493.88, 0.07, 'sine', 0.18);
      this.playTone(698.46, 0.09, 'triangle', 0.2, 0.05);
    }

    playHint() {
      this.playTone(587.33, 0.14, 'sine', 0.22, 0);
      this.playTone(880.0, 0.22, 'sine', 0.2, 0.1);
    }

    playWrong() {
      this.playTone(240, 0.16, 'sawtooth', 0.14, 0);
      this.playTone(195, 0.24, 'sawtooth', 0.13, 0.12);
    }

    playSuccess() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone(n, 0.22, 'triangle', 0.25, idx * 0.08);
      });
    }

    playLevelComplete() {
      const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      fanfare.forEach((n, idx) => {
        this.playTone(n, 0.34, 'triangle', 0.26, idx * 0.09);
      });
    }

    playTick(urgent = false) {
      this.playTone(urgent ? 920 : 660, 0.06, 'sine', urgent ? 0.2 : 0.1);
    }

    // ============ Natural English Voice Coach ============
    initSpeechVoice() {
      if (!('speechSynthesis' in window)) return;
      const pickVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) return;
        const preferred =
          voices.find((v) => /en/i.test(v.lang) && /natural|google|samantha|aria|jenny|daniel/i.test(v.name)) ||
          voices.find((v) => /^en-US|^en-GB/i.test(v.lang)) ||
          voices.find((v) => /^en/i.test(v.lang));
        if (preferred) this.preferredVoice = preferred;
      };
      pickVoice();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }
    }

    speak(text) {
      const s = this.storage.getSettings();
      if (!s.soundEnabled || !s.voiceEnabled) return;
      if (!('speechSynthesis' in window) || !text) return;

      try {
        window.speechSynthesis.cancel();
        // Make C++ spoken cleanly
        const spokenText = text
          .replace(/C\+\+/g, 'C plus plus')
          .replace(/#include <iostream>/g, 'hash include iostream')
          .replace(/cout/g, 'see out')
          .replace(/endl/g, 'end line')
          .replace(/int main\(\)/g, 'int main')
          .replace(/return 0;/g, 'return zero');

        const utter = new SpeechSynthesisUtterance(spokenText);
        if (this.preferredVoice) utter.voice = this.preferredVoice;
        utter.lang = 'en-US';
        utter.rate = 1.0;
        utter.pitch = 1.06;
        utter.volume = Math.min(1, s.sfxVolume + 0.15);
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Gracefully ignore speech synthesis errors
      }
    }

    stopSpeaking() {
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }
    }
  }

  global.SoundManager = SoundManager;
})(window);

