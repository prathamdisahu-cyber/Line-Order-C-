/**
 * Line Order – C++ Coding Challenge
 * Silent Audio Stub (Audio, Music & Voice Narration Disabled)
 */
(function (global) {
  'use strict';

  class SoundManager {
    constructor(storage) {
      this.storage = storage;
      this.isMusicRunning = false;
    }

    ensureContext() { return null; }
    applyVolumes() {}
    startMusicLoop() { this.isMusicRunning = false; }
    stopMusicLoop() { this.isMusicRunning = false; }
    playTone() {}
    playClick() {}
    playPickup() {}
    playDrop() {}
    playSwap() {}
    playHint() {}
    playWrong() {}
    playSuccess() {}
    playLevelComplete() {}
    playTick() {}
    speak() {}
    stopSpeaking() {}
  }

  global.SoundManager = SoundManager;
})(window);
