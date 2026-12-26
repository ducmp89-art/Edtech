/* ============================================================================
 * EDUMASTER / S-NOTE — AI TUTOR ENGINE V2.5 (BLIND DEEP-REASONING SOLVER)
 * File: assets/ai-tutor.js
 * Tương thích: Safari iOS 12+, Android, PC | Trực tiếp EduAI.call V4.2 (SIN1)
 * Kiến trúc: Adaptive Multi-Subject + Blind Deep-Reasoning Rail + [UI_STATE]
 * ============================================================================ */
(function (window, document) {
  'use strict';

  var AiTutorEngine = {
    version: '3.2.0',
    isInitialized: false,
    mode: 'deep', // 'quick' | 'deep'
    tutorStyle: 'socratic', // 'socratic' (Gợi mở) | 'check_draft' (Soi vở)
    _studioLoading: false,
    currentPlan: '', // Đường ray chuẩn do Giám khảo deep_reasoning giải độc lập
    currentProblemSummary: '', // Đề bài sạch dùng để lập đường ray độc lập
    milestones: [], // Các mốc chốt chuẩn do Giám khảo deep_reasoning sinh sẵn
    currentImage: null,
    currentContext: { subject: 'Toán học', grade: '8', lessonTitle: '' },
    history: [],
    isBusy: false,
    isProblemDone: false,
    consecutiveNextClicks: 0,
    _lastQuickSnippet: '',

    // ========================================================================
    // 1. KHỞI TẠO DOM & CSS ĐỘC LẬP
    // ========================================================================
    init: function () {
      if (this.isInitialized) return;
      this.injectStyles();
      this.injectModals();
      this.isInitialized = true;
      if (window.console && console.info) {
        console.info('[AI-Tutor] Engine V' + this.version + ' đã sẵn sàng.');
      }
    },

    injectStyles: function () {
      if (document.getElementById('ai-tutor-v2-style')) return;
      var css = ''
        + '#ait-overlay { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 9990; background: #0f172a; display: none; flex-direction: column; font-family: system-ui, -apple-system, sans-serif; }'
        + '#ait-overlay.ait-open { display: flex; }'
        + '.ait-header { background: linear-gradient(90deg, #4f46e5, #6366f1); color: #fff; padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }'
        + '.ait-body { flex: 1; display: flex; min-height: 0; background: #f8fafc; overflow: hidden; }'
        + '.ait-col-left { width: 42%; border-right: 1px solid #e2e8f0; background: #ffffff; display: flex; flex-direction: column; overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 14px; }'
        + '.ait-col-right { width: 58%; display: flex; flex-direction: column; min-height: 0; background: #f8fafc; }'
        + '.ait-chat-feed { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 16px; }'
        + '.ait-input-bar { border-top: 1px solid #e2e8f0; background: #fff; padding: 10px 14px; display: flex; align-items: center; flex-shrink: 0; }'
        + '.ait-msg { margin-bottom: 14px; max-width: 92%; padding: 12px 14px; border-radius: 12px; line-height: 1.55; font-size: 14.5px; word-wrap: break-word; }'
        + '.ait-msg-user { background: #4f46e5; color: #fff; margin-left: auto; border-bottom-right-radius: 3px; }'
        + '.ait-msg-ai { background: #fff; color: #1e293b; border: 1px solid #e2e8f0; margin-right: auto; border-bottom-left-radius: 3px; box-shadow: 0 1px 2px rgba(0,0,0,0.04); }'
        + '.ait-action-bar { margin-top: 10px; padding-top: 8px; border-top: 1px dashed #e2e8f0; display: flex; flex-wrap: wrap; }'
        + '.ait-btn { cursor: pointer; border: none; border-radius: 8px; padding: 7px 12px; font-size: 13px; font-weight: 600; margin-right: 6px; margin-bottom: 6px; transition: opacity 0.15s; }'
        + '.ait-btn:disabled { opacity: 0.5; cursor: not-allowed; }'
        + '.ait-btn-primary { background: #4f46e5; color: #fff; }'
        + '.ait-btn-soft { background: #eef2ff; color: #4338ca; }'
        + '.ait-btn-amber { background: #fef3c7; color: #92400e; }'
        + '.ait-btn-green { background: #dcfce7; color: #166534; }'
        + '.ait-btn-gray { background: #f1f5f9; color: #334155; }'
        + '#ait-quick-pop { position: fixed; right: 16px; bottom: 16px; width: 380px; max-width: 94vw; max-height: 75vh; z-index: 9985; background: #fff; border: 1px solid #c7d2fe; border-radius: 14px; box-shadow: 0 12px 30px rgba(15,23,42,0.18); display: none; flex-direction: column; overflow: hidden; }'
        + '#ait-quick-pop.ait-open { display: flex; }'
        + '.ait-standard-box { margin: 10px 0; background: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #f59e0b; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 3px rgba(245,158,11,0.12); }'
        + '.ait-standard-title { background: #fef3c7; color: #92400e; font-weight: 700; font-size: 13.5px; padding: 7px 12px; border-bottom: 1px solid #fde68a; }'
        + '.ait-standard-body { padding: 10px 12px; color: #0f172a; font-weight: 600; line-height: 1.6; }'
        + '.ait-standard-body p { margin: 4px 0; }'
        + '.ait-standard-body ul, .ait-standard-body ol { margin: 4px 0; padding-left: 20px; }'
        + '.ait-session-divider { text-align: center; margin: 16px 0 12px; font-size: 12px; font-weight: 700; color: #6366f1; letter-spacing: 0.2px; }'
        + '@media (max-width: 860px) { .ait-body { flex-direction: column; } .ait-col-left { width: 100%; max-height: 36vh; border-right: none; border-bottom: 1px solid #e2e8f0; } .ait-col-right { width: 100%; flex: 1; } }';
      var style = document.createElement('style');
      style.id = 'ai-tutor-v2-style';
      style.type = 'text/css';
      style.appendChild(document.createTextNode(css));
      document.head.appendChild(style);
    },

    injectModals: function () {
      if (document.getElementById('ait-overlay')) return;

      var overlay = document.createElement('div');
      overlay.id = 'ait-overlay';
      overlay.innerHTML = ''
        + '<div class="ait-header">'
        + '  <div style="display:flex;align-items:center;">'
        + '    <span style="font-size:18px;margin-right:8px;">🎓</span>'
        + '    <div>'
        + '      <div style="font-weight:700;font-size:15px;">Gia Sư AI 1-1 Chuyên Biệt <span style="font-size:11px;background:rgba(255,255,255,0.2);padding:1px 6px;border-radius:6px;margin-left:4px;">V3.0</span></div>'
        + '      <div id="ait-sub-title" style="font-size:11.5px;opacity:0.9;">Đa môn • Đa cấp • Kiểm chứng suy luận sâu</div>'
        + '    </div>'
        + '  </div>'
        + '  <div style="display:flex;align-items:center;">'
        + '    <button type="button" class="ait-btn" style="background:rgba(255,255,255,0.2);color:#fff;margin-bottom:0;" onclick="AiTutorEngine.resetSession()">🔄 Bài mới</button>'
        + '    <button type="button" class="ait-btn" style="background:#ef4444;color:#fff;margin-bottom:0;margin-right:0;" onclick="AiTutorEngine.closeDeepTutor()">✕ Đóng</button>'
        + '  </div>'
        + '</div>'
        + '<div class="ait-body">'
        + '  <div class="ait-col-left" id="ait-left-pane">'
        + '    <div style="font-weight:700;color:#334155;font-size:13px;margin-bottom:8px;">📌 Tóm tắt đề bài &amp; Yêu cầu</div>'
        + '    <div id="ait-img-box" style="display:none;margin-bottom:12px;text-align:center;border:1px solid #e2e8f0;border-radius:10px;padding:6px;background:#f8fafc;"></div>'
        + '    <div id="ait-gtkl-box" style="font-size:13.5px;color:#1e293b;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin-bottom:12px;">'
        + '      Chụp ảnh đề bài hoặc nhập câu hỏi ở khung bên phải để bắt đầu.'
        + '    </div>'
        + '    <div id="ait-visual-slot"></div>'
        + '  </div>'
        + '  <div class="ait-col-right">'
        + '    <div class="ait-chat-feed" id="ait-chat-feed"></div>'
        + '    <div class="ait-input-bar" style="position:relative;overflow:visible;">'
        + '      <input type="file" id="ait-camera-input" accept="image/*" capture="environment" style="display:none;" onchange="AiTutorEngine.handleImageUpload(this)">'
        + '      <input type="file" id="ait-file-input" accept="image/*" style="display:none;" onchange="AiTutorEngine.handleImageUpload(this)">'
        + '      <div id="ait-photo-wrap" style="position:relative;display:inline-block;margin-right:8px;">'
        + '        <button type="button" id="ait-photo-btn" class="ait-btn ait-btn-gray" style="margin-bottom:0;margin-right:0;" title="Chụp / chọn ảnh đề bài">📷</button>'
        + '        <div id="ait-photo-menu" style="display:none;position:absolute;bottom:44px;left:0;min-width:195px;background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;box-shadow:0 10px 25px rgba(15,23,42,0.2);z-index:99999;overflow:hidden;">'
        + '          <label for="ait-camera-input" class="ait-photo-opt" style="display:block;padding:11px 14px;font-size:13.5px;font-weight:600;color:#0f172a;cursor:pointer;border-bottom:1px solid #f1f5f9;white-space:nowrap;">📸 Chụp ảnh trực tiếp</label>'
        + '          <label for="ait-file-input" class="ait-photo-opt" style="display:block;padding:11px 14px;font-size:13.5px;font-weight:600;color:#0f172a;cursor:pointer;white-space:nowrap;">🖼️ Chọn từ thư viện</label>'
        + '        </div>'
        + '      </div>'
        + '      <input type="text" id="ait-text-input" placeholder="Nhập câu hỏi hoặc câu trả lời của em..." style="flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:8px 12px;font-size:14px;outline:none;margin-right:8px;" onkeydown="if(event.key===\'Enter\'){AiTutorEngine.sendUserMessage();}">'
        + '      <button type="button" id="ait-send-btn" class="ait-btn ait-btn-primary" style="margin-bottom:0;margin-right:0;" onclick="AiTutorEngine.sendUserMessage()">Gửi ➤</button>'
        + '    </div>'
        + '  </div>'
        + '</div>';
      document.body.appendChild(overlay);

      // Điều khiển menu chọn Camera / Thư viện (chuẩn ES5 tương thích iOS 12 & Android)
      (function () {
        var btn = document.getElementById('ait-photo-btn');
        var menu = document.getElementById('ait-photo-menu');
        var wrap = document.getElementById('ait-photo-wrap');
        if (!btn || !menu) return;
        btn.onclick = function (e) {
          if (e && e.stopPropagation) e.stopPropagation();
          menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
        };
        var opts = menu.getElementsByClassName('ait-photo-opt');
        for (var i = 0; i < opts.length; i++) {
          opts[i].onclick = function () {
            setTimeout(function () { menu.style.display = 'none'; }, 120);
          };
        }
        document.addEventListener('click', function (e) {
          if (menu.style.display !== 'block') return;
          if (wrap && !wrap.contains(e.target)) {
            menu.style.display = 'none';
          }
        });
      })();

      var quick = document.createElement('div');
      quick.id = 'ait-quick-pop';
      quick.innerHTML = ''
        + '<div style="background:#4f46e5;color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">'
        + '  <span style="font-weight:700;font-size:13.5px;">⚡ Giải thích nhanh đoạn vừa chọn</span>'
        + '  <button type="button" onclick="AiTutorEngine.closeQuickExplain()" style="background:none;border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>'
        + '</div>'
        + '<div id="ait-quick-body" style="padding:12px 14px;overflow-y:auto;-webkit-overflow-scrolling:touch;font-size:14px;line-height:1.55;color:#1e293b;flex:1;"></div>'
        + '<div style="padding:8px 14px;border-top:1px solid #e2e8f0;background:#f8fafc;display:flex;justify-content:space-between;align-items:center;">'
        + '  <button type="button" id="ait-promote-btn" class="ait-btn ait-btn-soft" style="margin-bottom:0;" onclick="AiTutorEngine.promoteQuickToDeep()">↗️ Hỏi sâu trong Gia sư AI</button>'
        + '  <button type="button" class="ait-btn ait-btn-gray" style="margin-bottom:0;margin-right:0;" onclick="AiTutorEngine.closeQuickExplain()">Đóng</button>'
        + '</div>';
      document.body.appendChild(quick);
    },

    // ========================================================================
    // 2. BỘ ĐỊNH TUYẾN SƯ PHẠM ĐA MÔN – ĐA CẤP
    // ========================================================================
    getPedagogyProfile: function () {
      var subj = String((this.currentContext && this.currentContext.subject) || 'Toán học').toLowerCase();
      var gradeRaw = String((this.currentContext && this.currentContext.grade) || '8').toUpperCase();
      var gradeNum = parseInt(gradeRaw, 10);
      var isTHPT = (!isNaN(gradeNum) && gradeNum >= 10);

      var pacing = isTHPT
        ? 'Cấp THPT (Lớp ' + gradeNum + '): Dẫn dắt súc tích, tập trung vào ý tưởng cốt lõi và bẫy thi TNTHPT 2025+, bỏ qua các phép tính số học quá sơ đẳng.'
        : 'Cấp THCS / Nền tảng (Lớp ' + gradeRaw + '): Giọng gần gũi, chia bước vừa phải, nhấn mạnh bản chất và cách trình bày sạch đẹp.';

      if (/anh|english/.test(subj)) {
        return {
          group: 'ENGLISH',
          pacing: pacing,
          closingLabel: '📋 Đáp án & Công thức ghi nhớ',
          closingRule: 'Xuất "📋 Đáp án & Công thức ghi nhớ" gồm đáp án chuẩn, cấu trúc ngữ pháp/từ vựng cốt lõi và dịch nghĩa ngắn gọn.',
          solverRules: '- Kiểm tra chặt chẽ thì, sự hòa hợp chủ vị, loại từ, giới từ, cấu trúc câu và ngữ cảnh.\n- Giải thích ngắn gọn tại sao chọn đáp án đó và loại các bẫy sai.'
        };
      }
      if (/văn|sử|địa|gdcd|ktpl|pháp luật/.test(subj)) {
        return {
          group: 'SOCIAL',
          pacing: pacing,
          closingLabel: '📋 Dàn ý / Luận điểm chuẩn',
          closingRule: 'Xuất "📋 Dàn ý / Luận điểm chuẩn" dạng gạch đầu dòng súc tích theo Rubric (KHÔNG viết văn mẫu dài để học sinh chép).',
          solverRules: '- Đảm bảo chính xác mốc thời gian, sự kiện, số liệu, khái niệm và căn cứ pháp lý chuẩn SGK Kết nối tri thức.\n- Lập dàn ý/luận điểm mạch lạc, bám sát yêu cầu lệnh hỏi.'
        };
      }
      return {
        group: 'NATURAL',
        pacing: pacing,
        closingLabel: '📋 Mẫu trình bày chuẩn',
        closingRule: 'Xuất "📋 Mẫu trình bày chuẩn" có ĐỦ mọi bước tính toán/chứng minh trung gian.',
        solverRules: '- QUY TẮC SỐNG CÒN KHI TÌM ĐIỀU KIỆN / CHỨNG MINH: Tuyệt đối KHÔNG dùng tính chất ĐÃ CÓ SẴN của đối tượng làm điều kiện cần thêm mới (Ví dụ kinh điển: Hình thoi ĐÃ CÓ SẴN hai đường chéo vuông góc, nên để hình thoi là hình vuông PHẢI cần 1 góc vuông — tức 2 cạnh kề vuông góc — hoặc 2 đường chéo bằng nhau; tuyệt đối không viết "hình thoi cần 2 đường chéo vuông góc để thành hình vuông").\n'
          + '- Kiểm tra chặt chẽ ĐKXĐ, dấu tương đương, đơn vị SI, hệ số cân bằng phương trình.\n'
          + '- Loại bỏ mọi bước chứng minh thừa không sử dụng đến ở bước sau.'
      };
    },

    // ========================================================================
    // 3. CHẾ ĐỘ 1: HỎI NHANH ĐOẠN BÔI ĐEN (QUICK EXPLAIN)
    // ========================================================================
    openQuickExplain: function (selectedText, ctx) {
      this.init();
      this.mode = 'quick';
      this._lastQuickSnippet = String(selectedText || '').trim();
      if (ctx) this.currentContext = ctx;

      var pop = document.getElementById('ait-quick-pop');
      var body = document.getElementById('ait-quick-body');
      pop.className = 'ait-open';
      body.innerHTML = '<div style="color:#64748b;font-style:italic;">⏳ Đang giải thích ngắn gọn...</div>';

      var sysPrompt = 'Bạn là Gia sư THCS/THPT chuẩn SGK Kết nối tri thức. '
        + 'Nhiệm vụ DUY NHẤT: Giải thích cực kỳ dễ hiểu đoạn kiến thức học sinh vừa chọn trong tối đa 5 dòng, kèm 1 ví dụ thực tế ngắn gọn. '
        + 'Dùng LaTeX $...$ cho công thức. Không chào xã giao, không đặt câu hỏi ngược.';

      var userPrompt = 'Môn: ' + (this.currentContext.subject || 'Toán học')
        + ' | Lớp: ' + (this.currentContext.grade || '8')
        + '\nĐoạn học sinh chưa hiểu:\n"""\n' + this._lastQuickSnippet + '\n"""';

      var self = this;
      this.callAI(sysPrompt, userPrompt, [], 0.25, 'fast_json')
        .then(function (res) {
          body.innerHTML = self.renderMarkdownSafe(res.text);
          self.typesetMath(body);
        })
        .catch(function (err) {
          body.innerHTML = '<div style="color:#dc2626;">⚠️ Không thể kết nối AI: ' + (err && err.message ? err.message : 'Lỗi mạng') + '</div>';
        });
    },

    closeQuickExplain: function () {
      var pop = document.getElementById('ait-quick-pop');
      if (pop) pop.className = '';
    },

    promoteQuickToDeep: function () {
      var snippet = this._lastQuickSnippet;
      this.closeQuickExplain();
      this.openDeepTutor({ initialText: 'Em chưa hiểu rõ phần này, thầy/cô giảng kỹ từng bước giúp em:\n' + snippet, context: this.currentContext });
    },

    // ========================================================================
    // 4. CHẾ ĐỘ 2: GIA SƯ 1-1 CHUYÊN SÂU 2 CỘT
    // ========================================================================
    openDeepTutor: function (opts) {
      this.init();
      this.mode = 'deep';
      opts = opts || {};
      if (opts.context) this.currentContext = opts.context;

      var overlay = document.getElementById('ait-overlay');
      overlay.className = 'ait-open';

      var memBtn = document.getElementById('snote-mem-float-btn');
      if (memBtn) memBtn.style.display = 'none';

      var sub = document.getElementById('ait-sub-title');
      if (sub) {
        sub.textContent = 'Mặc định: ' + (this.currentContext.subject || 'Toán học') + ' • Lớp ' + (this.currentContext.grade || '8') + ' • Tự thích ứng đa môn';
      }

      this.loadStudio();

      if (opts.imageBase64) {
        this.resetSession();
        this.setImagePreview(opts.imageBase64);
        this.runTurn('Hãy đọc đề bài trong ảnh. Nếu có 1 bài thì trích xuất nguyên văn đề bài và gợi ý Bước 1; nếu có từ 2 bài trở lên thì liệt kê ngắn gọn để em chọn bài làm trước.', true, false);
      } else if (opts.initialText) {
        this.resetSession();
        this.runTurn(opts.initialText, true, false);
      } else if (this.history.length === 0) {
        this.resetSession();
      }
    },

    closeDeepTutor: function () {
      var overlay = document.getElementById('ait-overlay');
      if (overlay) overlay.className = '';
    },

    resetSession: function () {
      this.currentPlan = '';
      this.currentProblemSummary = '';
      this.milestones = [];
      this.currentImage = null;
      this.history = [];
      this.isProblemDone = false;
      this.consecutiveNextClicks = 0;
      var feed = document.getElementById('ait-chat-feed');
      var imgBox = document.getElementById('ait-img-box');
      var gtkl = document.getElementById('ait-gtkl-box');
      var vis = document.getElementById('ait-visual-slot');
      if (feed) {
        feed.innerHTML = '<div class="ait-msg ait-msg-ai">👋 Chào em! Hãy <b>chụp ảnh đề bài</b> (nút 📷) hoặc <b>nhập câu hỏi</b> bên dưới. Thầy/cô sẽ kiểm chứng lời giải bằng luồng suy luận sâu và đồng hành cùng em từng bước!</div>';
      }
      if (imgBox) { imgBox.style.display = 'none'; imgBox.innerHTML = ''; }
      if (gtkl) { gtkl.innerHTML = 'Chưa có đề bài. Hãy gửi ảnh hoặc nhập đề ở khung bên phải.'; }
      if (vis) { vis.innerHTML = ''; }
      if (window.AiTutorStudio && typeof window.AiTutorStudio.onSessionReset === 'function') {
        window.AiTutorStudio.onSessionReset();
      }
    },

    setTutorStyle: function (style) {
      this.tutorStyle = (style === 'check_draft') ? 'check_draft' : 'socratic';
    },

    loadStudio: function () {
      if (window.AiTutorStudio) {
        if (typeof window.AiTutorStudio.onOpenDeepTutor === 'function') {
          window.AiTutorStudio.onOpenDeepTutor(this);
        }
        return;
      }
      if (this._studioLoading) return;
      this._studioLoading = true;
      var sc = document.createElement('script');
      sc.src = 'assets/ai-tutor-studio.js?v=3.0';
      sc.async = true;
      var self = this;
      sc.onload = function () {
        self._studioLoading = false;
        if (window.AiTutorStudio && typeof window.AiTutorStudio.init === 'function') {
          window.AiTutorStudio.init(self);
          if (typeof window.AiTutorStudio.onOpenDeepTutor === 'function') {
            window.AiTutorStudio.onOpenDeepTutor(self);
          }
        }
      };
      sc.onerror = function () { self._studioLoading = false; };
      document.head.appendChild(sc);
    },

    setImagePreview: function (dataUrl) {
      this.currentImage = dataUrl;
      var imgBox = document.getElementById('ait-img-box');
      if (imgBox) {
        imgBox.style.display = 'block';
        imgBox.innerHTML = '<img src="' + dataUrl + '" alt="Đề bài" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:6px;">';
      }
    },

    handleImageUpload: function (input) {
      if (!input || !input.files || !input.files[0]) return;
      var file = input.files[0];
      var self = this;
      var reader = new FileReader();
      reader.onload = function (e) {
        var img = new Image();
        img.onload = function () {
          var maxW = 1000;
          var w = img.width;
          var h = img.height;
          if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          var compressed = canvas.toDataURL('image/jpeg', 0.65);
          self.resetSession();
          self.setImagePreview(compressed);
          self.runTurn('Hãy đọc đề bài trong ảnh. Nếu có 1 bài thì trích xuất nguyên văn đề bài và gợi ý Bước 1; nếu có từ 2 bài trở lên thì liệt kê ngắn gọn để em chọn bài làm trước.', true, false);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
      input.value = '';
    },

    sendUserMessage: function (customText, isNextStepBtn) {
      var input = document.getElementById('ait-text-input');
      var text = typeof customText === 'string' ? customText : (input ? input.value.trim() : '');
      if (!text || this.isBusy) return;
      if (input && typeof customText !== 'string') input.value = '';

      if (isNextStepBtn === true) {
        this.consecutiveNextClicks++;
      } else {
        this.consecutiveNextClicks = 0;
      }

      if (/vẽ hình|vẽ hộ|minh họa hình/i.test(text) && document.getElementById('ait-gtkl-box')) {
        if (!document.getElementById('ait-draw-btn')) this.mountVisualButton('hình học');
        this.drawVisualInSlot();
        if (text.length <= 35 && !/3d|tại sao|giải|chứng minh|tính/i.test(text)) {
          this.appendMessage('user', text);
          this.appendMessage('ai', '📐 Thầy/cô đã kích hoạt vẽ hình minh họa ở khung bên trái cho em rồi nhé! Em quan sát hình rồi tiếp tục trả lời bước vừa rồi nha.');
          return;
        }
      }

      if (this.isProblemDone && this.isLikelyNewProblem(text)) {
        this.startFreshProblemSoft();
      } else if (this.isProblemDone && this.currentImage && /bài\s*\d|còn bài|bài nữa|bài tiếp|giải tiếp|bài khác|câu tiếp/i.test(text)) {
        this.nextProblemInImage(text);
        return;
      }

      var needPlan = (!this.currentPlan);
      var triggerCheckIn = (isNextStepBtn === true && this.consecutiveNextClicks >= 3 && !needPlan);
      var actionType = 'USER_ANSWER';
      if (isNextStepBtn === true || /^(cho em gợi ý )?bước tiếp theo\.?$|^tiếp theo( là gì)?\??$/i.test(text)) {
        actionType = 'CLICK_NEXT';
      } else if (/trọn bộ lời giải|xem lời giải đủ|giải hết giúp em|lời giải chi tiết/i.test(text)) {
        actionType = 'WANT_FULL';
      } else if (/giải thích kỹ hơn|giảng lại bước vừa rồi|giảng chậm và kỹ hơn/i.test(text)) {
        actionType = 'ASK_EXPLAIN';
      } else if (/sơ đồ tư duy|lưu đồ|hệ thống hóa|phả hệ/i.test(text)) {
        actionType = 'REQUEST_MINDMAP';
      }
      this.runTurn(text, needPlan, triggerCheckIn, actionType);
    },

    isLikelyNewProblem: function (rawText) {
      var t = String(rawText || '').trim();
      if (t.length < 28) return false;
      if (/^(cho em xem|giải thích|bước tiếp theo|thầy|cô|em nghĩ|theo em|vì |do |nên |đáp án là|kết quả là)/i.test(t) && t.length < 90) {
        return false;
      }
      if (/(?:^|\s)[aA]\)\s[\s\S]{5,}(?:^|\s)[bB]\)\s/.test(t)) return true;
      if (/(?:^|\s)A\.\s[\s\S]{3,}(?:^|\s)B\.\s/.test(t)) return true;
      if (t.length >= 35 && /^(?:bài|câu|đề|ví dụ|vd|ex|exercise|question|part|section)\s*\d*\s*[:.\-)]/i.test(t)) return true;
      if (t.length >= 45 && /^(?:cho|tính|chứng minh|giải|tìm|viết|lập|cân bằng|xác định|phân tích|cảm nhận|trình bày|so sánh|nêu|choose|rewrite|complete|read|fill|put|give|identify|explain)\b/i.test(t)) return true;
      if (t.length >= 85 && /[:?\n]/.test(t)) return true;
      return false;
    },

    startFreshProblemSoft: function () {
      this.currentPlan = '';
      this.currentProblemSummary = '';
      this.milestones = [];
      this.currentImage = null;
      if (window.AiTutorStudio && typeof window.AiTutorStudio.onSessionReset === 'function') {
        window.AiTutorStudio.onSessionReset();
      }
      this.history = [];
      this.isProblemDone = false;
      this.consecutiveNextClicks = 0;
      var imgBox = document.getElementById('ait-img-box');
      var gtkl = document.getElementById('ait-gtkl-box');
      var vis = document.getElementById('ait-visual-slot');
      var feed = document.getElementById('ait-chat-feed');
      if (imgBox) { imgBox.style.display = 'none'; imgBox.innerHTML = ''; }
      if (gtkl) { gtkl.innerHTML = '⏳ Đang phân tích đề bài mới...'; }
      if (vis) { vis.innerHTML = ''; }
      var sub = document.getElementById('ait-sub-title');
      if (sub) { sub.textContent = 'Đa môn • Tự thích ứng theo đề bài vừa gửi'; }
      if (feed) {
        var sep = document.createElement('div');
        sep.className = 'ait-session-divider';
        sep.innerHTML = '━━ ✨ Bắt đầu phiên bài mới ━━';
        feed.appendChild(sep);
        feed.scrollTop = feed.scrollHeight;
      }
    },

    nextProblemInImage: function (customPrompt) {
      if (!this.currentImage || this.isBusy) return;
      this.currentPlan = '';
      this.currentProblemSummary = '';
      this.isProblemDone = false;
      this.consecutiveNextClicks = 0;
      var promptText = customPrompt || 'Trong ảnh vẫn còn bài khác, hãy liệt kê các bài còn lại để em chọn giải tiếp nhé.';
      this.runTurn(promptText, true, false);
    },

    // ========================================================================
    // 5. KIẾN TRÚC 2 TẦNG ĐỘC LẬP: TRÍCH ĐỀ -> GIẢI ĐỘC LẬP BẰNG DEEP_REASONING
    // ========================================================================
    buildDeepSystemPrompt: function (needPlan, triggerCheckIn, wantFullSolution, isExplainMore) {
      var prof = this.getPedagogyProfile();
      var isFirstConversation = (this.history.length === 0);

      var core = 'Bạn là Gia sư 1-1 tận tâm chuẩn SGK Kết nối tri thức (GDPT 2018), ngữ cảnh mặc định: '
        + (this.currentContext.subject || 'Toán học') + ', Lớp ' + (this.currentContext.grade || '8') + '.\n'
        + '- TỰ THÍCH ỨNG ĐA MÔN & KHÓA CẤP LỚP (BẮT BUỘC): Tự nhận diện ĐÚNG môn học và ĐÚNG cấp lớp của đề bài thực tế học sinh vừa gửi (VD: Đường trung bình/Tứ giác là Toán 8, kể cả khi ngữ cảnh mặc định đang ghi Lớp 12). TUYỆT ĐỐI KHÔNG dùng kiến thức lớp trên (véc-tơ, tọa độ Oxy, đạo hàm, số oxi hóa...) để giải thích cho bài lớp dưới.\n'
        + '- Áp dụng đúng nhãn chốt chuẩn theo môn (Tự nhiên: "📋 Mẫu trình bày chuẩn"; Tiếng Anh: "📋 Đáp án & Công thức ghi nhớ"; Xã hội: "📋 Dàn ý / Luận điểm chuẩn").\n'
        + '- ' + prof.pacing + '\n'
        + '- Phong cách giao tiếp: Tự nhiên như gia sư kèm riêng. '
        + (isFirstConversation ? 'Chỉ chào ngắn gọn 1 lần ở lượt đầu.' : 'TUYỆT ĐỐI KHÔNG mở đầu bằng "Chào em" hay lời chào lặp lại; hãy nối mạch trực tiếp theo câu trước.') + '\n'
        + '- Không tự bịa mục "Cách khác" nếu không được hỏi. CHỈ dùng LaTeX $...$ cho công thức/biểu thức Toán-Lý-Hóa; TUYỆT ĐỐI KHÔNG dùng $...$ hoặc \\xrightarrow{...}, \\stackrel{...} để nhét câu/cụm từ tiếng Việt dài hay công thức ngữ pháp Tiếng Anh (chỉ được đặt ký hiệu ngắn như t^o, xt, H^+ trên mũi tên Hóa học).\n'
        + '- CHẾ ĐỘ SƠ ĐỒ TƯ DUY / LƯU ĐỒ ([MINDMAP]): CHỈ KHI học sinh yêu cầu vẽ "sơ đồ tư duy", "lưu đồ", "hệ thống hóa", "phả hệ" (giải bài tập bình thường thì KHÔNG dùng), xuất 1 khối JSON hợp lệ trong [MINDMAP]...[/MINDMAP] (KHÔNG bọc trong [MAU_CHUAN]) theo lược đồ tổng quát:\n'
        + '  Schema: {"title":"...","subtitle":"...","nodes":[{"id":"n1","col":1,"label":"...","sub":"...","shape":"(tùy chọn Toán hình)","badge":"(emoji môn khác)","color":"blue|emerald|rose|purple|amber","highlight":true}],"edges":[{"from":"n1","to":"n2","cond":["điều kiện 1","OR","điều kiện 2"]}],"notes":[{"title":"...","items":["..."]}]}\n'
        + '  Quy tắc [MINDMAP] BẮT BUỘC: (1) Đủ mọi nhánh/con đường chuẩn SGK — TUYỆT ĐỐI KHÔNG khẳng định cực đoan kiểu "luôn phải qua bước X" nếu SGK còn nhánh đi thẳng trực tiếp; (2) col đánh số tầng từ trái sang phải (1..5); (3) Toán hình chọn shape trong (quad, trapezoid, right_trapezoid, iso_trapezoid, parallelogram, rectangle, rhombus, square, triangle, right_triangle, iso_triangle, equi_triangle, circle), các môn khác dùng badge + sub; (4) mỗi dòng trong cond ngắn gọn dưới 38 ký tự.\n'
        + '- QUY CHUẨN KHỐI CHỐT CHUẨN: Mỗi khi xuất khối chốt chuẩn (bắt đầu bằng 📋 ...), BẮT BUỘC bọc trọn khối đó trong cặp thẻ [MAU_CHUAN]...[/MAU_CHUAN] (dòng đầu là tiêu đề có biểu tượng 📋, các dòng dưới là nội dung chuẩn sạch đẹp).\n'
        + '- SƯ PHẠM THÍCH ỨNG 4 NẤC (BẮT BUỘC): Giữ mỗi lượt chat ngắn gọn 2-4 dòng + tối đa 1 câu hỏi duy nhất, giọng tự nhiên như thầy cô ngồi cạnh (cấm mở đầu sáo rỗng). '
        + '(1) Đối chiếu mục HANH_DONG_HS trong dữ liệu đầu vào: NẾU là CLICK_NEXT (HS bấm nút Bước tiếp theo, CHƯA trả lời), TUYỆT ĐỐI CẤM khen "Đúng rồi/Chính xác" — hãy chốt gọn đáp án câu vừa hỏi trong 1 câu rồi dẫn sang bước kế; '
        + '(2) NẾU là USER_ANSWER: đúng thì khen ngắn; gần đúng nhưng nhầm từ/số thì PHẢI chỉ rõ chỗ lỡ nhầm trước khi xác nhận; '
        + '(3) HS nói "không hiểu/mất gốc" lần 1: đưa 1 gợi ý điền khuyết [ ? ]; nếu HS vẫn bí lần 2 ở cùng 1 khái niệm, TUYỆT ĐỐI KHÔNG lặp câu hỏi hay mớm từng chữ — hãy nêu thẳng định lý/quy tắc đó bằng cách dễ hiểu đúng cấp lớp rồi cho HS áp dụng ngay vào ý kế tiếp; '
        + '(4) HS làm xong bài khó: hỏi 1 câu đảo vai bắt lỗi hoặc biến thể ngắn 15 giây.\n'
        + (!needPlan
            ? ((this.milestones && this.milestones.length > 0)
                ? '- BẢNG TRẮNG CỘT TRÁI: Mỗi khi chốt xong mốc số k trong mục DỮ LIỆU CÁC MỐC BẢNG TRẮNG, CHỈ gắn thẻ lệnh [UNLOCK_STEP: k] ở cuối câu trả lời; TUYỆT ĐỐI KHÔNG chép lại hay in danh sách mốc ra khung chat.\n'
                : '- BẢNG TRẮNG CỘT TRÁI: CHỈ KHI chốt xong hẳn 1 ý/bước, gắn thẻ [BOARD_ADD]Bước X: <Dữ kiện => Kết luận>[/BOARD_ADD] kèm [STEP_PROGRESS: X/Y].\n')
            : '')
        + (this.tutorStyle === 'check_draft'
            ? '- CHẾ ĐỘ SOI VỞ / CHẤM NHÁP: Nếu HS gửi bài tự làm hoặc ảnh nháp, KHÔNG giảng lại từ đầu; khen ngắn chỗ đúng, chỉ đích danh DÒNG SAI ĐẦU TIÊN + lý do sai, rồi gợi ý sửa đúng dòng đó.\n'
            : '')
        + ((window.AiTutorStudio && typeof window.AiTutorStudio.getStudentDnaPrompt === 'function')
            ? window.AiTutorStudio.getStudentDnaPrompt()
            : '')
        + '- CHỐNG TỰ THOẠI: Nếu cần nhẩm lại trước khi nói, đặt trong [NHAP]...[/NHAP] ở ĐẦU phản hồi và TUYỆT ĐỐI KHÔNG viết tên thẻ [GT_KL], [UI_STATE] bên trong [NHAP]. KHÔNG viết "À nhầm...", "Khoan đã..." ra màn hình.';

      if (triggerCheckIn) {
        return core + '\n[CHẾ ĐỘ QUAN TÂM HỌC SINH]:\n'
          + '- Học sinh vừa bấm nút "Bước tiếp theo" 3 lần liên tiếp mà chưa tự trả lời hay phản hồi.\n'
          + '- Hãy TẠM DỪNG việc đưa bước giải mới. Hỏi thăm thật nhẹ nhàng, ân cần xem em đang vướng ở chỗ nào hay muốn giảng chậm lại đoạn vừa rồi.\n'
          + '- Kết thúc bằng đúng thẻ [UI_STATE: CHECK_IN]';
      }

      if (needPlan) {
        return core + '\n[NHIỆM VỤ ĐỌC ĐỀ & MỞ LỜI BƯỚC 1]:\n'
          + '- NẾU đề bài/ảnh có TỪ 2 BÀI TRỞ LÊN và học sinh chưa chọn bài nào: CHỈ liệt kê tóm tắt danh sách các bài vào thẻ [GT_KL]...[/GT_KL], hỏi học sinh muốn làm bài nào trước, KHÔNG giải vội và kết thúc bằng [UI_STATE: CHOOSE_PROBLEM].\n'
          + '- NẾU chỉ có 1 bài (hoặc học sinh đã chọn rõ 1 bài cụ thể):\n'
          + '  1. BẮT BUỘC chép đầy đủ, chính xác toàn bộ giả thiết và các câu hỏi a, b, c... của bài đang giải vào thẻ [GT_KL]...[/GT_KL].\n'
          + '  2. Ngoài thẻ đó, CHỈ gợi ý ngắn gọn Bước 1 để học sinh bắt đầu suy nghĩ. TUYỆT ĐỐI KHÔNG giải trước, KHÔNG lộ đáp án cuối cùng và TUYỆT ĐỐI KHÔNG xuất thẻ [MAU_CHUAN] ở lượt gợi mở đầu tiên này.\n'
          + '  3. Kết thúc bằng [UI_STATE: STEP_CONTINUE].';
      }

      if (wantFullSolution) {
        return core + '\n[NHIỆM VỤ XUẤT TRỌN BỘ LỜI GIẢI CHUẨN]:\n'
          + '- Học sinh yêu cầu xem trọn bộ lời giải đủ.\n'
          + '- BẮT BUỘC trình bày sạch đẹp, đầy đủ từng câu a, b... DỰA CHÍNH XÁC 100% VÀO [ĐƯỜNG RAY CHUẨN ĐÃ KIỂM CHỨNG] bên dưới. TUYỆT ĐỐI KHÔNG tự ý thay đổi lập luận của đường ray.\n'
          + '- Bọc toàn bộ phần lời giải chuẩn trong [MAU_CHUAN]...[/MAU_CHUAN] (dòng đầu là nhãn 📋 phù hợp môn học).\n'
          + '- Bên ngoài thẻ [/MAU_CHUAN], kết thúc bằng 1 câu hỏi mở rộng tư duy 15 giây và thẻ [UI_STATE: ALL_DONE].';
      }

      if (isExplainMore) {
        return core + '\n[NHIỆM VỤ GIẢI THÍCH KỸ HƠN ĐÚNG BƯỚC HIỆN TẠI]:\n'
          + '- Học sinh muốn hiểu sâu hơn ĐÚNG bước/kiến thức vừa trao đổi.\n'
          + '- CHỈ đào sâu bản chất, quy tắc, lý do "vì sao" của đúng bước đang dừng bằng cách diễn đạt dễ hiểu hơn.\n'
          + '- TUYỆT ĐỐI KHÔNG nhảy sang bước/ý tiếp theo và TUYỆT ĐỐI KHÔNG xuất thêm [MAU_CHUAN] của các bước sau.\n'
          + '- Kết thúc bằng [UI_STATE: STEP_CONTINUE].';
      }

      return core + '\n[NHIỆM VỤ DẪN DẮT THEO ĐƯỜNG RAY]:\n'
        + '- Bám sát 100% [ĐƯỜNG RAY CHUẨN ĐÃ KIỂM CHỨNG] bên dưới. TUYỆT ĐỐI KHÔNG tự suy diễn lập luận khác với đường ray.\n'
        + '- Mỗi lượt chỉ dẫn dắt tiếp 1 bước. Khi đang đặt câu hỏi gợi ý cho học sinh tự làm thì KHÔNG xuất [MAU_CHUAN] để tránh lộ đáp án.\n'
        + '- CHỈ khi đã hoàn thành trọn vẹn 1 ý/câu (a, b...) thì mới xuất [MAU_CHUAN]...[/MAU_CHUAN] (' + prof.closingRule + ') cho DUY NHẤT ý vừa xong, KHÔNG in lặp lại mẫu của các ý trước.\n'
        + '- Nếu bài chưa xong hết: kết thúc bằng [UI_STATE: STEP_CONTINUE].\n'
        + '- Nếu đã hoàn thành trọn vẹn mọi ý của bài đang giải: khen ngắn gọn + đặt 1 câu hỏi mở rộng tư duy 15 giây (ngoài thẻ [/MAU_CHUAN]) và kết thúc bằng [UI_STATE: ALL_DONE].';
    },

    // Giải độc lập mù (Zero-Anchor Blind Solver) bằng luồng deep_reasoning (gemini-2.5-pro / 2.5-flash thinking)
    buildIndependentSolutionPlan: function (problemStatement) {
      var cleanProblem = String(problemStatement || '').trim();
      if (!cleanProblem || cleanProblem.length < 12) return Promise.resolve('');

      var prof = this.getPedagogyProfile();
      var solverSys = 'Bạn là Chủ tịch Hội đồng Chấm thi Quốc gia (ngữ cảnh mặc định: ' + (this.currentContext.subject || 'Toán học') + ', Lớp ' + (this.currentContext.grade || '8') + '; nếu đề bài thực tế thuộc môn khác thì tự áp dụng chuẩn chuyên môn của đúng môn đó).\n'
        + 'Nhiệm vụ DUY NHẤT: Tự giải độc lập, chính xác tuyệt đối 100% và ngắn gọn từng ý của đề bài dưới đây để làm ĐÁP ÁN GỐC cho gia sư dẫn dắt học sinh.\n'
        + 'CÁC QUY TẮC KIỂM ĐỊNH BẮT BUỘC:\n'
        + prof.solverRules + '\n'
        + '- Lập luận PHẢI trích dẫn chính xác căn cứ từ câu chữ đề bài gốc (VD: nếu đề cho tia đối và độ dài bằng nhau thì phải suy ra trung điểm, không ghi tắt là "theo giả thiết").\n'
        + '- Cuối lời giải, BẮT BUỘC xuất thêm khối [MILESTONES]...[/MILESTONES] gồm 2 đến 6 mốc chốt kiến thức ngắn gọn (mỗi dòng đúng định dạng: `1. <Dữ kiện/Lập luận cốt lõi> => <Kết luận>`, tuyệt đối không chép lại yêu cầu đề bài) để hiển thị dần lên Bảng trắng.\n'
        + 'CHỈ xuất lời giải chuẩn từng ý + khối [MILESTONES], KHÔNG chào hỏi, KHÔNG bình luận thừa.';

      var solverPrompt = '[ĐỀ BÀI CẦN GIẢI CHUẨN]:\n' + cleanProblem;
      var t0 = Date.now();

      return this.callAI(solverSys, solverPrompt, [], 0.1, 'deep_reasoning')
        .then(function (res) {
          var txt = (res && res.text) ? res.text.trim() : '';
          if (window.console && console.info) {
            console.info('[AI-Tutor] 🛡️ Giám khảo deep_reasoning hoàn tất sau ' + (Date.now() - t0) + 'ms | Model: ' + (res.model || 'auto') + ' | Trạm: ' + (res.channel || 'gateway') + ' | Độ dài: ' + txt.length);
          }
          return txt;
        })
        .catch(function (err) {
          if (window.console && console.warn) {
            console.warn('[AI-Tutor] ⚠️ Giám khảo deep_reasoning gặp lỗi:', err && err.message ? err.message : err);
          }
          return '';
        });
    },
    extractMilestonesFromPlan: function (rawPlan) {
      var text = String(rawPlan || '');
      var list = [];
      var m = text.match(/[\[<]\s*MILESTONES\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*MILESTONES\s*[\]>]/i);
      if (m) {
        var lines = m[1].split('\n');
        for (var i = 0; i < lines.length; i++) {
          var ln = lines[i].replace(/^\s*[-*•]\s*/, '').trim();
          var lm = ln.match(/^(\d+)\s*[.):\-]\s*(.+)$/);
          if (lm && lm[2].trim()) {
            list.push({ idx: parseInt(lm[1], 10), text: lm[2].trim() });
          }
        }
        text = text.replace(m[0], '').trim();
      }
      return { cleanPlan: text, milestones: list };
    },

    buildDualImagePayload: function () {
      var images = [];
      if (this.currentImage) {
        var parts = String(this.currentImage).split(',');
        var rawBase64 = parts.length > 1 ? parts[1] : parts[0];
        var mimeMatch = String(this.currentImage).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
        images.push({
          dataUrl: this.currentImage,
          mimeType: mimeMatch ? mimeMatch[1] : 'image/jpeg',
          data: rawBase64
        });
      }
      return images;
    },

    // ========================================================================
    // AUTO-INTENT ROUTER V5.1: PHÂN LUỒNG TỰ ĐỘNG (GIA SƯ BÀI TẬP <-> CỐ VẤN)
    // ========================================================================
    chatIntent: 'homework', // 'homework' | 'advisor'

    detectUserIntent: function (userText, hasImage, needPlan) {
      if (hasImage) return 'homework';
      var t = String(userText || '').trim();
      var lower = t.toLowerCase();

      // Dấu hiệu rõ ràng của 1 bài tập / đề thi cần giải theo lộ trình Socratic
      var isHomework =
        /(?:^|\s)(?:bài|câu|ví dụ|đề)\s*\d+/i.test(t) ||
        /(?:tìm\s+[a-z]|giải\s+(?:phương trình|bất phương trình|hệ|bài toán|bài tập)|chứng minh|tính\s+(?:giá trị|tổng|tích|chu vi|diện tích|thể tích|nhanh|hợp lý)|rút gọn|phân tích đa thức|vẽ đồ thị|viết\s+(?:đoạn văn|bài văn|mở bài|kết bài)\s+(?:về|phân tích|cảm nhận|nghị luận)|chọn đáp án|điền vào chỗ trống|chia động từ|viết lại câu|sửa lỗi sai)/i.test(lower) ||
        /[=<>±√∫∑]|\b\d+\s*[xXyY]\b|\^\d/.test(t);

      if (isHomework) return 'homework';

      // Dấu hiệu của câu hỏi cố vấn học tập / kiến thức mở rộng / đời sống
      var isAdvisor =
        /(?:phương pháp|cách học|bí quyết|mẹo học|ôn thi|lập kế hoạch|thời gian biểu|tư vấn|hướng nghiệp|tâm lý|áp lực|mất gốc|khó hiểu|là gì|tại sao|vì sao|khác nhau thế nào|so sánh|giải thích khái niệm|kể về|lịch sử của|ứng dụng thực tế|hướng dẫn tôi|hướng dẫn em|cho em hỏi|thầy ơi|cô ơi)/i.test(lower);

      if (needPlan) {
        return isAdvisor ? 'advisor' : (t.length < 180 ? 'advisor' : 'homework');
      }
      // Nếu đang ở chế độ Cố vấn và học sinh hỏi tiếp câu ngắn không phải bài tập -> giữ nguyên Cố vấn
      if (this.chatIntent === 'advisor') return 'advisor';
      return 'homework';
    },
    // Tự động chuyển môn/lớp ngay trong khung chat nếu học sinh nhắc đến môn hoặc lớp khác
    autoSwitchContextFromText: function (text) {
      var lower = String(text || '').toLowerCase();
      if (!lower) return;

      var subjRules = [
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:toán\s*học|toán)\b/i, name: 'Toán học' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:ngữ\s*văn|môn\s*văn|viết\s*văn|làm\s*văn)\b/i, name: 'Ngữ văn' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:tiếng\s*anh|môn\s*anh|anh\s*văn)\b/i, name: 'Tiếng Anh' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:vật\s*l[ýí]|môn\s*l[ýí])\b/i, name: 'Vật lí' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:hóa\s*học|môn\s*hóa)\b/i, name: 'Hóa học' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:sinh\s*học|môn\s*sinh)\b/i, name: 'Sinh học' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:khoa\s*học\s*tự\s*nhiên|khtn)\b/i, name: 'KHTN' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:lịch\s*sử|môn\s*sử)\b/i, name: 'Lịch sử' },
        { re: /(?:môn\s+|học\s+|ôn\s+|thi\s+|bài\s+tập\s+)?(?:địa\s*l[ýí]|môn\s*địa)\b/i, name: 'Địa lí' }
      ];

      if (!this.currentContext) this.currentContext = { subject: 'Toán học', grade: '8', lessonTitle: '' };
      var changed = false;

      for (var i = 0; i < subjRules.length; i++) {
        if (subjRules[i].re.test(lower)) {
          if (this.currentContext.subject !== subjRules[i].name) {
            this.currentContext.subject = subjRules[i].name;
            this.currentContext.lessonTitle = ''; // Xóa tên bài của môn cũ để không bị lệch
            changed = true;
          }
          break;
        }
      }

      // Bắt thêm khối lớp nếu học sinh nhắc rõ (ví dụ: "lớp 9", "lớp 12")
      var gradeMatch = lower.match(/lớp\s*(6|7|8|9|10|11|12)\b/);
      if (gradeMatch && gradeMatch[1] && String(this.currentContext.grade) !== gradeMatch[1]) {
        this.currentContext.grade = gradeMatch[1];
        this.currentContext.lessonTitle = '';
        changed = true;
      }

      if (changed && window.console && console.info) {
        console.info('[AI-Tutor] 🔄 Tự động chuyển ngữ cảnh sang:', this.currentContext.subject, 'Lớp', this.currentContext.grade);
      }
    },

    // Bộ làm sạch tên bài & Neo chương trình thật từ S-Note (Đa môn - Đa lớp)
    getCurriculumAnchor: function () {
      var ctx = this.currentContext || {};
      var grade = String(ctx.grade || '').replace(/[^\d]/g, '');
      var subj = String(ctx.subject || '').trim();
      var rawTitle = String(ctx.lessonTitle || '').trim();

      // 1. Chặn rác document.title (S-Note Pro, EduMaster, dấu |)
      var isWebTitle = /S-Note|EduMaster|Hệ Thống|Admin Pro|Live Arena|\|/i.test(rawTitle);
      var cleanLesson = isWebTitle ? '' : rawTitle;

      // 2. Bảng ánh xạ mã môn chuẩn S-Note (đa môn)
      var subjNorm = subj.toLowerCase();
      var codeMap = {
        'toán': 'math', 'math': 'math',
        'ngữ văn': 'lit', 'văn': 'lit', 'lit': 'lit',
        'tiếng anh': 'eng', 'anh': 'eng', 'eng': 'eng',
        'vật lý': 'phy', 'vật lí': 'phy', 'lý': 'phy', 'phy': 'phy',
        'hóa học': 'chem', 'hóa': 'chem', 'chem': 'chem',
        'sinh học': 'bio', 'sinh': 'bio', 'bio': 'bio',
        'khoa học tự nhiên': 'khtn', 'khtn': 'khtn', 'sci': 'khtn',
        'lịch sử': 'his', 'sử': 'his', 'his': 'his',
        'địa lý': 'geo', 'địa lí': 'geo', 'địa': 'geo', 'geo': 'geo',
        'gdcd': 'civ', 'giáo dục công dân': 'civ', 'ktpl': 'civ'
      };
      var mappedCode = '';
      var mapKeys = Object.keys(codeMap);
      for (var m = 0; m < mapKeys.length; m++) {
        if (subjNorm.indexOf(mapKeys[m]) !== -1) {
          mappedCode = codeMap[mapKeys[m]];
          break;
        }
      }

      var anchorLines = [];
      var db = window.MASTER_DB_GLOBAL;

      if (db && typeof db === 'object') {
        // 3. Nếu đang mở 1 bài học thật trên S-Note -> neo trực tiếp vào bài đó
        var curId = window.currentLessonId || '';
        if (curId && db[curId]) {
          var curObj = db[curId];
          cleanLesson = curObj.title || cleanLesson;
          anchorLines.push('- Bài học đang mở: "' + cleanLesson + '"' + (curObj.chapter ? (' (Chương/Chủ đề: ' + curObj.chapter + ')') : ''));
        }

        // 4. Quét danh sách tối đa 12 bài học thật cùng Khối + Môn trong MASTER_DB_GLOBAL
        var matchedTitles = [];
        var keys = Object.keys(db);
        for (var i = 0; i < keys.length; i++) {
          var item = db[keys[i]];
          if (!item || !item.title) continue;
          var itemGrade = String(item.grade || '').replace(/[^\d]/g, '');
          var itemCode = String(item.subject || '').toLowerCase();
          var itemName = String(item.subjectName || '').toLowerCase();

          var gradeOk = !grade || !itemGrade || (itemGrade === grade);
          var subjOk = !subjNorm
            || (itemName && (itemName.indexOf(subjNorm) !== -1 || subjNorm.indexOf(itemName) !== -1))
            || (mappedCode && itemCode === mappedCode)
            || (itemCode && (itemCode === subjNorm || subjNorm.indexOf(itemCode) !== -1));

          if (gradeOk && subjOk) {
            if (matchedTitles.indexOf(item.title) === -1) {
              matchedTitles.push(item.title);
              if (matchedTitles.length >= 12) break;
            }
          }
        }
        if (matchedTitles.length > 0) {
          anchorLines.push('- Danh sách bài học thật trong SGK hiện tại: ' + matchedTitles.join(' | '));
        }
      }

      return {
        grade: grade,
        subject: subj || 'học tập',
        lessonTitle: cleanLesson,
        anchorText: anchorLines.length > 0 ? ('\n[NEO CHƯƠNG TRÌNH THỰC TẾ — CHỈ CHỌN BÀI TRONG DANH SÁCH NÀY KHI LẤY VÍ DỤ]:\n' + anchorLines.join('\n')) : ''
      };
    },

    buildAdvisorSystemPrompt: function () {
      var info = this.getCurriculumAnchor();
      var gradeStr = info.grade ? ('lớp ' + info.grade) : 'THCS/THPT';
      return 'Bạn là Gia sư & Cố vấn Tri thức AI của hệ thống EduMaster (học sinh ' + gradeStr + ', ngữ cảnh môn ' + info.subject + ').'
        + info.anchorText + '\n'
        + 'QUY TẮC BẮT BUỘC:\n'
        + '1. Trả lời TRỰC TIẾP, tự nhiên, ấm áp như người thầy/cố vấn. KHÔNG hỏi vặn ngược lại, KHÔNG bắt học sinh bấm "Bước tiếp theo".\n'
        + '2. Chỉ nhắc đến môn ' + info.subject + ' khi câu hỏi thực sự liên quan. Nếu học sinh tâm sự, hỏi đời sống hay tuyển sinh chung thì trả lời đúng trọng tâm, KHÔNG gượng ép kéo về môn học.\n'
        + '3. Khi lấy ví dụ minh họa hoặc ra bài tập: BẮT BUỘC bám sát đúng khối ' + gradeStr + ' và ưu tiên chọn bài trong mục [NEO CHƯƠNG TRÌNH THỰC TẾ] (nếu có). TUYỆT ĐỐI không lấy nhầm bài của SGK cũ hoặc lệch cấp học. Khi phân tích tác phẩm văn học, chỉ nêu ý chính và hình ảnh tiêu biểu, KHÔNG tự trích dẫn nguyên văn câu thơ dài nếu không có sẵn văn bản gốc trong đề.\n'
        + '4. Với thông tin thời sự/lịch thi/chốt môn thi năm nay: trả lời theo thông lệ gần đây và nhắc nhẹ học sinh đối chiếu thông báo chính thức của Sở GD&ĐT.\n'
        + '5. Ngôn ngữ & định dạng: Viết 100% tiếng Việt chuẩn (chỉ dùng tiếng Anh/ngoại ngữ khi đúng môn ngoại ngữ), TUYỆT ĐỐI KHÔNG lẫn ký tự tiếng Trung/Nhật/Hàn (CJK). Dùng tiêu đề in đậm **1. Tiêu đề**, **2. Tiêu đề** cho các mục lớn.';
        + '6. Cấu trúc đề kiểm tra định kỳ (chuẩn Công văn 7991/BGDĐT-GDTrH): Với các môn Toán, KHTN, Lý, Hóa, Sinh, Sử, Địa, GDCD, Tiếng Anh... khung chuẩn là 70% Trắc nghiệm (3,0đ Nhiều lựa chọn; 2,0đ Đúng/Sai dạng chùm 4 ý; 2,0đ Trả lời ngắn — môn không dùng Trả lời ngắn thì dồn sang Đúng/Sai) + 30% Tự luận, theo tỉ lệ 40% Biết - 30% Hiểu - 30% Vận dụng. Riêng môn Ngữ văn là môn đặc thù thi Tự luận (theo CV 3175): gồm 2 phần lớn là Đọc hiểu ngữ liệu ngoài SGK (4,0đ) và Viết (6,0đ: đoạn văn 2,0đ + bài văn 4,0đ). Tổng điểm luôn khớp đúng 10,0 điểm.';
    },

    runAdvisorTurn: function (promptText, displayText) {
      this.isBusy = true;
      this.toggleInput(false);
      this.chatIntent = 'advisor';

      var shownMsg = String(displayText || promptText || '').trim();
      var actualPrompt = String(promptText || '').trim();
      this.autoSwitchContextFromText(shownMsg);

      this.appendMessage('user', shownMsg);
      var loadingEl = this.appendMessage('ai', '<span style="color:#64748b;">✨ Gia sư đang soạn câu trả lời...</span>');

      var payloadPrompt = '';
      if (this.history.length > 0) {
        var recent = this.history.slice(-8);
        payloadPrompt += '### LỊCH SỬ TRÒ CHUYỆN GẦN NHẤT\n';
        for (var i = 0; i < recent.length; i++) {
          payloadPrompt += (recent[i].role === 'user' ? 'Học sinh: ' : 'Cố vấn: ') + recent[i].text + '\n';
        }
        payloadPrompt += '\n';
      }
      payloadPrompt += '### YÊU CẦU HIỆN TẠI CỦA HỌC SINH:\n' + actualPrompt;

      var sysPrompt = this.buildAdvisorSystemPrompt();
      var self = this;

      if (window.console && console.info) {
        console.info('[AI-Tutor] 💬 Chế độ Cố vấn tự nhiên (ADVISOR) | task=heavy_author');
      }

      this.callAI(sysPrompt, payloadPrompt, [], 0.3, 'heavy_author')
        .then(function (res) {
          var replyText = String((res && res.text) || 'Thầy/cô chưa nhận được phản hồi, em thử hỏi lại nhé!').trim();
          loadingEl.innerHTML = self.renderMarkdownSafe(replyText);

          // Nút gợi ý biến hóa theo ngữ cảnh lớp/môn (tách displayText sạch khỏi promptText)
          var isSmallTalk = /^(chào|hi|hello|alo|nói chuyện|tâm sự|buồn|mệt|cảm ơn|ok|vâng|dạ)/i.test(shownMsg);
          if (!isSmallTalk && replyText.length >= 380) {
            var info = self.getCurriculumAnchor();
            var gradeTxt = info.grade ? ('Lớp ' + info.grade) : 'khối học hiện tại';
            var subjTxt = info.subject;
            var lessonHint = info.lessonTitle ? (' (ưu tiên bài: "' + info.lessonTitle + '")') : '';
            var isJustExample = /ví dụ|dạng bài khác/i.test(shownMsg);

            var quickChips = isJustExample
              ? [
                  {
                    label: '🎯 Thử sức 1 bài tương tự',
                    display: '🎯 Cho em thử sức 1 bài tương tự nhé!',
                    mode: 'homework',
                    prompt: 'Hãy ra cho em 1 bài tập ngắn tương tự chuẩn ' + subjTxt + ' ' + gradeTxt + lessonHint + ' (chọn đúng bài trong chương trình GDPT 2018 hiện hành) để em tự làm thử và thầy chấm từng bước.'
                  },
                  {
                    label: '🔄 Ví dụ dạng khác (' + gradeTxt + ')',
                    display: '🔄 Cho em xem thêm 1 ví dụ dạng bài khác của ' + gradeTxt,
                    mode: 'advisor',
                    prompt: 'Hãy cho em 1 ví dụ thực tế khác bám sát đúng 1 dạng bài và 1 bài học thật trong [NEO CHƯƠNG TRÌNH THỰC TẾ] của ' + subjTxt + ' ' + gradeTxt + '. Ghi rõ tên dạng bài ở đầu.'
                  }
                ]
              : [
                  {
                    label: '📌 Ví dụ chuẩn ' + gradeTxt,
                    display: '📌 Cho em 1 ví dụ cụ thể chuẩn ' + subjTxt + ' ' + gradeTxt,
                    mode: 'advisor',
                    prompt: 'Hãy cho em 1 ví dụ cụ thể bám sát đúng 1 bài học thật trong [NEO CHƯƠNG TRÌNH THỰC TẾ] của ' + subjTxt + ' ' + gradeTxt + lessonHint + '. Ghi rõ tên dạng bài và minh họa từng bước.'
                  },
                  {
                    label: '🎯 Thử sức 1 bài',
                    display: '🎯 Cho em thử sức 1 bài tập ngắn ngay nhé!',
                    mode: 'homework',
                    prompt: 'Hãy ra cho em 1 bài tập ngắn đúng chuẩn ' + subjTxt + ' ' + gradeTxt + lessonHint + ' để em thử sức ngay và thầy hướng dẫn từng bước.'
                  },
                  {
                    label: '🗓️ Lộ trình 1 tuần',
                    display: '🗓️ Lập giúp em lộ trình ôn tập trong 1 tuần',
                    mode: 'advisor',
                    prompt: 'Hãy lập giúp em kế hoạch ôn luyện ngắn gọn trong 1 tuần cho ' + subjTxt + ' ' + gradeTxt + ' để áp dụng phương pháp trên.'
                  }
                ];

            var bar = document.createElement('div');
            bar.style.cssText = 'display:flex;flex-wrap:wrap;margin-top:8px;';
            for (var c = 0; c < quickChips.length; c++) {
              (function (chip) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.innerText = chip.label;
                btn.style.cssText = 'margin:4px 6px 0 0;padding:5px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:700;cursor:pointer;';
                btn.onclick = function () {
                  if (self.isBusy) return;
                  if (chip.mode === 'homework') {
                    self.chatIntent = 'homework';
                    self.runTurn(chip.prompt, true, false, 'USER_ANSWER');
                  } else {
                    self.runAdvisorTurn(chip.prompt, chip.display);
                  }
                };
                bar.appendChild(btn);
              })(quickChips[c]);
            }
            loadingEl.appendChild(bar);
          }

          self.typesetMath(loadingEl);
          if (window.EduMindmap && typeof window.EduMindmap.mountAll === 'function') {
            window.EduMindmap.mountAll(loadingEl);
          }

          self.history.push({ role: 'user', text: shownMsg });
          self.history.push({ role: 'ai', text: replyText });
          self.isBusy = false;
          self.toggleInput(true);
        })
        .catch(function (err) {
          loadingEl.innerHTML = '<span style="color:#e11d48;">⚠️ Kết nối AI tạm gián đoạn: ' + String((err && err.message) || 'Thử lại sau vài giây') + '</span>';
          self.isBusy = false;
          self.toggleInput(true);
        });
    },

    runTurn: function (userText, needPlan, triggerCheckIn, actionType) {
      if (this.isBusy) return;

      // Tự động rẽ nhánh sang Chế độ Cố vấn tự nhiên nếu không phải bài tập/soi vở
      var hasImgForRoute = Boolean(needPlan && this.currentImage);
      var isHomeworkAction = (actionType === 'NEXT_STEP' || actionType === 'WANT_FULL' || actionType === 'ASK_EXPLAIN');
      if (!isHomeworkAction && this.tutorStyle !== 'check_draft') {
        var detectedIntent = this.detectUserIntent(userText, hasImgForRoute, needPlan);
        if (detectedIntent === 'advisor') {
          this.runAdvisorTurn(userText);
          return;
        }
        this.chatIntent = 'homework';
      }

      this.isBusy = true;
      this.toggleInput(false);

      var displayUserMsg = (userText.indexOf('Hãy đọc đề bài trong ảnh.') === 0)
        ? '📷 Đã gửi ảnh đề bài'
        : userText;
      this.appendMessage('user', displayUserMsg);
      var loadingEl = this.appendMessage('ai', '<span style="color:#64748b;">⏳ Gia sư đang phân tích đề bài...</span>');

      var act = actionType || 'USER_ANSWER';
      var wantFullSolution = (act === 'WANT_FULL') || /trọn bộ lời giải|xem lời giải đủ|giải hết giúp em|lời giải chi tiết/i.test(userText);
      var isExplainMore = !needPlan && !wantFullSolution && ((act === 'ASK_EXPLAIN') || /giải thích kỹ hơn|giảng lại bước vừa rồi|giảng chậm và kỹ hơn/i.test(userText));
      var keepDoneState = Boolean(this.isProblemDone && isExplainMore);
      var sysPrompt = this.buildDeepSystemPrompt(needPlan, triggerCheckIn, wantFullSolution, isExplainMore);
      var payloadPrompt = '';

      if (!needPlan && this.currentProblemSummary) {
        payloadPrompt += '### DỮ LIỆU: ĐỀ BÀI GỐC (ĐỐI CHIẾU CHÍNH XÁC CÂU CHỮ GIẢ THIẾT)\n' + String(this.currentProblemSummary).slice(0, 1200) + '\n\n';
      }
      if (!needPlan && this.currentPlan) {
        payloadPrompt += '### DỮ LIỆU: ĐƯỜNG RAY CHUẨN ĐÃ KIỂM CHỨNG (BÁM SÁT 100%)\n' + this.currentPlan + '\n\n';
      }
      if (!needPlan && this.milestones && this.milestones.length > 0) {
        payloadPrompt += '### DỮ LIỆU: CÁC MỐC BẢNG TRẮNG (KHÔNG IN RA CHAT, CHỈ DÙNG [UNLOCK_STEP: k])\n';
        for (var mi = 0; mi < this.milestones.length; mi++) {
          payloadPrompt += this.milestones[mi].idx + '. ' + this.milestones[mi].text + '\n';
        }
        payloadPrompt += '\n';
      }
      if (window.AiTutorStudio && typeof window.AiTutorStudio.getBoardSummaryForPrompt === 'function') {
        var boardSum = window.AiTutorStudio.getBoardSummaryForPrompt();
        if (boardSum) {
          payloadPrompt += String(boardSum).replace(/^\[([^\]]+)\]:?/m, '### DỮ LIỆU: $1') + '\n\n';
        }
      }
      if (this.history.length > 0) {
        var recent = this.history.slice(-8);
        payloadPrompt += '### DỮ LIỆU: LỊCH SỬ GẦN NHẤT\n';
        for (var i = 0; i < recent.length; i++) {
          payloadPrompt += (recent[i].role === 'user' ? 'Học sinh: ' : 'Gia sư: ') + recent[i].text + '\n';
        }
        payloadPrompt += '\n';
      }
      payloadPrompt += '### DỮ LIỆU: HANH_DONG_HS = ' + act + '\nNội dung học sinh gửi: ' + userText;

      var images = (needPlan && this.currentImage) ? this.buildDualImagePayload() : [];
      var firstTask = images.length ? 'vision_ocr' : 'heavy_author';
      var self = this;

      if (window.console && console.info) {
        console.info('[AI-Tutor] ▶ Bắt đầu lượt | needPlan=' + needPlan + ' | task=' + firstTask);
      }

      this.callAI(sysPrompt, payloadPrompt, images, 0.2, firstTask)
        .then(function (res) {
          var rawText = res.text || '';
          var parsed = self.parseAIResponse(rawText);
          if (triggerCheckIn) parsed.uiState = 'CHECK_IN';

          if (window.console && console.info) {
            console.info('[AI-Tutor] ✓ Lượt mở lời xong | Model: ' + (res.model || 'auto') + ' | uiState=' + parsed.uiState + ' | GT_KL=' + parsed.gtkl.length + ' ký tự');
          }

          if (parsed.gtkl) {
            self.currentProblemSummary = parsed.gtkl;
            var gtklEl = document.getElementById('ait-gtkl-box');
            if (gtklEl) {
              gtklEl.innerHTML = '<b>🔍 Tóm tắt đề bài:</b><br>' + self.renderMarkdownSafe(parsed.gtkl);
              self.typesetMath(gtklEl);
              self.mountVisualButton(parsed.gtkl);
            }
          } else if (needPlan && !self.currentProblemSummary && !self.currentImage) {
            self.currentProblemSummary = userText;
          }

          var finalizeTurn = function (verifiedPlan) {
            if (verifiedPlan) {
              var extracted = self.extractMilestonesFromPlan(verifiedPlan);
              self.currentPlan = extracted.cleanPlan || verifiedPlan;
              if (extracted.milestones && extracted.milestones.length > 0) {
                self.milestones = extracted.milestones;
                if (window.AiTutorStudio && typeof window.AiTutorStudio.setMilestones === 'function') {
                  window.AiTutorStudio.setMilestones(self.milestones);
                }
              }
            } else if (!self.currentPlan && parsed.uiState !== 'CHOOSE_PROBLEM') {
              self.currentPlan = parsed.solutionPlan || ('[ĐỀ BÀI GỐC]:\n' + (parsed.gtkl || self.currentProblemSummary || userText));
            }
            var effectiveUiState = keepDoneState ? 'ALL_DONE' : parsed.uiState;
            loadingEl.innerHTML = self.renderMarkdownSafe(parsed.cleanText);
            self.attachActionBar(loadingEl, effectiveUiState);
            self.typesetMath(loadingEl);
            if (window.EduMindmap && typeof window.EduMindmap.mountAll === 'function') {
              window.EduMindmap.mountAll(loadingEl);
            }
            if (window.AiTutorStudio) {
              if (parsed.unlockSteps && parsed.unlockSteps.length && typeof window.AiTutorStudio.unlockMilestones === 'function') {
                window.AiTutorStudio.unlockMilestones(parsed.unlockSteps);
              } else if (parsed.boardAdds && parsed.boardAdds.length && typeof window.AiTutorStudio.onBoardAdd === 'function') {
                window.AiTutorStudio.onBoardAdd(parsed.boardAdds, parsed.stepProgress);
              } else if (parsed.stepProgress && typeof window.AiTutorStudio.onStepProgress === 'function') {
                window.AiTutorStudio.onStepProgress(parsed.stepProgress);
              }
              if (parsed.dnaTag && typeof window.AiTutorStudio.recordDnaIfAny === 'function') {
                window.AiTutorStudio.recordDnaIfAny(parsed.dnaTag);
              }
            }
            self.history.push({ role: 'user', text: userText });
            self.history.push({ role: 'ai', text: parsed.cleanText });
            if (keepDoneState) {
              self.isProblemDone = true;
            } else if (parsed.uiState === 'ALL_DONE') {
              self.isProblemDone = true;
              self.consecutiveNextClicks = 0;
              self.triggerBackground4DSync();
            } else {
              self.isProblemDone = false;
            }
          };

          // LUÔN kích hoạt Giám khảo Giải Độc Lập Mù bằng deep_reasoning khi bắt đầu bài mới
          var problemForSolver = parsed.gtkl || self.currentProblemSummary || (!self.currentImage ? userText : '');
          if (needPlan && parsed.uiState !== 'CHOOSE_PROBLEM' && problemForSolver) {
            loadingEl.innerHTML = '<span style="color:#4f46e5;">🛡️ Giám khảo AI (Suy luận sâu) đang lập đáp án chuẩn 2 lớp...</span>';
            return self.buildIndependentSolutionPlan(problemForSolver).then(finalizeTurn);
          } else {
            finalizeTurn('');
          }
        })
        .catch(function (err) {
          loadingEl.innerHTML = '<span style="color:#dc2626;">⚠️ Lỗi kết nối AI: ' + (err && err.message ? err.message : 'Vui lòng thử lại') + '</span>';
        })
        .finally(function () {
          self.isBusy = false;
          self.toggleInput(true);
        });
    },

    parseAIResponse: function (raw) {
      var text = String(raw || '');
      var solutionPlan = '';
      var gtkl = '';
      var boardAdds = [];
      var unlockSteps = [];
      var stepProgress = '';
      var dnaTag = '';
      var uiState = 'STEP_CONTINUE';

      // 1. Cắt triệt để [NHAP]...[/NHAP] TRƯỚC TIÊN để tránh nuốt nhầm [GT_KL] hoặc lộ tự thoại
      text = text.replace(/[\[<]\s*NHAP\s*[\]>][\s\S]*?[\[<]\s*\/\s*NHAP\s*[\]>]/gi, '');
      var strayCloseNhap = text.match(/^([\s\S]{0,1400}?)[\[<]\s*\/\s*NHAP\s*[\]>]/i);
      if (strayCloseNhap) {
        text = text.slice(strayCloseNhap[0].length);
      }
      text = text.replace(/[\[<]\s*NHAP\s*[\]>][\s\S]*$/i, '');

      // 2. Tách [KHO_GIAI_CHUAN] (nếu có)
      var planMatch = text.match(/[\[<]\s*KHO_GIAI_CHUAN\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*KHO_GIAI_CHUAN\s*[\]>]/i);
      if (planMatch) {
        solutionPlan = planMatch[1].trim();
        text = text.replace(planMatch[0], '');
      }

      // 3. Tách [GT_KL]...[/GT_KL] (lấy khối sạch cuối cùng nếu AI lặp)
      var gtklRe = /[\[<]\s*GT_KL\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*GT_KL\s*[\]>]/gi;
      var gm;
      while ((gm = gtklRe.exec(text)) !== null) {
        if (gm[1] && gm[1].trim()) gtkl = gm[1].trim();
      }
      text = text.replace(gtklRe, '');

      // 4. Tách [BOARD_ADD]...[/BOARD_ADD] cho Bảng trắng cột trái
      text = text.replace(/[\[<]\s*BOARD_ADD\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*BOARD_ADD\s*[\]>]/gi, function (_, item) {
        var cleanItem = String(item || '').trim();
        if (cleanItem) boardAdds.push(cleanItem);
        return '';
      });

      // 4.5. Tách [UNLOCK_STEP: k] (hỗ trợ cả 1 số hoặc nhiều số cách nhau dấu phẩy)
      text = text.replace(/[\[<]\s*UNLOCK_STEP\s*:\s*([0-9,\s]+)\s*[\]>]/gi, function (_, nums) {
        var parts = String(nums || '').split(',');
        for (var ui = 0; ui < parts.length; ui++) {
          var n = parseInt(parts[ui], 10);
          if (!isNaN(n) && n > 0 && unlockSteps.indexOf(n) === -1) unlockSteps.push(n);
        }
        return '';
      });
      var progMatch = text.match(/[\[<]\s*STEP_PROGRESS\s*:\s*(\d+\s*\/\s*\d+)\s*[\]>]/i);
      if (progMatch) {
        stepProgress = progMatch[1].replace(/\s+/g, '');
        text = text.replace(progMatch[0], '');
      }
      var dnaMatch = text.match(/[\[<]\s*DNA_LOI\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*DNA_LOI\s*[\]>]/i);
      if (dnaMatch) {
        dnaTag = dnaMatch[1].trim();
        text = text.replace(dnaMatch[0], '');
      }

      // 6. Tách [UI_STATE: ...]
      var stateMatch = text.match(/[\[<]\s*UI_STATE\s*:\s*(STEP_CONTINUE|ALL_DONE|CHOOSE_PROBLEM|CHECK_IN)\s*[\]>]/i);
      if (stateMatch) {
        uiState = stateMatch[1].toUpperCase();
        text = text.replace(stateMatch[0], '');
      }

      // 7. Quét sạch mọi thẻ mồ côi còn sót trong cả khung chat lẫn tóm tắt cột trái
      // Lưới lọc an toàn: quét sạch mọi khối thẻ dữ liệu nội bộ bị model tự bịa (VD: [DANH SÁCH MỐC BẢNG TRẮNG]...[/...])
      var leakedBlockRe = /\[\s*(?:DANH\s*S[ÁA]CH[^\]]*|C[ÁA]C\s*M[ỐO]C[^\]]*|M[ỐO]C\s*B[ẢA]NG\s*TR[ẮA]NG[^\]]*|Đ[ỀE]\s*B[ÀA]I\s*G[ỐO]C[^\]]*|ĐƯỜNG\s*RAY[^\]]*|L[ỊI]CH\s*S[ỬU]\s*G[ẦA]N\s*NH[ẤA]T[^\]]*)\s*\][\s\S]*?\[\s*\/\s*(?:DANH\s*S[ÁA]CH[^\]]*|C[ÁA]C\s*M[ỐO]C[^\]]*|M[ỐO]C\s*B[ẢA]NG\s*TR[ẮA]NG[^\]]*|Đ[ỀE]\s*B[ÀA]I\s*G[ỐO]C[^\]]*|ĐƯỜNG\s*RAY[^\]]*|L[ỊI]CH\s*S[ỬU]\s*G[ẦA]N\s*NH[ẤA]T[^\]]*)\s*\]/gi;
      text = text.replace(leakedBlockRe, '');

      var strayRe = /[\[<]\s*\/?\s*(?:KHO_GIAI_CHUAN|GT_KL|NHAP|BOARD_ADD|DNA_LOI|MILESTONES|HANH_DONG_HS[^\]>]*|UNLOCK_STEP[^\]>]*|UI_STATE[^\]>]*|STEP_PROGRESS[^\]>]*|DANH\s*S[ÁA]CH\s*M[ỐO]C[^\]>]*)\s*[\]>]/gi;
      text = text.replace(strayRe, '');
      gtkl = gtkl.replace(strayRe, '').trim();

      return {
        cleanText: text.trim(),
        solutionPlan: solutionPlan,
        gtkl: gtkl,
        boardAdds: boardAdds,
        unlockSteps: unlockSteps,
        stepProgress: stepProgress,
        dnaTag: dnaTag,
        uiState: uiState
      };
    },

    attachActionBar: function (msgEl, uiState) {
      // Sinh nút chọn bài 1 chạm khi đề có nhiều bài
      if (uiState === 'CHOOSE_PROBLEM') {
        var src = String(this.currentProblemSummary || (msgEl ? (msgEl.innerText || msgEl.textContent || '') : ''));
        var chips = [];
        var seen = {};
        var re = /(?:Bài|Câu|Phương trình|PT)\s*(\d+[a-z]?)/gi;
        var m;
        while ((m = re.exec(src)) !== null && chips.length < 8) {
          var lbl = m[0].replace(/\s+/g, ' ').trim();
          var key = lbl.toLowerCase();
          if (!seen[key]) {
            seen[key] = true;
            chips.push(lbl);
          }
        }
        if (chips.length === 0) return;
        var cBar = document.createElement('div');
        cBar.className = 'ait-action-bar';
        for (var ci = 0; ci < chips.length; ci++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'ait-btn ait-btn-soft';
          b.textContent = '📌 Làm ' + chips[ci];
          (function (targetLbl) {
            b.onclick = function () {
              AiTutorEngine.sendUserMessage('Em muốn làm ' + targetLbl + ' trước ạ', false);
            };
          })(chips[ci]);
          cBar.appendChild(b);
        }
        msgEl.appendChild(cBar);
        return;
      }

      var bar = document.createElement('div');
      bar.className = 'ait-action-bar';

      if (uiState === 'CHECK_IN') {
        bar.innerHTML = ''
          + '<button type="button" class="ait-btn ait-btn-amber" onclick="AiTutorEngine.sendUserMessage(\'Em chưa hiểu rõ bước vừa rồi, thầy/cô quay lại giảng chậm và kỹ hơn giúp em nhé\', false)">🔄 Giảng lại bước vừa rồi</button>'
          + '<button type="button" class="ait-btn ait-btn-soft" onclick="AiTutorEngine.focusInputForSelfTry()">✍️ Để em tự thử trả lời</button>'
          + '<button type="button" class="ait-btn ait-btn-gray" onclick="AiTutorEngine.sendUserMessage(\'Em đã hiểu rồi, cho em xem tiếp bước sau nhé\', false)">➡️ Tiếp tục bước sau</button>';
      } else if (uiState !== 'ALL_DONE') {
        bar.innerHTML = ''
          + '<button type="button" class="ait-btn ait-btn-primary" onclick="AiTutorEngine.sendUserMessage(\'Cho em gợi ý bước tiếp theo\', true)">➡️ Bước tiếp theo</button>'
          + '<button type="button" class="ait-btn ait-btn-soft" onclick="AiTutorEngine.sendUserMessage(\'Giải thích kỹ hơn bước vừa rồi giúp em\', false)">💡 Giải thích kỹ hơn</button>'
          + '<button type="button" class="ait-btn ait-btn-gray" onclick="AiTutorEngine.sendUserMessage(\'Cho em xem trọn bộ lời giải chuẩn\', false)">🔓 Xem lời giải đủ</button>';
      } else {
        var extraBtn = this.currentImage
          ? '<button type="button" class="ait-btn ait-btn-soft" onclick="AiTutorEngine.nextProblemInImage()">📄 Giải bài khác trong ảnh này</button>'
          : '';
        var srsBtn = (window.AiTutorStudio && typeof window.AiTutorStudio.saveToSRS === 'function')
          ? '<button type="button" class="ait-btn ait-btn-amber" onclick="AiTutorStudio.saveToSRS(this)">🔖 Lưu sổ lỗi SRS</button>'
          : '';
        bar.innerHTML = ''
          + '<button type="button" class="ait-btn ait-btn-soft" onclick="AiTutorEngine.sendUserMessage(\'Cho em 1 câu tương tự (đổi số/đổi chất) ngắn gọn để em tự kiểm tra xem đã hiểu chắc chưa nhé\', false)">🎯 Đổi số thử sức</button>'
          + srsBtn
          + extraBtn
          + '<button type="button" class="ait-btn ait-btn-green" onclick="AiTutorEngine.resetSession()">✅ Hoàn thành • Làm bài mới</button>';
      }
      msgEl.appendChild(bar);
    },

    // ========================================================================
    // 5.5. VẼ HÌNH MINH HỌA SVG TRỰC QUAN TẠI CỘT TRÁI
    // ========================================================================
    mountVisualButton: function (gtklText) {
      var slot = document.getElementById('ait-visual-slot');
      if (!slot) return;
      var checkStr = String(gtklText || '') + ' ' + String(this.currentContext.subject || '');
      var needVisual = /hình|tam giác|tứ giác|vuông|thoi|chữ nhật|bình hành|đường tròn|đồ thị|hàm số|mạch điện|lực|quang học|vector|oxyz|\\triangle|Δ|△|song song|trung điểm|đoạn thẳng|góc|cạnh/i.test(checkStr);
      if (!needVisual) {
        slot.innerHTML = '';
        return;
      }
      slot.innerHTML = ''
        + '<div style="border:1px solid #c7d2fe;border-radius:10px;padding:10px;background:#eef2ff;">'
        + '  <div style="display:flex;align-items:center;justify-content:space-between;">'
        + '    <span style="font-size:12.5px;font-weight:700;color:#3730a3;">📐 Hình minh họa trực quan</span>'
        + '    <button type="button" id="ait-draw-btn" class="ait-btn ait-btn-primary" style="margin:0;padding:5px 10px;font-size:12px;" onclick="AiTutorEngine.drawVisualInSlot()">📐 Vẽ hình</button>'
        + '  </div>'
        + '  <div id="ait-svg-stage" style="margin-top:8px;display:none;background:#fff;border-radius:8px;padding:8px;text-align:center;border:1px solid #e2e8f0;"></div>'
        + '</div>';
    },

    buildGeomSvg: function (spec) {
      if (!spec || !Array.isArray(spec.points) || spec.points.length < 2) return '';

      var esc = function (s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      };

      // 1. Giải tọa độ Descartes (trục y hướng lên giống SGK) - hỗ trợ mid & on
      var pMap = {};
      var pList = [];
      var i, j, k, pass, p, pa, pb, dx, dy, len, t;

      for (pass = 0; pass < 4; pass++) {
        for (i = 0; i < spec.points.length; i++) {
          p = spec.points[i];
          if (!p || !p.id || pMap[p.id]) continue;
          if (typeof p.x === 'number' && typeof p.y === 'number' && isFinite(p.x) && isFinite(p.y)) {
            pMap[p.id] = { id: String(p.id), x: p.x, y: p.y, isBase: true };
            pList.push(pMap[p.id]);
          } else if (Array.isArray(p.mid) && p.mid.length === 2) {
            pa = pMap[p.mid[0]];
            pb = pMap[p.mid[1]];
            if (pa && pb) {
              pMap[p.id] = { id: String(p.id), x: (pa.x + pb.x) / 2, y: (pa.y + pb.y) / 2, isBase: false };
              pList.push(pMap[p.id]);
            }
          } else if (p.symOf && p.center) {
            pa = pMap[p.symOf];
            pb = pMap[p.center];
            if (pa && pb) {
              var kSym = (typeof p.k === 'number' && isFinite(p.k) && p.k > 0) ? p.k : 1;
              pMap[p.id] = { id: String(p.id), x: pb.x + kSym * (pb.x - pa.x), y: pb.y + kSym * (pb.y - pa.y), isBase: false };
              pList.push(pMap[p.id]);
            }
          } else if (Array.isArray(p.sym) && p.sym.length === 2) {
            pa = pMap[p.sym[0]];
            pb = pMap[p.sym[1]];
            if (pa && pb) {
              pMap[p.id] = { id: String(p.id), x: 2 * pb.x - pa.x, y: 2 * pb.y - pa.y, isBase: false };
              pList.push(pMap[p.id]);
            }
          } else if (Array.isArray(p.para) && p.para.length === 3) {
            pa = pMap[p.para[0]];
            pb = pMap[p.para[1]];
            var pc = pMap[p.para[2]];
            if (pa && pb && pc) {
              pMap[p.id] = { id: String(p.id), x: pa.x + pc.x - pb.x, y: pa.y + pc.y - pb.y, isBase: false };
              pList.push(pMap[p.id]);
            }
          } else if (Array.isArray(p.on) && p.on.length === 2) {
            pa = pMap[p.on[0]];
            pb = pMap[p.on[1]];
            if (pa && pb) {
              t = null;
              if (typeof p.t === 'number' && isFinite(p.t)) {
                t = p.t;
              } else if (typeof p.len === 'number' && isFinite(p.len)) {
                dx = pb.x - pa.x;
                dy = pb.y - pa.y;
                len = Math.sqrt(dx * dx + dy * dy);
                if (len > 1e-6) t = p.len / len;
              }
              if (t !== null) {
                pMap[p.id] = { id: String(p.id), x: pa.x + t * (pb.x - pa.x), y: pa.y + t * (pb.y - pa.y), isBase: false };
                pList.push(pMap[p.id]);
              }
            }
          }
        }
      }
      if (pList.length < 2) return '';

      // 2. Tính khung bao & chuẩn hóa tỷ lệ 1:1 (góc vuông luôn đạt đúng 90 độ)
      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (i = 0; i < pList.length; i++) {
        if (pList[i].x < minX) minX = pList[i].x;
        if (pList[i].x > maxX) maxX = pList[i].x;
        if (pList[i].y < minY) minY = pList[i].y;
        if (pList[i].y > maxY) maxY = pList[i].y;
      }

      var circles = Array.isArray(spec.circles) ? spec.circles : [];
      for (i = 0; i < circles.length; i++) {
        var cc = circles[i];
        var cp = cc && pMap[cc.c];
        var cr = (cc && typeof cc.r === 'number' && cc.r > 0) ? cc.r : 0;
        if (cp && cr > 0) {
          if (cp.x - cr < minX) minX = cp.x - cr;
          if (cp.x + cr > maxX) maxX = cp.x + cr;
          if (cp.y - cr < minY) minY = cp.y - cr;
          if (cp.y + cr > maxY) maxY = cp.y + cr;
        }
      }

      var W = 460, H = 320;
      var padL = 82, padR = 62, padT = 42, padB = 72;
      var availW = W - padL - padR;
      var availH = H - padT - padB;
      var spanX = maxX - minX;
      var spanY = maxY - minY;
      if (spanX < 1e-6) spanX = 1;
      if (spanY < 1e-6) spanY = 1;
      var scale = Math.min(availW / spanX, availH / spanY);
      var ox = padL + (availW - (maxX - minX) * scale) / 2;
      var oy = padT + (availH - (maxY - minY) * scale) / 2;

      var cx = 0, cy = 0, baseCount = 0;
      for (i = 0; i < pList.length; i++) {
        pList[i].sx = ox + (pList[i].x - minX) * scale;
        pList[i].sy = oy + (maxY - pList[i].y) * scale;
        if (pList[i].isBase) {
          cx += pList[i].sx;
          cy += pList[i].sy;
          baseCount++;
        }
      }
      if (baseCount < 3) {
        cx = 0; cy = 0;
        for (i = 0; i < pList.length; i++) { cx += pList[i].sx; cy += pList[i].sy; }
        cx /= pList.length;
        cy /= pList.length;
      } else {
        cx /= baseCount;
        cy /= baseCount;
      }

      var outwardNormal = function (p1, p2) {
        var ndx = p2.sx - p1.sx;
        var ndy = p2.sy - p1.sy;
        var nlen = Math.sqrt(ndx * ndx + ndy * ndy);
        if (nlen < 1e-6) return { x: 0, y: -1 };
        var nx1 = -ndy / nlen, ny1 = ndx / nlen;
        var mx = (p1.sx + p2.sx) / 2;
        var my = (p1.sy + p2.sy) / 2;
        if (nx1 * (mx - cx) + ny1 * (my - cy) >= 0) {
          return { x: nx1, y: ny1 };
        }
        return { x: -nx1, y: -ny1 };
      };

      var hasInteriorPoint = function (p1, p2) {
        var sdx = p2.sx - p1.sx;
        var sdy = p2.sy - p1.sy;
        var l2 = sdx * sdx + sdy * sdy;
        var slen = Math.sqrt(l2);
        if (slen < 1e-6) return false;
        for (var idx = 0; idx < pList.length; idx++) {
          var pk = pList[idx];
          if (pk.id === p1.id || pk.id === p2.id) continue;
          var proj = ((pk.sx - p1.sx) * sdx + (pk.sy - p1.sy) * sdy) / l2;
          if (proj > 0.03 && proj < 0.97) {
            var perp = Math.abs((pk.sx - p1.sx) * sdy - (pk.sy - p1.sy) * sdx) / slen;
            if (perp <= 2.5) return true;
          }
        }
        return false;
      };

      var clamp = function (val, lo, hi) {
        return val < lo ? lo : (val > hi ? hi : val);
      };

      var out = [];
      out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:440px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">');
      var textHalo = ' paint-order="stroke" stroke="#ffffff" stroke-width="4.5" stroke-linejoin="round" font-family="system-ui,-apple-system,sans-serif"';

      // 3. Vẽ đường tròn
      for (i = 0; i < circles.length; i++) {
        var cir = circles[i];
        var centerPt = cir && pMap[cir.c];
        if (centerPt && typeof cir.r === 'number' && cir.r > 0) {
          var dashC = cir.dashed ? ' stroke-dasharray="5,4"' : '';
          var colC = esc(cir.color || '#1e293b');
          out.push('<circle cx="' + centerPt.sx.toFixed(1) + '" cy="' + centerPt.sy.toFixed(1) + '" r="' + (cir.r * scale).toFixed(1) + '" fill="none" stroke="' + colC + '" stroke-width="1.8"' + dashC + '/>');
        }
      }

      // 4. Vẽ ký hiệu góc vuông (chính xác tuyệt đối theo vector đơn vị)
      var ras = Array.isArray(spec.rightAngles) ? spec.rightAngles : [];
      for (i = 0; i < ras.length; i++) {
        var ra = ras[i];
        var pv = ra && pMap[ra.v];
        var r1 = ra && pMap[ra.a];
        var r2 = ra && pMap[ra.b];
        if (!pv || !r1 || !r2) continue;
        var l1 = Math.sqrt((r1.sx - pv.sx) * (r1.sx - pv.sx) + (r1.sy - pv.sy) * (r1.sy - pv.sy));
        var l2s = Math.sqrt((r2.sx - pv.sx) * (r2.sx - pv.sx) + (r2.sy - pv.sy) * (r2.sy - pv.sy));
        if (l1 < 1e-6 || l2s < 1e-6) continue;
        var u1x = (r1.sx - pv.sx) / l1, u1y = (r1.sy - pv.sy) / l1;
        var u2x = (r2.sx - pv.sx) / l2s, u2y = (r2.sy - pv.sy) / l2s;
        var sz = Math.min(12, Math.min(l1, l2s) * 0.25);
        var q1x = pv.sx + sz * u1x, q1y = pv.sy + sz * u1y;
        var q2x = q1x + sz * u2x, q2y = q1y + sz * u2y;
        var q3x = pv.sx + sz * u2x, q3y = pv.sy + sz * u2y;
        out.push('<polyline points="' + q1x.toFixed(1) + ',' + q1y.toFixed(1) + ' ' + q2x.toFixed(1) + ',' + q2y.toFixed(1) + ' ' + q3x.toFixed(1) + ',' + q3y.toFixed(1) + '" fill="none" stroke="#334155" stroke-width="1.4"/>');
      }

      // 5. Vẽ đoạn thẳng & thu thập nhãn cần gắn
      var segments = Array.isArray(spec.segments) ? spec.segments : [];
      var labelQueue = [];
      for (i = 0; i < segments.length; i++) {
        var seg = segments[i];
        pa = seg && pMap[seg.a];
        pb = seg && pMap[seg.b];
        if (!pa || !pb) continue;
        var defaultCol = seg.dashed ? '#64748b' : '#1d4ed8';
        var scol = esc(seg.color || defaultCol);
        var sw = seg.dashed ? '1.6' : '2.1';
        var sdash = seg.dashed ? ' stroke-dasharray="5,4"' : '';
        out.push('<line x1="' + pa.sx.toFixed(1) + '" y1="' + pa.sy.toFixed(1) + '" x2="' + pb.sx.toFixed(1) + '" y2="' + pb.sy.toFixed(1) + '" stroke="' + scol + '" stroke-width="' + sw + '" stroke-linecap="round"' + sdash + '/>');
        if (seg.label) {
          labelQueue.push({
            a: pa, b: pb,
            label: String(seg.label),
            color: seg.color || '#334155',
            side: seg.side || 'out',
            level: (typeof seg.level === 'number') ? seg.level : 0
          });
        }
      }

      var dims = Array.isArray(spec.dims) ? spec.dims : [];
      for (i = 0; i < dims.length; i++) {
        var dm = dims[i];
        pa = dm && pMap[dm.a];
        pb = dm && pMap[dm.b];
        if (!pa || !pb || !dm.label) continue;
        labelQueue.push({
          a: pa, b: pb,
          label: String(dm.label),
          color: dm.color || '#334155',
          side: dm.side || 'out',
          level: (typeof dm.level === 'number') ? dm.level : 0
        });
      }

      // 6. Vẽ dấu bằng nhau (ticks)
      var ticks = Array.isArray(spec.equalMarks) ? spec.equalMarks : [];
      for (i = 0; i < ticks.length; i++) {
        var tk = ticks[i];
        pa = tk && pMap[tk.a];
        pb = tk && pMap[tk.b];
        if (!pa || !pb) continue;
        var tdx = pb.sx - pa.sx, tdy = pb.sy - pa.sy;
        var tlen = Math.sqrt(tdx * tdx + tdy * tdy);
        if (tlen < 1e-6) continue;
        var tux = tdx / tlen, tuy = tdy / tlen;
        var tnx = -tuy, tny = tux;
        var nTicks = (tk.ticks && tk.ticks >= 1 && tk.ticks <= 3) ? Math.floor(tk.ticks) : 1;
        var tmx = (pa.sx + pb.sx) / 2, tmy = (pa.sy + pb.sy) / 2;
        for (j = 0; j < nTicks; j++) {
          var shift = (j - (nTicks - 1) / 2) * 4.5;
          var cxT = tmx + tux * shift, cyT = tmy + tuy * shift;
          out.push('<line x1="' + (cxT - tnx * 5).toFixed(1) + '" y1="' + (cyT - tny * 5).toFixed(1) + '" x2="' + (cxT + tnx * 5).toFixed(1) + '" y2="' + (cyT + tny * 5).toFixed(1) + '" stroke="#475569" stroke-width="1.4"/>');
        }
      }

      // 7. Vẽ nhãn độ dài đúng trung điểm; tự đẩy cạnh tổng ra đường gióng level 2
      var placedBoxes = [];
      for (i = 0; i < labelQueue.length; i++) {
        var lb = labelQueue[i];
        var nrm = outwardNormal(lb.a, lb.b);
        var nx = lb.side === 'in' ? -nrm.x : nrm.x;
        var ny = lb.side === 'in' ? -nrm.y : nrm.y;
        var lv = lb.level > 0 ? lb.level : (hasInteriorPoint(lb.a, lb.b) ? 2 : 1);
        var mxL = (lb.a.sx + lb.b.sx) / 2;
        var myL = (lb.a.sy + lb.b.sy) / 2;
        var lx, ly, anchor;

        if (lv >= 2) {
          var off2 = 52;
          var ax2 = lb.a.sx + nx * off2, ay2 = lb.a.sy + ny * off2;
          var bx2 = lb.b.sx + nx * off2, by2 = lb.b.sy + ny * off2;
          var ex1 = lb.a.sx + nx * 8, ey1 = lb.a.sy + ny * 8;
          var ex2 = lb.a.sx + nx * (off2 + 4), ey2 = lb.a.sy + ny * (off2 + 4);
          var fx1 = lb.b.sx + nx * 8, fy1 = lb.b.sy + ny * 8;
          var fx2 = lb.b.sx + nx * (off2 + 4), fy2 = lb.b.sy + ny * (off2 + 4);
          out.push('<line x1="' + ex1.toFixed(1) + '" y1="' + ey1.toFixed(1) + '" x2="' + ex2.toFixed(1) + '" y2="' + ey2.toFixed(1) + '" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,2"/>');
          out.push('<line x1="' + fx1.toFixed(1) + '" y1="' + fy1.toFixed(1) + '" x2="' + fx2.toFixed(1) + '" y2="' + fy2.toFixed(1) + '" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,2"/>');
          out.push('<line x1="' + ax2.toFixed(1) + '" y1="' + ay2.toFixed(1) + '" x2="' + bx2.toFixed(1) + '" y2="' + by2.toFixed(1) + '" stroke="#64748b" stroke-width="1"/>');
          lx = clamp((ax2 + bx2) / 2, 34, W - 34);
          ly = clamp((ay2 + by2) / 2, 16, H - 14);
          anchor = 'middle';
        } else {
          if (Math.abs(nx) > 0.65) {
            lx = clamp(mxL + nx * 11, 10, W - 10);
            ly = clamp(myL + ny * 11, 14, H - 12);
            anchor = nx < 0 ? 'end' : 'start';
          } else {
            lx = clamp(mxL + nx * 17, 26, W - 26);
            ly = clamp(myL + ny * 17, 14, H - 12);
            anchor = 'middle';
          }
        }
        placedBoxes.push({ x: lx, y: ly, anchor: anchor, w: lb.label.length * 6.5 + 8 });
        out.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" dy="0.35em" text-anchor="' + anchor + '" font-size="11.5" font-weight="600" fill="' + esc(lb.color) + '"' + textHalo + '>' + esc(lb.label) + '</text>');
      }

      // 8. Vẽ chấm điểm & nhãn đỉnh (đẩy ra ngoài và tránh đè nhãn độ dài)
      var collides = function (px, py) {
        for (var bi = 0; bi < placedBoxes.length; bi++) {
          var b = placedBoxes[bi];
          var bxC = b.anchor === 'end' ? (b.x - b.w / 2) : (b.anchor === 'start' ? (b.x + b.w / 2) : b.x);
          if (Math.abs(px - bxC) < (b.w / 2 + 12) && Math.abs(py - b.y) < 16) return true;
        }
        return false;
      };

      for (i = 0; i < pList.length; i++) {
        p = pList[i];
        var dotColor = p.isBase ? '#0f172a' : '#2563eb';
        out.push('<circle cx="' + p.sx.toFixed(1) + '" cy="' + p.sy.toFixed(1) + '" r="' + (p.isBase ? '3.4' : '3.8') + '" fill="' + dotColor + '" stroke="#ffffff" stroke-width="1.2"/>');

        var dirX = 0, dirY = -1;
        var foundSeg = false;
        if (!p.isBase) {
          for (k = 0; k < segments.length; k++) {
            var s0 = segments[k];
            var sA = s0 && pMap[s0.a];
            var sB = s0 && pMap[s0.b];
            if (!sA || !sB || p.id === sA.id || p.id === sB.id) continue;
            var ddx = sB.sx - sA.sx, ddy = sB.sy - sA.sy;
            var ll2 = ddx * ddx + ddy * ddy;
            var ll = Math.sqrt(ll2);
            if (ll > 1e-6) {
              var pr = ((p.sx - sA.sx) * ddx + (p.sy - sA.sy) * ddy) / ll2;
              var pp = Math.abs((p.sx - sA.sx) * ddy - (p.sy - sA.sy) * ddx) / ll;
              if (pr > 0.03 && pr < 0.97 && pp <= 2.5) {
                var onm = outwardNormal(sA, sB);
                dirX = onm.x; dirY = onm.y;
                foundSeg = true;
                break;
              }
            }
          }
        }
        if (!foundSeg) {
          var vdx = p.sx - cx, vdy = p.sy - cy;
          var vlen = Math.sqrt(vdx * vdx + vdy * vdy);
          if (vlen > 1e-6) { dirX = vdx / vlen; dirY = vdy / vlen; }
        }

        var vDist = foundSeg ? 13 : 15;
        var vx = clamp(p.sx + dirX * vDist, 14, W - 14);
        var vy = clamp(p.sy + dirY * vDist, 16, H - 14);
        var vAnchor = (Math.abs(dirX) > 0.65 && foundSeg) ? (dirX < 0 ? 'end' : 'start') : 'middle';
        if (collides(vx, vy)) {
          vx = clamp(p.sx - dirX * 14, 14, W - 14);
          vy = clamp(p.sy - dirY * 14, 16, H - 14);
          vAnchor = (Math.abs(dirX) > 0.65 && foundSeg) ? (dirX < 0 ? 'start' : 'end') : 'middle';
        }
        out.push('<text x="' + vx.toFixed(1) + '" y="' + vy.toFixed(1) + '" dy="0.35em" text-anchor="' + vAnchor + '" font-size="13.5" font-weight="700" fill="' + dotColor + '"' + textHalo + '>' + esc(p.id) + '</text>');
      }

      out.push('</svg>');
      return out.join('');
    },

    drawVisualInSlot: function () {
      var self = this;
      var stage = document.getElementById('ait-svg-stage');
      var btn = document.getElementById('ait-draw-btn');
      var gtklEl = document.getElementById('ait-gtkl-box');
      if (!stage || !btn) return;

      var problemText = this.currentProblemSummary || (gtklEl ? (gtklEl.innerText || gtklEl.textContent || '').trim() : '');
      if (!problemText) return;

      btn.disabled = true;
      btn.textContent = '⏳ Đang vẽ...';
      stage.style.display = 'block';
      stage.innerHTML = '<div style="color:#64748b;font-size:12.5px;padding:16px;">⏳ Đang dựng hình Vector chuẩn SGK...</div>';

      var sys = 'Bạn là chuyên gia mô tả hình học Toán/Lý chuẩn SGK.\n'
        + '1) NẾU LÀ BÀI HÌNH HỌC PHẲNG (tam giác, tứ giác, hình chữ nhật, hình thoi, đường tròn, Thales, đường cao, trung điểm...): '
        + 'KHÔNG tự viết <svg>! Hãy trả về DUY NHẤT 1 khối JSON trong cặp thẻ [GEOM]...[/GEOM] theo tọa độ Descartes chuẩn (trục y hướng lên):\n'
        + '[GEOM]{"points":[{"id":"O","x":0,"y":0},{"id":"P","x":0,"y":10},{"id":"Q","x":12,"y":0},{"id":"K","on":["O","P"],"t":0.5}],"segments":[{"a":"O","b":"P","color":"#1d4ed8"},{"a":"O","b":"Q","color":"#1d4ed8"},{"a":"P","b":"Q","color":"#1d4ed8","label":"c"},{"a":"K","b":"Q","dashed":true,"color":"#64748b"}],"dims":[{"a":"O","b":"K","label":"5"},{"a":"K","b":"P","label":"5"},{"a":"O","b":"P","label":"10"}],"rightAngles":[{"v":"O","a":"P","b":"Q"}]}[/GEOM]\n'
        + 'Quy tắc JSON BẮT BUỘC:\n'
        + '- ĐẶT ĐỈNH GÓC VUÔNG: Nếu đề cho tam giác vuông tại đỉnh nào (VD: ΔABC vuông tại A), BẮT BUỘC đặt đúng đỉnh đó tại (0,0) (VD: A(0,0), B(0,6), C(8,0)), TUYỆT ĐỐI KHÔNG đặt nhầm đỉnh khác vào góc vuông.\n'
        + '- KHÔNG tự tính nhẩm tọa độ điểm dẫn xuất! PHẢI dùng: {"id":"M","mid":["B","C"]} (trung điểm BC), {"id":"D","symOf":"A","center":"M"} (trên tia đối tia MA lấy MD=MA / đối xứng A qua tâm M; nếu MD=k*MA thì thêm "k":...), {"id":"D","para":["A","B","C"]} (đỉnh thứ 4 của hình bình hành ABCD), hoặc {"id":"K","on":["A","B"],"t":0.5}.\n'
        + '- QUY TẮC VÀNG CHO TIA ĐỐI (CẤM NHẦM TÂM): Trong câu "trên tia đối của tia XY lấy điểm Z sao cho XZ = XY", CHỮ CÁI ĐỨNG ĐẦU tên tia (X) LUÔN LÀ "center" (gốc tia/tâm đối xứng), chữ cái thứ hai (Y) là "symOf"! Ví dụ: tia đối tia MA lấy MD=MA -> {"id":"D","symOf":"A","center":"M"}; tia đối tia EM lấy EF=EM -> {"id":"F","symOf":"M","center":"E"}.\n'
        + '- BẮT BUỘC NHÁP ÁNH XẠ TRƯỚC KHI XUẤT JSON: Viết thật ngắn 2-4 dòng trong [NHAP]...[/NHAP] liệt kê đỉnh vuông (0,0) và ánh xạ từng điểm dẫn xuất (ghi rõ: tia đối tia XY -> gốc X là center, Y là symOf), sau đó mới xuất [GEOM]...[/GEOM].\n'
        + '- NỐI ĐỦ CẠNH: Mọi tam giác, tứ giác, đường chéo, tia đối được nhắc trong đề PHẢI có đủ trong "segments" (VD: hỏi ABDC và AMBF thì nối đủ AB, AC, BC, BD, CD, AD, AM, MB, BF, FA, EF).\n'
        + '- Phân biệt nét vẽ: các cạnh hình chính dùng nét liền xanh ("color":"#1d4ed8", không dashed); đường phụ, đường nối thêm, đường chéo phụ hoặc đường gióng dùng nét đứt ("dashed":true, "color":"#64748b").\n'
        + '- Mỗi nhãn trong "dims" PHẢI gắn đúng hai đầu mút của đoạn đó (VD: AM=9 -> {"a":"A","b":"M","label":"9 m"}; MB=6 -> {"a":"M","b":"B","label":"6 m"}; AB=15 -> {"a":"A","b":"B","label":"15 m"}). KHÔNG ghi đáp án cần tìm lên hình (chỉ ghi giả thiết hoặc "?").\n'
        + '- KÝ HIỆU GÓC VUÔNG ("rightAngles"): CHỈ ghi "rightAngles":[{"v":"...","a":"...","b":"..."}] khi đề bài GHI RÕ giả thiết vuông góc / góc vuông (ví dụ: tam giác vuông tại A, hình chữ nhật, hình vuông, đường cao AH vuông góc BC). TUYỆT ĐỐI KHÔNG tự vẽ ô vuông vào góc mà đề bài đang yêu cầu chứng minh vuông góc (kể cả khi tọa độ có vuông theo Pythagore đảo).\n'
        + '- Hỗ trợ thêm "circles":[{"c":"O","r":5}] và "equalMarks":[{"a":"A","b":"E","ticks":1}].\n'
        + '2) CHỈ khi bài là đồ thị hàm số, mạch điện hoặc quang học mới trả thẳng 1 thẻ <svg viewBox="0 0 420 280" width="100%" style="max-width:400px;height:auto;" xmlns="http://www.w3.org/2000/svg">...</svg> (không dùng <script> hay on*=).\n'
        + 'TUYỆT ĐỐI KHÔNG giải thích dài dòng ngoài thẻ.';

      var planNote = this.currentPlan
        ? ('\n\nGợi ý hình học đã kiểm chứng:\n' + String(this.currentPlan).slice(0, 700))
        : '';
      var prompt = 'Hãy mô tả hình vẽ chính xác cho đề bài sau:\n' + problemText + planNote;

      this.callAI(sys, prompt, [], 0, 'heavy_author', { stream: false, maxOutputTokens: 2400 })
        .then(function (res) {
          var raw = (res && res.text) ? String(res.text) : '';
          var safeSvg = '';
          var mode = 'SVG';

          var gm = raw.match(/\[GEOM\]([\s\S]*?)\[\/GEOM\]/i) || raw.match(/\[GEOM\]([\s\S]*)$/i);
          if (gm) {
            var jsonRaw = gm[1].replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
            var startBrace = jsonRaw.indexOf('{');
            var candidate = '';
            if (startBrace !== -1) {
              var depth = 0, inStr = false, escaped = false;
              for (var ci = startBrace; ci < jsonRaw.length; ci++) {
                var ch = jsonRaw.charAt(ci);
                if (inStr) {
                  if (escaped) { escaped = false; }
                  else if (ch === '\\') { escaped = true; }
                  else if (ch === '"') { inStr = false; }
                } else {
                  if (ch === '"') { inStr = true; }
                  else if (ch === '{') { depth++; }
                  else if (ch === '}') {
                    depth--;
                    if (depth === 0) {
                      candidate = jsonRaw.slice(startBrace, ci + 1);
                      break;
                    }
                  }
                }
              }
            }
            if (!candidate) candidate = jsonRaw;
            try {
              var spec = null;
              try {
                spec = JSON.parse(candidate);
              } catch (e1) {
                var fixedJson = candidate
                  .replace(/,\s*([}\]])/g, '$1')
                  .replace(/[\u201C\u201D]/g, '"');
                spec = JSON.parse(fixedJson);
              }
              safeSvg = self.buildGeomSvg(spec);
              if (safeSvg) mode = 'GEOM-JSON';
            } catch (e) {
              if (window.console) console.warn('[AI-Tutor] JSON [GEOM] lỗi cú pháp:', e.message);
            }
          }

          if (!safeSvg) {
            var clean = raw.replace(/\[NHAP\][\s\S]*?\[\/NHAP\]/gi, '').replace(/\[GEOM\][\s\S]*?\[\/GEOM\]/gi, '');
            var m = clean.match(/<svg[\s\S]*?<\/svg>/i);
            if (m) {
              safeSvg = m[0]
                .replace(/<script[\s\S]*?<\/script>/gi, '')
                .replace(/\son[a-z]+\s*=\s*["'][^"']*["']/gi, '');
            }
          }

          if (window.console) console.log('[AI-Tutor] 📐 Vẽ hình xong | Chế độ:', mode, '| Model:', (res && res.model) || '(trống)', '| Trạm:', (res && res.channel) || '(trống)');
          if (!safeSvg) {
            stage.innerHTML = '<div style="color:#dc2626;font-size:12.5px;">⚠️ Chưa dựng được hình, em bấm Vẽ lại nhé.</div>';
            return;
          }
          stage.innerHTML = safeSvg
            + '<div style="margin-top:6px;text-align:right;">'
            + '  <button type="button" class="ait-btn ait-btn-gray" style="margin:0;padding:4px 8px;font-size:11.5px;" onclick="document.getElementById(\'ait-svg-stage\').style.display=\'none\';">✕ Ẩn hình</button>'
            + '</div>';
        })
        .catch(function (err) {
          var msg = (err && err.message) ? String(err.message) : 'Không rõ nguyên nhân';
          if (window.console) console.error('[AI-Tutor] ❌ Lỗi vẽ hình:', msg);
          var safeMsg = msg.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          stage.innerHTML = '<div style="color:#dc2626;font-size:12.5px;">⚠️ Lỗi vẽ hình: ' + safeMsg + '</div>';
        })
        .finally(function () {
          btn.disabled = false;
          btn.textContent = '🔄 Vẽ lại';
        });
    },

    focusInputForSelfTry: function () {
      this.consecutiveNextClicks = 0;
      var inp = document.getElementById('ait-text-input');
      if (inp) {
        inp.focus();
        inp.placeholder = 'Em cứ gõ suy nghĩ hoặc phép tính của mình vào đây nhé...';
      }
    },

    // ========================================================================
    // 6. LUỒNG 4D / DNA CHẠY NGẦM ĐỘC LẬP
    // ========================================================================
    triggerBackground4DSync: function () {
      if (!window.SnoteLearningProfile || typeof window.SnoteLearningProfile.recordMistakeDNA !== 'function') return;
      var summaryText = this.history.slice(-6).map(function (m) { return m.role + ': ' + m.text; }).join('\n');
      var sys = 'Phân tích ngắn gọn 1 câu (tối đa 15 từ) kỹ năng hoặc lỗ hổng chính học sinh vừa ôn luyện. Không giải thích thêm.';
      this.callAI(sys, summaryText, [], 0.1, 'fast_json')
        .then(function (res) {
          var tag = (res && res.text) ? res.text.trim() : '';
          if (tag.length > 3) {
            try { window.SnoteLearningProfile.recordMistakeDNA(tag); } catch (e) {}
          }
        })
        .catch(function () {});
    },

    // --- NÂNG CẤP V5.1 (5/5): BỘ BẮT LỖ HỔNG TƯ DUY [LOI: ...] ĐỒNG BỘ VỀ HEATMAP ADMIN ---
    _misconceptionHint: '\n\n[QUY TẮC CHẨN ĐOÁN ẨN]: Nếu trong lượt này học sinh giải sai, trả lời nhầm hoặc bộc lộ lỗ hổng kiến thức, ở DÒNG CUỐI CÙNG của câu trả lời hãy đính kèm đúng 1 thẻ ẩn theo mẫu: [LOI: MÃ | Mô tả ngắn 4-8 từ] với MÃ chỉ chọn 1 trong 4 giá trị: CONG_THUC (quên/nhầm công thức, quy tắc), TINH_TOAN (nhầm dấu, tính toán sai), DOC_DE (đọc sót dữ kiện, nhầm yêu cầu), BAN_CHAT (hiểu sai bản chất khái niệm). Nếu học sinh làm đúng hoặc chỉ hỏi đề mới thì KHÔNG xuất thẻ này.',

    _syncWeakTagToFirebase: function (code, detail) {
      try {
        if (typeof firebase === 'undefined' || !firebase.database) return;
        var validCodes = { CONG_THUC: 1, TINH_TOAN: 1, DOC_DE: 1, BAN_CHAT: 1 };
        if (!validCodes[code]) return;

        var rawUser = {};
        try { rawUser = JSON.parse(localStorage.getItem('eduMasterLastUser') || '{}') || {}; } catch (e) {}
        if ((!rawUser || !rawUser.uid) && typeof window.getSnoteCurrentUser === 'function') {
          rawUser = window.getSnoteCurrentUser() || {};
        }
        var uid = String(rawUser.uid || '').trim();
        if (!uid || uid === 'guest') return;

        var stuName = String(rawUser.name || rawUser.fullName || 'Học sinh').trim();
        var stuClass = String(rawUser.class || rawUser.className || '').trim();
        if (!stuClass) {
          try {
            var profs = JSON.parse(localStorage.getItem('eduMasterProfiles') || '{}');
            if (profs[uid] && (profs[uid].className || profs[uid].class)) {
              stuClass = String(profs[uid].className || profs[uid].class).trim();
            }
          } catch (e2) {}
        }

        // Tránh cộng trùng lặp 1 thẻ nhiều lần khi re-render cùng tin nhắn
        var dedupSig = uid + '|' + code + '|' + String(detail || '').slice(0, 40);
        if (this._lastWeakSig === dedupSig) return;
        this._lastWeakSig = dedupSig;

        var tagRef = firebase.database().ref('users/' + uid + '/weak_tags/' + code);
        tagRef.once('value').then(function (snap) {
          var cur = snap.val() || {};
          var nextCount = (Number(cur.count) || 0) + 1;
          var samples = Array.isArray(cur.samples) ? cur.samples.slice(0, 4) : [];
          if (detail) {
            samples.unshift(String(detail).slice(0, 80));
          }
          tagRef.set({
            code: code,
            count: nextCount,
            lastDetail: String(detail || '').slice(0, 80),
            samples: samples.slice(0, 5),
            studentName: stuName,
            className: stuClass || 'Chưa rõ lớp',
            updatedAt: Date.now()
          }).catch(function () {});
        }).catch(function () {});
      } catch (err) {}
    },

    stripAndCaptureWeakTag: function (rawText) {
      var self = this;
      var text = String(rawText || '');
      var re = /\[\s*LOI\s*:\s*(CONG_THUC|TINH_TOAN|DOC_DE|BAN_CHAT)\s*(?:\|\s*([^\]]+))?\]/gi;
      var matchedCode = '';
      var matchedNote = '';

      var cleaned = text.replace(re, function (_, c, note) {
        matchedCode = String(c || '').toUpperCase();
        matchedNote = String(note || '').trim();
        return '';
      }).trim();

      if (matchedCode) {
        self._syncWeakTagToFirebase(matchedCode, matchedNote);
      }
      return cleaned;
    },

    callAI: function (sysPrompt, userPrompt, images, temperature, taskType, extraOpts) {
      var self = this;
      var timeoutMs = taskType === 'deep_reasoning' ? 48000 : 42000;
      var opts = {
        images: images || [],
        temperature: typeof temperature === 'number' ? temperature : 0.2,
        taskType: taskType || 'heavy_author',
        timeoutMs: timeoutMs,
        noDedup: true
      };
      if (extraOpts && typeof extraOpts === 'object') {
        if (typeof extraOpts.stream === 'boolean') opts.stream = extraOpts.stream;
        if (typeof extraOpts.maxOutputTokens === 'number') opts.maxOutputTokens = extraOpts.maxOutputTokens;
        if (extraOpts.preferredModel) opts.preferredModel = extraOpts.preferredModel;
        if (typeof extraOpts.timeoutMs === 'number') opts.timeoutMs = extraOpts.timeoutMs;
      }

      // Chỉ gắn chỉ thị bắt lỗi [LOI: ...] cho hội thoại sư phạm (bỏ qua lệnh fast_json / xuất JSON hình học GEOM)
      var finalSys = String(sysPrompt || '');
      var isPureJsonCall = (taskType === 'fast_json') || /json|\[GEOM\]|tọa\s*độ/i.test(finalSys.slice(0, 220) + ' ' + String(userPrompt || '').slice(0, 140));
      if (!isPureJsonCall && finalSys.indexOf('[LOI:') === -1) {
        finalSys += this._misconceptionHint;
      }

      // Ưu tiên gọi thẳng window.EduAI.call trong core-ai.js để bảo toàn taskType & model metadata
      if (window.EduAI && typeof window.EduAI.call === 'function') {
        return window.EduAI.call(userPrompt, finalSys, opts).then(function (res) {
          if (res && typeof res === 'object') {
            return {
              text: self.stripAndCaptureWeakTag(res.text || ''),
              model: String(res.model || ''),
              channel: String(res.channel || '')
            };
          }
          return { text: self.stripAndCaptureWeakTag(res || ''), model: '', channel: '' };
        });
      }

      // Fallback tương thích nếu mở ở trang chỉ có SnoteAIEngine
      if (window.SnoteAIEngine && typeof window.SnoteAIEngine.callHybridGateway === 'function') {
        return window.SnoteAIEngine.callHybridGateway(userPrompt, finalSys, opts).then(function (res) {
          if (res && typeof res === 'object') {
            return {
              text: self.stripAndCaptureWeakTag(res.text || res.reply || res.content || ''),
              model: String(res.model || ''),
              channel: String(res.channel || '')
            };
          }
          return { text: self.stripAndCaptureWeakTag(res || ''), model: '', channel: '' };
        });
      }

      return Promise.reject(new Error('Chưa nạp core-ai.js (EduAI.call)'));
    },

    appendMessage: function (role, html) {
      var feed = document.getElementById('ait-chat-feed');
      var div = document.createElement('div');
      div.className = 'ait-msg ' + (role === 'user' ? 'ait-msg-user' : 'ait-msg-ai');
      div.innerHTML = html;
      feed.appendChild(div);
      feed.scrollTop = feed.scrollHeight;
      return div;
    },

    toggleInput: function (enabled) {
      var btn = document.getElementById('ait-send-btn');
      var inp = document.getElementById('ait-text-input');
      if (btn) btn.disabled = !enabled;
      if (inp) inp.disabled = !enabled;
    },

    fixVietnameseInLatex: function (mathToken) {
      return mathToken.replace(/\\text\{[^}]*\}|\\[a-zA-Z]+|([a-zA-ZÀ-ỹđĐ]+(?:\s+[a-zA-ZÀ-ỹđĐ]+)*)/g, function (tok, phrase) {
        if (phrase && /[À-ỹđĐ]/.test(phrase)) {
          return '\\text{' + phrase + '}';
        }
        return tok;
      });
    },

    renderMarkdownSafe: function (md) {
      var str = this.stripAndCaptureWeakTag(md || '');
      var mathStore = [];
      var boxStore = [];
      var self = this;

      var parseMd = function (s) {
        return (window.marked && typeof window.marked.parse === 'function')
          ? window.marked.parse(s)
          : String(s || '').replace(/\n/g, '<br>');
      };

      var buildStdBoxHtml = function (innerRaw) {
        var cleaned = String(innerRaw || '').trim();
        var lines = cleaned.split('\n');
        var title = '📋 Mẫu trình bày chuẩn';
        var bodyStr = cleaned;
        if (lines.length > 0 && /📋/.test(lines[0])) {
          title = lines[0].replace(/^\s*[*#>\-\s]+|[*#\s]+$/g, '').replace(/\*+/g, '').trim();
          bodyStr = lines.slice(1).join('\n').trim();
        }
        var safeTitle = title
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        var bodyHtml = bodyStr ? parseMd(bodyStr) : '';
        return '<div class="ait-standard-box">'
          + '<div class="ait-standard-title">' + safeTitle + '</div>'
          + '<div class="ait-standard-body">' + bodyHtml + '</div>'
          + '</div>';
      };

      var mindmapStore = [];
      if (window.EduMindmap && typeof window.EduMindmap.extractBlocks === 'function') {
        str = window.EduMindmap.extractBlocks(str, mindmapStore);
      }

      str = str.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, function (m) {
        if (m.indexOf('$$') !== 0) {
          var inner = m.slice(1, -1).trim();
          // Chặn \xrightarrow{tiếng Việt dài} làm tràn khung chat & sinh cảnh báo KaTeX
          var xMatch = inner.match(/^\\(?:xrightarrow|stackrel)\s*(?:\[[^\]]*\])?\s*\{([\s\S]+)\}$/);
          if (xMatch && /[À-ỹđĐ]/.test(xMatch[1])) {
            var cleanCond = xMatch[1]
              .replace(/\\(?:text|mathrm|textbf|textit)\s*\{([^}]*)\}/g, '$1')
              .replace(/[{}]/g, '')
              .replace(/\s+/g, ' ')
              .trim();
            return ' <span class="emm-inline-arrow">→ ' + cleanCond.replace(/[&<>]/g, '') + ' →</span> ';
          }
          if (/[À-ỹđĐ]/.test(inner) && !/[\\^_=+*/<>0-9{}()]/.test(inner)) {
            return '*' + inner + '*';
          }
        }
        var idx = mathStore.length;
        mathStore.push(self.fixVietnameseInLatex(m));
        return '@@MATH_' + idx + '@@';
      });

      var hasExplicitTag = /[\[<]\s*MAU_CHUAN\s*[\]>]/i.test(str);
      if (hasExplicitTag) {
        str = str.replace(/[\[<]\s*MAU_CHUAN\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*MAU_CHUAN\s*[\]>]/gi, function (_, inner) {
          var bIdx = boxStore.length;
          boxStore.push(buildStdBoxHtml(inner));
          return '\n\n@@STDBOX_' + bIdx + '@@\n\n';
        });
        str = str.replace(/[\[<]\s*MAU_CHUAN\s*[\]>]([\s\S]+)$/i, function (_, inner) {
          var bIdx = boxStore.length;
          boxStore.push(buildStdBoxHtml(inner));
          return '\n\n@@STDBOX_' + bIdx + '@@\n\n';
        });
      } else if (/📋/.test(str)) {
        str = str.replace(/(?:^|\n)\s*(?:[*#>\-\s]*)(📋[^\n]*(?:\n(?!\s*(?:Theo em|Em thử|Câu hỏi mở rộng|Bạn thử))[^\n]*)*)/g, function (_, block) {
          var bIdx = boxStore.length;
          boxStore.push(buildStdBoxHtml(block));
          return '\n\n@@STDBOX_' + bIdx + '@@\n\n';
        });
      }

      var html = parseMd(str);
      html = html.replace(/<p>\s*@@STDBOX_(\d+)@@\s*<\/p>|@@STDBOX_(\d+)@@/g, function (_, i1, i2) {
        var idx = Number(i1 != null ? i1 : i2);
        return boxStore[idx] || '';
      });
      html = html.replace(/<p>\s*@@MINDMAP_(\d+)@@\s*<\/p>|@@MINDMAP_(\d+)@@/g, function (_, i1, i2) {
        var mIdx = Number(i1 != null ? i1 : i2);
        return mindmapStore[mIdx] || '';
      });
      html = html.replace(/@@MATH_(\d+)@@/g, function (_, idx) {
        return mathStore[Number(idx)] || '';
      });
      return html;
    },
    
    typesetMath: function (el) {
      if (!el) return;
      setTimeout(function () {
        if (window.renderMathInElement) {
          try {
            window.renderMathInElement(el, {
              delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
              ],
              strict: false,
              throwOnError: false
            });
          } catch (e) {}
        }
      }, 60);
    }
  };

  window.AiTutorEngine = AiTutorEngine;
})(window, document);
