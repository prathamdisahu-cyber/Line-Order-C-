/**
 * Line Order – C++ Coding Challenge
 * Main Game Controller
 * - All 15 levels unlocked immediately
 * - Unlimited attempts, unlimited progressive hints, no forced timer/game-over
 * - Show Solution, Shuffle Blocks, Line-by-line Code Explanations, Progress Dashboard, Fullscreen
 */
(function (global) {
  'use strict';

  class LineOrderGame {
    constructor() {
      this.storage = new global.GameStorage();
      this.sound = new global.SoundManager(this.storage);
      this.scene3d = new global.LabScene3D(document.getElementById('bg-canvas'));

      this.dragDrop = new global.DragDropController({
        workspaceEl: document.getElementById('workspace-slots'),
        trayEl: document.getElementById('blocks-tray'),
        sound: this.sound,
        onUpdate: () => {
          this.dragDrop.clearErrorHighlights();
        }
      });

      this.currentScreen = 'home';
      this.activeCategory = 'all';
      this.activeChallenge = null;
      this.activeMode = 'level'; // 'level' | 'time' | 'broken' | 'boss'
      this.attempts = 1;
      this.hintsUsed = 0;
      this.timerInterval = null;
      this.timeLeft = 0;

      // C++ Error Solver state
      this.esMode = 'analyzer'; // 'analyzer' | 'challenges'
      this.esChallengeId = 1;
      this.esLastAnalysis = null;
      this.esHighlightState = 'none'; // 'none' | 'error' | 'hint' | 'fixed'

      this.bindUI();
      this.syncAudioUI();
      this.syncFullscreenUI();
      this.updateHUD();
      this.showScreen('home');

      // Start ambient music gracefully on first user interaction
      const unlockAudio = () => {
        this.sound.ensureContext();
        this.sound.startMusicLoop();
        window.removeEventListener('pointerdown', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
      };
      window.addEventListener('pointerdown', unlockAudio);
      window.addEventListener('keydown', unlockAudio);
    }

    // Fisher-Yates shuffle guaranteeing scrambled order different from correctOrder
    shuffleBlocks(blocks, correctOrder) {
      const copy = blocks.slice();
      for (let attempt = 0; attempt < 6; attempt++) {
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        const ids = copy.map((b) => b.id);
        const same = ids.every((id, idx) => id === correctOrder[idx]);
        if (!same) break;
      }
      return copy;
    }

    showScreen(name) {
      this.currentScreen = name;
      if (document.body) {
        document.body.classList.toggle('is-home', name === 'home');
      }
      if (name !== 'play') {
        this.stopTimer();
        this.scene3d.setModeAccent('normal');
      }

      document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
      const target = document.getElementById(`screen-${name}`);
      if (target) target.classList.add('active');

      this.scene3d.setScreen(name);

      if (name === 'levels') this.renderLevelsScreen();
      if (name === 'progress') this.renderProgressScreen();
      this.updateHUD();
    }

    updateHUD() {
      document.getElementById('hud-score').textContent = String(this.storage.state.totalScore);
      document.getElementById('hud-stars').textContent = String(this.storage.getTotalStars());
    }

    syncAudioUI() {
      const s = this.storage.getSettings();
      const soundOn = s.soundEnabled;

      document.getElementById('hud-sound-icon').textContent = soundOn ? '🔊' : '🔇';
      const homeIcon = document.getElementById('home-sound-icon');
      if (homeIcon) homeIcon.textContent = soundOn ? '🔊' : '🔇';
      const homeText = document.getElementById('home-sound-text');
      if (homeText) homeText.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';

      document.getElementById('hud-voice-icon').textContent = (soundOn && s.voiceEnabled) ? '🗣️' : '🤫';
      document.getElementById('hud-voice-label').textContent = (soundOn && s.voiceEnabled) ? 'VOICE ON' : 'VOICE OFF';

      document.getElementById('opt-sound-enabled').checked = s.soundEnabled;
      document.getElementById('opt-music-enabled').checked = s.musicEnabled;
      document.getElementById('opt-voice-enabled').checked = s.voiceEnabled;
      document.getElementById('opt-music-vol').value = Math.round(s.musicVolume * 100);
      document.getElementById('lbl-music-vol').textContent = `${Math.round(s.musicVolume * 100)}%`;
      document.getElementById('opt-sfx-vol').value = Math.round(s.sfxVolume * 100);
      document.getElementById('lbl-sfx-vol').textContent = `${Math.round(s.sfxVolume * 100)}%`;

      this.sound.applyVolumes();
      if (s.soundEnabled && s.musicEnabled) {
        this.sound.startMusicLoop();
      } else {
        this.sound.stopMusicLoop();
      }
    }

    syncFullscreenUI() {
      const isFs = !!document.fullscreenElement;
      document.getElementById('fullscreen-icon').textContent = isFs ? '🗗' : '⛶';
      document.getElementById('fullscreen-label').textContent = isFs ? 'EXIT FULL' : 'FULLSCREEN';
    }

    toggleFullscreen() {
      try {
        if (!document.fullscreenElement) {
          const el = document.documentElement;
          if (el.requestFullscreen) {
            el.requestFullscreen().catch(() => { });
          }
        } else if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => { });
        }
      } catch (e) {
        // Ignore gracefully if fullscreen is blocked by environment
      }
    }

    // ==================== LEVEL SELECTION (ALL 15 UNLOCKED) ====================
    renderLevelsScreen() {
      const container = document.getElementById('levels-content');
      container.innerHTML = '';

      const cat = this.activeCategory;
      const groups = [
        { key: 'beginner', label: 'BEGINNER: Levels 1–5', cls: 'tier-beginner', desc: 'Headers, main(), cout & return 0;' },
        { key: 'intermediate', label: 'INTERMEDIATE: Levels 6–10', cls: 'tier-intermediate', desc: 'Variables & Arithmetic (+, -, *, /)' },
        { key: 'advanced', label: 'ADVANCED: Levels 11–15', cls: 'tier-advanced', desc: 'Conditionals, Loops & Full Programs' }
      ];

      groups.forEach((grp) => {
        if (cat !== 'all' && cat !== grp.key) return;

        const heading = document.createElement('div');
        heading.className = 'tier-heading';
        heading.innerHTML = `<span class="tier-badge ${grp.cls}">${grp.label}</span><small style="color:#94a3b8;font-weight:600">${grp.desc}</small>`;
        container.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'cards-grid';

        global.GAME_LEVELS.filter((lvl) => lvl.category === grp.key).forEach((lvl) => {
          const record = this.storage.state.completedLevels[lvl.id];

          const card = document.createElement('div');
          card.className = 'level-card' + (record ? ' is-completed' : '');

          const starsStr = record
            ? '⭐'.repeat(record.stars) + '☆'.repeat(3 - record.stars)
            : '☆☆☆';
          const statusHtml = record
            ? '<span class="card-status status-done">✓ AVAILABLE • REPLAY</span>'
            : '<span class="card-status status-open">AVAILABLE</span>';
          const mechBadge =
            lvl.mechanic === 'debug'
              ? '<span class="mech-pill mech-debug">🐞 FIND &amp; FIX</span>'
              : lvl.mechanic === 'combined'
                ? '<span class="mech-pill mech-combined">⚡ ARRANGE + FIX</span>'
                : '<span class="mech-pill mech-arrange">🧩 ARRANGE</span>';
          const diffLabel = lvl.difficulty === 1 ? '● Easy' : lvl.difficulty === 2 ? '●● Medium' : '●●● Hard';

          card.innerHTML = `
            <div class="card-top">
              <span class="card-num">LEVEL ${lvl.id}</span>
              ${statusHtml}
            </div>
            <div class="card-title">${lvl.title}</div>
            <div class="card-topic">${lvl.topic}</div>
            ${mechBadge}
            <div class="card-bottom">
              <span class="card-stars">${starsStr}</span>
              <span class="diff-dots">${diffLabel}</span>
            </div>
          `;

          card.addEventListener('click', () => {
            this.sound.playClick();
            this.startLevel(lvl.id);
          });

          grid.appendChild(card);
        });

        container.appendChild(grid);
      });

      // Special Game Modes section
      if (cat === 'all' || cat === 'special') {
        const spHead = document.createElement('div');
        spHead.className = 'tier-heading';
        spHead.innerHTML = `<span class="tier-badge tier-special">SPECIAL GAME MODES</span><small style="color:#94a3b8;font-weight:600">Bonus Challenges & Boss Arena</small>`;
        container.appendChild(spHead);

        const spGrid = document.createElement('div');
        spGrid.className = 'cards-grid';

        const sm = this.storage.state.specialModes;
        const specialCards = [
          {
            mode: 'time',
            num: 'SPEED BONUS MODE',
            title: 'Speed Challenge',
            topic: 'Finish within 60s for a Speed Bonus (or take unlimited time)!',
            done: sm.timeCompleted,
            diff: '⏱️ Speed Bonus'
          },
          {
            mode: 'broken',
            num: 'DEBUG MODE',
            title: 'Broken Code Mission',
            topic: 'Repair a scrambled, buggy C++ program already inside the workspace!',
            done: sm.brokenCompleted,
            diff: '🛠️ Repair Bug'
          },
          {
            mode: 'boss',
            num: 'FINAL ARENA',
            title: 'Boss Level',
            topic: 'Master loops, conditionals, variables, and output in 15 blocks!',
            done: sm.bossCompleted,
            diff: '👑 Boss Tier'
          }
        ];

        specialCards.forEach((sc) => {
          const card = document.createElement('div');
          card.className = 'level-card' + (sc.done ? ' is-completed' : '');
          card.innerHTML = `
            <div class="card-top">
              <span class="card-num">${sc.num}</span>
              <span class="card-status ${sc.done ? 'status-done' : 'status-open'}">${sc.done ? '✓ AVAILABLE • REPLAY' : 'AVAILABLE'}</span>
            </div>
            <div class="card-title">${sc.title}</div>
            <div class="card-topic">${sc.topic}</div>
            <div class="card-bottom">
              <span class="card-stars">${sc.done ? '⭐⭐⭐' : '☆☆☆'}</span>
              <span class="diff-dots">${sc.diff}</span>
            </div>
          `;
          card.addEventListener('click', () => {
            this.sound.playClick();
            this.startSpecialMode(sc.mode);
          });
          spGrid.appendChild(card);
        });

        container.appendChild(spGrid);
      }
    }

    // ==================== GAMEPLAY START ====================
    startLevel(levelId) {
      const lvl = global.GAME_LEVELS.find((l) => l.id === levelId) || global.GAME_LEVELS[0];
      this.activeMode = 'level';
      this.activeChallenge = lvl;
      this.beginChallenge();
    }

    startSpecialMode(mode) {
      const ch = global.SPECIAL_MODES[mode];
      if (!ch) return;
      this.activeMode = mode;
      this.activeChallenge = ch;
      this.beginChallenge();
    }

    beginChallenge() {
      const ch = this.activeChallenge;
      this.attempts = 1;
      this.hintsUsed = 0;
      this.stopTimer();

      this.showScreen('play');
      this.scene3d.setModeAccent(this.activeMode === 'level' ? 'normal' : this.activeMode);
      this.scene3d.setTeacherMood('explain', 2.0);

      // Update header labels
      const badgeText =
        this.activeMode === 'level'
          ? `LEVEL ${ch.id}`
          : this.activeMode === 'time'
            ? 'SPEED CHALLENGE'
            : this.activeMode === 'broken'
              ? 'BROKEN MISSION'
              : 'BOSS LEVEL';
      document.getElementById('play-level-badge').textContent = badgeText;
      document.getElementById('play-title').textContent = ch.title;
      document.getElementById('play-topic').textContent = ch.topic;
      document.getElementById('play-question').textContent = ch.question;
      document.getElementById('expected-output-preview').textContent = ch.expectedOutput.replace(/\n/g, '  |  ');

      this.updateAttemptRewardUI();
      this.updateHintButtonLabel();

      const consoleEl = document.getElementById('console-output');
      consoleEl.classList.remove('is-error');
      consoleEl.textContent = '> Click "RUN CODE" or "CHECK ANSWER" to simulate execution...';

      this.setupPuzzleBoard();

      const shuffleBtn = document.getElementById('btn-shuffle');
      if (shuffleBtn) {
        shuffleBtn.style.display = ch.mechanic === 'debug' ? 'none' : 'inline-flex';
      }

      const introMsg =
        this.activeMode === 'broken'
          ? `Broken Mission! Swap the scrambled blocks into order AND click ✏️ Edit to fix the buggy C++ line!`
          : this.activeMode === 'time'
            ? `Speed Challenge! Finish within 60s for bonus points—and don't worry, you still have unlimited time to solve it!`
            : ch.mechanic === 'debug'
              ? `Find & Fix Challenge! Inspect the C++ program in the workspace, click a line (or ✏️ Edit) to fix the error, and check your answer!`
              : ch.mechanic === 'combined'
                ? `Combined Challenge! Drag the shuffled blocks into order AND click ✏️ Edit on any buggy line to fix its C++ syntax!`
                : `Arrange Challenge! Drag the shuffled C++ blocks into the numbered slots in order.`;

      this.setTeacherSpeech(introMsg, true);

      // Non-blocking Speed Bonus Timer for Speed Challenge (NO game over, NO forced cutoff!)
      const timerBox = document.getElementById('timer-box');
      if (this.activeMode === 'time') {
        timerBox.classList.remove('hidden', 'bonus-ended');
        this.timeLeft = ch.timeLimit || 60;
        document.getElementById('timer-label').textContent = 'Speed Bonus:';
        document.getElementById('timer-value').textContent = `${this.timeLeft}s`;
        this.timerInterval = setInterval(() => {
          this.timeLeft--;
          if (this.timeLeft > 0) {
            document.getElementById('timer-value').textContent = `${this.timeLeft}s`;
            if (this.timeLeft <= 10) {
              this.sound.playTick(false);
            }
          } else {
            this.stopTimer();
            timerBox.classList.add('bonus-ended');
            document.getElementById('timer-label').textContent = 'Unlimited Time:';
            document.getElementById('timer-value').textContent = 'Keep Going!';
            this.setTeacherSpeech('Speed bonus window ended—no rush! Take unlimited time and unlimited tries to finish.');
          }
        }, 1000);
      } else {
        timerBox.classList.add('hidden');
      }
    }

    setupPuzzleBoard() {
      const ch = this.activeChallenge;
      const isDebugOnly = ch.mechanic === 'debug';
      const isEditable = ch.mechanic === 'debug' || ch.mechanic === 'combined';

      if (this.activeMode === 'broken' && ch.initialBrokenOrder) {
        const brokenSlots = ch.initialBrokenOrder.map(
          (id) => ch.blocks.find((b) => b.id === id) || null
        );
        this.dragDrop.setPuzzle([], brokenSlots, { allowEdit: true, allowRemoveToTray: true });
      } else if (isDebugOnly) {
        // Pre-populate the existing program containing intentional error(s)
        const prefilled = ch.correctOrder.map((id) => ch.blocks.find((b) => b.id === id) || null);
        this.dragDrop.setPuzzle([], prefilled, { allowEdit: true, allowRemoveToTray: false });
      } else {
        const shuffled = this.shuffleBlocks(ch.blocks, ch.correctOrder);
        const emptySlots = new Array(ch.blocks.length).fill(null);
        this.dragDrop.setPuzzle(shuffled, emptySlots, { allowEdit: isEditable, allowRemoveToTray: true });
      }
    }

    stopTimer() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
    }

    computePotentialScore() {
      if (this.hintsUsed > 0) return 40;
      if (this.attempts === 1) return 100;
      if (this.attempts === 2) return 70;
      return 50;
    }

    computeStars() {
      if (this.hintsUsed === 0 && this.attempts === 1) return 3;
      if (this.hintsUsed <= 1 && this.attempts <= 2) return 2;
      return 1;
    }

    updateAttemptRewardUI() {
      document.getElementById('play-attempt').textContent = String(this.attempts);
      document.getElementById('play-reward').textContent = String(this.computePotentialScore());
    }

    updateHintButtonLabel() {
      const ch = this.activeChallenge;
      const total = ch ? ch.hints.length : 3;
      const nextStep = this.hintsUsed < total ? `Step ${this.hintsUsed + 1}/${total}` : 'Live Tip';
      document.getElementById('hint-step-label').textContent = nextStep;
    }

    setTeacherSpeech(text, speakAloud = false) {
      document.getElementById('teacher-message').textContent = text;
      if (speakAloud) {
        this.sound.speak(text);
      }
    }

    // ==================== RUN CODE, CHECK ANSWER, HINTS, SHUFFLE, SOLUTION ====================
    handleRunCode() {
      this.sound.playClick();
      const placed = this.dragDrop.getPlacedBlocks();
      const result = global.CppSimulator.evaluate(placed, this.activeChallenge);
      const consoleEl = document.getElementById('console-output');

      if (!result.isComplete) {
        consoleEl.classList.add('is-error');
        consoleEl.textContent = `[Simulator Notice] ${result.feedbackMessage}`;
        if (result.firstErrorIndex >= 0) {
          this.dragDrop.highlightErrorSlot(result.firstErrorIndex);
        }
        return;
      }

      if (!result.isValidSyntax) {
        consoleEl.classList.add('is-error');
        consoleEl.textContent = result.errors.map((e) => `Line ${e.line}: ${e.message}`).join('\n');
        if (result.firstErrorIndex >= 0) {
          this.dragDrop.highlightErrorSlot(result.firstErrorIndex);
        }
        this.scene3d.setTeacherMood('encourage', 1.8);
        this.setTeacherSpeech(`Let's debug that! ${result.errors[0].message}`);
      } else {
        consoleEl.classList.remove('is-error');
        consoleEl.textContent =
          (result.simulatedOutput || '(no output)') + `\n\n[${result.simulatedNote}]`;
        this.setTeacherSpeech('Your code ran cleanly in the simulator! Click CHECK ANSWER to submit.');
      }
    }

    handleCheckAnswer() {
      const placed = this.dragDrop.getPlacedBlocks();
      const result = global.CppSimulator.evaluate(placed, this.activeChallenge);
      const consoleEl = document.getElementById('console-output');

      if (result.isCorrectChallenge) {
        this.stopTimer();
        this.dragDrop.highlightAllSuccess();
        this.sound.playSuccess();
        setTimeout(() => this.sound.playLevelComplete(), 260);
        this.scene3d.triggerCelebration();

        consoleEl.classList.remove('is-error');
        consoleEl.textContent = `${result.simulatedOutput}\n\n✓ ${result.simulatedNote}`;

        let earnedScore = this.computePotentialScore();
        if (this.activeMode === 'time' && this.timeLeft > 0) {
          earnedScore += this.timeLeft; // optional speed bonus
        }
        const stars = this.computeStars();

        let newBadges = [];
        if (this.activeMode === 'level') {
          newBadges = this.storage.recordLevelCompletion(
            this.activeChallenge.id,
            earnedScore,
            stars,
            this.hintsUsed > 0
          );
        } else {
          newBadges = this.storage.recordSpecialCompletion(this.activeMode, earnedScore);
        }

        this.updateHUD();
        this.setTeacherSpeech('PERFECT! Code arranged successfully! Review the explanation below.', true);

        setTimeout(() => {
          this.openLearningModal(earnedScore, stars, newBadges, placed);
        }, 600);
      } else {
        this.sound.playWrong();
        this.scene3d.setTeacherMood('encourage', 2.2);

        if (result.firstErrorIndex >= 0) {
          this.dragDrop.highlightErrorSlot(result.firstErrorIndex);
        }

        consoleEl.classList.add('is-error');
        consoleEl.textContent = result.errors.length
          ? result.errors.map((e) => `Line ${e.line}: ${e.message}`).join('\n')
          : result.feedbackMessage;

        const friendlyHint = this.activeChallenge.hints[
          Math.min(this.attempts - 1, this.activeChallenge.hints.length - 1)
        ];

        const msg = `${result.feedbackMessage} Hint: ${friendlyHint}`;
        this.setTeacherSpeech(msg, true);

        if (result.isComplete) {
          this.attempts++;
          this.updateAttemptRewardUI();
        }
      }
    }

    handleHint() {
      const ch = this.activeChallenge;
      if (!ch) return;
      this.sound.playHint();
      this.scene3d.setTeacherMood('hint', 2.4);

      const placed = this.dragDrop.getPlacedBlocks();
      let highlightIdx = -1;

      if (ch.mechanic === 'debug' || ch.mechanic === 'combined') {
        const buggyIdx = placed.findIndex((b) => b && b.fixedCode && b.code.trim() !== b.fixedCode.trim());
        if (buggyIdx !== -1) highlightIdx = buggyIdx;
      }
      if (highlightIdx === -1) {
        for (let i = 0; i < ch.correctOrder.length; i++) {
          if (!placed[i] || placed[i].id !== ch.correctOrder[i]) {
            highlightIdx = i;
            break;
          }
        }
      }
      if (highlightIdx !== -1) {
        this.dragDrop.highlightHintSlot(highlightIdx);
      }

      let hintText = '';
      if (this.hintsUsed < ch.hints.length) {
        hintText = `Step ${this.hintsUsed + 1}: ${ch.hints[this.hintsUsed]}`;
      } else if (highlightIdx !== -1) {
        const expectedBlk = ch.blocks.find((b) => b.id === ch.correctOrder[highlightIdx]);
        const targetText = expectedBlk ? (expectedBlk.fixedCode || expectedBlk.code) : '';
        hintText = `Live Tip for Line ${highlightIdx + 1}: This line should be "${targetText}".`;
      } else {
        hintText = 'Everything looks right! Click CHECK ANSWER to submit your program!';
      }

      this.hintsUsed++;
      this.updateHintButtonLabel();
      this.updateAttemptRewardUI();
      this.setTeacherSpeech(hintText, true);
    }

    handleShuffleTray() {
      const shuffled = this.dragDrop.shuffleTray();
      if (shuffled) {
        this.sound.playPickup();
        this.setTeacherSpeech('Blocks shuffled! Take a fresh look and drag them into order.');
      } else {
        this.sound.playClick();
        this.setTeacherSpeech('Need at least 2 unplaced blocks in the tray to shuffle—or click RESET to start fresh!');
      }
    }

    handleOpenSolution() {
      const ch = this.activeChallenge;
      if (!ch) return;
      const listEl = document.getElementById('solution-lines-list');
      listEl.innerHTML = '';

      ch.correctOrder.forEach((id, idx) => {
        const blk = ch.blocks.find((b) => b.id === id);
        if (!blk) return;
        const cleanCode = blk.fixedCode || blk.code;
        const li = document.createElement('li');
        li.innerHTML = `
          <span class="sol-idx">${String(idx + 1).padStart(2, '0')}</span>
          <code class="sol-code">${'  '.repeat(blk.indent || 0)}${cleanCode.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>
        `;
        listEl.appendChild(li);
      });

      document.getElementById('modal-solution').classList.remove('hidden');
    }

    handleApplySolution() {
      const ch = this.activeChallenge;
      if (!ch) return;
      const ordered = ch.correctOrder.map((id) => {
        const orig = ch.blocks.find((b) => b.id === id);
        return Object.assign({}, orig, { code: orig.fixedCode || orig.code });
      });
      const isDebugOnly = ch.mechanic === 'debug';
      const isEditable = ch.mechanic === 'debug' || ch.mechanic === 'combined';
      this.dragDrop.setPuzzle([], ordered, { allowEdit: isEditable, allowRemoveToTray: !isDebugOnly });
      this.hintsUsed = Math.max(this.hintsUsed, 1);
      this.updateAttemptRewardUI();
      document.getElementById('modal-solution').classList.add('hidden');
      this.sound.playDrop();
      this.setTeacherSpeech('Solution placed in the workspace! Click RUN CODE to see it execute, or CHECK ANSWER to finish.');
    }

    handleResetBoard() {
      this.sound.playClick();
      this.setupPuzzleBoard();
      const consoleEl = document.getElementById('console-output');
      consoleEl.classList.remove('is-error');
      consoleEl.textContent = '> Workspace reset! Arrange the blocks and test your code.';
      this.setTeacherSpeech('Workspace reset! Arrange the C++ blocks cleanly from top to bottom.');
    }

    openLearningModal(points, stars, newBadges, placedBlocks) {
      const ch = this.activeChallenge;
      const exp = ch.explanation;

      document.getElementById('learn-stars').textContent =
        '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
      document.getElementById('learn-banner').textContent = 'PERFECT! CODE ARRANGED SUCCESSFULLY!';
      document.getElementById('learn-points').textContent = String(points);

      const badgeChip = document.getElementById('learn-badge-chip');
      if (newBadges && newBadges.length > 0) {
        badgeChip.style.display = 'inline-block';
        badgeChip.textContent = `🏅 Unlocked: ${newBadges.map((b) => b.name).join(', ')}`;
      } else {
        badgeChip.style.display = 'none';
      }

      document.getElementById('learn-topic-name').textContent = ch.topic;
      document.getElementById('learn-definition').textContent = exp.definition;
      document.getElementById('learn-explanation').textContent = exp.simpleExplanation;
      document.getElementById('learn-why').textContent = exp.whyItWorks;

      const codeText = placedBlocks
        ? placedBlocks.map((b) => '  '.repeat(b.indent || 0) + b.code).join('\n')
        : exp.exampleCode;
      document.getElementById('learn-code').textContent = codeText;
      document.getElementById('learn-output').textContent = exp.exampleOutput;

      // Statement-by-statement code explanation
      const stmtList = document.getElementById('learn-statements');
      stmtList.innerHTML = '';
      const blocksToExplain = placedBlocks || ch.correctOrder.map((id) => ch.blocks.find((b) => b.id === id));
      blocksToExplain.forEach((blk, idx) => {
        if (!blk) return;
        const li = document.createElement('li');
        const codeEl = document.createElement('code');
        codeEl.textContent = `${String(idx + 1).padStart(2, '0')}. ${blk.code}`;
        const descEl = document.createElement('span');
        descEl.textContent = global.explainCppStatement(blk.code);
        li.appendChild(codeEl);
        li.appendChild(descEl);
        stmtList.appendChild(li);
      });

      const nextBtn = document.getElementById('btn-learn-next');
      if (this.activeMode === 'level' && ch.id < 15) {
        nextBtn.style.display = 'inline-flex';
        nextBtn.textContent = `NEXT: LEVEL ${ch.id + 1} ▶`;
      } else {
        nextBtn.style.display = 'none';
      }

      document.getElementById('modal-learning').classList.remove('hidden');
    }

    // ==================== C++ ERROR SOLVER (INTEGRATED) ====================
    openErrorSolver(defaultTab) {
      const modal = document.getElementById('modal-error-solver');
      modal.classList.remove('hidden');

      const tab = defaultTab || (this.currentScreen === 'play' ? 'analyzer' : 'challenges');
      this.setErrorSolverTab(tab);

      if (tab === 'analyzer') {
        this.loadWorkspaceIntoErrorSolver();
      }
      this.renderErrorSolverChallengesBar();
    }

    setErrorSolverTab(tab) {
      this.esMode = tab;
      document.getElementById('es-tab-analyzer').classList.toggle('active', tab === 'analyzer');
      document.getElementById('es-tab-challenges').classList.toggle('active', tab === 'challenges');
      document.getElementById('es-challenges-bar').classList.toggle('hidden', tab !== 'challenges');

      if (tab === 'challenges') {
        this.loadDebugChallenge(this.esChallengeId);
      } else {
        this.loadWorkspaceIntoErrorSolver();
      }
    }

    loadWorkspaceIntoErrorSolver() {
      const editor = document.getElementById('es-code-editor');
      const placed = this.dragDrop ? this.dragDrop.getPlacedBlocks().filter(Boolean) : [];
      if (this.currentScreen === 'play' && placed.length > 0) {
        editor.value = placed.map((b) => '  '.repeat(b.indent || 0) + b.code).join('\n');
      } else if (!editor.value.trim()) {
        editor.value =
          '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello C++ Lab!" << endl\n  return 0;\n}';
      }
      this.resetErrorSolverFeedback();
      this.analyzeErrorSolverCode(false);
    }

    renderErrorSolverChallengesBar() {
      const solved = this.storage.state.solvedDebugChallenges || [];
      document.getElementById('es-solved-count').textContent = String(solved.length);

      const container = document.getElementById('es-challenge-pills');
      container.innerHTML = '';

      global.ERROR_SOLVER_CHALLENGES.forEach((ch) => {
        const isSolved = solved.includes(ch.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'es-ch-btn' + (ch.id === this.esChallengeId ? ' active' : '') + (isSolved ? ' solved' : '');
        btn.textContent = (isSolved ? '✓ ' : '') + `#${ch.id}`;
        btn.title = `${ch.difficulty}: ${ch.title}`;
        btn.addEventListener('click', () => {
          this.sound.playClick();
          this.loadDebugChallenge(ch.id);
        });
        container.appendChild(btn);
      });
    }

    loadDebugChallenge(id) {
      const ch = global.ERROR_SOLVER_CHALLENGES.find((c) => c.id === id) || global.ERROR_SOLVER_CHALLENGES[0];
      this.esChallengeId = ch.id;
      document.getElementById('es-ch-diff').textContent = ch.difficulty;
      document.getElementById('es-ch-title').textContent = `Debug #${ch.id}: ${ch.title} (${ch.errorType})`;
      document.getElementById('es-code-editor').value = ch.buggyCode;
      this.renderErrorSolverChallengesBar();
      this.resetErrorSolverFeedback();
      this.analyzeErrorSolverCode(false);
    }

    resetErrorSolverFeedback() {
      this.esHighlightState = 'none';
      document.getElementById('es-hint-box').classList.add('hidden');
      document.getElementById('es-solution-card').classList.add('hidden');
      document.getElementById('es-avoid-card').classList.add('hidden');
      document.getElementById('es-apply-row').classList.add('hidden');
    }

    renderErrorSolverLines(codeText, highlightLinesMap) {
      const container = document.getElementById('es-highlighted-lines');
      container.innerHTML = '';
      const lines = (codeText || '').split(/\r?\n/);

      lines.forEach((line, idx) => {
        const lineNum = idx + 1;
        const row = document.createElement('div');
        row.className = 'es-line-row';
        const tag = highlightLinesMap && highlightLinesMap[lineNum];
        if (tag === 'error') row.classList.add('es-line-error');
        else if (tag === 'hint') row.classList.add('es-line-hint');
        else if (tag === 'fixed') row.classList.add('es-line-fixed');

        const numEl = document.createElement('span');
        numEl.className = 'es-line-num';
        numEl.textContent = String(lineNum).padStart(2, '0');

        const codeEl = document.createElement('code');
        codeEl.textContent = line || ' ';

        row.appendChild(numEl);
        row.appendChild(codeEl);
        container.appendChild(row);
      });
    }

    analyzeErrorSolverCode(playAudio = true) {
      const source = document.getElementById('es-code-editor').value;
      const analysis = global.CppErrorSolver.analyze(source);
      this.esLastAnalysis = analysis;

      document.getElementById('es-hint-box').classList.add('hidden');

      if (analysis.hasErrors) {
        const firstErr = analysis.errors[0];
        const map = {};
        analysis.errors.forEach((e) => {
          map[e.lineNumber] = 'error';
        });
        this.esHighlightState = 'error';
        this.renderErrorSolverLines(source, map);

        document.getElementById('es-avoid-card').classList.add('hidden');
        document.getElementById('es-solution-card').classList.remove('hidden');
        document.getElementById('es-err-name').textContent = firstErr.errorName;
        document.getElementById('es-err-line-num').textContent = String(firstErr.lineNumber);
        document.getElementById('es-err-line').textContent = firstErr.incorrectLine;
        document.getElementById('es-err-correct').textContent = firstErr.correctExample;
        document.getElementById('es-err-explain').textContent = firstErr.explanation;
        document.getElementById('es-err-why').textContent = firstErr.whyOccurred;
        document.getElementById('es-err-fix').textContent = firstErr.howToFix;
        document.getElementById('es-explain-details').classList.remove('hidden');
        document.getElementById('es-apply-row').classList.add('hidden');

        if (playAudio) {
          this.sound.playWrong();
          this.scene3d.setTeacherMood('encourage', 2.0);
        }
      } else {
        // Clean code! Highlight green & show future-mistake prevention card
        const lines = source.split(/\r?\n/);
        const map = {};
        lines.forEach((_, idx) => { map[idx + 1] = 'fixed'; });
        this.esHighlightState = 'fixed';
        this.renderErrorSolverLines(source, map);

        document.getElementById('es-solution-card').classList.add('hidden');
        document.getElementById('es-avoid-card').classList.remove('hidden');

        let avoidText = 'Great habit! Always keep headers at the top, match every brace { }, declare variables before use, and end statements with semicolons (;).';
        const rewardEl = document.getElementById('es-debug-reward');

        if (this.esMode === 'challenges') {
          const ch = global.ERROR_SOLVER_CHALLENGES.find((c) => c.id === this.esChallengeId);
          if (ch) {
            avoidText = ch.avoidTip;
            const newlySolved = this.storage.recordDebugChallengeSolved(ch.id);
            this.renderErrorSolverChallengesBar();
            this.updateHUD();
            rewardEl.style.display = newlySolved ? 'inline-block' : 'none';
          }
        } else {
          rewardEl.style.display = 'none';
        }

        document.getElementById('es-avoid-text').textContent = avoidText;

        if (playAudio) {
          this.sound.playSuccess();
          this.scene3d.triggerCelebration();
        }
      }
    }

    showErrorSolverHint() {
      const source = document.getElementById('es-code-editor').value;
      const analysis = global.CppErrorSolver.analyze(source);
      this.esLastAnalysis = analysis;

      this.sound.playHint();
      this.scene3d.setTeacherMood('hint', 2.0);

      const hintBox = document.getElementById('es-hint-box');
      const hintTextEl = document.getElementById('es-hint-text');

      if (!analysis.hasErrors) {
        hintBox.classList.remove('hidden');
        hintTextEl.textContent = 'No bugs detected! Your C++ code already looks clean and valid.';
        return;
      }

      const firstErr = analysis.errors[0];
      let clue = firstErr.hint;
      if (this.esMode === 'challenges') {
        const ch = global.ERROR_SOLVER_CHALLENGES.find((c) => c.id === this.esChallengeId);
        if (ch) clue = ch.hint;
      }

      // Highlight the target line in YELLOW
      const map = {};
      map[firstErr.lineNumber] = 'hint';
      this.renderErrorSolverLines(source, map);

      hintBox.classList.remove('hidden');
      hintTextEl.textContent = `Line ${firstErr.lineNumber}: ${clue}`;
    }

    explainErrorSolverMistake() {
      const source = document.getElementById('es-code-editor').value;
      const analysis = global.CppErrorSolver.analyze(source);
      this.esLastAnalysis = analysis;

      if (!analysis.hasErrors) {
        this.analyzeErrorSolverCode(true);
        return;
      }

      this.sound.playClick();
      const firstErr = analysis.errors[0];
      const map = {};
      map[firstErr.lineNumber] = 'error';
      this.renderErrorSolverLines(source, map);

      document.getElementById('es-solution-card').classList.remove('hidden');
      document.getElementById('es-err-name').textContent = firstErr.errorName;
      document.getElementById('es-err-line-num').textContent = String(firstErr.lineNumber);
      document.getElementById('es-err-line').textContent = firstErr.incorrectLine;
      document.getElementById('es-err-correct').textContent = firstErr.correctExample;
      document.getElementById('es-err-explain').textContent = firstErr.explanation;
      document.getElementById('es-err-why').textContent = firstErr.whyOccurred;
      document.getElementById('es-err-fix').textContent = firstErr.howToFix;
      document.getElementById('es-explain-details').classList.remove('hidden');
      document.getElementById('es-apply-row').classList.add('hidden');

      this.sound.speak(`${firstErr.errorName}. ${firstErr.explanation}`);
    }

    showErrorSolverSolution() {
      const source = document.getElementById('es-code-editor').value;
      const analysis = global.CppErrorSolver.analyze(source);
      this.sound.playHint();

      if (this.esMode === 'challenges') {
        const ch = global.ERROR_SOLVER_CHALLENGES.find((c) => c.id === this.esChallengeId);
        if (ch) {
          const buggyLines = source.split(/\r?\n/);
          const fixedLines = ch.fixedCode.split(/\r?\n/);
          const changedMap = {};
          fixedLines.forEach((ln, idx) => {
            if (ln !== buggyLines[idx]) changedMap[idx + 1] = 'fixed';
          });
          this.renderErrorSolverLines(ch.fixedCode, changedMap);

          document.getElementById('es-solution-card').classList.remove('hidden');
          const firstErr = analysis.hasErrors ? analysis.errors[0] : null;
          document.getElementById('es-err-name').textContent = firstErr ? firstErr.errorName : ch.errorType;
          document.getElementById('es-err-line-num').textContent = firstErr ? String(firstErr.lineNumber) : '1';
          document.getElementById('es-err-line').textContent = firstErr ? firstErr.incorrectLine : ch.buggyCode;
          document.getElementById('es-err-correct').textContent = ch.fixedCode;
          document.getElementById('es-err-explain').textContent = firstErr ? firstErr.explanation : ch.hint;
          document.getElementById('es-err-why').textContent = firstErr ? firstErr.whyOccurred : 'C++ requires exact syntax and valid order.';
          document.getElementById('es-err-fix').textContent = firstErr ? firstErr.howToFix : ch.avoidTip;
          document.getElementById('es-apply-row').classList.remove('hidden');
          return;
        }
      }

      if (!analysis.hasErrors) {
        this.analyzeErrorSolverCode(true);
        return;
      }

      const firstErr = analysis.errors[0];
      document.getElementById('es-solution-card').classList.remove('hidden');
      document.getElementById('es-err-name').textContent = firstErr.errorName;
      document.getElementById('es-err-line-num').textContent = String(firstErr.lineNumber);
      document.getElementById('es-err-line').textContent = firstErr.incorrectLine;
      document.getElementById('es-err-correct').textContent = firstErr.correctExample;
      document.getElementById('es-err-explain').textContent = firstErr.explanation;
      document.getElementById('es-err-why').textContent = firstErr.whyOccurred;
      document.getElementById('es-err-fix').textContent = firstErr.howToFix;
      document.getElementById('es-apply-row').classList.add('hidden');
    }

    applyErrorSolverFix() {
      if (this.esMode !== 'challenges') return;
      const ch = global.ERROR_SOLVER_CHALLENGES.find((c) => c.id === this.esChallengeId);
      if (!ch) return;
      document.getElementById('es-code-editor').value = ch.fixedCode;
      this.analyzeErrorSolverCode(true);
    }

    // ==================== PROGRESS DASHBOARD ====================
    renderProgressScreen() {
      const st = this.storage.state;
      document.getElementById('prog-score').textContent = String(st.totalScore);
      document.getElementById('prog-levels').textContent = `${this.storage.getCompletedCount()} / 15`;
      document.getElementById('prog-stars').textContent = `${this.storage.getTotalStars()} / 45`;
      document.getElementById('prog-badges-count').textContent = `${st.badges.length} / ${global.BADGE_DEFINITIONS.length}`;

      // Level-by-level dashboard items
      const lvlGrid = document.getElementById('levels-progress-grid');
      lvlGrid.innerHTML = '';
      global.GAME_LEVELS.forEach((lvl) => {
        const rec = st.completedLevels[lvl.id];
        const item = document.createElement('div');
        item.className = 'lvl-prog-item' + (rec ? ' done' : '');
        const stars = rec ? '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '☆☆☆';
        item.innerHTML = `
          <div class="lvl-prog-top">
            <span>LEVEL ${lvl.id}</span>
            <span>${rec ? '✓ ' + rec.bestScore + ' pts' : 'AVAILABLE'}</span>
          </div>
          <div class="lvl-prog-title">${lvl.title}</div>
          <div class="lvl-prog-meta">
            <span>${stars}</span>
            <span>${rec ? '↺ Replay' : '▶ Play'}</span>
          </div>
        `;
        item.addEventListener('click', () => {
          this.sound.playClick();
          this.startLevel(lvl.id);
        });
        lvlGrid.appendChild(item);
      });

      // Badges
      const grid = document.getElementById('badges-grid');
      grid.innerHTML = '';
      global.BADGE_DEFINITIONS.forEach((b) => {
        const unlocked = st.badges.includes(b.id);
        const card = document.createElement('div');
        card.className = 'badge-card ' + (unlocked ? 'unlocked' : 'locked');
        card.innerHTML = `
          <div class="badge-icon">${unlocked ? b.icon : '🔒'}</div>
          <div class="badge-info">
            <h4>${b.name}</h4>
            <p>${b.desc}</p>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    // ==================== EVENT BINDINGS ====================
    bindUI() {
      const onClick = (id, fn) => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('click', () => {
            this.sound.playClick();
            fn();
          });
        }
      };

      // Top HUD & Home Navigation
      onClick('hud-brand-home', () => {
        this.sound.stopSpeaking();
        this.showScreen('home');
      });
      onClick('hud-progress-trigger', () => this.showScreen('progress'));
      onClick('hud-stars-trigger', () => this.showScreen('progress'));

      onClick('btn-fullscreen', () => this.toggleFullscreen());
      document.addEventListener('fullscreenchange', () => this.syncFullscreenUI());

      onClick('btn-play-game', () => {
        // Start next uncompleted level, or Level 1 if all completed
        const nextUnfinished = global.GAME_LEVELS.find((l) => !this.storage.state.completedLevels[l.id]);
        this.startLevel(nextUnfinished ? nextUnfinished.id : 1);
      });

      onClick('btn-levels', () => this.showScreen('levels'));
      onClick('btn-howto', () => this.showScreen('howto'));
      onClick('btn-progress', () => this.showScreen('progress'));

      onClick('btn-levels-back', () => this.showScreen('home'));
      onClick('btn-howto-back', () => this.showScreen('home'));
      onClick('btn-progress-back', () => this.showScreen('home'));
      onClick('btn-howto-start', () => this.showScreen('levels'));

      onClick('btn-play-back', () => {
        this.sound.stopSpeaking();
        this.showScreen('levels');
      });

      // Sound & Voice Quick Toggles
      onClick('btn-sound-toggle', () => {
        const s = this.storage.getSettings();
        this.storage.updateSettings({ soundEnabled: !s.soundEnabled });
        this.syncAudioUI();
      });

      onClick('btn-hud-voice', () => {
        const s = this.storage.getSettings();
        const next = !s.voiceEnabled;
        this.storage.updateSettings({ voiceEnabled: next });
        if (!next) this.sound.stopSpeaking();
        this.syncAudioUI();
      });

      onClick('btn-hud-sound', () => {
        document.getElementById('modal-audio').classList.remove('hidden');
      });

      onClick('btn-close-audio', () => {
        document.getElementById('modal-audio').classList.add('hidden');
      });

      onClick('btn-done-audio', () => {
        document.getElementById('modal-audio').classList.add('hidden');
      });

      // Audio settings inputs
      document.getElementById('opt-sound-enabled').addEventListener('change', (e) => {
        this.storage.updateSettings({ soundEnabled: e.target.checked });
        this.syncAudioUI();
      });
      document.getElementById('opt-music-enabled').addEventListener('change', (e) => {
        this.storage.updateSettings({ musicEnabled: e.target.checked });
        this.syncAudioUI();
      });
      document.getElementById('opt-voice-enabled').addEventListener('change', (e) => {
        this.storage.updateSettings({ voiceEnabled: e.target.checked });
        if (!e.target.checked) this.sound.stopSpeaking();
        this.syncAudioUI();
      });
      document.getElementById('opt-music-vol').addEventListener('input', (e) => {
        const v = Number(e.target.value) / 100;
        this.storage.updateSettings({ musicVolume: v });
        this.syncAudioUI();
      });
      document.getElementById('opt-sfx-vol').addEventListener('input', (e) => {
        const v = Number(e.target.value) / 100;
        this.storage.updateSettings({ sfxVolume: v });
        this.syncAudioUI();
      });

      // Special Mode Quick Strip on Home
      document.querySelectorAll('.mode-pill[data-special]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.sound.playClick();
          this.startSpecialMode(btn.dataset.special);
        });
      });

      // C++ Error Solver Triggers (HUD, Home, Gameplay)
      onClick('btn-hud-error-solver', () => this.openErrorSolver());
      onClick('btn-home-error-solver', () => this.openErrorSolver('challenges'));
      onClick('btn-play-error-solver', () => this.openErrorSolver('analyzer'));
      onClick('btn-close-error-solver', () => {
        document.getElementById('modal-error-solver').classList.add('hidden');
      });
      onClick('es-tab-analyzer', () => this.setErrorSolverTab('analyzer'));
      onClick('es-tab-challenges', () => this.setErrorSolverTab('challenges'));
      onClick('es-btn-load-workspace', () => this.loadWorkspaceIntoErrorSolver());
      onClick('es-btn-analyze', () => this.analyzeErrorSolverCode(true));
      onClick('es-btn-hint', () => this.showErrorSolverHint());
      onClick('es-btn-explain', () => this.explainErrorSolverMistake());
      onClick('es-btn-solution', () => this.showErrorSolverSolution());
      onClick('es-btn-apply-fix', () => this.applyErrorSolverFix());
      document.getElementById('es-code-editor').addEventListener('input', (e) => {
        this.renderErrorSolverLines(e.target.value, null);
      });

      // Level Category Tabs
      document.querySelectorAll('.cat-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          this.sound.playClick();
          document.querySelectorAll('.cat-tab').forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          this.activeCategory = tab.dataset.cat;
          this.renderLevelsScreen();
        });
      });

      // Gameplay Buttons
      onClick('btn-check', () => this.handleCheckAnswer());
      onClick('btn-run', () => this.handleRunCode());
      onClick('btn-hint', () => this.handleHint());
      onClick('btn-solution', () => this.handleOpenSolution());
      onClick('btn-shuffle', () => this.handleShuffleTray());
      onClick('btn-reset', () => this.handleResetBoard());
      onClick('btn-speak-question', () => {
        const txt = document.getElementById('teacher-message').textContent;
        this.sound.speak(txt);
      });

      // Show Solution Modal Actions
      onClick('btn-close-solution', () => {
        document.getElementById('modal-solution').classList.add('hidden');
      });
      onClick('btn-solution-close', () => {
        document.getElementById('modal-solution').classList.add('hidden');
      });
      onClick('btn-solution-apply', () => this.handleApplySolution());

      // Learning Modal Actions
      onClick('btn-learn-replay', () => {
        document.getElementById('modal-learning').classList.add('hidden');
        this.beginChallenge();
      });
      onClick('btn-learn-levels', () => {
        document.getElementById('modal-learning').classList.add('hidden');
        this.showScreen('levels');
      });
      onClick('btn-learn-next', () => {
        document.getElementById('modal-learning').classList.add('hidden');
        if (this.activeChallenge && this.activeChallenge.id < 15) {
          this.startLevel(this.activeChallenge.id + 1);
        }
      });

      // Reset Progress Modal
      onClick('btn-reset-progress', () => {
        document.getElementById('modal-confirm-reset').classList.remove('hidden');
      });
      onClick('btn-cancel-reset', () => {
        document.getElementById('modal-confirm-reset').classList.add('hidden');
      });
      onClick('btn-confirm-reset', () => {
        this.storage.resetAll();
        document.getElementById('modal-confirm-reset').classList.add('hidden');
        this.updateHUD();
        this.renderProgressScreen();
      });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    global.lineOrderApp = new LineOrderGame();
  });
})(window);
