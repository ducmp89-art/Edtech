/* ============================================================================
 * EDUMASTER — AI TUTOR STUDIO V1.0 (LAZY-LOAD COMPANION FOR AI-TUTOR V3.0)
 * File: assets/ai-tutor-studio.js
 * Tính năng:
 *  1. Living Whiteboard (Bảng trắng tự ghi bước chốt [BOARD_ADD] + Tiến độ)
 *  2. Canvas Scratchpad (Nháp tay cảm ứng iPad/Android -> Gửi AI soi nháp)
 *  3. Chế độ kép Header (🧭 Gợi mở / 🔍 Soi vở)
 *  4. Trí nhớ DNA lỗi sai đầu vào + Lưu nhanh vào Sổ lỗi SRS
 *  5. Thanh ký hiệu Toán/Hóa mini + Giọng nói Push-to-Talk (vi-VN)
 * Tương thích: 100% ES5 / Safari iOS 12+, Android, PC
 * ============================================================================ */
(function (window, document) {
  'use strict';

  if (window.AiTutorStudio) return;

  var AiTutorStudio = {
    engine: null,
    initialized: false,
    boardSteps: [],
    milestones: [],
    unlockedMap: {},
    dnaList: [],
    dnaLoaded: false,
    padReady: false,
    padDrawing: false,
    padColor: '#0f172a',
    padSize: 2.6,
    padEraser: false,
    padHasInk: false,
    recognition: null,
    isListening: false,

    init: function (engine) {
      if (this.initialized) return;
      this.engine = engine || window.AiTutorEngine;
      if (!this.engine || !document.getElementById('ait-overlay')) return;

      this.injectStyles();
      this.mountHeaderModeSwitch();
      this.mountLeftStudioTabs();
      this.mountSymbolAndVoiceBar();
      this.loadStudentDNA();
      this.initialized = true;
      if (window.console && console.info) {
        console.info('[AI-Tutor Studio] V1.0 đã kết nối với AiTutorEngine.');
      }
    },

    onOpenDeepTutor: function (engine) {
      if (!this.initialized) this.init(engine);
      if (!this.dnaLoaded) this.loadStudentDNA();
    },

    injectStyles: function () {
      if (document.getElementById('ait-studio-style')) return;
      var css = ''
        + '.aits-mode-wrap{display:inline-flex;background:rgba(15,23,42,0.22);border-radius:8px;padding:2px;margin-right:8px;}'
        + '.aits-mode-btn{border:none;background:transparent;color:rgba(255,255,255,0.85);font-size:11.5px;font-weight:700;padding:4px 8px;border-radius:6px;cursor:pointer;}'
        + '.aits-mode-btn.active{background:#ffffff;color:#4338ca;box-shadow:0 1px 3px rgba(0,0,0,0.15);}'
        + '.aits-tabs{display:flex;border-bottom:1px solid #e2e8f0;margin-bottom:10px;}'
        + '.aits-tab{flex:1;border:none;background:#f8fafc;color:#475569;font-size:12.5px;font-weight:700;padding:7px 8px;cursor:pointer;border-bottom:2px solid transparent;}'
        + '.aits-tab.active{background:#ffffff;color:#4f46e5;border-bottom-color:#4f46e5;}'
        + '#aits-board-box{display:none;margin-bottom:12px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px;}'
        + '.aits-board-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;}'
        + '.aits-prog-pill{background:#16a34a;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;}'
        + '.aits-board-item{background:#ffffff;border:1px solid #dcfce7;border-radius:8px;padding:6px 9px;margin-top:6px;font-size:13px;color:#0f172a;line-height:1.45;}'
        + '#aits-pad-panel{display:none;flex-direction:column;}'
        + '.aits-pad-tools{display:flex;flex-wrap:wrap;align-items:center;margin-bottom:8px;}'
        + '.aits-pad-btn{border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:11.5px;font-weight:700;padding:4px 8px;border-radius:6px;cursor:pointer;margin-right:5px;margin-bottom:5px;}'
        + '.aits-pad-btn.active{border-color:#4f46e5;background:#eef2ff;color:#4338ca;}'
        + '#aits-canvas{width:100%;height:260px;background:#ffffff;border:1.5px dashed #94a3b8;border-radius:10px;display:block;touch-action:none;cursor:crosshair;}'
        + '.aits-sym-bar{display:flex;align-items:center;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:6px 12px;background:#f8fafc;border-top:1px solid #e2e8f0;flex-shrink:0;}'
        + '.aits-sym-btn{flex:0 0 auto;border:1px solid #cbd5e1;background:#fff;color:#1e293b;font-size:13px;font-weight:700;min-width:30px;height:28px;border-radius:6px;cursor:pointer;margin-right:5px;padding:0 7px;}'
        + '.aits-sym-btn:active{background:#e0e7ff;}'
        + '.aits-mic-listening{background:#ef4444 !important;color:#fff !important;}'
        + '@media (max-width:640px){.aits-mode-wrap{display:none;}}';
      var st = document.createElement('style');
      st.id = 'ait-studio-style';
      st.type = 'text/css';
      st.appendChild(document.createTextNode(css));
      document.head.appendChild(st);
    },

    // 1. Nút chuyển chế độ 🧭 Gợi mở / 🔍 Soi vở ngay trên Header
    mountHeaderModeSwitch: function () {
      var header = document.querySelector('#ait-overlay .ait-header');
      if (!header || document.getElementById('aits-mode-wrap')) return;
      var rightBox = header.children[1];
      if (!rightBox) return;

      var wrap = document.createElement('div');
      wrap.id = 'aits-mode-wrap';
      wrap.className = 'aits-mode-wrap';
      wrap.innerHTML = ''
        + '<button type="button" id="aits-mode-socratic" class="aits-mode-btn active" title="Dẫn dắt từng bước">🧭 Gợi mở</button>'
        + '<button type="button" id="aits-mode-draft" class="aits-mode-btn" title="Chỉ ra dòng sai đầu tiên trong bài em làm">🔍 Soi vở</button>';
      rightBox.insertBefore(wrap, rightBox.firstChild);

      var self = this;
      document.getElementById('aits-mode-socratic').onclick = function () { self.switchMode('socratic'); };
      document.getElementById('aits-mode-draft').onclick = function () { self.switchMode('check_draft'); };
    },

    switchMode: function (mode) {
      var isDraft = (mode === 'check_draft');
      if (this.engine && typeof this.engine.setTutorStyle === 'function') {
        this.engine.setTutorStyle(isDraft ? 'check_draft' : 'socratic');
      }
      var b1 = document.getElementById('aits-mode-socratic');
      var b2 = document.getElementById('aits-mode-draft');
      if (b1) b1.className = 'aits-mode-btn' + (isDraft ? '' : ' active');
      if (b2) b2.className = 'aits-mode-btn' + (isDraft ? ' active' : '');
      var inp = document.getElementById('ait-text-input');
      if (inp) {
        inp.placeholder = isDraft
          ? 'Chụp ảnh bài em tự làm hoặc dán lời giải để thầy soi dòng sai...'
          : 'Nhập câu hỏi hoặc câu trả lời của em...';
      }
    },

    // 2. Bảng trắng sống + Tab Nháp tay ở cột trái
    mountLeftStudioTabs: function () {
      var left = document.getElementById('ait-left-pane');
      if (!left || document.getElementById('aits-tabs')) return;

      // Chèn thanh tab lên đầu cột trái
      var tabs = document.createElement('div');
      tabs.id = 'aits-tabs';
      tabs.className = 'aits-tabs';
      tabs.innerHTML = ''
        + '<button type="button" id="aits-tab-info" class="aits-tab active">📌 Đề &amp; Bảng trắng</button>'
        + '<button type="button" id="aits-tab-pad" class="aits-tab">✏️ Nháp tay</button>';
      left.insertBefore(tabs, left.firstChild);

      // Tạo khung Bảng trắng ngay dưới #ait-gtkl-box
      var gtkl = document.getElementById('ait-gtkl-box');
      var board = document.createElement('div');
      board.id = 'aits-board-box';
      board.innerHTML = ''
        + '<div class="aits-board-head">'
        + '  <span style="font-size:12.5px;font-weight:800;color:#166534;">📋 Bảng trắng các bước đã chốt</span>'
        + '  <div>'
        + '    <span id="aits-prog-pill" class="aits-prog-pill" style="display:none;margin-right:6px;"></span>'
        + '    <button type="button" id="aits-copy-board" class="aits-pad-btn" style="margin:0;padding:2px 7px;font-size:11px;">📋 Copy</button>'
        + '  </div>'
        + '</div>'
        + '<div id="aits-board-list"></div>';
      if (gtkl && gtkl.parentNode) {
        gtkl.parentNode.insertBefore(board, gtkl.nextSibling);
      } else {
        left.appendChild(board);
      }

      // Tạo khung Nháp tay Canvas
      var padPanel = document.createElement('div');
      padPanel.id = 'aits-pad-panel';
      padPanel.innerHTML = ''
        + '<div class="aits-pad-tools">'
        + '  <button type="button" class="aits-pad-btn active" data-pen="#0f172a">⚫ Đen</button>'
        + '  <button type="button" class="aits-pad-btn" data-pen="#1d4ed8">🔵 Xanh</button>'
        + '  <button type="button" class="aits-pad-btn" data-pen="#dc2626">🔴 Đỏ</button>'
        + '  <button type="button" class="aits-pad-btn" id="aits-pad-eraser">🧽 Tẩy</button>'
        + '  <button type="button" class="aits-pad-btn" id="aits-pad-clear">🗑️ Xóa hết</button>'
        + '</div>'
        + '<canvas id="aits-canvas"></canvas>'
        + '<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;">'
        + '  <span style="font-size:11.5px;color:#64748b;">Viết phép tính/vẽ hình bằng tay rồi gửi thầy soi</span>'
        + '  <button type="button" id="aits-pad-send" class="ait-btn ait-btn-primary" style="margin:0;font-size:12px;">🔍 Nhờ thầy soi nháp</button>'
        + '</div>';
      left.appendChild(padPanel);

      var self = this;
      document.getElementById('aits-tab-info').onclick = function () { self.selectLeftTab('info'); };
      document.getElementById('aits-tab-pad').onclick = function () { self.selectLeftTab('pad'); };
      document.getElementById('aits-copy-board').onclick = function () { self.copyBoardText(this); };
      this.bindScratchpadEvents();
    },

    selectLeftTab: function (tab) {
      var isPad = (tab === 'pad');
      var left = document.getElementById('ait-left-pane');
      var pad = document.getElementById('aits-pad-panel');
      var t1 = document.getElementById('aits-tab-info');
      var t2 = document.getElementById('aits-tab-pad');
      if (t1) t1.className = 'aits-tab' + (isPad ? '' : ' active');
      if (t2) t2.className = 'aits-tab' + (isPad ? ' active' : '');

      if (left) {
        for (var i = 0; i < left.children.length; i++) {
          var ch = left.children[i];
          if (ch.id === 'aits-tabs' || ch.id === 'aits-pad-panel') continue;
          if (isPad) {
            if (ch.getAttribute('data-aits-prev-disp') === null) {
              ch.setAttribute('data-aits-prev-disp', ch.style.display || '');
            }
            ch.style.display = 'none';
          } else {
            var prev = ch.getAttribute('data-aits-prev-disp');
            if (prev !== null) {
              ch.style.display = prev;
              ch.removeAttribute('data-aits-prev-disp');
            }
          }
        }
      }
      if (pad) pad.style.display = isPad ? 'flex' : 'none';
      if (isPad) this.initCanvasSize();
    },

    // 3. Xử lý Bảng trắng sống (Living Whiteboard)
    onSessionReset: function () {
      this.boardSteps = [];
      this.milestones = [];
      this.unlockedMap = {};
      var box = document.getElementById('aits-board-box');
      var list = document.getElementById('aits-board-list');
      var pill = document.getElementById('aits-prog-pill');
      if (box) box.style.display = 'none';
      if (list) list.innerHTML = '';
      if (pill) { pill.style.display = 'none'; pill.textContent = ''; }
    },
    setMilestones: function (list) {
      this.milestones = Array.isArray(list) ? list : [];
      this.unlockedMap = {};
    },

    unlockMilestones: function (stepNums) {
      if (!Array.isArray(stepNums) || !stepNums.length || !this.milestones.length) return;
      var toAdd = [];
      for (var i = 0; i < stepNums.length; i++) {
        var num = Number(stepNums[i]);
        if (isNaN(num) || this.unlockedMap[num]) continue;
        for (var j = 0; j < this.milestones.length; j++) {
          if (this.milestones[j].idx === num) {
            this.unlockedMap[num] = true;
            toAdd.push('Bước ' + num + ': ' + this.milestones[j].text);
            break;
          }
        }
      }
      var unlockedCount = Object.keys(this.unlockedMap).length;
      var prog = unlockedCount + '/' + this.milestones.length;
      if (toAdd.length) {
        this.onBoardAdd(toAdd, prog);
      } else {
        this.onStepProgress(prog);
      }
    },

    onStepProgress: function (progStr) {
      var pill = document.getElementById('aits-prog-pill');
      var box = document.getElementById('aits-board-box');
      if (pill && progStr) {
        pill.textContent = 'Bước ' + progStr;
        pill.style.display = 'inline-block';
      }
      if (box && this.boardSteps.length > 0) box.style.display = 'block';
    },

    onBoardAdd: function (items, progStr) {
      if (!Array.isArray(items) || !items.length) return;
      var box = document.getElementById('aits-board-box');
      var list = document.getElementById('aits-board-list');
      if (!box || !list) return;

      for (var i = 0; i < items.length; i++) {
        var txt = String(items[i] || '').trim();
        if (!txt) continue;
        var normNew = txt.toLowerCase().replace(/\s+/g, ' ');
        var keyMatch = txt.match(/^((?:Bước|Ý|Câu)\s*\d+[a-z]?)\s*[:.\-]/i);
        var stepKey = keyMatch ? keyMatch[1].toLowerCase().replace(/\s+/g, ' ') : '';
        var dupIdx = -1;
        for (var j = 0; j < this.boardSteps.length; j++) {
          var normOld = this.boardSteps[j].toLowerCase().replace(/\s+/g, ' ');
          if (normOld === normNew || (stepKey && normOld.indexOf(stepKey) === 0)) {
            dupIdx = j;
            break;
          }
        }
        var htmlBody = '✅ ' + (this.engine && this.engine.renderMarkdownSafe ? this.engine.renderMarkdownSafe(txt) : txt);
        if (dupIdx !== -1 && list.children[dupIdx]) {
          this.boardSteps[dupIdx] = txt;
          list.children[dupIdx].innerHTML = htmlBody;
          if (this.engine && this.engine.typesetMath) this.engine.typesetMath(list.children[dupIdx]);
        } else {
          this.boardSteps.push(txt);
          var div = document.createElement('div');
          div.className = 'aits-board-item';
          div.innerHTML = htmlBody;
          list.appendChild(div);
          if (this.engine && this.engine.typesetMath) this.engine.typesetMath(div);
        }
      }
      box.style.display = 'block';
      if (progStr) this.onStepProgress(progStr);
    },
    getBoardSummaryForPrompt: function () {
      if (!this.boardSteps || !this.boardSteps.length) return '';
      return '[CÁC BƯỚC ĐÃ CHỐT TRÊN BẢNG TRẮNG — KHÔNG QUAY LẠI HỎI TỪ ĐẦU CÁC BƯỚC NÀY]:\n- ' + this.boardSteps.join('\n- ');
    },

    copyBoardText: function (btn) {
      if (!this.boardSteps.length) return;
      var plain = this.boardSteps.join('\n');
      try {
        var ta = document.createElement('textarea');
        ta.value = plain;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        if (btn) {
          var old = btn.textContent;
          btn.textContent = '✓ Đã copy';
          setTimeout(function () { btn.textContent = old; }, 1500);
        }
      } catch (e) {}
    },

    // 4. Giấy nháp cảm ứng Canvas (hỗ trợ iPad iOS 12 + Android + Chuột)
    initCanvasSize: function () {
      var cv = document.getElementById('aits-canvas');
      if (!cv || this.padReady) return;
      var rect = cv.getBoundingClientRect();
      var w = Math.max(260, Math.round(rect.width || 320));
      var h = 260;
      cv.width = w;
      cv.height = h;
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      this.padReady = true;
    },

    bindScratchpadEvents: function () {
      var self = this;
      var cv = document.getElementById('aits-canvas');
      if (!cv) return;

      var getPos = function (e) {
        var r = cv.getBoundingClientRect();
        var src = (e.touches && e.touches.length) ? e.touches[0] : e;
        return {
          x: (src.clientX - r.left) * (cv.width / (r.width || 1)),
          y: (src.clientY - r.top) * (cv.height / (r.height || 1))
        };
      };

      var startDraw = function (e) {
        if (e.cancelable) e.preventDefault();
        self.initCanvasSize();
        self.padDrawing = true;
        var pos = getPos(e);
        var ctx = cv.getContext('2d');
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
      };

      var moveDraw = function (e) {
        if (!self.padDrawing) return;
        if (e.cancelable) e.preventDefault();
        var pos = getPos(e);
        var ctx = cv.getContext('2d');
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = self.padEraser ? '#ffffff' : self.padColor;
        ctx.lineWidth = self.padEraser ? 16 : self.padSize;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        self.padHasInk = true;
      };

      var endDraw = function () { self.padDrawing = false; };

      cv.addEventListener('mousedown', startDraw);
      cv.addEventListener('mousemove', moveDraw);
      window.addEventListener('mouseup', endDraw);
      cv.addEventListener('touchstart', startDraw, { passive: false });
      cv.addEventListener('touchmove', moveDraw, { passive: false });
      cv.addEventListener('touchend', endDraw);

      var panel = document.getElementById('aits-pad-panel');
      var penBtns = panel.querySelectorAll('[data-pen]');
      var eraserBtn = document.getElementById('aits-pad-eraser');
      var clearActive = function () {
        for (var i = 0; i < penBtns.length; i++) penBtns[i].className = 'aits-pad-btn';
        if (eraserBtn) eraserBtn.className = 'aits-pad-btn';
      };
      for (var i = 0; i < penBtns.length; i++) {
        (function (b) {
          b.onclick = function () {
            clearActive();
            b.className = 'aits-pad-btn active';
            self.padEraser = false;
            self.padColor = b.getAttribute('data-pen') || '#0f172a';
          };
        })(penBtns[i]);
      }
      if (eraserBtn) {
        eraserBtn.onclick = function () {
          clearActive();
          eraserBtn.className = 'aits-pad-btn active';
          self.padEraser = true;
        };
      }
      var clearBtn = document.getElementById('aits-pad-clear');
      if (clearBtn) {
        clearBtn.onclick = function () {
          var ctx = cv.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, cv.width, cv.height);
          self.padHasInk = false;
        };
      }
      var sendBtn = document.getElementById('aits-pad-send');
      if (sendBtn) {
        sendBtn.onclick = function () {
          if (!self.padHasInk || !self.engine || self.engine.isBusy) return;
          var dataUrl = cv.toDataURL('image/jpeg', 0.72);
          self.switchMode('check_draft');
          self.selectLeftTab('info');
          self.engine.setImagePreview(dataUrl);
          self.engine.runTurn('Em vừa viết nháp ở bảng tay bên trái, thầy/cô soi giúp em xem đúng chưa và chỉ ra dòng sai đầu tiên (nếu có) nhé!', true, false);
        };
      }
    },

    // 5. Thanh ký hiệu Toán/Hóa mini + Nút Voice Push-to-Talk
    mountSymbolAndVoiceBar: function () {
      var inputBar = document.querySelector('#ait-overlay .ait-input-bar');
      if (!inputBar || document.getElementById('aits-sym-bar')) return;

      var syms = ['²', '³', '√', '/', '→', '°', 'Δ', '≤', '≥', '≠', 'π', '×'];
      var bar = document.createElement('div');
      bar.id = 'aits-sym-bar';
      bar.className = 'aits-sym-bar';
      for (var i = 0; i < syms.length; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'aits-sym-btn';
        b.textContent = syms[i];
        (function (ch) {
          b.onclick = function () { AiTutorStudio.insertSymbol(ch); };
        })(syms[i]);
        bar.appendChild(b);
      }
      inputBar.parentNode.insertBefore(bar, inputBar);

      // Gắn nút Mic nếu trình duyệt hỗ trợ SpeechRecognition (tự ẩn trên iOS 12)
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        var micBtn = document.createElement('button');
        micBtn.type = 'button';
        micBtn.id = 'aits-mic-btn';
        micBtn.className = 'ait-btn ait-btn-gray';
        micBtn.style.marginBottom = '0';
        micBtn.style.marginRight = '8px';
        micBtn.title = 'Nói tiếng Việt để nhập câu hỏi';
        micBtn.textContent = '🎙️';
        var photoWrap = document.getElementById('ait-photo-wrap');
        if (photoWrap && photoWrap.nextSibling) {
          inputBar.insertBefore(micBtn, photoWrap.nextSibling);
        } else {
          inputBar.insertBefore(micBtn, inputBar.firstChild);
        }
        var self = this;
        micBtn.onclick = function () { self.toggleVoiceInput(SR, micBtn); };
      }
    },

    insertSymbol: function (ch) {
      var inp = document.getElementById('ait-text-input');
      if (!inp) return;
      var start = (typeof inp.selectionStart === 'number') ? inp.selectionStart : inp.value.length;
      var end = (typeof inp.selectionEnd === 'number') ? inp.selectionEnd : inp.value.length;
      inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
      inp.focus();
      try { inp.setSelectionRange(start + ch.length, start + ch.length); } catch (e) {}
    },

    toggleVoiceInput: function (SR, btn) {
      var self = this;
      if (this.isListening && this.recognition) {
        try { this.recognition.stop(); } catch (e) {}
        return;
      }
      try {
        var rec = new SR();
        rec.lang = 'vi-VN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        this.recognition = rec;
        this.isListening = true;
        btn.className = 'ait-btn aits-mic-listening';
        btn.textContent = '⏹️';
        rec.onresult = function (ev) {
          var txt = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : '';
          var inp = document.getElementById('ait-text-input');
          if (inp && txt) {
            inp.value = (inp.value ? inp.value + ' ' : '') + txt;
            inp.focus();
          }
        };
        rec.onend = function () {
          self.isListening = false;
          btn.className = 'ait-btn ait-btn-gray';
          btn.textContent = '🎙️';
        };
        rec.onerror = rec.onend;
        rec.start();
      } catch (e) {
        this.isListening = false;
      }
    },

    // 6. Đọc Hồ sơ DNA Lỗi sai đầu vào & Lưu ngược SRS
    getActiveUid: function () {
      try {
        if (window.SnoteLearningProfile && typeof window.SnoteLearningProfile.getUid === 'function') {
          var u = window.SnoteLearningProfile.getUid();
          if (u) return u;
        }
        var raw = localStorage.getItem('eduMasterLastUser');
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.uid) return parsed.uid;
        }
      } catch (e) {}
      return '';
    },

    loadStudentDNA: function () {
      this.dnaLoaded = true;
      var self = this;
      try {
        if (window.SnoteLearningProfile && Array.isArray(window.SnoteLearningProfile.mistakeDNA) && window.SnoteLearningProfile.mistakeDNA.length) {
          this.dnaList = window.SnoteLearningProfile.mistakeDNA.slice(0, 4).map(function (x) {
            return typeof x === 'string' ? x : (x.tag || x.label || '');
          }).filter(Boolean);
          return;
        }
        var uid = this.getActiveUid();
        if (!uid || !window.firebase || !firebase.apps || !firebase.apps.length) return;
        firebase.database().ref('users/' + uid + '/learning_profile/mistake_dna').once('value', function (snap) {
          var val = snap.val();
          if (!val) return;
          var arr = Array.isArray(val) ? val : Object.keys(val).map(function (k) { return val[k]; });
          self.dnaList = arr.slice(0, 4).map(function (x) {
            return typeof x === 'string' ? x : (x && (x.tag || x.label || x.text) ? (x.tag || x.label || x.text) : '');
          }).filter(Boolean);
        });
      } catch (e) {}
    },

    getStudentDnaPrompt: function () {
      if (!this.dnaList || !this.dnaList.length) return '';
      return '- HỒ SƠ ĐIỂM YẾU CỦA HỌC SINH NÀY (chỉ nhắc khéo khi bài đang giải chạm đúng lỗi này): ' + this.dnaList.join('; ') + '.\n';
    },

    recordDnaIfAny: function (tag) {
      if (!tag) return;
      if (window.SnoteLearningProfile && typeof window.SnoteLearningProfile.recordMistakeDNA === 'function') {
        try { window.SnoteLearningProfile.recordMistakeDNA(tag); } catch (e) {}
      }
    },

    saveToSRS: function (btn) {
      if (!this.engine) return;
      var qText = (this.engine.currentProblemSummary || '').trim();
      if (!qText) return;
      var uid = this.getActiveUid() || 'guest';
      var key = 'eduMasterMistakes_' + uid;
      try {
        var list = JSON.parse(localStorage.getItem(key) || '[]');
        if (!Array.isArray(list)) list = [];
        list.unshift({
          id: 'ait_' + Date.now(),
          q: qText.slice(0, 400),
          explain: (this.engine.currentPlan || '').slice(0, 700),
          subject: (this.engine.currentContext && this.engine.currentContext.subject) || 'Gia sư AI',
          srsStreak: 0,
          nextReview: Date.now() + 86400000,
          savedAt: Date.now()
        });
        if (list.length > 60) list = list.slice(0, 60);
        localStorage.setItem(key, JSON.stringify(list));
        if (btn) {
          btn.disabled = true;
          btn.textContent = '✓ Đã lưu SRS';
        }
      } catch (e) {}
    }
  };

  window.AiTutorStudio = AiTutorStudio;
})(window, document);