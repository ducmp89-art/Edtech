/* ============================================================================
 * EDUMASTER / S-NOTE — AI TUTOR ENGINE V2.5 (BLIND DEEP-REASONING SOLVER)
 * File: assets/ai-tutor.js
 * Tương thích: Safari iOS 12+, Android, PC | Trực tiếp EduAI.call V4.2 (SIN1)
 * Kiến trúc: Adaptive Multi-Subject + Blind Deep-Reasoning Rail + [UI_STATE]
 * ============================================================================ */
(function (window, document) {
  'use strict';

  var AiTutorEngine = {
    version: '2.5.0',
    isInitialized: false,
    mode: 'deep', // 'quick' | 'deep'
    currentPlan: '', // Đường ray chuẩn do Giám khảo deep_reasoning giải độc lập
    currentProblemSummary: '', // Đề bài sạch dùng để lập đường ray độc lập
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
        + '      <div style="font-weight:700;font-size:15px;">Gia Sư AI 1-1 Chuyên Biệt <span style="font-size:11px;background:rgba(255,255,255,0.2);padding:1px 6px;border-radius:6px;margin-left:4px;">V2.5</span></div>'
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
        + '    <div class="ait-input-bar">'
        + '      <label class="ait-btn ait-btn-gray" style="margin-bottom:0;margin-right:8px;" title="Chụp / chọn ảnh đề bài">📷<input type="file" id="ait-file-input" accept="image/*" style="display:none;" onchange="AiTutorEngine.handleImageUpload(this)"></label>'
        + '      <input type="text" id="ait-text-input" placeholder="Nhập câu hỏi hoặc câu trả lời của em..." style="flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:8px 12px;font-size:14px;outline:none;margin-right:8px;" onkeydown="if(event.key===\'Enter\'){AiTutorEngine.sendUserMessage();}">'
        + '      <button type="button" id="ait-send-btn" class="ait-btn ait-btn-primary" style="margin-bottom:0;margin-right:0;" onclick="AiTutorEngine.sendUserMessage()">Gửi ➤</button>'
        + '    </div>'
        + '  </div>'
        + '</div>';
      document.body.appendChild(overlay);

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
      this.runTurn(text, needPlan, triggerCheckIn);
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
      this.currentImage = null;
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
        + '- TỰ THÍCH ỨNG ĐA MÔN: Nếu đề bài thực tế học sinh gửi thuộc môn học khác (Toán/Lý/Hóa/Sinh/Anh/Văn/Sử/Địa/GDCD...), BẮT BUỘC nhận diện đúng môn đó và áp dụng chuẩn chuyên môn + nhãn chốt chuẩn tương ứng (Tự nhiên: "📋 Mẫu trình bày chuẩn"; Tiếng Anh: "📋 Đáp án & Công thức ghi nhớ"; Xã hội: "📋 Dàn ý / Luận điểm chuẩn").\n'
        + '- ' + prof.pacing + '\n'
        + '- Phong cách giao tiếp: Tự nhiên như gia sư kèm riêng. '
        + (isFirstConversation ? 'Chỉ chào ngắn gọn 1 lần ở lượt đầu.' : 'TUYỆT ĐỐI KHÔNG mở đầu bằng "Chào em" hay lời chào lặp lại; hãy nối mạch trực tiếp theo câu trước.') + '\n'
        + '- Không tự bịa mục "Cách khác" nếu không được hỏi. CHỈ dùng LaTeX $...$ cho công thức/biểu thức Toán-Lý-Hóa; TUYỆT ĐỐI KHÔNG dùng $...$ hoặc \\xrightarrow{...}, \\stackrel{...} để nhét câu/cụm từ tiếng Việt dài hay công thức ngữ pháp Tiếng Anh (chỉ được đặt ký hiệu ngắn như t^o, xt, H^+ trên mũi tên Hóa học).\n'
        + '- CHẾ ĐỘ SƠ ĐỒ TƯ DUY / LƯU ĐỒ ([MINDMAP]): CHỈ KHI học sinh yêu cầu vẽ "sơ đồ tư duy", "lưu đồ", "sơ đồ hệ thống hóa", "phả hệ" (còn giải bài tập bình thường thì KHÔNG dùng), hãy chèn 1 khối JSON hợp lệ trên 1 hoặc nhiều dòng trong cặp thẻ [MINDMAP]...[/MINDMAP] (KHÔNG bọc [MINDMAP] bên trong [MAU_CHUAN]) theo cấu trúc đa môn sau:\n'
        + '[MINDMAP]{"title":"SƠ ĐỒ TƯ DUY: ...","subtitle":"Hệ thống hóa trọng tâm dễ nhớ","nodes":[{"id":"n1","col":1,"label":"TỨ GIÁC","shape":"quad"},{"id":"n2","col":2,"label":"HÌNH THANG","shape":"trapezoid"},{"id":"n3","col":2,"label":"HÌNH BÌNH HÀNH","shape":"parallelogram","color":"blue"},{"id":"n4","col":3,"label":"HÌNH THANG CÂN","shape":"iso_trapezoid"},{"id":"n5","col":3,"label":"HÌNH CHỮ NHẬT","shape":"rectangle","color":"blue"},{"id":"n6","col":3,"label":"HÌNH THOI","shape":"rhombus","color":"rose"},{"id":"n7","col":4,"label":"HÌNH VUÔNG","shape":"square","highlight":true}],"edges":[{"from":"n1","to":"n2","cond":["+ 2 cạnh đối song song"]},{"from":"n2","to":"n4","cond":["+ 2 góc kề 1 đáy bằng nhau","OR","+ 2 đường chéo bằng nhau"]},{"from":"n2","to":"n3","cond":["+ 2 cạnh bên song song"]},{"from":"n1","to":"n3","cond":["• 2 cặp cạnh đối // hoặc =","• 1 cặp cạnh đối // và =","• 2 góc đối bằng nhau","• 2 đường chéo cắt tại trung điểm"]},{"from":"n3","to":"n5","cond":["+ 1 góc vuông","OR","+ 2 đường chéo bằng nhau"]},{"from":"n3","to":"n6","cond":["+ 2 cạnh kề bằng nhau","OR","+ 2 đường chéo vuông góc","OR","+ 1 đường chéo là phân giác"]},{"from":"n5","to":"n7","cond":["+ 2 cạnh kề bằng nhau","OR","+ 2 đường chéo vuông góc"]},{"from":"n6","to":"n7","cond":["+ 1 góc vuông","OR","+ 2 đường chéo bằng nhau"]}],"notes":[{"title":"MẸO NHỚ NHANH","items":["Hình bình hành là trạm trung chuyển quan trọng nhất!","Hình vuông = Hình chữ nhật + 1 dấu hiệu Hình thoi"]},{"title":"CHÚ Ý CỐT LÕI","items":["Cắt tại trung điểm: HBH | Bằng nhau: HCN, HT cân","Vuông góc: Hình thoi | Vừa = vừa ⊥: Hình vuông!"]}]}[/MINDMAP]\n'
        + '  Quy ước [MINDMAP]: col đánh số tầng từ trái sang phải (1..5); Toán hình chọn shape trong (quad, trapezoid, right_trapezoid, iso_trapezoid, parallelogram, rectangle, rhombus, square, triangle, right_triangle, iso_triangle, equi_triangle, circle); các môn Lý/Hóa/Sinh/Anh/Văn/Sử/Địa bỏ shape, dùng "badge":"⚡" (emoji đặc trưng) + "sub":"gợi ý/công thức ngắn", color chọn (blue, emerald, rose, purple, amber), ô đích quan trọng nhất gắn "highlight":true; mỗi dòng trong mảng cond ngắn gọn dưới 38 ký tự, dùng "OR" để tách các điều kiện thay thế.\n'
        + '- QUY CHUẨN KHỐI CHỐT CHUẨN: Mỗi khi xuất khối chốt chuẩn (bắt đầu bằng 📋 ...), BẮT BUỘC bọc trọn khối đó trong cặp thẻ [MAU_CHUAN]...[/MAU_CHUAN] (dòng đầu là tiêu đề có biểu tượng 📋, các dòng dưới là nội dung chuẩn sạch đẹp).\n'
        + '- CHỐNG TỰ THOẠI: Nếu cần nhẩm lại trước khi nói, đặt trong [NHAP]...[/NHAP]. TUYỆT ĐỐI KHÔNG viết "À nhầm...", "Khoan đã..." ra màn hình.';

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
        + 'CHỈ xuất lời giải chuẩn từng ý (a, b...), đầy đủ căn cứ logic, KHÔNG chào hỏi, KHÔNG bình luận thừa.';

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

    runTurn: function (userText, needPlan, triggerCheckIn) {
      if (this.isBusy) return;
      this.isBusy = true;
      this.toggleInput(false);

      this.appendMessage('user', userText);
      var loadingEl = this.appendMessage('ai', '<span style="color:#64748b;">⏳ Gia sư đang phân tích đề bài...</span>');

      var wantFullSolution = /trọn bộ lời giải|xem lời giải đủ|giải hết giúp em|lời giải chi tiết/i.test(userText);
      var isExplainMore = !needPlan && !wantFullSolution && /giải thích kỹ hơn|giảng lại bước vừa rồi|giảng chậm và kỹ hơn/i.test(userText);
      var keepDoneState = Boolean(this.isProblemDone && isExplainMore);
      var sysPrompt = this.buildDeepSystemPrompt(needPlan, triggerCheckIn, wantFullSolution, isExplainMore);
      var payloadPrompt = '';

      if (!needPlan && this.currentPlan) {
        payloadPrompt += '[ĐƯỜNG RAY CHUẨN ĐÃ KIỂM CHỨNG — BẮT BUỘC BÁM SÁT 100%]:\n' + this.currentPlan + '\n\n';
      }
      if (this.history.length > 0) {
        var recent = this.history.slice(-4);
        payloadPrompt += '[LỊCH SỬ GẦN NHẤT]:\n';
        for (var i = 0; i < recent.length; i++) {
          payloadPrompt += (recent[i].role === 'user' ? 'Học sinh: ' : 'Gia sư: ') + recent[i].text + '\n';
        }
        payloadPrompt += '\n';
      }
      payloadPrompt += 'Yêu cầu hiện tại của học sinh: ' + userText;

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
              self.currentPlan = verifiedPlan;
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
      var uiState = 'STEP_CONTINUE';

      var planMatch = text.match(/[\[<]\s*KHO_GIAI_CHUAN\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*KHO_GIAI_CHUAN\s*[\]>]/i);
      if (planMatch) {
        solutionPlan = planMatch[1].trim();
        text = text.replace(planMatch[0], '');
      } else {
        var openPlanMatch = text.match(/[\[<]\s*KHO_GIAI_CHUAN\s*[\]>]/i);
        if (openPlanMatch) {
          var startIdx = openPlanMatch.index;
          var afterOpen = text.slice(startIdx + openPlanMatch[0].length);
          var cutMatch = afterOpen.match(/([\[<]\s*GT_KL\s*[\]>]|\n\s*(Chào em|Bước\s*1|Để bắt đầu))/i);
          if (cutMatch) {
            solutionPlan = afterOpen.slice(0, cutMatch.index).trim();
            text = text.slice(0, startIdx) + afterOpen.slice(cutMatch.index);
          } else {
            solutionPlan = afterOpen.trim();
            text = text.slice(0, startIdx);
          }
        }
      }

      var gtklMatch = text.match(/[\[<]\s*GT_KL\s*[\]>]([\s\S]*?)[\[<]\s*\/\s*GT_KL\s*[\]>]/i);
      if (gtklMatch) {
        gtkl = gtklMatch[1].trim();
        text = text.replace(gtklMatch[0], '');
      }

      text = text.replace(/[\[<]\s*NHAP\s*[\]>][\s\S]*?[\[<]\s*\/\s*NHAP\s*[\]>]/gi, '');

      var stateMatch = text.match(/[\[<]\s*UI_STATE\s*:\s*(STEP_CONTINUE|ALL_DONE|CHOOSE_PROBLEM|CHECK_IN)\s*[\]>]/i);
      if (stateMatch) {
        uiState = stateMatch[1].toUpperCase();
        text = text.replace(stateMatch[0], '');
      }

      text = text.replace(/[\[<]\s*\/?\s*(KHO_GIAI_CHUAN|GT_KL|NHAP|UI_STATE[^\]]*)\s*[\]>]/gi, '');

      return {
        cleanText: text.trim(),
        solutionPlan: solutionPlan,
        gtkl: gtkl,
        uiState: uiState
      };
    },

    attachActionBar: function (msgEl, uiState) {
      if (uiState === 'CHOOSE_PROBLEM') return;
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
        bar.innerHTML = extraBtn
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
        + '- Điểm chia đoạn PHẢI dùng {"id":"...","mid":["A","B"]} (trung điểm) hoặc {"id":"...","on":["A","B"],"t":ty_so} (t=AM/AB).\n'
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

      this.callAI(sys, prompt, [], 0.05, 'fast_json', { stream: false, maxOutputTokens: 1600 })
        .then(function (res) {
          var raw = (res && res.text) ? String(res.text) : '';
          var safeSvg = '';
          var mode = 'SVG';

          var gm = raw.match(/\[GEOM\]([\s\S]*?)\[\/GEOM\]/i);
          if (gm) {
            var jsonStr = gm[1].replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
            try {
              var spec = JSON.parse(jsonStr);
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

    // ========================================================================
    // 7. KẾT NỐI TRỰC TIẾP EDUAI.CALL V4.2 (KHÔNG RƠI TASKTYPE, TRẢ RÕ MODEL)
    // ========================================================================
    callAI: function (sysPrompt, userPrompt, images, temperature, taskType, extraOpts) {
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

      // Ưu tiên gọi thẳng window.EduAI.call trong core-ai.js để bảo toàn 100% taskType & model metadata
      if (window.EduAI && typeof window.EduAI.call === 'function') {
        return window.EduAI.call(userPrompt, sysPrompt, opts).then(function (res) {
          if (res && typeof res === 'object') {
            return {
              text: String(res.text || ''),
              model: String(res.model || ''),
              channel: String(res.channel || '')
            };
          }
          return { text: String(res || ''), model: '', channel: '' };
        });
      }

      // Fallback tương thích nếu mở ở trang chỉ có SnoteAIEngine
      if (window.SnoteAIEngine && typeof window.SnoteAIEngine.callHybridGateway === 'function') {
        return window.SnoteAIEngine.callHybridGateway(userPrompt, sysPrompt, opts).then(function (res) {
          if (res && typeof res === 'object') {
            return {
              text: String(res.text || res.reply || res.content || ''),
              model: String(res.model || ''),
              channel: String(res.channel || '')
            };
          }
          return { text: String(res || ''), model: '', channel: '' };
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
      var str = String(md || '');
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