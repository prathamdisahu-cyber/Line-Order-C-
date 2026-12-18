/**
 * Line Order – C++ Coding Challenge
 * Lightweight Visual Mood Controller (Replaces heavy 3D WebGL loop for smooth laptop performance)
 */
(function (global) {
  'use strict';

  class LabScene3D {
    constructor(canvas) {
      this.canvas = canvas;
      this.currentScreen = 'home';
      this.teacherMood = 'idle';
      this.modeAccent = 'normal';
      this.webGLReady = false;
    }

    setScreen(screenName) {
      this.currentScreen = screenName;
      if (typeof document !== 'undefined' && document.body) {
        document.body.dataset.screen = screenName;
      }
    }

    setTeacherMood(mood) {
      this.teacherMood = mood;
      if (typeof document !== 'undefined') {
        const badge = document.getElementById('coach-mood-pill');
        if (badge) {
          badge.textContent =
            mood === 'celebrate'
              ? '🎉 Awesome!'
              : mood === 'hint'
                ? '💡 Hint Ready'
                : mood === 'encourage'
                  ? '🛠️ Try Debugging'
                  : mood === 'explain'
                    ? '📖 Mission Guide'
                    : '😊 Ready';
        }
      }
    }

    setModeAccent(mode) {
      this.modeAccent = mode;
    }

    triggerCelebration() {
      this.setTeacherMood('celebrate');
    }

    dispose() {}
  }

  global.LabScene3D = LabScene3D;
})(window);
