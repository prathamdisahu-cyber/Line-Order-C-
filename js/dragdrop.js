/**
 * Line Order – C++ Coding Challenge
 * Unified Drag-and-Drop + Inline Code-Editing Engine:
 * - Native HTML5 Drag and Drop (Desktop mouse)
 * - Smooth Pointer/Touch Drag-and-Drop with floating ghost preview (Touchscreens & Tablets)
 * - Click-to-Select & Tap-to-Place / Swap support
 * - Inline line editor (✏️ Edit) for 'debug' and 'combined' challenges
 * - Color-coded highlights: Red (error), Yellow (hint), Green (corrected/success)
 * - Duplicate block prevention + One-click Remove + Shuffle tray
 */
(function (global) {
  'use strict';

  class DragDropController {
    constructor(options) {
      this.workspaceEl = options.workspaceEl;
      this.trayEl = options.trayEl;
      this.sound = options.sound;
      this.onUpdate = options.onUpdate || (() => { });

      this.slots = []; // Array of block objects or null
      this.trayBlocks = []; // Unplaced block objects
      this.selectedSource = null; // { origin: 'tray'|'slot', index: number }
      this.justPlacedSlotIndex = -1;

      this.allowEdit = false;
      this.allowRemoveToTray = true;
      this.editingTarget = null; // { origin: 'slot'|'tray', index: number }

      this.dragState = null; // HTML5 drag payload
      this.touchDrag = null; // Touch/Pointer drag payload
      this.ghostEl = null;

      this.bindGlobalPointerEvents();
    }

    /**
     * Initialize puzzle state with duplicate prevention
     * @param {Array<Object>} shuffledTrayBlocks
     * @param {Array<Object|null>} initialSlots
     * @param {Object} opts - { allowEdit, allowRemoveToTray }
     */
    setPuzzle(shuffledTrayBlocks, initialSlots, opts = {}) {
      this.trayBlocks = shuffledTrayBlocks.map((b) => Object.assign({}, b));
      this.slots = initialSlots.map((b) => (b ? Object.assign({}, b) : null));
      this.selectedSource = null;
      this.editingTarget = null;
      this.justPlacedSlotIndex = -1;
      this.allowEdit = !!opts.allowEdit;
      this.allowRemoveToTray = opts.allowRemoveToTray !== undefined ? !!opts.allowRemoveToTray : true;
      this.clearTouchGhost();
      this.enforceNoDuplicates();
      this.render();
    }

    getPlacedBlocks() {
      return this.slots.slice();
    }

    enforceNoDuplicates() {
      const seen = new Set();
      this.slots = this.slots.map((b) => {
        if (!b) return null;
        if (seen.has(b.id)) return null;
        seen.add(b.id);
        return b;
      });
      this.trayBlocks = this.trayBlocks.filter((b) => {
        if (!b || seen.has(b.id)) return false;
        seen.add(b.id);
        return true;
      });
    }

    shuffleTray() {
      if (this.trayBlocks.length < 2) return false;
      const before = this.trayBlocks.map((b) => b.id).join(',');
      for (let attempt = 0; attempt < 5; attempt++) {
        for (let i = this.trayBlocks.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = this.trayBlocks[i];
          this.trayBlocks[i] = this.trayBlocks[j];
          this.trayBlocks[j] = tmp;
        }
        if (this.trayBlocks.map((b) => b.id).join(',') !== before) break;
      }
      this.selectedSource = null;
      this.editingTarget = null;
      this.render();
      return true;
    }

    clearErrorHighlights() {
      this.workspaceEl.querySelectorAll('.code-slot').forEach((el) => {
        el.classList.remove('slot-error', 'slot-hint', 'slot-success');
      });
    }

    highlightErrorSlot(index) {
      this.clearErrorHighlights();
      const slotEl = this.workspaceEl.querySelector(`.code-slot[data-slot-index="${index}"]`);
      if (slotEl) {
        slotEl.classList.add('slot-error');
        slotEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    highlightHintSlot(index) {
      this.clearErrorHighlights();
      const slotEl = this.workspaceEl.querySelector(`.code-slot[data-slot-index="${index}"]`);
      if (slotEl) {
        slotEl.classList.add('slot-hint');
        slotEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    highlightAllSuccess() {
      this.clearErrorHighlights();
      this.workspaceEl.querySelectorAll('.code-slot').forEach((el) => {
        el.classList.add('slot-success');
      });
    }

    commitBlockEdit(origin, index, newCode) {
      const targetArr = origin === 'slot' ? this.slots : this.trayBlocks;
      const blk = targetArr[index];
      if (blk) {
        const trimmed = (newCode || '').trim();
        if (trimmed.length > 0) {
          blk.code = trimmed;
          blk.wasEdited = true;
        }
      }
      this.editingTarget = null;
      this.sound.playDrop();
      this.render();
      this.onUpdate(this.slots);
    }

    moveBlock(fromOrigin, fromIdx, toOrigin, toIdx) {
      if (fromOrigin === toOrigin && fromIdx === toIdx) return;
      if (toOrigin === 'tray' && !this.allowRemoveToTray) return;

      this.justPlacedSlotIndex = -1;
      this.editingTarget = null;

      if (fromOrigin === 'tray' && toOrigin === 'slot') {
        const incoming = this.trayBlocks[fromIdx];
        if (!incoming) return;
        const existingSlotIdx = this.slots.findIndex((b) => b && b.id === incoming.id);
        if (existingSlotIdx !== -1) {
          this.slots[existingSlotIdx] = null;
        }
        const displaced = this.slots[toIdx];
        this.slots[toIdx] = incoming;
        if (displaced) {
          this.trayBlocks.splice(fromIdx, 1, displaced);
          this.sound.playSwap();
        } else {
          this.trayBlocks.splice(fromIdx, 1);
          this.sound.playDrop();
        }
        this.justPlacedSlotIndex = toIdx;
      } else if (fromOrigin === 'slot' && toOrigin === 'slot') {
        const blockA = this.slots[fromIdx];
        if (!blockA) return;
        const blockB = this.slots[toIdx];
        this.slots[toIdx] = blockA;
        this.slots[fromIdx] = blockB || null;
        this.justPlacedSlotIndex = toIdx;
        if (blockB) {
          this.sound.playSwap();
        } else {
          this.sound.playDrop();
        }
      } else if (fromOrigin === 'slot' && toOrigin === 'tray') {
        const removed = this.slots[fromIdx];
        if (!removed) return;
        this.slots[fromIdx] = null;
        if (!this.trayBlocks.some((b) => b.id === removed.id)) {
          this.trayBlocks.push(removed);
        }
        this.sound.playDrop();
      }

      this.selectedSource = null;
      this.enforceNoDuplicates();
      this.render();
      this.onUpdate(this.slots);
    }

    getBlockCategory(rawCode) {
      const code = (rawCode || '').trim();
      if (/^#include\b/.test(code) || /^using\s+namespace\b/.test(code)) {
        return { cls: 'blk-header', tag: 'HEADER' };
      }
      if (/^(for|while)\b/.test(code)) {
        return { cls: 'blk-loop', tag: 'LOOP' };
      }
      if (/^(\}?\s*else\b|if\s*\()/.test(code)) {
        return { cls: 'blk-cond', tag: 'LOGIC' };
      }
      if (/\bcout\b/.test(code)) {
        return { cls: 'blk-output', tag: 'OUTPUT' };
      }
      if (/^return\b/.test(code)) {
        return { cls: 'blk-var', tag: 'RETURN' };
      }
      if (/^int\s+main\s*\(/.test(code) || /^[{}]$/.test(code)) {
        return { cls: 'blk-func', tag: 'MAIN' };
      }
      return { cls: 'blk-var', tag: 'VAR' };
    }

    createBlockElement(block, origin, index) {
      const isEditing =
        this.editingTarget &&
        this.editingTarget.origin === origin &&
        this.editingTarget.index === index;

      const category = this.getBlockCategory(block.code);
      const el = document.createElement('div');
      el.className = 'code-block ' + category.cls + (block.wasEdited ? ' was-edited' : '');
      el.setAttribute('draggable', isEditing ? 'false' : 'true');
      el.dataset.origin = origin;
      el.dataset.index = String(index);
      el.dataset.blockId = block.id;

      if (
        this.selectedSource &&
        this.selectedSource.origin === origin &&
        this.selectedSource.index === index
      ) {
        el.classList.add('is-selected');
      }

      const grip = document.createElement('span');
      grip.className = 'block-grip';
      grip.textContent = '⋮⋮';
      el.appendChild(grip);

      if (isEditing) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'block-inline-input';
        input.value = block.code;
        input.spellcheck = false;

        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'block-save-btn';
        saveBtn.textContent = '✓ Save';

        input.addEventListener('click', (e) => e.stopPropagation());
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            this.commitBlockEdit(origin, index, input.value);
          } else if (e.key === 'Escape') {
            this.editingTarget = null;
            this.render();
          }
        });
        saveBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.commitBlockEdit(origin, index, input.value);
        });

        el.appendChild(input);
        el.appendChild(saveBtn);
        setTimeout(() => {
          input.focus();
          input.select();
        }, 15);
        return el;
      }

      const catPill = document.createElement('span');
      catPill.className = 'block-cat-tag';
      catPill.textContent = category.tag;
      el.appendChild(catPill);

      const codeSpan = document.createElement('code');
      codeSpan.className = 'block-code';
      codeSpan.innerHTML = this.formatCppSyntax(block.code);
      el.appendChild(codeSpan);

      // Action buttons inside block (Edit for debug/combined, Remove for tray-based slots)
      const actions = document.createElement('div');
      actions.className = 'block-actions';

      if (this.allowEdit) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'block-edit-btn';
        editBtn.title = 'Edit this C++ line';
        editBtn.textContent = '✏️ Edit';
        editBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.sound.playClick();
          this.editingTarget = { origin, index };
          this.selectedSource = null;
          this.render();
        });
        actions.appendChild(editBtn);
      }

      if (origin === 'slot' && this.allowRemoveToTray) {
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'block-remove-btn';
        removeBtn.title = 'Remove block back to tray';
        removeBtn.setAttribute('aria-label', 'Remove block');
        removeBtn.textContent = '✕';
        removeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.moveBlock('slot', index, 'tray', 0);
        });
        actions.appendChild(removeBtn);
      }

      if (actions.children.length > 0) {
        el.appendChild(actions);
      }

      // Native HTML5 Drag Events (Desktop)
      el.addEventListener('dragstart', (e) => {
        if (this.editingTarget) {
          e.preventDefault();
          return;
        }
        this.dragState = { origin, index };
        el.classList.add('is-dragging');
        this.sound.playPickup();
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', JSON.stringify(this.dragState));
        }
      });

      el.addEventListener('dragend', () => {
        el.classList.remove('is-dragging');
        this.dragState = null;
        this.workspaceEl.querySelectorAll('.drag-over').forEach((n) => n.classList.remove('drag-over'));
        this.trayEl.classList.remove('drag-over');
      });

      // Touch / Pen Drag Support (Tablets & Touchscreens)
      el.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' || this.editingTarget) return;
        if (e.target.closest('.block-remove-btn') || e.target.closest('.block-edit-btn')) return;
        this.sound.playPickup();
        const rect = el.getBoundingClientRect();
        this.touchDrag = {
          origin,
          index,
          startX: e.clientX,
          startY: e.clientY,
          moved: false,
          width: rect.width
        };

        this.ghostEl = el.cloneNode(true);
        this.ghostEl.classList.add('drag-ghost');
        this.ghostEl.style.width = `${rect.width}px`;
        this.ghostEl.style.left = `${e.clientX - rect.width / 2}px`;
        this.ghostEl.style.top = `${e.clientY - 24}px`;
        document.body.appendChild(this.ghostEl);
      });

      // Click-to-Select & Swap / Place (or click to edit in pure debug mode if preferred)
      el.addEventListener('click', (e) => {
        if (e.target.closest('.block-remove-btn') || e.target.closest('.block-edit-btn')) return;
        e.stopPropagation();

        // In pure debug levels (no tray blocks), clicking a block directly opens inline edit!
        if (this.allowEdit && !this.allowRemoveToTray && origin === 'slot') {
          this.sound.playClick();
          this.editingTarget = { origin, index };
          this.selectedSource = null;
          this.render();
          return;
        }

        if (!this.selectedSource) {
          this.selectedSource = { origin, index };
          this.sound.playPickup();
          this.render();
        } else if (this.selectedSource.origin === origin && this.selectedSource.index === index) {
          this.selectedSource = null;
          this.sound.playClick();
          this.render();
        } else {
          this.moveBlock(this.selectedSource.origin, this.selectedSource.index, origin, index);
        }
      });

      return el;
    }

    formatCppSyntax(raw) {
      const escaped = raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      return escaped
        .replace(/(&quot;[^&]*&quot;|"[^"]*")/g, '<span class="syn-str">$1</span>')
        .replace(/(#include\s*&lt;[a-zA-Z0-9_]+&gt;)/g, '<span class="syn-prep">$1</span>')
        .replace(/\b(using|namespace|std|int|string|return|if|else|for|cout|endl)\b/g, '<span class="syn-kw">$1</span>')
        .replace(/\b(\d+)\b/g, '<span class="syn-num">$1</span>');
    }

    bindGlobalPointerEvents() {
      window.addEventListener('pointermove', (e) => {
        if (!this.touchDrag || !this.ghostEl) return;
        const dx = Math.abs(e.clientX - this.touchDrag.startX);
        const dy = Math.abs(e.clientY - this.touchDrag.startY);
        if (dx > 5 || dy > 5) this.touchDrag.moved = true;

        this.ghostEl.style.left = `${e.clientX - this.touchDrag.width / 2}px`;
        this.ghostEl.style.top = `${e.clientY - 24}px`;

        this.workspaceEl.querySelectorAll('.code-slot').forEach((s) => s.classList.remove('drag-over'));
        this.trayEl.classList.remove('drag-over');

        this.ghostEl.style.display = 'none';
        const target = document.elementFromPoint(e.clientX, e.clientY);
        this.ghostEl.style.display = '';

        if (target) {
          const slot = target.closest('.code-slot');
          if (slot) slot.classList.add('drag-over');
          else if (target.closest('#blocks-tray')) this.trayEl.classList.add('drag-over');
        }
      });

      const finishTouch = (e, cancelled) => {
        if (!this.touchDrag) return;
        const drag = this.touchDrag;
        this.touchDrag = null;

        if (this.ghostEl) {
          this.ghostEl.style.display = 'none';
        }
        const target = cancelled ? null : document.elementFromPoint(e.clientX, e.clientY);
        this.clearTouchGhost();

        this.workspaceEl.querySelectorAll('.code-slot').forEach((s) => s.classList.remove('drag-over'));
        this.trayEl.classList.remove('drag-over');

        if (cancelled || !drag.moved) return;

        if (target) {
          const slot = target.closest('.code-slot');
          if (slot) {
            const toIdx = parseInt(slot.dataset.slotIndex, 10);
            this.moveBlock(drag.origin, drag.index, 'slot', toIdx);
            return;
          }
          if (target.closest('#blocks-tray')) {
            this.moveBlock(drag.origin, drag.index, 'tray', 0);
          }
        }
      };

      window.addEventListener('pointerup', (e) => finishTouch(e, false));
      window.addEventListener('pointercancel', (e) => finishTouch(e, true));

      this.trayEl.addEventListener('dragover', (e) => {
        if (!this.allowRemoveToTray) return;
        e.preventDefault();
        this.trayEl.classList.add('drag-over');
      });

      this.trayEl.addEventListener('dragleave', () => {
        this.trayEl.classList.remove('drag-over');
      });

      this.trayEl.addEventListener('drop', (e) => {
        if (!this.allowRemoveToTray) return;
        e.preventDefault();
        this.trayEl.classList.remove('drag-over');
        let payload = this.dragState;
        if (!payload && e.dataTransfer) {
          try {
            payload = JSON.parse(e.dataTransfer.getData('text/plain'));
          } catch (err) { }
        }
        if (payload && payload.origin === 'slot') {
          this.moveBlock('slot', payload.index, 'tray', 0);
        }
      });

      this.trayEl.addEventListener('click', () => {
        if (this.allowRemoveToTray && this.selectedSource && this.selectedSource.origin === 'slot') {
          this.moveBlock('slot', this.selectedSource.index, 'tray', 0);
        }
      });
    }

    clearTouchGhost() {
      if (this.ghostEl && this.ghostEl.parentNode) {
        this.ghostEl.parentNode.removeChild(this.ghostEl);
      }
      this.ghostEl = null;
    }

    render() {
      this.workspaceEl.innerHTML = '';
      this.slots.forEach((block, idx) => {
        const slotEl = document.createElement('div');
        slotEl.className = 'code-slot' + (block ? ' has-block' : ' is-empty');
        if (idx === this.justPlacedSlotIndex) {
          slotEl.classList.add('just-placed');
        }
        slotEl.dataset.slotIndex = String(idx);

        const num = document.createElement('span');
        num.className = 'slot-num';
        num.textContent = String(idx + 1).padStart(2, '0');
        slotEl.appendChild(num);

        if (block) {
          const blockEl = this.createBlockElement(block, 'slot', idx);
          slotEl.appendChild(blockEl);
        } else {
          const placeholder = document.createElement('span');
          placeholder.className = 'slot-placeholder';
          placeholder.textContent = this.selectedSource
            ? 'Click or drop here to place block'
            : 'Drop C++ code block here...';
          slotEl.appendChild(placeholder);
        }

        slotEl.addEventListener('dragover', (e) => {
          e.preventDefault();
          slotEl.classList.add('drag-over');
        });

        slotEl.addEventListener('dragleave', () => {
          slotEl.classList.remove('drag-over');
        });

        slotEl.addEventListener('drop', (e) => {
          e.preventDefault();
          slotEl.classList.remove('drag-over');
          let payload = this.dragState;
          if (!payload && e.dataTransfer) {
            try {
              payload = JSON.parse(e.dataTransfer.getData('text/plain'));
            } catch (err) { }
          }
          if (payload) {
            this.moveBlock(payload.origin, payload.index, 'slot', idx);
          }
        });

        slotEl.addEventListener('click', () => {
          if (!block && this.selectedSource) {
            this.moveBlock(this.selectedSource.origin, this.selectedSource.index, 'slot', idx);
          }
        });

        this.workspaceEl.appendChild(slotEl);
      });

      this.justPlacedSlotIndex = -1;

      // Render Right-Side Tray (or Debug Guidance when in pure Find & Fix level)
      this.trayEl.innerHTML = '';
      if (!this.allowRemoveToTray && this.trayBlocks.length === 0) {
        const debugGuide = document.createElement('div');
        debugGuide.className = 'debug-tray-guide';
        debugGuide.innerHTML = `
          <div class="dbg-badge">🐞 FIND &amp; FIX MODE</div>
          <h4>How to Solve This Level</h4>
          <ul>
            <li>1. Read the C++ program in <strong>BUILD YOUR CODE</strong>.</li>
            <li>2. Click any line (or <strong>✏️ Edit</strong>) to fix the error.</li>
            <li>3. Click <strong>RUN CODE</strong> or <strong>CHECK ANSWER</strong>!</li>
          </ul>
          <p class="dbg-tip">Need help? Click <strong>💡 HINT</strong> to highlight the buggy line in yellow, or open <strong>🩺 C++ ERROR SOLVER</strong>!</p>
        `;
        this.trayEl.appendChild(debugGuide);
      } else if (this.trayBlocks.length === 0) {
        const doneMsg = document.createElement('div');
        doneMsg.className = 'tray-empty-msg';
        doneMsg.innerHTML = '<span>✨ All blocks placed!</span><small>Rearrange, click ✏️ Edit if needed, or click CHECK ANSWER</small>';
        this.trayEl.appendChild(doneMsg);
      } else {
        this.trayBlocks.forEach((block, idx) => {
          const blockEl = this.createBlockElement(block, 'tray', idx);
          this.trayEl.appendChild(blockEl);
        });
      }
    }
  }

  global.DragDropController = DragDropController;
})(window);
