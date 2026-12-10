/**
 * Line Order – C++ Coding Challenge
 * LocalStorage Persistence, Badges & Full Progress Dashboard Data
 * All 15 levels are unlocked immediately with unlimited replays.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'line_order_cpp_save_v1';

  const BADGE_DEFINITIONS = [
    { id: 'first_hello', name: 'Hello Coder', desc: 'Complete Level 1: Hello World', icon: '👋' },
    { id: 'beginner_grad', name: 'Syntax Explorer', desc: 'Complete all Beginner Levels (1–5)', icon: '🌱' },
    { id: 'math_wizard', name: 'Math Wizard', desc: 'Complete all Intermediate Levels (6–10)', icon: '🧮' },
    { id: 'logic_legend', name: 'Logic Legend', desc: 'Complete all Advanced Levels (11–15)', icon: '🚀' },
    { id: 'perfect_star', name: 'Three-Star Ace', desc: 'Earn 3 stars on any level without hints', icon: '⭐' },
    { id: 'speed_coder', name: 'Speed Coder', desc: 'Complete the Time Challenge', icon: '⏱️' },
    { id: 'bug_hunter', name: 'Bug Hunter', desc: 'Solve the Broken Code Mission', icon: '🛠️' },
    { id: 'boss_slayer', name: 'Boss Conqueror', desc: 'Complete the Grand C++ Boss Level', icon: '👑' }
  ];

  function getDefaultState() {
    return {
      unlockedLevel: 15, // All 15 levels unlocked immediately
      totalScore: 0,
      completedLevels: {}, // { [levelId]: { stars, bestScore, usedHint, replays } }
      specialModes: {
        timeBestScore: 0,
        timeCompleted: false,
        brokenCompleted: false,
        brokenBestScore: 0,
        bossCompleted: false,
        bossBestScore: 0
      },
      solvedDebugChallenges: [],
      badges: [],
      settings: {
        soundEnabled: true,
        musicEnabled: true,
        voiceEnabled: true,
        musicVolume: 0.35,
        sfxVolume: 0.65
      }
    };
  }

  class GameStorage {
    constructor() {
      this.state = this.load();
      // Ensure all 15 levels remain unlocked even on older saved profiles
      if (this.state.unlockedLevel < 15) {
        this.state.unlockedLevel = 15;
        this.save();
      }
    }

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return getDefaultState();
        const parsed = JSON.parse(raw);
        const def = getDefaultState();
        return {
          unlockedLevel: 15,
          totalScore: Number(parsed.totalScore) || 0,
          completedLevels: parsed.completedLevels && typeof parsed.completedLevels === 'object' ? parsed.completedLevels : {},
          specialModes: Object.assign({}, def.specialModes, parsed.specialModes || {}),
          solvedDebugChallenges: Array.isArray(parsed.solvedDebugChallenges) ? parsed.solvedDebugChallenges : [],
          badges: Array.isArray(parsed.badges) ? parsed.badges : [],
          settings: Object.assign({}, def.settings, parsed.settings || {})
        };
      } catch (e) {
        return getDefaultState();
      }
    }

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (e) {
        // Ignore storage quota or private-mode restrictions gracefully
      }
    }

    resetAll() {
      const preservedSettings = Object.assign({}, this.state.settings);
      this.state = getDefaultState();
      this.state.unlockedLevel = 15;
      this.state.settings = preservedSettings;
      this.save();
    }

    getSettings() {
      return this.state.settings;
    }

    updateSettings(partial) {
      Object.assign(this.state.settings, partial);
      this.save();
    }

    recordLevelCompletion(levelId, score, stars, usedHint) {
      const prev = this.state.completedLevels[levelId];
      if (!prev) {
        this.state.completedLevels[levelId] = {
          stars,
          bestScore: score,
          usedHint,
          replays: 1
        };
        this.state.totalScore += score;
      } else {
        const scoreGain = Math.max(0, score - prev.bestScore);
        this.state.totalScore += scoreGain;
        prev.bestScore = Math.max(prev.bestScore, score);
        prev.stars = Math.max(prev.stars, stars);
        prev.usedHint = prev.usedHint && usedHint;
        prev.replays = (prev.replays || 1) + 1;
      }

      this.state.unlockedLevel = 15;
      const newlyEarned = this.evaluateBadges(stars, usedHint);
      this.save();
      return newlyEarned;
    }

    recordSpecialCompletion(mode, score) {
      const sm = this.state.specialModes;
      if (mode === 'time') {
        const gain = sm.timeCompleted ? Math.max(0, score - sm.timeBestScore) : score;
        this.state.totalScore += gain;
        sm.timeCompleted = true;
        sm.timeBestScore = Math.max(sm.timeBestScore, score);
      } else if (mode === 'broken') {
        const gain = sm.brokenCompleted ? Math.max(0, score - sm.brokenBestScore) : score;
        this.state.totalScore += gain;
        sm.brokenCompleted = true;
        sm.brokenBestScore = Math.max(sm.brokenBestScore, score);
      } else if (mode === 'boss') {
        const gain = sm.bossCompleted ? Math.max(0, score - sm.bossBestScore) : score;
        this.state.totalScore += gain;
        sm.bossCompleted = true;
        sm.bossBestScore = Math.max(sm.bossBestScore, score);
      }

      const newlyEarned = this.evaluateBadges(3, false);
      this.save();
      return newlyEarned;
    }

    evaluateBadges(lastStars, lastUsedHint) {
      const earned = [];
      const unlockBadge = (id) => {
        if (!this.state.badges.includes(id)) {
          this.state.badges.push(id);
          const def = BADGE_DEFINITIONS.find((b) => b.id === id);
          if (def) earned.push(def);
        }
      };

      const done = this.state.completedLevels;
      if (done[1]) unlockBadge('first_hello');
      if ([1, 2, 3, 4, 5].every((id) => !!done[id])) unlockBadge('beginner_grad');
      if ([6, 7, 8, 9, 10].every((id) => !!done[id])) unlockBadge('math_wizard');
      if ([11, 12, 13, 14, 15].every((id) => !!done[id])) unlockBadge('logic_legend');
      if (lastStars === 3 && !lastUsedHint) unlockBadge('perfect_star');

      const sm = this.state.specialModes;
      if (sm.timeCompleted) unlockBadge('speed_coder');
      if (sm.brokenCompleted) unlockBadge('bug_hunter');
      if (sm.bossCompleted) unlockBadge('boss_slayer');

      return earned;
    }

    getTotalStars() {
      return Object.values(this.state.completedLevels).reduce((sum, item) => sum + (item.stars || 0), 0);
    }

    getCompletedCount() {
      return Object.keys(this.state.completedLevels).length;
    }

    recordDebugChallengeSolved(challengeId) {
      if (!Array.isArray(this.state.solvedDebugChallenges)) {
        this.state.solvedDebugChallenges = [];
      }
      if (!this.state.solvedDebugChallenges.includes(challengeId)) {
        this.state.solvedDebugChallenges.push(challengeId);
        this.state.totalScore += 50;
        this.save();
        return true;
      }
      return false;
    }
  }

  global.BADGE_DEFINITIONS = BADGE_DEFINITIONS;
  global.GameStorage = GameStorage;
})(window);
