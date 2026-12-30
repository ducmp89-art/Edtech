/* ============================================================================
 * EDUMASTER / S-NOTE — AI TUTOR ENGINE V2.5 (BLIND DEEP-REASONING SOLVER)
 * File: assets/ai-tutor.js
 * Tương thích: Safari iOS 12+, Android, PC | Trực tiếp EduAI.call V4.2 (SIN1)
 * Kiến trúc: Adaptive Multi-Subject + Blind Deep-Reasoning Rail + [UI_STATE]
 * ============================================================================ */
(function (window, document) {
  'use strict';

  var AiTutorEngine = {
    version: '3.3.0',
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
        + '#ait-overlay u { text-decoration: underline; text-underline-offset: 2px; font-weight: 700; }'
        + '@media (max-width: 860px) { .ait-body { flex-direction: column; } .ait-col-left { width: 100%; max-height: 36vh; border-right: none; border-bottom: 1px solid #e2e8f0; } .ait-col-right { width: 100%; flex: 1; } }'
        + '#ait-print-sheet { display: none !important; }'
        + '@media print {'
        + '  @page { size: A4 portrait; margin: 14mm 15mm; }'
        + '  body.ait-printing > *:not(#ait-print-sheet) { display: none !important; }'
        + '  body.ait-printing { background: #fff !important; margin: 0 !important; padding: 0 !important; }'
        + '  body.ait-printing #ait-print-sheet { display: block !important; font-family: "Times New Roman", Times, serif !important; font-size: 12.5pt !important; line-height: 1.45 !important; color: #000 !important; background: #fff !important; }'
        + '  #ait-print-sheet .ait-pr-head { display: table; width: 100%; border-bottom: 1.5px solid #000; padding-bottom: 6px; margin-bottom: 10px; }'
        + '  #ait-print-sheet .ait-pr-col { display: table-cell; width: 50%; vertical-align: top; text-align: center; font-size: 11pt; line-height: 1.35; }'
        + '  #ait-print-sheet .ait-pr-meta { margin: 0 0 12px 0; font-size: 11.5pt; border-bottom: 1px dashed #666; padding-bottom: 6px; }'
        + '  #ait-print-sheet h1, #ait-print-sheet h2, #ait-print-sheet h3 { font-size: 13pt; margin: 10px 0 6px; page-break-after: avoid; }'
        + '  #ait-print-sheet p { margin: 4px 0 6px; }'
        + '  #ait-print-sheet ul, #ait-print-sheet ol { margin: 4px 0 6px; padding-left: 20px; }'
        + '  #ait-print-sheet table { width: 100%; border-collapse: collapse; margin: 8px 0; page-break-inside: avoid; font-size: 11.5pt; }'
        + '  #ait-print-sheet th, #ait-print-sheet td { border: 1px solid #000; padding: 4px 6px; text-align: center; }'
        + '  #ait-print-sheet .ait-blank { border-bottom: 1px solid #000 !important; }'
        + '  #ait-print-sheet .ait-no-print, #ait-print-sheet button { display: none !important; }'
        + '}';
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
      var isPrimary = (!isNaN(gradeNum) && gradeNum >= 1 && gradeNum <= 5);
      var isTHPT = (!isNaN(gradeNum) && gradeNum >= 10);

      var pacing = isPrimary
        ? 'Cấp Tiểu học (Lớp ' + gradeNum + '): Giọng cực kỳ ấm áp, khen ngợi nhẹ nhàng, câu ngắn gọn, trực quan gần gũi với trẻ nhỏ. TUYỆT ĐỐI KHÔNG dùng kiến thức THCS (không đặt ẩn x, y lập phương trình đại số, không dùng số âm, không dùng ký hiệu suy ra ⇒ hay tương đương ⇔; phép nhân viết ×, phép chia viết :).'
        : (isTHPT
            ? 'Cấp THPT (Lớp ' + gradeNum + '): Dẫn dắt súc tích, tập trung vào ý tưởng cốt lõi và bẫy thi TNTHPT 2025+, bỏ qua các phép tính số học quá sơ đẳng.'
            : 'Cấp THCS / Nền tảng (Lớp ' + gradeRaw + '): Giọng gần gũi, chia bước vừa phải, nhấn mạnh bản chất và cách trình bày sạch đẹp.');

      if (/anh|english/.test(subj)) {
        return {
          group: 'ENGLISH',
          isPrimary: isPrimary,
          pacing: pacing,
          closingLabel: '📋 Đáp án & Công thức ghi nhớ',
          closingRule: 'Xuất "📋 Đáp án & Công thức ghi nhớ" gồm đáp án chuẩn, cấu trúc ngữ pháp/từ vựng cốt lõi và dịch nghĩa ngắn gọn.',
          solverRules: (isPrimary
            ? '- Bám sát từ vựng và mẫu câu giao tiếp cơ bản cấp Tiểu học (Global Success 1-5), không dùng mệnh đề phức của THCS/THPT.\n'
            : '- Kiểm tra chặt chẽ thì, sự hòa hợp chủ vị, loại từ, giới từ, cấu trúc câu và ngữ cảnh.\n')
            + '- Giải thích ngắn gọn tại sao chọn đáp án đó và loại các bẫy sai.'
        };
      }
      if (/văn|tiếng việt|sử|địa|gdcd|ktpl|pháp luật|đạo đức|tự nhiên và xã hội|tn&xh|tnxh/.test(subj) && !/khoa học tự nhiên|khtn/.test(subj)) {
        return {
          group: 'SOCIAL',
          isPrimary: isPrimary,
          pacing: pacing,
          closingLabel: isPrimary ? '📋 Đáp án & Gợi ý trình bày' : '📋 Dàn ý / Luận điểm chuẩn',
          closingRule: isPrimary
            ? 'Xuất "📋 Đáp án & Gợi ý trình bày" ngắn gọn, từ ngữ trong sáng vừa sức học sinh Tiểu học.'
            : 'Xuất "📋 Dàn ý / Luận điểm chuẩn" dạng gạch đầu dòng súc tích theo Rubric (KHÔNG viết văn mẫu dài để học sinh chép).',
          solverRules: '- Đảm bảo chính xác mốc thời gian, sự kiện, số liệu, khái niệm và kiến thức chuẩn SGK Kết nối tri thức đúng khối lớp.\n'
            + (isPrimary ? '- Với Tiếng Việt Tiểu học: kiểm tra đúng chính tả, từ loại (từ chỉ sự vật/hoạt động/đặc điểm hoặc danh/động/tính từ theo đúng lớp), câu kể/hỏi/cảm/khiến.' : '- Lập dàn ý/luận điểm mạch lạc, bám sát yêu cầu lệnh hỏi.')
        };
      }
      return {
        group: 'NATURAL',
        isPrimary: isPrimary,
        pacing: pacing,
        closingLabel: '📋 Mẫu trình bày chuẩn',
        closingRule: isPrimary
          ? 'Xuất "📋 Mẫu trình bày chuẩn" đúng chuẩn vở Toán Tiểu học: từng bước gồm Câu lời giải -> Phép tính (dùng dấu ×, :) -> Đáp số.'
          : 'Xuất "📋 Mẫu trình bày chuẩn" có ĐỦ mọi bước tính toán/chứng minh trung gian.',
        solverRules: (isPrimary
          ? '- QUY TẮC BẮT BUỘC TOÁN TIỂU HỌC (LỚP 1-5): TUYỆT ĐỐI KHÔNG đặt ẩn x, y lập phương trình đại số và KHÔNG dùng số âm. Giải bài toán có lời văn bằng phương pháp số học (rút về đơn vị, tỉ số, sơ đồ đoạn thẳng tổng-hiệu / tổng-tỉ / hiệu-tỉ). Viết rõ từng Câu lời giải, Phép tính (dùng × và :) kèm đơn vị trong ngoặc và dòng Đáp số.\n'
          : '- QUY TẮC SỐNG CÒN KHI TÌM ĐIỀU KIỆN / CHỨNG MINH: Tuyệt đối KHÔNG dùng tính chất ĐÃ CÓ SẴN của đối tượng làm điều kiện cần thêm mới (Ví dụ kinh điển: Hình thoi ĐÃ CÓ SẴN hai đường chéo vuông góc, nên để hình thoi là hình vuông PHẢI cần 1 góc vuông — tức 2 cạnh kề vuông góc — hoặc 2 đường chéo bằng nhau; tuyệt đối không viết "hình thoi cần 2 đường chéo vuông góc để thành hình vuông").\n'
            + '- Kiểm tra chặt chẽ ĐKXĐ, dấu tương đương, đơn vị SI, hệ số cân bằng phương trình.\n')
          + '- Loại bỏ mọi bước trung gian thừa không sử dụng đến ở bước sau.'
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
    syncDefaultUserGrade: function () {
      if (!this.currentContext) {
        this.currentContext = { subject: 'Toán học', grade: '8', lessonTitle: '' };
      }
      if (/S-Note|EduMaster|Hệ Thống|Admin Pro|Live Arena|\|/i.test(String(this.currentContext.lessonTitle || ''))) {
        this.currentContext.lessonTitle = '';
      }
      if (this._userGradeSynced) return;
      this._userGradeSynced = true;
      try {
        var rawU = window.localStorage ? localStorage.getItem('eduMasterLastUser') : '';
        if (rawU) {
          var u = JSON.parse(rawU);
          var gStr = String((u && (u.grade || u.class || u.className)) || '');
          var gm = gStr.match(/^(1[0-2]|[1-9])(?![0-9])/) || gStr.match(/(?:khối|lớp)?\s*(1[0-2]|[1-9])(?![0-9])/i);
          if (gm && gm[1]) {
            this.currentContext.grade = gm[1];
            if (parseInt(gm[1], 10) <= 5 && this.currentContext.subject === 'Ngữ văn') {
              this.currentContext.subject = 'Tiếng Việt';
            }
          }
        }
      } catch (e) {}
    },

    ensureCatalogLoaded: function (cb) {
      var done = typeof cb === 'function' ? cb : function () {};
      if (window.SNOTE_CATALOG && typeof window.SNOTE_CATALOG === 'object') {
        done();
        return;
      }
      if (this._catalogFailed) {
        done();
        return;
      }
      this._catalogCallbacks = this._catalogCallbacks || [];
      this._catalogCallbacks.push(done);
      if (this._catalogLoading) return;
      this._catalogLoading = true;
      var self = this;
      var settled = false;
      var finish = function (failed) {
        if (settled) return;
        settled = true;
        self._catalogLoading = false;
        if (failed) self._catalogFailed = true;
        var list = (self._catalogCallbacks || []).slice();
        self._catalogCallbacks = [];
        for (var i = 0; i < list.length; i++) {
          try { list[i](); } catch (e) {}
        }
      };
      var timer = setTimeout(function () { finish(false); }, 600);
      var sc = document.createElement('script');
      sc.src = 'data/snote_catalog.js';
      sc.async = true;
      sc.onload = function () { clearTimeout(timer); finish(false); };
      sc.onerror = function () { clearTimeout(timer); finish(true); };
      document.head.appendChild(sc);
    },

    openDeepTutor: function (opts) {
      this.init();
      this.mode = 'deep';
      opts = opts || {};
      this.syncDefaultUserGrade();
      if (opts.context) {
        this.currentContext = opts.context;
        if (/S-Note|EduMaster|Hệ Thống|Admin Pro|Live Arena|\|/i.test(String(this.currentContext.lessonTitle || ''))) {
          this.currentContext.lessonTitle = '';
        }
      }
      this.ensureCatalogLoaded();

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

      var hasActiveHomework = Boolean(this.currentPlan || this.currentImage);
      var isExamGen = this.isExamGenRequest(text);
      var switchedSubject = false;
      if (hasActiveHomework && !isExamGen && text.length >= 12 && !/^(em nghĩ|theo em|vì |do |nên |đáp án|kết quả|bước tiếp|giải thích|xem lời giải|trọn bộ)/i.test(text)) {
        var prevSubj = (this.currentContext && this.currentContext.subject) ? this.currentContext.subject : '';
        var probeSwitch = this.autoSwitchContextFromText(text);
        if (probeSwitch && probeSwitch.detectedSubjects && probeSwitch.detectedSubjects.length > 0 && prevSubj && probeSwitch.detectedSubjects[0] !== prevSubj) {
          switchedSubject = true;
        }
      }

      if (hasActiveHomework && (isExamGen || switchedSubject)) {
        this.startFreshProblemSoft(isExamGen ? 'advisor' : 'homework');
      } else if (this.isProblemDone && this.isLikelyNewProblem(text)) {
        this.startFreshProblemSoft('homework');
      } else if (this.isProblemDone && this.detectUserIntent(text, false, true) === 'advisor' && !/bài\s*\d|còn bài|bài nữa|bài tiếp|giải tiếp|bài khác|câu tiếp|tương tự|đổi số|giải thích kỹ|trọn bộ|lời giải/i.test(text)) {
        this.startFreshProblemSoft('advisor');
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

    isExamGenRequest: function (rawText) {
      var t = String(rawText || '').trim().toLowerCase();
      if (!t || t.length > 260) return false;
      var cleanT = t.replace(/(?:chủ|vấn|tiêu|chuyên|đầu|bồ)\s+đề/g, ' ');
      var examNoun = '(?:^|\\s)đề\\s*(?:thi|kiểm\\s*tra|minh\\s*họa|ôn|cương|khảo\\s*sát|(?:giữa|cuối|học)\\s*k[ìỳ]|(?:15|45|60|90)\\s*phút|thi\\s*thử|môn\\s+\\S+|(?:toán|văn|ngữ\\s*văn|tiếng\\s*việt|tiếng\\s*anh|anh|khtn|vật\\s*l[ýí]|l[ýí]|h[oó]a|sinh|sử|địa|tin|ktpl|gdcd)(?=$|[\\s,.;:!?()\\d])|(?:nữa|khác|mới|kèm)(?=$|[\\s,.;:!?()]))|ma\\s*trận\\s*đề';
      var hasVerbExam = new RegExp('(?:tạo|soạn|ra|cho|xin|lập|viết|thiết\\s*kế|sinh|thêm|gửi)[\\s\\S]{0,40}(?:' + examNoun + ')', 'i').test(cleanT);
      var startsWithExam = new RegExp('^(?:cho\\s*(?:em|mình|tôi)\\s*)?(?:thêm\\s*)?(?:\\d+\\s*)?(?:' + examNoun + ')', 'i').test(cleanT);
      return hasVerbExam || startsWithExam;
    },

    startFreshProblemSoft: function (targetMode) {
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
      if (targetMode === 'advisor') {
        this.chatIntent = 'advisor';
      }
      var imgBox = document.getElementById('ait-img-box');
      var gtkl = document.getElementById('ait-gtkl-box');
      var vis = document.getElementById('ait-visual-slot');
      var feed = document.getElementById('ait-chat-feed');
      if (imgBox) { imgBox.style.display = 'none'; imgBox.innerHTML = ''; }
      if (gtkl) {
        gtkl.innerHTML = (targetMode === 'advisor')
          ? '💬 Đang ở chế độ Cố vấn & Tạo đề ôn tập. Em có thể gửi ảnh hoặc nhập bài tập bất kỳ lúc nào.'
          : '⏳ Đang phân tích đề bài mới...';
      }
      if (vis) { vis.innerHTML = ''; }
      var sub = document.getElementById('ait-sub-title');
      if (sub) { sub.textContent = 'Đa môn • Tự thích ứng theo đề bài vừa gửi'; }
      if (feed) {
        var sep = document.createElement('div');
        sep.className = 'ait-session-divider';
        sep.innerHTML = (targetMode === 'advisor')
          ? '━━ ✨ Chuyển sang chế độ Cố vấn & Tạo đề mới ━━'
          : '━━ ✨ Bắt đầu phiên bài mới ━━';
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

      // Yêu cầu tạo đề thi / đề kiểm tra / đề cương luôn đi qua Cố vấn (đủ chuẩn CV 7991 & CV 3175)
      if (this.isExamGenRequest(t)) return 'advisor';

      // Đang ở chế độ Cố vấn (chưa vào bài tập Socratic) và hỏi đáp án/giải chi tiết cho đề vừa tạo
      if (this.chatIntent === 'advisor' && !this.currentPlan && /^(?:giải\s*chi\s*tiết|lời\s*giải\s*chi\s*tiết|cho\s*em\s*(?:xem\s*)?(?:đáp\s*án|lời\s*giải|hướng\s*dẫn\s*chấm)|đáp\s*án|hướng\s*dẫn\s*chấm|chấm\s*điểm)/i.test(lower)) {
        return 'advisor';
      }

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
      if (!lower) return { changed: false, detectedSubjects: [], grade: String((this.currentContext && this.currentContext.grade) || '') };

      this.syncDefaultUserGrade();
      var changed = false;

      // 1. Bắt khối lớp từ Lớp 1 đến Lớp 12 trước để định danh đúng "Tiếng Việt" (Cấp 1) vs "Ngữ văn" (Cấp 2-3)
      var gradeMatch = lower.match(/(?:lớp|khối)\s*(1[0-2]|[1-9])(?=$|[\s,.;:!?()'"-])/);
      if (!gradeMatch) {
        var lowerForGrade = lower.replace(/(?:tính|bài)\s+toán/g, '          ');
        var fullSubj = '(?:^|[\\s,.;:!?()\'"-])(?:khoa\\s*học\\s*tự\\s*nhiên|tự\\s*nhiên\\s*(?:và|&)\\s*xã\\s*hội|tn&xh|tnxh|khtn|khoa\\s*học|lịch\\s*sử\\s*(?:và|&)\\s*địa\\s*l[ýí]|lịch\\s*sử|địa\\s*l[ýí]|tiếng\\s*việt|ngữ\\s*văn|tiếng\\s*anh|anh\\s*văn|toán\\s*học|toán|vật\\s*l[ýí]|h[oó]a\\s*học|sinh\\s*học|tin\\s*học|kinh\\s*tế\\s*(?:và|&)?\\s*pháp\\s*luật|gdkt&pl|ktpl|giáo\\s*dục\\s*công\\s*dân|gdcd|đạo\\s*đức)';
        var shortPrefix = '(?:^|(?:^|[\\s,.;:!?()\'"-])(?:môn|đề(?:\\s*thi|\\s*kiểm\\s*tra|\\s*ôn(?:\\s*tập)?)?|thi|ôn(?:\\s*tập)?|học|giải|kiểm\\s*tra|bài\\s*tập|sgk|sách|viết|làm)\\s+)';
        var shortSubj = shortPrefix + '(?:văn|anh|l[ýí]|h[oó]a|sinh|sử|địa|tin)';
        var gradeTail = '\\s*(1[0-2]|[1-9])(?![\\d]|[.,/]\\d|\\s*(?:tiết|phút|giờ|tuần|tháng|tờ|trang|lần|cm|mm|dm|km|kg|%)(?=$|[\\s,.;:!?()\'"-]))(?=$|[\\s,.;:!?()\'"-])';
        gradeMatch = lowerForGrade.match(new RegExp('(?:' + fullSubj + '|' + shortSubj + ')' + gradeTail, 'i'));
      }
      if (gradeMatch && gradeMatch[1] && String(this.currentContext.grade) !== gradeMatch[1]) {
        this.currentContext.grade = gradeMatch[1];
        this.currentContext.lessonTitle = '';
        changed = true;
      } else if (/tốt\s*nghiệp\s*thpt|tnthpt/i.test(lower) && String(this.currentContext.grade) !== '12') {
        this.currentContext.grade = '12';
        this.currentContext.lessonTitle = '';
        changed = true;
      } else if (/(?:thi|ôn)\s*vào\s*(?:lớp\s*)?10|tuyển\s*sinh\s*(?:vào\s*)?lớp\s*10/i.test(lower) && String(this.currentContext.grade) !== '9') {
        this.currentContext.grade = '9';
        this.currentContext.lessonTitle = '';
        changed = true;
      }

      var gNum = parseInt(String(this.currentContext.grade || '8'), 10);
      var isPrim = (!isNaN(gNum) && gNum >= 1 && gNum <= 5);
      var litLabel = isPrim ? 'Tiếng Việt' : 'Ngữ văn';

      var endBound = '(?=$|[\\s,.;:!?()\'\\"-])';
      var subjRules = [
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:toán\\s*học|toán)' + endBound, 'i'), name: 'Toán học', isMath: true },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:ngữ\\s*văn|tiếng\\s*việt|(?:môn|đề|thi|ôn|viết|làm)\\s+văn)' + endBound, 'i'), name: litLabel },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:tiếng\\s*anh|anh\\s*văn|(?:môn|đề|thi|ôn)\\s+anh)' + endBound, 'i'), name: 'Tiếng Anh' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:khoa\\s*học\\s*tự\\s*nhiên|khtn)' + endBound, 'i'), name: 'KHTN' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:tự\\s*nhiên\\s*(?:và|&)\\s*xã\\s*hội|tn&xh|tnxh)' + endBound, 'i'), name: 'Tự nhiên và Xã hội' },
        { re: new RegExp('(?:môn\\s+|ôn\\s+|thi\\s+|đề\\s+)khoa\\s*học' + endBound, 'i'), name: isPrim ? 'Khoa học' : 'KHTN' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:vật\\s*l[ýí]|(?:môn|đề|thi|ôn)\\s+l[ýí])' + endBound, 'i'), name: 'Vật lí' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:hóa\\s*học|(?:môn|đề|thi|ôn)\\s+hóa)' + endBound, 'i'), name: 'Hóa học' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:sinh\\s*học|(?:môn|đề|thi|ôn)\\s+sinh)' + endBound, 'i'), name: 'Sinh học' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+)?lịch\\s*sử\\s*(?:và|&)\\s*địa\\s*l[ýí]' + endBound, 'i'), name: 'Lịch sử và Địa lí' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:lịch\\s*sử|(?:môn|đề|thi|ôn)\\s+sử)' + endBound, 'i'), name: 'Lịch sử' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:địa\\s*l[ýí]|(?:môn|đề|thi|ôn)\\s+địa)' + endBound, 'i'), name: 'Địa lí' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:tin\\s*học|(?:môn|đề|thi|ôn)\\s+tin)' + endBound, 'i'), name: 'Tin học' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:kinh\\s*tế\\s*(?:và|&)?\\s*pháp\\s*luật|gdkt&pl|ktpl)' + endBound, 'i'), name: 'KTPL' },
        { re: new RegExp('(?:môn\\s+|học\\s+|ôn\\s+|thi\\s+|đề\\s+|bài\\s+tập\\s+)?(?:gdcd|giáo\\s*dục\\s*công\\s*dân|đạo\\s*đức)' + endBound, 'i'), name: isPrim ? 'Đạo đức' : (gNum >= 10 ? 'KTPL' : 'GDCD') }
      ];

      var scanText = lower.replace(/tính\s+toán/g, '          ');
      var nonMathHits = [];
      var mathHit = null;

      for (var i = 0; i < subjRules.length; i++) {
        var m = subjRules[i].re.exec(scanText);
        if (!m) continue;
        if (subjRules[i].isMath) {
          var noBaiToan = scanText.replace(/bài\s+toán/g, '        ');
          var strongMath = subjRules[i].re.exec(noBaiToan);
          mathHit = {
            name: subjRules[i].name,
            index: strongMath ? strongMath.index : m.index,
            weakOnly: !strongMath
          };
        } else {
          nonMathHits.push({ name: subjRules[i].name, index: m.index });
        }
      }

      var detectedHits = nonMathHits.slice();
      if (mathHit && (!mathHit.weakOnly || nonMathHits.length === 0)) {
        detectedHits.push({ name: mathHit.name, index: mathHit.index });
      }
      detectedHits.sort(function (a, b) { return a.index - b.index; });

      var detectedSubjects = [];
      for (var d = 0; d < detectedHits.length; d++) {
        if (detectedSubjects.indexOf(detectedHits[d].name) === -1) {
          detectedSubjects.push(detectedHits[d].name);
        }
      }

      var pickedSubj = detectedSubjects.length > 0 ? detectedSubjects[0] : null;
      if (pickedSubj && this.currentContext.subject !== pickedSubj) {
        this.currentContext.subject = pickedSubj;
        this.currentContext.lessonTitle = '';
        changed = true;
      } else if (changed && (this.currentContext.subject === 'Ngữ văn' || this.currentContext.subject === 'Tiếng Việt') && this.currentContext.subject !== litLabel) {
        this.currentContext.subject = litLabel;
      }

      if (changed && window.console && console.info) {
        console.info('[AI-Tutor] 🔄 Tự động chuyển ngữ cảnh sang:', this.currentContext.subject, 'Lớp', this.currentContext.grade);
      }

      return {
        changed: changed,
        detectedSubjects: detectedSubjects,
        grade: String(this.currentContext.grade || '')
      };
    },

    getCurriculumAnchor: function (scopeHint) {
      this.syncDefaultUserGrade();
      var ctx = this.currentContext || {};
      var hintStr = String(scopeHint || '').toLowerCase();
      var wantHk1 = /(?:giữa|cuối|học)\s*k[ìỳ]\s*(?:1|i\b)(?!i)|\b(?:hk|gk|ck)\s*1\b|tập\s*1\b/i.test(hintStr);
      var wantHk2 = /(?:giữa|cuối|học)\s*k[ìỳ]\s*(?:2|ii\b)|\b(?:hk|gk|ck)\s*2\b|tập\s*2\b/i.test(hintStr);
      var reqSem = (wantHk1 && !wantHk2) ? 1 : ((wantHk2 && !wantHk1) ? 2 : 0);
      var grade = String(ctx.grade || '').replace(/[^\d]/g, '');
      var subj = String(ctx.subject || '').trim();
      var rawTitle = String(ctx.lessonTitle || '').trim();
      var isWebTitle = /S-Note|EduMaster|Hệ Thống|Admin Pro|Live Arena|\|/i.test(rawTitle);
      var cleanLesson = isWebTitle ? '' : rawTitle;

      var subjNorm = subj.toLowerCase();
      var codeRules = [
        { k: 'khoa học tự nhiên', c: 'khtn', cats: ['SCI'] },
        { k: 'khtn', c: 'khtn', cats: ['SCI'] },
        { k: 'tự nhiên và xã hội', c: 'khtn', cats: ['TNXH', 'SCI'] },
        { k: 'tn&xh', c: 'khtn', cats: ['TNXH', 'SCI'] },
        { k: 'khoa học', c: 'khtn', cats: ['SCI', 'SCIENCE'] },
        { k: 'tiếng việt', c: 'lit', cats: ['VIET', 'LIT'] },
        { k: 'ngữ văn', c: 'lit', cats: ['LIT', 'VIET'] },
        { k: 'văn', c: 'lit', cats: ['LIT', 'VIET'] },
        { k: 'tiếng anh', c: 'eng', cats: ['ENG'] },
        { k: 'anh', c: 'eng', cats: ['ENG'] },
        { k: 'toán', c: 'math', cats: ['MATH'] },
        { k: 'vật lí', c: 'phy', cats: ['PHY', 'SCI'] },
        { k: 'vật lý', c: 'phy', cats: ['PHY', 'SCI'] },
        { k: 'lí', c: 'phy', cats: ['PHY', 'SCI'] },
        { k: 'lý', c: 'phy', cats: ['PHY', 'SCI'] },
        { k: 'hóa', c: 'chem', cats: ['CHEM', 'SCI'] },
        { k: 'sinh', c: 'bio', cats: ['BIO', 'SCI'] },
        { k: 'lịch sử và địa', c: 'his', cats: ['HIST_GEO', 'HIST', 'GEO'] },
        { k: 'sử', c: 'his', cats: ['HIST', 'HIST_GEO'] },
        { k: 'địa', c: 'geo', cats: ['GEO', 'HIST_GEO'] },
        { k: 'tin', c: 'it', cats: ['IT'] },
        { k: 'kinh tế', c: 'civ', cats: ['ECO', 'CIV'] },
        { k: 'ktpl', c: 'civ', cats: ['ECO', 'CIV'] },
        { k: 'gdcd', c: 'civ', cats: ['CIV', 'ECO', 'ETHICS'] },
        { k: 'công dân', c: 'civ', cats: ['CIV', 'ECO', 'ETHICS'] },
        { k: 'đạo đức', c: 'civ', cats: ['ETHICS', 'CIV'] }
      ];
      var mappedCode = '';
      var candidateCats = [];
      for (var m = 0; m < codeRules.length; m++) {
        if (subjNorm.indexOf(codeRules[m].k) !== -1) {
          mappedCode = codeRules[m].c;
          candidateCats = codeRules[m].cats;
          break;
        }
      }

      var anchorLines = [];
      var db = window.MASTER_DB_GLOBAL;
      var isItemMatch = function (item) {
        if (!item) return false;
        var itemGrade = String(item.grade || '').replace(/[^\d]/g, '');
        var itemCode = String(item.subject || '').toLowerCase();
        var itemName = String(item.subjectName || '').toLowerCase();
        var gradeOk = !grade || !itemGrade || (itemGrade === grade);
        var subjOk = !subjNorm
          || (itemName && (itemName.indexOf(subjNorm) !== -1 || subjNorm.indexOf(itemName) !== -1))
          || (mappedCode && itemCode === mappedCode)
          || (itemCode && (itemCode === subjNorm || subjNorm.indexOf(itemCode) !== -1));
        return gradeOk && subjOk;
      };

      if (db && typeof db === 'object') {
        var curId = window.currentLessonId || '';
        if (curId && db[curId] && isItemMatch(db[curId])) {
          var curObj = db[curId];
          cleanLesson = curObj.title || cleanLesson;
          anchorLines.push('- Bài học đang mở: "' + cleanLesson + '"' + (curObj.chapter ? (' (Chương/Chủ đề: ' + curObj.chapter + ')') : ''));
        }
      }

      // Bộ đọc Mục lục đa hình 5 tầng cho SNOTE_CATALOG (Lớp 1 -> Lớp 12)
      var detectSemTag = function (txt, obj) {
        if (obj && (obj.hk === 1 || obj.sem === 1 || obj.hk === '1' || obj.sem === '1')) return 1;
        if (obj && (obj.hk === 2 || obj.sem === 2 || obj.hk === '2' || obj.sem === '2')) return 2;
        var s = String(txt || '');
        var has1 = /\bHK\s*1\b|học\s*k[ìỳ]\s*(?:1|I\b)(?!I)|tập\s*1\b|tuần\s*(?:1|01)\s*[-–→to]+\s*18\b/i.test(s);
        var has2 = /\bHK\s*2\b|học\s*k[ìỳ]\s*(?:2|II\b)|tập\s*2\b|tuần\s*19\s*[-–→to]+\s*35\b/i.test(s);
        if (has1 && !has2) return 1;
        if (has2 && !has1) return 2;
        return 0;
      };

      var cat = window.SNOTE_CATALOG;
      var gradeBucket = (cat && grade && cat[grade]) ? cat[grade] : null;
      var pickedCatKeys = [];
      if (gradeBucket) {
        for (var cIdx = 0; cIdx < candidateCats.length; cIdx++) {
          var ck = candidateCats[cIdx];
          if (Array.isArray(gradeBucket[ck])) {
            pickedCatKeys.push(ck);
            if (!(subjNorm.indexOf('lịch sử và địa') !== -1 && (ck === 'HIST' || ck === 'GEO'))) break;
          }
        }
      }

      if (pickedCatKeys.length > 0) {
        var groups = [];
        for (var pk = 0; pk < pickedCatKeys.length; pk++) {
          groups = groups.concat(gradeBucket[pickedCatKeys[pk]] || []);
        }
        var hk1Parts = [];
        var hk2Parts = [];
        var neutralParts = [];

        // Tầng 2: Mục lục gộp 1 chapter chứa nhiều lessons (như Ngữ văn 11, Ngữ văn 12)
        if (groups.length === 1 && groups[0] && Array.isArray(groups[0].lessons) && groups[0].lessons.length >= 4) {
          var rawLessons = groups[0].lessons;
          for (var rl = 0; rl < rawLessons.length; rl++) {
            var lTxt = String(rawLessons[rl] || '').replace(/⭐\s*/g, '').trim();
            if (!lTxt) continue;
            var lSem = detectSemTag(lTxt, null);
            if (lSem === 1) hk1Parts.push(lTxt);
            else if (lSem === 2) hk2Parts.push(lTxt);
            else neutralParts.push(lTxt);
          }
          if (hk1Parts.length === 0 && hk2Parts.length === 0 && neutralParts.length >= 4) {
            var lMid = Math.ceil(neutralParts.length / 2);
            hk1Parts = neutralParts.slice(0, lMid);
            hk2Parts = neutralParts.slice(lMid);
            neutralParts = [];
          }
        } else {
          // Tầng 0 & Tầng 1: Quét theo từng nhóm Chương/Chủ đề/Học kỳ
          for (var g = 0; g < groups.length; g++) {
            var grp = groups[g];
            if (!grp || !grp.chapter) continue;
            var chapStr = String(grp.chapter).replace(/⭐\s*/g, '').replace(/\s*\(Trọng điểm\)/gi, '').trim();
            var lessonNames = [];
            if (Array.isArray(grp.lessons)) {
              for (var l = 0; l < grp.lessons.length; l++) {
                var fullL = String(grp.lessons[l] || '').replace(/⭐\s*/g, '').trim();
                if (fullL && lessonNames.indexOf(fullL) === -1) lessonNames.push(fullL);
              }
            }
            var entryTxt = chapStr + (lessonNames.length ? (' [' + lessonNames.join('; ') + ']') : '');
            var gSem = detectSemTag(chapStr, grp);
            if (gSem === 1) hk1Parts.push(entryTxt);
            else if (gSem === 2) hk2Parts.push(entryTxt);
            else neutralParts.push({ chap: chapStr, text: entryTxt });
          }
        }

        if (hk1Parts.length > 0 && reqSem !== 2) {
          anchorLines.push('- PHẠM VI HỌC KÌ 1 (SGK KNTT): ' + hk1Parts.join(' || '));
        }
        if (hk2Parts.length > 0 && reqSem !== 1) {
          anchorLines.push('- PHẠM VI HỌC KÌ 2 (SGK KNTT' + (reqSem === 2 ? '' : ' - KHÔNG ĐƯA VÀO ĐỀ HK1') + '): ' + hk2Parts.join(' || '));
        }

        if (neutralParts.length > 0 && typeof neutralParts[0] === 'object') {
          // Tầng 3: Nhận diện cấu trúc chia theo Phân môn song song (KHTN 7, 9; GDKT&PL 10-12) -> KHÔNG cắt đôi cơ học
          var parallelRe = /^(?:phần\s*\d*\s*[:.-]?\s*)?(?:vật\s*l[ýí]|hóa\s*học|sinh\s*học|giáo\s*dục\s*kinh\s*tế|giáo\s*dục\s*pháp\s*luật|lịch\s*sử|địa\s*l[ýí])(?:\s+\d+)?(?:\s*[:.-]|$)/i;
          var isParallelSubdomain = neutralParts.length >= 2;
          for (var np = 0; np < neutralParts.length; np++) {
            if (!parallelRe.test(neutralParts[np].chap)) {
              isParallelSubdomain = false;
              break;
            }
          }
          var flatNeutral = [];
          for (var fn = 0; fn < neutralParts.length; fn++) flatNeutral.push(neutralParts[fn].text);

          if (isParallelSubdomain || flatNeutral.length < 2) {
            var semNote = reqSem === 1
              ? 'SGK KNTT - ĐANG RA ĐỀ HK1: chỉ lấy nửa đầu kiến thức mỗi phân môn'
              : (reqSem === 2
                  ? 'SGK KNTT - ĐANG RA ĐỀ HK2: ưu tiên nửa sau kiến thức mỗi phân môn'
                  : 'SGK KNTT - nếu ra đề HK1 chỉ lấy các bài nửa đầu mỗi phân môn');
            anchorLines.push('- MỤC LỤC THEO PHÂN MÔN / CHỦ ĐỀ (' + semNote + '): ' + flatNeutral.join(' || '));
          } else {
            // Tầng 4: Mảng Chương/Chủ đề/Chuyên đề tuần tự (>= 2 mục) -> lọc đúng Tập 1 (HK1) hoặc Tập 2 (HK2)
            var midIdx = Math.ceil(flatNeutral.length / 2);
            if (reqSem !== 2) {
              anchorLines.push('- NỬA ĐẦU NĂM / TẬP 1 - HỌC KÌ 1 (SGK KNTT): ' + flatNeutral.slice(0, midIdx).join(' || '));
            }
            if (reqSem !== 1) {
              anchorLines.push('- NỬA CUỐI NĂM / TẬP 2 - HỌC KÌ 2 (SGK KNTT' + (reqSem === 2 ? '' : ' - KHÔNG ĐƯA VÀO ĐỀ HK1') + '): ' + flatNeutral.slice(midIdx).join(' || '));
            }
          }
        } else if (neutralParts.length > 0) {
          anchorLines.push('- MỤC LỤC SGK KNTT: ' + neutralParts.join(' || '));
        }
      } else if (db && typeof db === 'object') {
        // Fallback cuối từ MASTER_DB_GLOBAL nếu trang chưa có SNOTE_CATALOG
        var matchedTitles = [];
        var keys = Object.keys(db);
        for (var i = 0; i < keys.length; i++) {
          var item = db[keys[i]];
          if (item && item.title && isItemMatch(item) && matchedTitles.indexOf(item.title) === -1) {
            matchedTitles.push(item.title);
            if (matchedTitles.length >= 12) break;
          }
        }
        if (matchedTitles.length > 0) {
          anchorLines.push('- Danh sách bài học thật trong SGK hiện tại: ' + matchedTitles.join(' | '));
        }
      }
      if (anchorLines.length > 0) {
        anchorLines.push('- RÀNG BUỘC RANH GIỚI GDPT 2018: Chỉ ra kiến thức và dạng bài thuộc phạm vi mục lục trên; cấm đưa nội dung hoặc dạng bài đã bãi bỏ khỏi SGK Kết nối tri thức 2018.');
        if (mappedCode === 'lit') {
          anchorLines.push('- CẤM TRÙNG VĂN BẢN SGK (CV 3175): Các tên tác phẩm/bài đọc ở mục lục trên là ngữ liệu trong SGK — khi ra đề Đọc hiểu/Viết tuyệt đối không lấy lại và không tự bịa đoạn văn rồi gán tên chúng.');
        }
      }

      return {
        grade: grade,
        subject: subj || 'học tập',
        lessonTitle: cleanLesson,
        anchorText: anchorLines.length > 0 ? ('\n=== DỮ LIỆU SGK THAM CHIẾU NỘI BỘ (TUYỆT ĐỐI KHÔNG IN DÒNG NÀY RA CÂU TRẢ LỜI) ===\n' + anchorLines.join('\n') + '\n=== HẾT DỮ LIỆU THAM CHIẾU ===') : ''
      };
    },

    // Lọc lịch sử theo khóa kép Khối + Môn để chống rò rỉ ngữ cảnh chéo môn/chéo lớp
    getScopedHistory: function (limit) {
      var ctx = this.currentContext || {};
      var curKey = String(ctx.grade || '').replace(/[^\d]/g, '') + '|' + String(ctx.subject || '').trim().toLowerCase();
      var scoped = [];
      var maxItems = limit || 8;
      if (!this.history || !this.history.length) return scoped;
      for (var i = 0; i < this.history.length; i++) {
        var h = this.history[i];
        if (!h) continue;
        if (h.scopeKey && h.scopeKey === curKey) {
          scoped.push(h);
        }
      }
      return scoped.length > maxItems ? scoped.slice(-maxItems) : scoped;
    },
    generateRandomKeyBlueprint: function (count) {
      var n = Math.max(4, Number(count) || 16);
      var letters = ['A', 'B', 'C', 'D'];
      var cyclicStr = 'ABCD|BCDA|CDAB|DABC|DCBA|CBAD|BADC|ADCB';
      var bestArr = null;
      var bestScore = 9999;

      for (var attempt = 0; attempt < 30; attempt++) {
        var pool = [];
        var i;
        for (i = 0; i < n; i++) {
          pool.push(letters[i % 4]);
        }
        // Fisher-Yates shuffle
        for (i = pool.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = pool[i];
          pool[i] = pool[j];
          pool[j] = tmp;
        }
        // Cham diem phat: trung 3 cau lien tiep hoac tuan hoan chu ky 4
        var penalty = 0;
        for (i = 2; i < pool.length; i++) {
          if (pool[i] === pool[i - 1] && pool[i] === pool[i - 2]) penalty += 10;
        }
        for (i = 3; i < pool.length; i++) {
          var quad = pool[i - 3] + pool[i - 2] + pool[i - 1] + pool[i];
          if (cyclicStr.indexOf(quad) !== -1) penalty += 5;
        }
        if (penalty < bestScore) {
          bestScore = penalty;
          bestArr = pool;
          if (penalty === 0) break;
        }
      }

      var chunks = [];
      for (var k = 0; k < bestArr.length; k += 5) {
        var endIdx = Math.min(k + 5, bestArr.length);
        chunks.push((k + 1) + '-' + endIdx + ': ' + bestArr.slice(k, endIdx).join(','));
      }
      return chunks.join(' | ');
    },

   buildAdvisorSystemPrompt: function (modeOpts) {
      var opts = (modeOpts && typeof modeOpts === 'object') ? modeOpts : {};
      var reqHint = String(opts.userQuery || '');
      var curCtx0 = this.currentContext || {};
      var curScopeKey = String(curCtx0.grade || '').replace(/[^\d]/g, '') + '|' + String(curCtx0.subject || '').trim().toLowerCase();
      var hasExplicitSpec = /tốt\s*nghiệp|tnthpt|tntpt|thptqg|qđ\s*764|qd\s*764|vào\s*(?:lớp\s*)?10|tuyển\s*sinh|giữa\s*(?:học\s*)?k[ìỳ]|cuối\s*(?:học\s*)?k[ìỳ]|học\s*k[ìỳ]\s*[12]|(?:hk|gk|ck)\s*[12]|15\s*phút|45\s*phút/i.test(reqHint);
      if (opts.phase === 'exam_only' && reqHint && !opts.isRetry && !opts.preserveExamScope) {
        this._lastExamUserQuery = reqHint;
        this._lastExamScopeKey = curScopeKey;
      } else if (
        (opts.phase === 'continue' || opts.phase === 'exam_solution' || (opts.phase === 'exam_only' && opts.preserveExamScope))
        && this._lastExamUserQuery
        && (!this._lastExamScopeKey || this._lastExamScopeKey === curScopeKey)
        && !hasExplicitSpec
      ) {
        reqHint = this._lastExamUserQuery;
      } else if (opts.phase !== 'exam_solution' && opts.phase !== 'continue' && !opts.isRetry && !opts.preserveExamScope) {
        this._lastExamUserQuery = '';
        this._lastExamScopeKey = '';
      }

      var info = this.getCurriculumAnchor(reqHint);
      var gNum = parseInt(String(info.grade || ''), 10);
      var isPrimary = (!isNaN(gNum) && gNum >= 1 && gNum <= 5);
      var gradeStr = info.grade ? ('lớp ' + info.grade) : 'phổ thông';

      var subjLow = String(info.subject || '').toLowerCase();
      var isLit = /ngữ\s*văn|tiếng\s*việt|(?:^|\s)văn(?:$|\s)/.test(subjLow);
      var isEng = /tiếng\s*anh|english|(?:^|\s)anh(?:$|\s)/.test(subjLow);
      var isNatural = !isLit && !isEng && /toán|vật\s*l|hóa|sinh|khtn|khoa\s*học|tin\s*học/.test(subjLow);

      var reqLow = reqHint.toLowerCase();
      var isGradTHPT = (!isNaN(gNum) && gNum >= 10 && /tốt\s*nghiệp|tnthpt|tntpt|thptqg|qđ\s*764|qd\s*764|minh\s*họa\s*(?:thpt|2025|bộ)|cấu\s*trúc\s*(?:thi\s*)?(?:tn|thpt|2025)/i.test(reqLow));
      var isEntrance10 = (gNum === 9 && /(?:thi|ôn)\s*vào\s*(?:lớp\s*)?10|tuyển\s*sinh\s*(?:vào\s*)?lớp\s*10/i.test(reqLow));

      // 1. Khung khảo thí khớp duy nhất 1 Cấp học + Môn học
      var examSpec = '';
      if (isPrimary) {
        if (isLit) {
          examSpec = 'Tiểu học (TT 27, 35-40p, 10,0đ): Phần A. Đọc (ngữ liệu ngoài SGK 80-160 chữ + LTVC đúng ' + gradeStr + ': 5-6đ) + Phần B. Viết (4-5đ).';
        } else if (isEng) {
          examSpec = 'Tiếng Anh Tiểu học (TT 27, 35-40p, 10,0đ): Tự đủ trên văn bản (Vocab/Phonetics, Grammar, Reading ngắn, Writing câu), không Listening mồ côi.';
        } else {
          examSpec = 'Tiểu học (TT 27, 35-40p, 10,0đ; 40% Biết - 40% Kết nối - 20% Vận dụng): 4-5đ TN + 5-6đ TL. Toán CẤM ẩn x, y / số âm; dùng dấu ×, :; bài lời văn ghi đủ Câu lời giải -> Phép tính -> Đáp số.';
        }
     } else if (isGradTHPT) {
        if (isLit) {
          examSpec = 'TNTHPT 2025+ (QĐ 764, 120p — 100% TỰ LUẬN, CẤM trắc nghiệm A/B/C/D, 10,0đ): Phần I. Đọc hiểu (4,0đ — đúng 5 câu tự luận: 0,5 – 0,5 – 1,0 – 1,0 – 1,0; ngữ liệu NGOÀI SGK có Nhan đề + Tác giả/Nguồn rõ ràng) + Phần II. Viết (6,0đ: Câu 1 đoạn 200 chữ 2,0đ + Câu 2 bài 600 chữ 4,0đ; ưu tiên Đoạn NLVH 200 chữ bám ngữ liệu Đọc hiểu + Bài NLXH 600 chữ; CẤM hỏi trùng đơn vị kiến thức giữa Đọc hiểu và Viết, CẤM tự bịa nhan đề ở Phần II khác với Phần I).';
        } else if (isEng) {
          examSpec = 'TNTHPT 2025+ (QĐ 764, 50p — 40 NLC × 0,25đ = 10,0đ, đánh số 1..40, mỗi phần 1 chủ đề riêng): (1) Đọc điền Thông báo/Quảng cáo (1–6: in trọn văn bản có (1)___..(6)___); (2) Đọc điền Tờ rơi/Hướng dẫn (7–12: in trọn văn bản có (7)___..(12)___); (3) Sắp xếp hội thoại/thư/đoạn (13–17); (4) Đọc điền mệnh đề/câu (18–22: đoạn 7–9 câu, nhiễu hợp lý); (5) Đọc hiểu — Bài 1 (23–30: gồm OPPOSITE, Paraphrase, định vị đoạn); Bài 2 (31–40: gồm chèn câu [I][II][III][IV], Paraphrase, best summarises). Đảm bảo mỗi câu chỉ có 1 đáp án đúng duy nhất và đại từ quy chiếu là đại từ thật.';
        } else if (isNatural) {
          examSpec = 'TNTHPT 2025+ (QĐ 764, 100% TN = 10,0đ, KHÔNG Tự luận): Toán 90p = 12 NLC (3,0đ) + 4 Đ/S (4,0đ) + 6 TLN (3,0đ: 0,5đ/câu); Lý/Hóa/Sinh 50p = 18 NLC (4,5đ) + 4 Đ/S (4,0đ) + 6 TLN (1,5đ: 0,25đ/câu); Tin 50p = 24 NLC (6,0đ) + 4 Đ/S (4,0đ). Nếu HS không giới hạn HK1/HK2 thì phủ đủ chương trình cả năm lớp 12 và đảm bảo độ phân hóa Phần III. Đúng/Sai chấm lũy tiến theo SỐ Ý ĐÚNG/câu (1 ý: 0,1đ; 2 ý: 0,25đ; 3 ý: 0,5đ; 4 ý: 1,0đ — CẤM chia cứng theo nhãn a/b/c/d).';
        } else {
          examSpec = 'TNTHPT 2025+ (QĐ 764, 50p, 100% TN = 10,0đ, KHÔNG Tự luận): Sử/GDKTPL = 24 NLC (6,0đ) + 4 Đ/S tư liệu (4,0đ); Địa = 18 NLC (4,5đ) + 4 Đ/S (4,0đ) + 6 TLN (1,5đ). Đúng/Sai chấm lũy tiến theo SỐ Ý ĐÚNG/câu (0,1 / 0,25 / 0,5 / 1,0đ — CẤM chia theo nhãn a/b/c/d).';
        }
      } else if (isEntrance10) {
        if (isLit) {
          examSpec = 'Tuyển sinh vào 10 (CV 3175, 120p Tự luận, 10,0đ): Phần I. Đọc hiểu (4,0đ, NGOÀI SGK) + Phần II. Viết (6,0đ: Đoạn 2,0đ + Bài 4,0đ, NGOÀI SGK).';
        } else if (isEng) {
          examSpec = 'Tuyển sinh vào 10 Tiếng Anh (60p, 10,0đ): Tự đủ trên văn bản (Phonetics & Language - Reading - Writing), đánh số liên tục 1..N.';
        } else {
          examSpec = 'Tuyển sinh vào 10 (90-120p, 10,0đ): Trọng tâm Lớp 9, tổng khớp đúng 10,0đ.';
        }
      } else {
        if (isLit) {
          examSpec = 'Định kỳ Ngữ văn (CV 3175, 90p Tự luận, 10,0đ): Phần I. Đọc hiểu (4,0đ — ngữ liệu NGOÀI SGK 160-260 chữ đúng thể loại mục lục, tích hợp TV gắn từ có thật trong ngữ liệu, KHÔNG tách mục TV riêng) + Phần II. Viết (6,0đ: Đoạn 2,0đ + Bài 4,0đ đúng kiểu bài học kì, ngữ liệu văn học NGOÀI SGK).';
        } else if (isEng) {
          examSpec = 'Định kỳ Tiếng Anh (45-60p, 10,0đ): Tự đủ trên văn bản (Phonetics 1,0đ + Vocab & Grammar 3,0đ + Reading 3,0đ + Writing 3,0đ; đồng điểm trong phần, tổng 10,0đ). Không Listening mồ côi; đánh số liên tục 1..N.';
        } else if (isNatural) {
          examSpec = 'Định kỳ CV 7991 (60-90p, 10,0đ; 40% Biết - 30% Hiểu - 30% Vận dụng): PHẦN I. TN 7,0đ (12 NLC 3,0đ + 2 Đ/S 2,0đ + 4 TLN 2,0đ); PHẦN II. Tự luận 3,0đ (đề 15p/45p rút gọn câu nhưng giữ tỷ lệ & tổng 10,0đ).';
        } else {
          examSpec = 'Định kỳ CV 7991 (45-60p, 10,0đ): 70% TN (3,0đ NLC + 4,0đ Đ/S tư liệu hoặc 2,0đ Đ/S + 2,0đ TLN) + 30% Tự luận (3,0đ). Tổng đúng 10,0đ.';
        }
      }

      // 2. Quy tắc theo Pha — tinh gọn, không trùng lặp giữa nhóm môn và quy tắc chung
      var phaseRule = '';
      if (opts.phase === 'exam_only') {
        var subjQa = '';
        if (isLit) {
          subjQa = '   - Đặc thù Văn (CV 3175): Chọn đúng thể loại có trong mục lục (cấm chính sử gọi là truyện lịch sử); ngữ liệu tự biên soạn ghi rõ "(Ngữ liệu biên soạn theo thể loại ...)", cấm bịa tên tác giả/NXB thật. Từ Tiếng Việt cần hỏi phải cài nguyên văn và khớp 100% định dạng **đậm**/*nghiêng*/<u>gạch chân</u> trong ngữ liệu.';
        } else if (isEng) {
          subjQa = '   - Đặc thù Tiếng Anh: Mở đầu mỗi câu trên 1 dòng riêng bằng số đậm **1.**, **2.**, ... (CẤM list số trần "1. "). Bọc <u>...</u> cho mọi vị trí gạch chân; cấm trùng đáp án A/B/C/D, sai chính tả hay in "(Note: ...)".'
            + (isGradTHPT ? '' : ' Nếu có Phonetics, nháp IPA đủ 4 từ để chỉ 1 từ khác; nếu có Tìm lỗi sai, gạch chân trọn cụm sai.');
        } else if (isNatural) {
          subjQa = '   - Đặc thù Toán/KHTN: Chỉ ra dạng thuộc mục lục GDPT 2018 (cấm kiến thức bãi bỏ như hàm trùng phương Toán 12); rà nhất quán tên điểm/tập xác định/khả giải. Bảng biến thiên hoặc bảng số liệu dùng bảng Markdown gọn, mỗi ô 1 biểu thức $...$ sạch (CẤM thẻ HTML <br>/<div> trong bảng).';
        } else {
          subjQa = '   - Đặc thù KHXH: Chốt chuẩn niên đại, sự kiện, số liệu; nếu là bảng số liệu/tình huống mô phỏng phải ghi rõ là tình huống giả định, cấm bịa nguồn tư liệu thật.';
        }

        var keyBlueprintLine = '';
        if (!isLit) {
          var keyCount = isEng ? 40 : (isGradTHPT ? 24 : 16);
          keyBlueprintLine = '\n   - Khóa đáp án NLC ngẫu nhiên (CHỈ dùng nội bộ để xếp nội dung đúng vào đúng chữ cái từ câu 1 đến hết NLC, CẤM xoay vòng A-B-C-D và TUYỆT ĐỐI KHÔNG in chữ cái đáp án ngay sau số câu như "23. A. What..." hay "Câu 5. B."): ' + this.generateRandomKeyBlueprint(keyCount) + '.';
        }

        phaseRule = '\n5. PHA 1 — NHÁP NGẮN TRONG [NHAP]...[/NHAP] & CHỈ XUẤT ĐỀ THI:\n'
          + '   - Đầu bài mở [NHAP]...[/NHAP] tối đa 8 gạch đầu dòng (<180 từ) để chốt ma trận 10,0đ, bẫy chính và lắp ngược đáp án đảm bảo CHỈ DUY NHẤT 1 phương án đúng (không viết nháp từng câu 1..N; đóng [/NHAP] trước khi in đề).\n'
          + subjQa
          + keyBlueprintLine + '\n'
          + '   - Cấu trúc & Đề Tự Đủ: Sinh đủ từng số câu theo khoảng khai báo (cấm hụt câu hay dính ô trống 6____7); mọi câu NLC (kể cả câu sắp xếp có tiểu mục a/b/c/d) BẮT BUỘC đủ 4 phương án A. B. C. D. CẤM tham chiếu hình vẽ/đồ thị/biểu đồ/lược đồ/Atlat/audio không có trong chat (mọi dữ kiện tự đủ bằng biểu thức, lời mô tả, bảng Markdown hoặc Tapescript).\n'
          + '   - Trả lời ngắn (nếu có): Có DUY NHẤT 1 đáp số (cấm nhiều nghiệm trừ khi hỏi tổng/tích/GTLN/GTNN); đáp số là số nguyên hoặc thập phân tối đa 4 ký tự tính cả dấu âm, dấu phẩy (VD: 14, -2,5, 0,47 — CẤM để phân số có dấu /). Nếu kết quả là phân số không chia hết hoặc số vô tỉ, BẮT BUỘC ghi sẵn "(làm tròn kết quả đến hàng phần mười/phần trăm)" ngay trong đề.\n'
          + '   - Trình bày: Mỗi câu 1 dòng riêng mở đầu đậm (**Câu 1.** / **Bài 1.** hoặc **1.** với Ngoại ngữ — CẤM list số trần "1. "). CHỈ xuất trọn vẹn ĐỀ THI, không kèm đáp án/lời giải và CẤM tự gõ dòng giả nút "[Xem đáp án...]". Cuối đề chỉ mời 1 câu ngắn để HS tự làm.';
      } else if (opts.phase === 'exam_solution') {
        phaseRule = '\n5. PHA 2 — GIẢI ĐỀ & HƯỚNG DẪN CHẤM CHUẨN KHẢO THÍ:\n'
          + '   - Đầu bài mở [NHAP]...[/NHAP] súc tích kiểm đếm đủ 100% câu 1..N và khớp tổng 10,0đ (Đúng/Sai luôn ghi thang lũy tiến theo SỐ Ý ĐÚNG: 0,1 / 0,25 / 0,5 / 1,0đ; KHÔNG chép lại đề trong [NHAP]). Đóng [/NHAP] rồi xuất bài chữa sạch, xưng thầy chữa trực tiếp cho em tự chấm (CẤM tự khen "đề của em rất chất lượng" — hãy dẫn tự nhiên như "Dưới đây là đáp án cho đề thầy vừa ra ở trên"; CẤM lộ tự đính chính hay giọng soạn giáo án).\n'
          + '   - Giải trước – Chốt sau: CẤM in Bảng đáp án ở đầu bài. Chữa lần lượt 1..N, mở đầu mỗi câu bằng nhãn đậm (**Câu 1.** hoặc **1.** với Ngoại ngữ — CẤM list số trần "1. " làm reset số thứ tự); đối chiếu NGUYÊN VĂN từng hệ số/ký hiệu/dữ kiện của đề gốc (cấm phán theo quán tính lệch đề), nêu chứng cứ hoặc phép tính cốt lõi TRƯỚC rồi mới chốt đáp án; xong toàn bộ 1..N mới in **BẢNG ĐÁP ÁN TỔNG HỢP** ở cuối bài.\n'
          + '   - Tính tường minh & Phản biện đề gốc: Tự giải độc lập; mọi phép tính toán/thống kê PHẢI thay số tường minh và giữ phân số/căn chính xác đến bước cuối rồi mới làm tròn (CẤM nhảy cóc). Với Ngữ văn, khi giải thích thể thơ tự do chỉ nêu "số tiếng các dòng thơ không đều nhau", CẤM tự đếm con số cụ thể từng dòng dễ sai. Với Tiếng Anh, CẤM bọc công thức ngữ pháp vào `$...$` (chỉ dùng in đậm hoặc `` `...` ``). Tự luận trình bày đủ bước + biểu điểm. Nếu phát hiện đề gốc sai/thiếu dữ kiện/2 đáp án đúng, CẤM bịa dữ kiện mà ghi rõ "⚠️ Lưu ý đề gốc:" chỉ đích danh lỗi.';
      } else if (opts.phase === 'continue') {
        phaseRule = '\n5. VIẾT TIẾP: Nối liền mạch từ đúng chỗ bị dừng (khép LaTeX/định dạng nếu đứt ngang), bám mục 4. CẤM chào lại, CẤM viết lại từ đầu/lặp phần cũ; giữ quy cách mở đầu câu đậm **Câu N.** hoặc **N.** (CẤM list số trần "1. ").';
      }

      return 'Bạn là Gia sư & Cố vấn Khảo thí EduMaster (học sinh ' + gradeStr + ', môn ' + info.subject + ').'
        + info.anchorText + '\n'
        + 'QUY TẮC:\n'
        + '1. Trả lời trực tiếp, ấm áp; nhất quán xưng "thầy – em", không hỏi vặn ngược lại. Nháp kiểm chứng đặt trong [NHAP]...[/NHAP] ở đầu.\n'
        + '2. Bám chặt DỮ LIỆU SGK THAM CHIẾU NỘI BỘ (không in lại tiêu đề tham chiếu), đúng cấp học/học kì, cấm kiến thức/tác phẩm SGK cũ 2006. Tâm sự/đời sống trả lời tự nhiên.\n'
        + '3. Tiếng Việt chuẩn (chỉ dùng ngoại ngữ khi đúng môn ngoại ngữ), cấm ký tự CJK; công thức bọc $...$ hoặc $$...$$; cấm bịa nguồn trích dẫn nguyên văn.\n'
        + '4. ' + examSpec
        + phaseRule;
    },

    runAdvisorTurn: function (promptText, displayText, advExtraOpts) {
      var self = this;
      if (!window.SNOTE_CATALOG && !this._catalogFailed && !(advExtraOpts && advExtraOpts._catReady)) {
        this.isBusy = true;
        this.toggleInput(false);
        this.ensureCatalogLoaded(function () {
          self.isBusy = false;
          var nextOpts = {};
          if (advExtraOpts && typeof advExtraOpts === 'object') {
            var ks = Object.keys(advExtraOpts);
            for (var ki = 0; ki < ks.length; ki++) nextOpts[ks[ki]] = advExtraOpts[ks[ki]];
          }
          nextOpts._catReady = true;
          self.runAdvisorTurn(promptText, displayText, nextOpts);
        });
        return;
      }

      this.isBusy = true;
      this.toggleInput(false);
      this.chatIntent = 'advisor';

      var shownMsg = String(displayText || promptText || '').trim();
      var actualPrompt = String(promptText || '').trim();
      var switchRes = this.autoSwitchContextFromText(shownMsg) || { detectedSubjects: [], grade: '' };
      var advOpts = (advExtraOpts && typeof advExtraOpts === 'object') ? advExtraOpts : {};

      this.appendMessage('user', shownMsg);

      // Cổng khóa cứng Từng Môn 1: Khi xin đề/bài tập cho >= 2 môn -> hiện nút chọn 1 chạm
      var isMultiExamReq = /(?:tạo|soạn|ra|cho|xin|viết|làm)[\s\S]{0,45}(?:đề\s*thi|đề\s*kiểm\s*tra|đề\s*minh\s*họa|đề\s*ôn|bài\s*tập|đề(?=$|[\s,.;:!?]))|(?:^|\s)\d+\s*đề(?=$|[\s,.;:!?])/i.test(shownMsg);
      if (switchRes.detectedSubjects && switchRes.detectedSubjects.length >= 2 && isMultiExamReq) {
        var selfGate = this;
        var gradeClean = String((this.currentContext && this.currentContext.grade) || switchRes.grade || '').replace(/[^\d]/g, '');
        var gradeTag = gradeClean ? (' Lớp ' + gradeClean) : '';
        var scopeMatch = shownMsg.match(/(giữa\s*(?:học\s*)?k[ìỳ]\s*[12]|cuối\s*(?:học\s*)?k[ìỳ]\s*[12]|học\s*k[ìỳ]\s*[12]|15\s*phút|35\s*phút|45\s*phút|60\s*phút|90\s*phút|vào\s*10|tốt\s*nghiệp\s*thpt)/i);
        var scopeTxt = scopeMatch ? (' ' + scopeMatch[1]) : '';

        var gateEl = this.appendMessage(
          'ai',
          'Để mỗi đề bám sát <b>SGK Kết nối tri thức</b> và đủ chuẩn cấu trúc (không bị viết tắt hay lẫn kiến thức giữa các môn), thầy sẽ biên soạn <b>từng môn một</b>. Em chọn môn muốn tạo đề trước nhé:'
        );

        var gateBar = document.createElement('div');
        gateBar.style.cssText = 'display:flex;flex-wrap:wrap;margin-top:10px;';
        for (var sIdx = 0; sIdx < switchRes.detectedSubjects.length; sIdx++) {
          (function (sName) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.innerText = '📝 Tạo đề ' + sName + gradeTag;
            btn.style.cssText = 'margin:4px 8px 4px 0;padding:7px 12px;border-radius:999px;border:1px solid #3b82f6;background:#eff6ff;color:#1d4ed8;font-size:12px;font-weight:700;cursor:pointer;';
            btn.onclick = function () {
              if (selfGate.isBusy) return;
              if (!selfGate.currentContext) selfGate.currentContext = { subject: sName, grade: gradeClean || '8', lessonTitle: '' };
              selfGate.currentContext.subject = sName;
              selfGate.currentContext.lessonTitle = '';
              var btnDisplay = '📝 Tạo cho em 1 đề kiểm tra' + scopeTxt + ' môn ' + sName + gradeTag;
              var btnPrompt = 'Hãy biên soạn trọn vẹn, đầy đủ 100% (đủ câu hỏi, đủ ngữ liệu, không viết tắt) 1 đề kiểm tra' + scopeTxt + ' chuẩn cấu trúc cho môn ' + sName + gradeTag + ', bám sát DỮ LIỆU SGK THAM CHIẾU NỘI BỘ.';
              selfGate.runAdvisorTurn(btnPrompt, btnDisplay, { _catReady: true });
            };
            gateBar.appendChild(btn);
          })(switchRes.detectedSubjects[sIdx]);
        }
        gateEl.appendChild(gateBar);

        this.isBusy = false;
        this.toggleInput(true);
        return;
      }

      var isContinueTurn = (advOpts.phase === 'continue');
      var isSolutionReq = (advOpts.phase === 'exam_solution') || (!this.isExamGenRequest(shownMsg) && /^(?:giải\s*(?:thật\s*)?chi\s*tiết|lời\s*giải\s*chi\s*tiết|cho\s*em\s*(?:xem\s*)?(?:đáp\s*án|lời\s*giải|hướng\s*dẫn\s*chấm)|xem\s*đáp\s*án|đáp\s*án|hướng\s*dẫn\s*chấm)/i.test(shownMsg));
      var isExamOnlyTurn = !isContinueTurn && !isSolutionReq && ((advOpts.phase === 'exam_only') || this.isExamGenRequest(shownMsg));
      var phaseName = isContinueTurn ? 'continue' : (isExamOnlyTurn ? 'exam_only' : (isSolutionReq ? 'exam_solution' : 'general'));

      if (isExamOnlyTurn) {
        if (!advOpts.isRetry && !advOpts.preserveExamScope) {
          this._lastExamUserQuery = shownMsg;
          var scCtx = this.currentContext || {};
          this._lastExamScopeKey = String(scCtx.grade || '').replace(/[^\d]/g, '') + '|' + String(scCtx.subject || '').trim().toLowerCase();
        }
        actualPrompt = actualPrompt.replace(/(?:có\s*|kèm\s*(?:theo\s*)?|và\s*)(?:lời\s*giải|đáp\s*án|hướng\s*dẫn\s*chấm)(?:\s*chi\s*tiết)?/gi, '').trim()
          + '\n(Lưu ý hệ thống: Lượt này CHỈ xuất trọn vẹn 100% ĐỀ THI đúng phạm vi học kì/cấp học, KHÔNG xuất đáp án/lời giải.)';
      }

      var loadingEl = this.appendMessage(
        'ai',
        isExamOnlyTurn
          ? '<span style="color:#64748b;">📝 Gia sư đang biên soạn & kiểm chứng đề thi chuẩn cấu trúc cấp học (có thể mất 15–35 giây với đề dài)...</span>'
          : (isSolutionReq
              ? '<span style="color:#64748b;">🛡️ Gia sư đang kiểm chứng sâu & lập đáp án chuẩn (có thể mất 15–40 giây với đề dài)...</span>'
              : '<span style="color:#64748b;">✨ Gia sư đang soạn câu trả lời...</span>')
      );

      var payloadPrompt = '';
      var recent = this.getScopedHistory(8);
      if (phaseName === 'exam_solution' && recent.length > 0) {
        // Cô lập ngữ cảnh Pha 2: chỉ nạp đúng đề thi gần nhất (ghép đủ mảnh nếu Pha 1 từng bấm Viết tiếp)
        var examChunks = [];
        for (var ei = recent.length - 1; ei >= 0; ei--) {
          if (recent[ei].role === 'ai') {
            examChunks.unshift(recent[ei].text);
            var prevTurn = (ei > 0) ? recent[ei - 1] : null;
            if (prevTurn && prevTurn.role === 'user' && /^⏩\s*Viết tiếp/i.test(String(prevTurn.text || '').trim())) {
              continue;
            }
            break;
          }
        }
        if (examChunks.length > 0) {
          payloadPrompt += '### ĐỀ THI CẦN LẬP ĐÁP ÁN & HƯỚNG DẪN CHẤM\n' + examChunks.join('\n\n') + '\n\n';
        }
      } else if (recent.length > 0 && !(isExamOnlyTurn && advOpts.isRetry)) {
        payloadPrompt += '### LỊCH SỬ TRÒ CHUYỆN GẦN NHẤT\n';
        for (var i = 0; i < recent.length; i++) {
          payloadPrompt += (recent[i].role === 'user' ? 'Học sinh: ' : 'Cố vấn: ') + recent[i].text + '\n';
        }
        payloadPrompt += '\n';
      }
      payloadPrompt += '### YÊU CẦU HIỆN TẠI CỦA HỌC SINH:\n' + actualPrompt;

      var anchorQuery = ((advOpts.isRetry || advOpts.preserveExamScope) && this._lastExamUserQuery) ? this._lastExamUserQuery : shownMsg;
      var sysPrompt = this.buildAdvisorSystemPrompt({
        phase: phaseName,
        userQuery: anchorQuery + ' ' + actualPrompt,
        isRetry: Boolean(advOpts.isRetry),
        preserveExamScope: Boolean(advOpts.preserveExamScope)
      });
      var callTemp = isExamOnlyTurn ? 0.35 : (isSolutionReq ? 0.22 : 0.3);

      var isStructuredExamPhase = (phaseName === 'exam_only' || phaseName === 'exam_solution' || phaseName === 'continue');
      var advTaskType = isStructuredExamPhase ? 'deep_reasoning' : 'heavy_author';
      var callOpts = {
        maxOutputTokens: (phaseName === 'exam_only' || phaseName === 'exam_solution') ? 16384 : 6144,
        stream: true
      };
      if (isStructuredExamPhase) {
        callOpts.timeoutMs = 90000;
        var lastProgTs = 0;
        callOpts.onChunk = function (textSoFar) {
          var nowTs = Date.now();
          if (nowTs - lastProgTs < 350) return;
          lastProgTs = nowTs;
          var rawStr = String(textSoFar || '');
          var hasOpenDraft = /\[NHAP\]/i.test(rawStr) && !/\[\/NHAP\]/i.test(rawStr);
          if (hasOpenDraft) {
            loadingEl.innerHTML = '<span style="color:#64748b;">🧠 Gia sư đang nháp kiểm định học thuật (' + rawStr.length + ' ký tự)...</span>';
          } else {
            var visLen = self.stripHiddenDraftTags(rawStr).length;
            var stageTxt = isExamOnlyTurn ? 'đang biên soạn đề thi' : (isSolutionReq ? 'đang lập đáp án & hướng dẫn chấm' : 'đang viết tiếp nội dung');
            loadingEl.innerHTML = '<span style="color:#64748b;">📝 Gia sư ' + stageTxt + ' (' + visLen + ' ký tự)...</span>';
          }
        };
      }
      if (phaseName === 'exam_only' || phaseName === 'continue') {
        callOpts.noCache = true;
      }

      if (window.console && console.info) {
        console.info(
          '[AI-Tutor] 💬 Chế độ ADVISOR | phase=' + phaseName +
          ' | task=' + advTaskType +
          ' | stream=' + callOpts.stream +
          ' | timeout=' + (callOpts.timeoutMs || 'default') +
          ' | payloadLen=' + payloadPrompt.length +
          ' | grade=' + ((this.currentContext && this.currentContext.grade) || '?') +
          ' | subj=' + ((this.currentContext && this.currentContext.subject) || '?')
        );
      }

      this.callAI(sysPrompt, payloadPrompt, [], callTemp, advTaskType, callOpts)
        .then(function (res) {
          var rawReply = String((res && res.text) || 'Thầy/cô chưa nhận được phản hồi, em thử hỏi lại nhé!');
          var replyText = self.stripHiddenDraftTags(rawReply);
          if (isExamOnlyTurn || advOpts.fromExamOnly) {
            replyText = replyText.replace(/(?:^|\n)\s*(?:📝\s*)?\[?\s*Xem\s+đáp\s+án\s*(?:&|và)?\s*hướng\s+dẫn\s+chấm[^\n]*\]?\s*$/i, '').trim();
          }
          var incompleteReason = self.detectIncompleteReply(replyText, phaseName);
          var isTrunc = Boolean((res && res.truncated) || incompleteReason);

          if (window.console && console.info) {
            var advModelTag = ((res && res.provider) ? (res.provider + ':') : '') + ((res && res.model) || 'auto');
            console.info(
              '[AI-Tutor] ✓ ADVISOR xong | phase=' + phaseName +
              ' | Model: ' + advModelTag +
              ' | finishReason=' + ((res && res.finishReason) || 'none') +
              ' | truncated=' + Boolean(res && res.truncated) +
              (incompleteReason ? (' | guard=' + incompleteReason) : '') +
              ' | len=' + replyText.length
            );
          }

          loadingEl.innerHTML = self.renderMarkdownSafe(replyText);

          var isEmptyExamDraft = false;
          var hasStructError = false;
          if (isTrunc) {
            var cleanVisible = self.stripHiddenDraftTags(replyText || '');
            isEmptyExamDraft = Boolean(isExamOnlyTurn && cleanVisible.length < 80);
            var truncBox = document.createElement('div');
            truncBox.style.cssText = 'margin-top:10px;padding:8px 12px;border-radius:10px;background:#fffbeb;border:1px solid #fcd34d;color:#92400e;font-size:12px;';
            truncBox.innerHTML = isEmptyExamDraft
              ? '⚠️ Quá trình nháp kiểm định bị dừng trước khi xuất đề thi. Em bấm nút bên dưới để thầy tạo lại đề trọn vẹn nhé:'
              : '⚠️ Nội dung đang bị dừng giữa chừng nên chưa trọn vẹn. Em bấm nút bên dưới để thầy viết tiếp phần còn lại nhé:';
            var contBtn = document.createElement('button');
            contBtn.type = 'button';
            contBtn.innerText = isEmptyExamDraft ? '🔄 Tạo lại đề thi trọn vẹn' : '⏩ Viết tiếp phần còn lại';
            contBtn.style.cssText = 'display:inline-block;margin-top:6px;padding:6px 12px;border-radius:999px;border:1px solid #d97706;background:#f59e0b;color:#ffffff;font-size:12px;font-weight:700;cursor:pointer;';
            contBtn.onclick = function () {
              if (self.isBusy) return;
              if (isEmptyExamDraft) {
                var retryQuery = self._lastExamUserQuery || 'Hãy tạo lại đề thi trọn vẹn theo đúng yêu cầu vừa rồi';
                self.runAdvisorTurn(retryQuery, '🔄 Tạo lại đề thi trọn vẹn', {
                  phase: 'exam_only',
                  isRetry: true,
                  _catReady: true
                });
                return;
              }
              var tailSnippet = cleanVisible.slice(-260);
              var contPrompt = 'Hãy viết tiếp ngay từ đoạn đang dở sau đây (khép công thức LaTeX hoặc dấu định dạng nếu bị cắt ngang, hoàn thiện đầy đủ tất cả các phần còn thiếu của đề/lời giải, không chào lại và không lặp lại phần trên):\n"""\n' + tailSnippet + '\n"""';
              self.runAdvisorTurn(contPrompt, '⏩ Viết tiếp phần còn lại giúp em', {
                phase: 'continue',
                _catReady: true,
                fromExamOnly: Boolean(isExamOnlyTurn || advOpts.fromExamOnly)
              });
            };
            truncBox.appendChild(document.createElement('br'));
            truncBox.appendChild(contBtn);
            loadingEl.appendChild(truncBox);
          }

          if ((isExamOnlyTurn || advOpts.fromExamOnly) && !isTrunc) {
            var examToVerify = replyText;
            if (advOpts.fromExamOnly) {
              var prevHist = self.getScopedHistory(6);
              var prevParts = [];
              for (var pi = prevHist.length - 1; pi >= 0; pi--) {
                if (prevHist[pi].role === 'ai') {
                  prevParts.unshift(prevHist[pi].text);
                  var prevUser = (pi > 0) ? prevHist[pi - 1] : null;
                  if (prevUser && prevUser.role === 'user' && /^⏩\s*Viết tiếp/i.test(String(prevUser.text || '').trim())) {
                    continue;
                  }
                  break;
                }
              }
              if (prevParts.length > 0) examToVerify = prevParts.join('\n\n') + '\n\n' + replyText;
            }

            var structCheck = self.validateExamStructure(examToVerify);
            if (!structCheck.ok) {
              hasStructError = true;
              if (window.console && console.warn) {
                console.warn('[AI-Tutor] ⚠️ Cổng kiểm định cấu trúc chặn đề lỗi:', structCheck.issues);
              }
              var escHtml = function (s) {
                return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
              };
              var issueHtml = '';
              for (var ii = 0; ii < structCheck.issues.length; ii++) {
                issueHtml += '<div style="margin-top:2px;">• ' + escHtml(structCheck.issues[ii]) + '</div>';
              }
              var errBox = document.createElement('div');
              errBox.style.cssText = 'margin-top:10px;padding:9px 12px;border-radius:10px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;font-size:12px;';
              errBox.innerHTML = '<b>⚠️ Hệ thống kiểm định phát hiện lỗi cấu trúc trong đề vừa sinh:</b>' + issueHtml;
              var fixBtn = document.createElement('button');
              fixBtn.type = 'button';
              fixBtn.innerText = '🔄 Tạo lại đề đúng chuẩn';
              fixBtn.style.cssText = 'display:inline-block;margin-top:7px;padding:6px 13px;border-radius:999px;border:1px solid #dc2626;background:#dc2626;color:#ffffff;font-size:12px;font-weight:700;cursor:pointer;';
              fixBtn.onclick = function () {
                if (self.isBusy) return;
                var baseReq = self._lastExamUserQuery || 'Hãy tạo lại đề thi trọn vẹn đúng cấu trúc';
                var fixPrompt = baseReq
                  + '\n(LƯU Ý KHẮC PHỤC LỖI CẤU TRÚC LƯỢT TRƯỚC: ' + structCheck.issues.join('; ')
                  + '. Bắt buộc đếm khớp từng câu đúng khoảng khai báo của mỗi phần, không dính ô trống và in đủ 4 phương án A, B, C, D cho mọi câu trắc nghiệm.)';
                self.runAdvisorTurn(fixPrompt, '🔄 Tạo lại đề thi đúng chuẩn', {
                  phase: 'exam_only',
                  isRetry: true,
                  _catReady: true
                });
              };
              errBox.appendChild(fixBtn);
              loadingEl.appendChild(errBox);
            } else {
              var solBar = document.createElement('div');
              solBar.className = 'ait-no-print';
              solBar.style.cssText = 'display:flex;flex-wrap:wrap;margin-top:10px;';
              var solBtn = document.createElement('button');
              solBtn.type = 'button';
              solBtn.innerText = '📝 Xem đáp án & hướng dẫn chấm chi tiết';
              solBtn.style.cssText = 'margin:4px 8px 4px 0;padding:8px 14px;border-radius:999px;border:1px solid #2563eb;background:#2563eb;color:#ffffff;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 1px 2px rgba(37,99,235,0.2);';
              solBtn.onclick = function () {
                if (self.isBusy) return;
                var solPrompt = 'Hãy lập Đáp án và Hướng dẫn chấm thật chi tiết, đầy đủ 100% từng câu (có biểu điểm rõ ràng) cho trọn bộ đề thi vừa xuất ở trên.';
                self.runAdvisorTurn(solPrompt, '📝 Cho em xem đáp án & hướng dẫn chấm chi tiết của đề trên', { phase: 'exam_solution', _catReady: true });
              };
              solBar.appendChild(solBtn);

              var printExamBtn = document.createElement('button');
              printExamBtn.type = 'button';
              printExamBtn.innerText = '🖨️ In đề A4';
              printExamBtn.style.cssText = 'margin:4px 8px 4px 0;padding:8px 14px;border-radius:999px;border:1px solid #0f766e;background:#f0fdfa;color:#0f766e;font-size:12px;font-weight:700;cursor:pointer;';
              printExamBtn.onclick = function () {
                self.printExamA4(loadingEl, advOpts.fromExamOnly ? examToVerify : '', 'exam');
              };
              solBar.appendChild(printExamBtn);

              loadingEl.appendChild(solBar);
            }
          }

          var isSmallTalk = /^(chào|hi|hello|alo|nói chuyện|tâm sự|buồn|mệt|cảm ơn|ok|vâng|dạ)/i.test(shownMsg);
          if (!isSmallTalk && !isExamOnlyTurn && !isTrunc && replyText.length >= 380) {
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
                    prompt: 'Hãy cho em 1 ví dụ thực tế khác bám sát đúng 1 dạng bài và 1 bài học thật trong DỮ LIỆU SGK THAM CHIẾU NỘI BỘ của ' + subjTxt + ' ' + gradeTxt + '. Ghi rõ tên dạng bài ở đầu.'
                  }
                ]
              : [
                  {
                    label: '📌 Ví dụ chuẩn ' + gradeTxt,
                    display: '📌 Cho em 1 ví dụ cụ thể chuẩn ' + subjTxt + ' ' + gradeTxt,
                    mode: 'advisor',
                    prompt: 'Hãy cho em 1 ví dụ cụ thể bám sát đúng 1 bài học thật trong DỮ LIỆU SGK THAM CHIẾU NỘI BỘ của ' + subjTxt + ' ' + gradeTxt + lessonHint + '. Ghi rõ tên dạng bài và minh họa từng bước.'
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

            if (phaseName === 'exam_solution') {
              quickChips = [
                {
                  label: '🖨️ In đáp án A4',
                  mode: 'print_a4'
                },
                {
                  label: '🔍 Giải thích câu chưa hiểu',
                  mode: 'prefill',
                  prefill: 'Thầy giải thích kỹ hơn giúp em Câu '
                },
                {
                  label: '📊 Chấm bài làm của em',
                  mode: 'prefill',
                  prefill: 'Thầy chấm điểm và nhận xét giúp em bài làm của đề trên (em gửi đáp án/bài viết bên dưới): '
                },
                {
                  label: '📝 Luyện thêm 1 đề tương tự',
                  display: '📝 Tạo giúp em thêm 1 đề ' + subjTxt + ' ' + gradeTxt + ' tương tự (khác đề vừa làm)',
                  mode: 'advisor_exam',
                  prompt: 'Hãy biên soạn thêm 1 đề kiểm tra mới môn ' + subjTxt + ' ' + gradeTxt + ' cùng phạm vi học kì và cấu trúc chuẩn nhưng ĐỔI HOÀN TOÀN ngữ liệu, số liệu và câu hỏi (không trùng lặp đề vừa làm).'
                }
              ];
            }

            var bar = document.createElement('div');
            bar.className = 'ait-no-print';
            bar.style.cssText = 'display:flex;flex-wrap:wrap;margin-top:8px;';
            for (var c = 0; c < quickChips.length; c++) {
              (function (chip) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.innerText = chip.label;
                btn.style.cssText = 'margin:4px 6px 0 0;padding:5px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11px;font-weight:700;cursor:pointer;';
                btn.onclick = function () {
                  if (self.isBusy) return;
                  if (chip.mode === 'print_a4') {
                    self.printExamA4(loadingEl, '', 'solution');
                    return;
                  }
                  if (chip.mode === 'prefill') {
                    var inp = document.getElementById('ait-input') || document.querySelector('#ait-overlay textarea, #ait-overlay input[type="text"]');
                    if (inp) {
                      inp.value = chip.prefill || '';
                      inp.focus();
                      try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (selErr) {}
                    }
                    return;
                  }
                  if (chip.mode === 'homework') {
                    self.chatIntent = 'homework';
                    self.runTurn(chip.prompt, true, false, 'USER_ANSWER');
                  } else if (chip.mode === 'advisor_exam') {
                    self.runAdvisorTurn(chip.prompt, chip.display, { phase: 'exam_only', preserveExamScope: true, _catReady: true });
                  } else {
                    self.runAdvisorTurn(chip.prompt, chip.display, { _catReady: true });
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

          var curCtx = self.currentContext || {};
          var scopeKey = String(curCtx.grade || '').replace(/[^\d]/g, '') + '|' + String(curCtx.subject || '').trim().toLowerCase();
          if (!hasStructError && !isEmptyExamDraft) {
            self.history.push({ role: 'user', text: shownMsg, subject: curCtx.subject || '', grade: curCtx.grade || '', scopeKey: scopeKey });
            self.history.push({ role: 'ai', text: replyText, subject: curCtx.subject || '', grade: curCtx.grade || '', scopeKey: scopeKey });
          }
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
      var hasActiveHomework = Boolean(this.currentPlan || this.currentImage);
      var isHomeworkAction = hasActiveHomework && (actionType === 'CLICK_NEXT' || actionType === 'NEXT_STEP' || actionType === 'WANT_FULL' || actionType === 'ASK_EXPLAIN');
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
            var modelTag = (res.provider ? (res.provider + ':') : '') + (res.model || 'auto');
            console.info('[AI-Tutor] ✓ Lượt mở lời xong | Model: ' + modelTag + (res.truncated ? ' [TRUNCATED]' : '') + ' | uiState=' + parsed.uiState + ' | GT_KL=' + parsed.gtkl.length + ' ký tự');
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

      function sanitizeJsonNewlines(str) {
        var out = '';
        var inS = false;
        var esc = false;
        for (var i = 0; i < str.length; i++) {
          var c = str.charAt(i);
          if (inS) {
            if (esc) { out += c; esc = false; }
            else if (c === '\\') { out += c; esc = true; }
            else if (c === '"') { out += c; inS = false; }
            else if (c === '\n') { out += '\\n'; }
            else if (c === '\r') { /* bỏ CR */ }
            else if (c === '\t') { out += ' '; }
            else { out += c; }
          } else {
            if (c === '"') inS = true;
            out += c;
          }
        }
        return out;
      }

      function parseGeomOrSvg(res) {
        var raw = (res && res.text) ? String(res.text) : '';
        var withoutNh = raw.replace(/\[NHAP\][\s\S]*?\[\/NHAP\]/gi, '').trim();
        var safeSvg = '';
        var mode = 'SVG';

        var gm = withoutNh.match(/\[GEOM\]([\s\S]*?)\[\/GEOM\]/i) || withoutNh.match(/\[GEOM\]([\s\S]*)$/i);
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
              var fixedJson = sanitizeJsonNewlines(candidate)
                .replace(/,\s*([}\]])/g, '$1')
                .replace(/[\u201C\u201D]/g, '"');
              spec = JSON.parse(fixedJson);
            }
            safeSvg = self.buildGeomSvg(spec);
            if (safeSvg) mode = 'GEOM-JSON';
          } catch (e) {
            if (window.console) {
              console.warn(
                '[AI-Tutor] JSON [GEOM] lỗi cú pháp:', e.message,
                '| finishReason:', (res && res.finishReason) || '?',
                '| truncated:', Boolean(res && res.truncated),
                '| len:', raw.length
              );
            }
          }
        }

        if (!safeSvg) {
          var clean = withoutNh.replace(/\[GEOM\][\s\S]*?\[\/GEOM\]/gi, '');
          var m = clean.match(/<svg[\s\S]*?<\/svg>/i);
          if (m) {
            safeSvg = m[0]
              .replace(/<script[\s\S]*?<\/script>/gi, '')
              .replace(/\son[a-z]+\s*=\s*["'][^"']*["']/gi, '');
          }
        }
        return { safeSvg: safeSvg, mode: mode };
      }

      function runAttempt(attempt) {
        var opts = { stream: false, maxOutputTokens: 4096 };
        if (attempt > 1) opts.noCache = true;
        return self.callAI(sys, prompt, [], attempt > 1 ? 0.2 : 0, 'heavy_author', opts)
          .then(function (res) {
            var parsed = parseGeomOrSvg(res);
            if (!parsed.safeSvg && attempt < 2) {
              if (window.console) console.log('[AI-Tutor] 🔁 Tự động dựng lại hình lần 2...');
              stage.innerHTML = '<div style="color:#64748b;font-size:12.5px;padding:16px;">⏳ Đang tinh chỉnh lại tọa độ hình vẽ...</div>';
              return runAttempt(attempt + 1);
            }
            if (window.console) {
              console.log(
                '[AI-Tutor] 📐 Vẽ hình xong | Chế độ:', parsed.mode,
                '| Model:', (res && res.model) || '(trống)',
                '| Trạm:', (res && res.channel) || '(trống)'
              );
            }
            if (!parsed.safeSvg) {
              stage.innerHTML = '<div style="color:#dc2626;font-size:12.5px;">⚠️ Chưa dựng được hình, em bấm Vẽ lại nhé.</div>';
              return;
            }
            stage.innerHTML = parsed.safeSvg
              + '<div style="margin-top:6px;text-align:right;">'
              + '  <button type="button" class="ait-btn ait-btn-gray" style="margin:0;padding:4px 8px;font-size:11.5px;" onclick="document.getElementById(\'ait-svg-stage\').style.display=\'none\';">✕ Ẩn hình</button>'
              + '</div>';
          });
      }

      runAttempt(1)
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
        if (extraOpts.preferredProvider) opts.preferredProvider = extraOpts.preferredProvider;
        if (typeof extraOpts.noCache === 'boolean') opts.noCache = extraOpts.noCache;
        if (typeof extraOpts.timeoutMs === 'number') opts.timeoutMs = extraOpts.timeoutMs;
      }

      // Chỉ gắn chỉ thị bắt lỗi [LOI: ...] cho hội thoại sư phạm (bỏ qua lệnh fast_json / xuất JSON hình học GEOM)
      var finalSys = String(sysPrompt || '');
      var isPureJsonCall = (taskType === 'fast_json') || /json|\[GEOM\]|tọa\s*độ/i.test(finalSys.slice(0, 220) + ' ' + String(userPrompt || '').slice(0, 140));
      if (!isPureJsonCall && finalSys.indexOf('[LOI:') === -1) {
        finalSys += this._misconceptionHint;
      }

      function normalizeGatewayResult(res) {
        if (res && typeof res === 'object') {
          var isTrunc = Boolean(res.truncated) || /^(length|max_tokens)$/i.test(String(res.finishReason || ''));
          if (isTrunc && window.console && console.warn) {
            console.warn(
              '[AI-Tutor] ⚠️ Phản hồi bị chạm trần token (truncated) | Provider:',
              res.provider || '?', '| Model:', res.model || '?', '| finishReason:', res.finishReason || '?'
            );
          }
          return {
            text: self.stripAndCaptureWeakTag(res.text || res.reply || res.content || ''),
            provider: String(res.provider || ''),
            model: String(res.model || ''),
            channel: String(res.channel || ''),
            finishReason: String(res.finishReason || ''),
            truncated: isTrunc
          };
        }
        return {
          text: self.stripAndCaptureWeakTag(res || ''),
          provider: '',
          model: '',
          channel: '',
          finishReason: '',
          truncated: false
        };
      }

      // Ưu tiên gọi thẳng window.EduAI.call trong core-ai.js để bảo toàn taskType & model metadata
      if (window.EduAI && typeof window.EduAI.call === 'function') {
        return window.EduAI.call(userPrompt, finalSys, opts).then(normalizeGatewayResult);
      }

      // Fallback tương thích nếu mở ở trang chỉ có SnoteAIEngine
      if (window.SnoteAIEngine && typeof window.SnoteAIEngine.callHybridGateway === 'function') {
        return window.SnoteAIEngine.callHybridGateway(userPrompt, finalSys, opts).then(normalizeGatewayResult);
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

    stripHiddenDraftTags: function (raw) {
      var s = String(raw || '');
      s = s.replace(/[\[<]\s*NHAP\s*[\]>][\s\S]*?[\[<]\s*\/\s*NHAP\s*[\]>]/gi, '');
      if (/[\[<]\s*NHAP\s*[\]>]/i.test(s)) {
        // Giải cứu đề/bài chữa sạch nếu AI quên đóng [/NHAP] nhưng đã chuyển sang xuất bài
        var recovered = s.replace(
          /[\[<]\s*NHAP\s*[\]>][\s\S]*?(?=\n\s*(?:Chào em[,!\s]|(?:#{1,3}\s*|\*\*\s*)?(?:ĐỀ KIỂM TRA|ĐỀ THI|ĐỀ ÔN TẬP|BỘ ĐỀ|ĐÁP ÁN VÀ HƯỚNG DẪN|HƯỚNG DẪN CHẤM)))/i,
          ''
        );
        if (recovered !== s) {
          s = recovered;
        } else {
          s = s.replace(/[\[<]\s*NHAP\s*[\]>][\s\S]*$/gi, '');
        }
      }
      return s.trim();
    },

    detectIncompleteReply: function (rawText, phase) {
      var t = String(rawText || '').trim();
      if (!t) return 'EMPTY';

      // Tách dòng không rỗng để kiểm tra tập trung ở phần đuôi (tránh báo cụt giả vì 1 lỗi gõ giữa bài dài)
      var lines = t.split('\n');
      var lastLine = '';
      for (var li = lines.length - 1; li >= 0; li--) {
        if (lines[li].trim()) {
          lastLine = lines[li].trim();
          break;
        }
      }

      // 1. Kiểm tra công thức LaTeX bị cắt dở ngay phần đuôi bài
      var noCode = t.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
      var dispClean = noCode.replace(/\\\$/g, '  ');
      var dispMatches = dispClean.match(/\$\$/g);
      if (dispMatches && dispMatches.length % 2 === 1) {
        var lastDispPos = dispClean.lastIndexOf('$$');
        if (lastDispPos !== -1 && (dispClean.length - lastDispPos) <= 350) {
          return 'UNCLOSED_DISPLAY_MATH';
        }
      }

      if (lastLine) {
        var lastNoCode = lastLine.replace(/`[^`]*`/g, ' ').replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\\\$/g, '  ');
        var lastInl = lastNoCode.match(/\$/g);
        if (lastInl && lastInl.length % 2 === 1) {
          return 'UNCLOSED_INLINE_MATH';
        }
      }

      var tail60 = t.slice(-60);
      if (/\\(?:frac|sqrt|begin|text|mathbf|mathrm)\s*\{/i.test(tail60)) {
        var openB = (tail60.match(/\{/g) || []).length;
        var closeB = (tail60.match(/\}/g) || []).length;
        if (openB > closeB) return 'UNCLOSED_LATEX_BRACE';
      }

      // 2. Kiểm tra dòng cuối chưa đóng in đậm/in nghiêng hoặc bị cắt ngang giữa câu
      if (lastLine) {
        var isMdTableRow = /^\s*\|.*\|\s*$/.test(lastLine);
        var noMathLine = lastLine.replace(/\$[^$]*\$/g, '').replace(/\\\*/g, '');
        var boldCnt = (noMathLine.match(/\*\*/g) || []).length;
        if (boldCnt % 2 === 1) return 'UNCLOSED_BOLD';

        var noBulletLine = noMathLine.replace(/\*\*/g, '').replace(/^\s*\*\s+/, '');
        var italCnt = (noBulletLine.match(/\*/g) || []).length;
        if (italCnt % 2 === 1) return 'UNCLOSED_ITALIC';

        if (!isMdTableRow && t.length >= 160 && /[,;:]\s*$/.test(lastLine) && lastLine.length >= 30) {
          return 'DANGLING_PUNCTUATION';
        }
        if (!isMdTableRow && lastLine.length >= 85 && /[a-zA-ZÀ-ỹ0-9\-–]$/.test(lastLine)) {
          return 'CUT_MID_SENTENCE';
        }
      }

      // 3. Kiểm tra riêng cho Pha 1 xuất Đề thi: không được thiếu hệ thống câu hỏi/bài tập
      if (phase === 'exam_only') {
        if (t.length < 320) return 'EXAM_TOO_SHORT';
        var qMatches = t.match(/(?:^|\n)\s*(?:\*\*|\*)?\s*(?:Câu|Bài|Question|Task|Exercise|\d+[.)])\s*\d*/gi);
        var qCount = qMatches ? qMatches.length : 0;
        if (qCount < 2) return 'EXAM_MISSING_QUESTIONS';
      }

      return '';
    },
    validateExamStructure: function (rawText) {
      var issues = [];
      var src = String(rawText || '').replace(/\r/g, '');
      if (!src.trim()) return { ok: false, issues: ['Nội dung đề thi rỗng'] };

      // Thay khối code/LaTeX bằng placeholder để tránh nhận nhầm chỉ số dưới ($x_1$) hoặc chữ cái trong công thức
      var cleaned = src
        .replace(/```[\s\S]*?```/g, ' [CODE] ')
        .replace(/`[^`\n]+`/g, ' [CODE] ')
        .replace(/\$\$[\s\S]+?\$\$/g, ' [MATH] ')
        .replace(/\$[^$\n]+?\$/g, ' [MATH] ');

      // 1. Chặn ô trống đánh số dính kép (VD: 6____7 hoặc (6)____(7))
      var fusedRe = /(?:^|[\s(])(\d{1,2})\)?\s*_{2,}\s*\(?(\d{1,2})(?=$|[\s).,;:!?])/g;
      var fMatch;
      while ((fMatch = fusedRe.exec(cleaned)) !== null) {
        var fn1 = parseInt(fMatch[1], 10);
        var fn2 = parseInt(fMatch[2], 10);
        if (fn2 === fn1 + 1) {
          issues.push('Ô trống đánh số bị dính kép (' + fn1 + '____' + fn2 + ')');
          break;
        }
      }

      // 2. Tách phần theo tiêu đề Phần/Part/La Mã (Section-Aware đa môn)
      var lines = cleaned.split('\n');
      var sections = [];
      var curSec = null;
      var secHeadRe = /^\s*(?:#{1,4}\s*|\*{1,2}\s*)?(?:(?:PHẦN|PART|SECTION)\s*(?:[IVX]+|\d+)|[IVX]+\.\s+[A-ZÀ-Ỹ])/i;
      for (var li = 0; li < lines.length; li++) {
        var ln = lines[li];
        if (secHeadRe.test(ln)) {
          curSec = { header: ln.trim(), lines: [] };
          sections.push(curSec);
        } else if (curSec) {
          curSec.lines.push(ln);
        }
      }
      if (sections.length === 0) {
        sections.push({ header: '', lines: lines });
      }

      var hasTapescript = /tapescript|transcript|lời\s*băng|nội\s*dung\s*bài\s*nghe/i.test(cleaned);
      var geomExcl = '(?![\\s]+(?:bình\\s*hành|chữ\\s*nhật|vuông|thoi|thang|tròn|trụ|chóp|nón|cầu|lập\\s*phương|hộp|lăng\\s*trụ|tam\\s*giác|tứ\\s*giác|đa\\s*giác|ngũ\\s*giác|lục\\s*giác|quạt|chiếu|học|dạng|thức|thành|ảnh|tượng|như|phẳng|khối|khai\\s*triển))';
      var phantomImgRe = new RegExp(
        '(?:trong\\s+hình' + geomExcl + '(?=$|[\\s.,;:!?])'
        + '|(?:như|ở|theo|quan\\s*sát|nhìn\\s*(?:vào)?|dựa\\s*(?:vào)?)\\s+hình' + geomExcl + '(?:\\s+(?:vẽ|bên|dưới|sau|trên|minh\\s*họa|\\d+))?(?=$|[\\s.,;:!?])'
        + '|hình\\s+(?:vẽ(?:\\s*(?:bên|dưới|sau|trên))?|bên(?:\\s*(?:cạnh|dưới|phải|trái))?|minh\\s*họa|dưới\\s*đây|sau\\s*đây)(?=$|[\\s.,;:!?])'
        + '|(?:quan\\s*sát|dựa\\s*vào|căn\\s*cứ\\s*vào|nhìn\\s*vào|cho)\\s+(?:biểu\\s*đồ|lược\\s*đồ|bản\\s*đồ|sơ\\s*đồ\\s*(?:bên|dưới|sau|mạch\\s*điện)|đồ\\s*thị\\s*(?:bên|dưới|sau|trong\\s*hình))'
        + '|(?:biểu\\s*đồ|lược\\s*đồ|bản\\s*đồ)\\s+(?:bên|sau|dưới\\s*đây|trên\\s*đây)'
        + '|atlat\\s+địa\\s*l[ýí](?:\\s+việt\\s*nam)?\\s+trang)',
        'i'
      );
      var phantomAudioRe = /(?:listen\s+to\s+the\s+(?:recording|audio|conversation|dialogue|talk|passage|track)|nghe\s+(?:đoạn\s*)?(?:băng|ghi\s*âm|file\s*nghe|audio)|file\s*nghe|băng\s*ghi\s*âm)/i;
      var phantomImgQs = [];
      var phantomAudioQs = [];
      var phantomPassageSecs = [];
      var keyLeakQs = [];
      var dupOptQs = [];
      var instrLineRe = /^\s*(?:\*{1,2}|_)?(?:mark\s+the\s+letter|read\s+the\s+following|choose\s+the\s+(?:correct|best)|thí\s+sinh\s+trả\s+lời|mỗi\s+câu\s+hỏi\s+thí\s+sinh|trong\s+mỗi\s+ý\s+a\)|đọc\s+(?:kỹ\s+|kĩ\s+)?(?:đoạn\s+trích|văn\s+bản|ngữ\s+liệu|tư\s+liệu)\s+(?:sau|dưới\s+đây))/i;
      var secNeedsPassageRe = /(?:read\s+the\s+following\s+(?:passage|leaflet|advertisement|announcement|notice|text|article|letter|email|brochure|flyer)|đọc\s+(?:kỹ\s+|kĩ\s+)?(?:đoạn\s+trích|văn\s+bản|ngữ\s+liệu|tư\s+liệu)\s+(?:sau|dưới\s+đây)|phần\s*(?:[ivx]+|\d+)?\s*[.:–-]?\s*đọc\s*hiểu|numbered\s+blanks?\s+(?:from\s*)?\d)/i;
      var secExclPassageRe = /(?:arrangement\s+of\s+the\s+sentences|sắp\s+xếp|viết\s+lại|phần\s*(?:ii|2|b)\s*[.:–-]?\s*viết)/i;
      var qRefPassageRe = /(?:(?:in|of|for|from|according\s+to)\s+the\s+(?:leaflet|announcement|advertisement|passage|text|notice|article|brochure|flyer|extract)|(?:trong|ở|của|theo|dựa\s+vào)\s+(?:đoạn\s+trích|văn\s+bản|ngữ\s+liệu|bài\s+đọc|tờ\s+rơi|thông\s+báo)\s+(?:trên|vừa\s+đọc|ở\s+trên))/i;

      var qStartRe = /^\s*(?:\*{1,2})?(?:Câu|Bài|Question)?\s*(\d{1,2})\s*[.):](?:\*{1,2})?(?:\s|$)/i;
      for (var si = 0; si < sections.length; si++) {
        var sec = sections[si];
        var leadLines = [];
        for (var k = 0; k < sec.lines.length && leadLines.length < 2; k++) {
          if (sec.lines[k].trim()) leadLines.push(sec.lines[k].trim());
        }
        var headWindow = sec.header + '\n' + leadLines.join('\n');

        var qMap = {};
        var qOrder = [];
        var activeQ = null;
        var preQLines = [];
        for (var bi = 0; bi < sec.lines.length; bi++) {
          var bLine = sec.lines[bi];
          var qm = bLine.match(qStartRe);
          if (qm) {
            var qn = parseInt(qm[1], 10);
            if (qn >= 1 && qn <= 60) {
              activeQ = qn;
              if (!qMap[qn]) {
                qMap[qn] = bLine;
                qOrder.push(qn);
              } else {
                qMap[qn] += '\n' + bLine;
              }
              continue;
            }
          }
          if (activeQ !== null) {
            qMap[activeQ] += '\n' + bLine;
          } else if (bLine.trim()) {
            preQLines.push(bLine.trim());
          }
        }

        // 2a. Khớp khoảng câu khai báo tường minh (chỉ chạy khi phần có ghi từ X đến Y / from X to Y)
        var rangeMatch = headWindow.match(/(?:từ\s*(?:câu\s*)?|from\s*(?:questions?\s*)?|questions?\s+)(\d{1,2})\s*(?:đến\s*(?:câu\s*)?|to\s*|[-–—]\s*)(\d{1,2})(?!\s*(?:phút|min|giây|năm|tuổi|chữ|từ|dòng|câu\s*văn))/i);
        if (rangeMatch) {
          var rStart = parseInt(rangeMatch[1], 10);
          var rEnd = parseInt(rangeMatch[2], 10);
          if (rEnd > rStart && (rEnd - rStart) <= 45) {
            var missingNums = [];
            for (var expN = rStart; expN <= rEnd; expN++) {
              if (!qMap[expN]) missingNums.push(expN);
            }
            if (missingNums.length > 0) {
              var secShort = sec.header.replace(/[*#]/g, '').slice(0, 26).trim();
              issues.push(secShort + ' khai báo câu ' + rStart + '–' + rEnd + ' nhưng thiếu/lệch câu ' + missingNums.slice(0, 4).join(', ') + (missingNums.length > 4 ? '...' : ''));
            }
          }
        }

        // 2b. Kiểm đủ A, B, C, D trong vùng Trắc nghiệm NLC (miễn trừ Đúng/Sai, Trả lời ngắn, Tự luận, Viết lại câu)
        var isExcludedNonMcq = /đúng\s*(?:\/|\s+)?sai|trả\s*lời\s*ngắn|tự\s*luận|rearrange\s+the\s+words|sắp\s*xếp\s*(?:các\s*)?từ|rewrite|viết\s*lại\s*câu/i.test(headWindow);
        var isMcqSec = !isExcludedNonMcq && /nhiều\s*(?:phương\s*án\s*)?lựa\s*chọn|A\s*,\s*B\s*,\s*C\s*(?:,\s*)?(?:or|hoặc)\s*D|chọn\s*(?:phương\s*án|đáp\s*án)\s*(?:đúng|A)|arrangement\s+of\s+the\s+sentences|sắp\s*xếp\s*(?:các\s*câu|hội\s*thoại|thư|đoạn\s*văn)/i.test(headWindow);
        if (isMcqSec && qOrder.length > 0) {
          var missOptQs = [];
          for (var qi = 0; qi < qOrder.length; qi++) {
            var qId = qOrder[qi];
            var qTxt = qMap[qId] || '';
            var hasA = /(?:^|[\s(|])(?:\*{1,2})?A(?:\*{1,2})?[.)](?:\*{1,2})?\s+\S/.test(qTxt);
            var hasB = /(?:^|[\s(|])(?:\*{1,2})?B(?:\*{1,2})?[.)](?:\*{1,2})?\s+\S/.test(qTxt);
            var hasC = /(?:^|[\s(|])(?:\*{1,2})?C(?:\*{1,2})?[.)](?:\*{1,2})?\s+\S/.test(qTxt);
            var hasD = /(?:^|[\s(|])(?:\*{1,2})?D(?:\*{1,2})?[.)](?:\*{1,2})?\s+\S/.test(qTxt);
            if (!(hasA && hasB && hasC && hasD)) {
              missOptQs.push(qId);
            }
          }
          if (missOptQs.length > 0) {
            issues.push('Thiếu phương án chọn A/B/C/D ở câu ' + missOptQs.slice(0, 6).join(', ') + (missOptQs.length > 6 ? '...' : ''));
          }
        }

        // 2c. Phantom Media Gate: Chặn câu tham chiếu hình vẽ/biểu đồ/lược đồ/Atlat/audio không tồn tại
        for (var pi = 0; pi < qOrder.length; pi++) {
          var pqId = qOrder[pi];
          var pqTxt = qMap[pqId] || '';
          var hasInlineDrawing = /<svg\b|\[GEOM\]|\[MINDMAP\]/i.test(pqTxt);
          if (!hasInlineDrawing && phantomImgRe.test(pqTxt) && phantomImgQs.indexOf(pqId) === -1) {
            phantomImgQs.push(pqId);
          }
          if (!hasTapescript && phantomAudioRe.test(pqTxt) && phantomAudioQs.indexOf(pqId) === -1) {
            phantomAudioQs.push(pqId);
          }
        }

        // 2d. Phantom Passage Gate (đa môn, bảo thủ): chặn phần đọc điền/đọc hiểu thiếu văn bản ngữ liệu phía trên câu hỏi
        if (qOrder.length > 0) {
          var needsPassage = secNeedsPassageRe.test(headWindow) && !secExclPassageRe.test(headWindow);
          if (!needsPassage) {
            for (var pqi = 0; pqi < qOrder.length; pqi++) {
              if (qRefPassageRe.test(qMap[qOrder[pqi]] || '')) {
                needsPassage = true;
                break;
              }
            }
          }
          if (needsPassage) {
            var leadPassageLen = 0;
            for (var pli = 0; pli < preQLines.length; pli++) {
              var pLine = preQLines[pli];
              if (instrLineRe.test(pLine)) {
                var colonPos = pLine.indexOf(':');
                if (colonPos !== -1 && (pLine.length - colonPos - 1) >= 60) {
                  leadPassageLen += (pLine.length - colonPos - 1);
                }
                continue;
              }
              leadPassageLen += pLine.length;
            }
            var firstQRaw = String(qMap[qOrder[0]] || '');
            var firstQStem = firstQRaw.split(/(?:^|\n)\s*(?:\*{1,2})?[Aa][.)]/)[0] || '';
            if (leadPassageLen < 60 && firstQStem.length < 180) {
              var secLabel = sec.header ? sec.header.replace(/[*#]/g, '').slice(0, 28).trim() : ('Phần chứa câu ' + qOrder[0]);
              if (phantomPassageSecs.indexOf(secLabel) === -1) {
                phantomPassageSecs.push(secLabel);
              }
            }
          }
        }

        // 2e. Key-Leak Guard & Duplicate-Option Guard (đa môn cho vùng NLC)
        if (isMcqSec && qOrder.length > 0) {
          for (var ki = 0; ki < qOrder.length; ki++) {
            var kqId = qOrder[ki];
            var kqTxt = String(qMap[kqId] || '');
            var firstLine = kqTxt.split('\n')[0] || '';
            var leakM = firstLine.match(/^\s*(?:\*{1,2})?(?:Câu|Bài|Question)?\s*\d{1,2}\s*[.):](?:\*{1,2})?\s+(?:\*{1,2})?([A-D])\.(?:\*{1,2})?\s+\S/);
            if (leakM) {
              var leakLetter = leakM[1];
              var countA = (kqTxt.match(/(?:^|[\s(|])(?:\*{1,2})?A(?:\*{1,2})?[.)](?:\*{1,2})?\s+\S/g) || []).length;
              if (leakLetter !== 'A' || countA >= 2) {
                if (keyLeakQs.indexOf(kqId) === -1) keyLeakQs.push(kqId);
              }
            }

            // Chặn 2 phương án A/B/C/D trùng hệt nội dung
            var optRe = /(?:^|[\s(|])(?:\*{1,2})?([A-D])(?:\*{1,2})?[.)](?:\*{1,2})?\s+/g;
            var optPos = [];
            var om;
            while ((om = optRe.exec(kqTxt)) !== null) {
              optPos.push({ letter: om[1], start: om.index, valStart: om.index + om[0].length });
            }
            if (optPos.length >= 4) {
              var tailOpts = optPos.slice(optPos.length - 4);
              var seenNorm = {};
              var hasDup = false;
              for (var oi = 0; oi < tailOpts.length; oi++) {
                var endPos = (oi + 1 < tailOpts.length) ? tailOpts[oi + 1].start : kqTxt.length;
                var normVal = kqTxt.slice(tailOpts[oi].valStart, endPos)
                  .replace(/[*_`]/g, '')
                  .replace(/\s+/g, ' ')
                  .replace(/[.;,]+$/, '')
                  .trim()
                  .toLowerCase();
                if (normVal.length >= 2 && normVal !== '[math]' && normVal !== '[code]') {
                  if (seenNorm[normVal]) { hasDup = true; break; }
                  seenNorm[normVal] = true;
                }
              }
              if (hasDup && dupOptQs.indexOf(kqId) === -1) dupOptQs.push(kqId);
            }
          }
        }
      }

      if (phantomImgQs.length > 0) {
        issues.push('Câu ' + phantomImgQs.slice(0, 5).join(', ') + ' tham chiếu hình vẽ/đồ thị/biểu đồ/Atlat nhưng không có hình kèm theo');
      }
      if (phantomAudioQs.length > 0) {
        issues.push('Câu ' + phantomAudioQs.slice(0, 5).join(', ') + ' yêu cầu nghe băng/audio nhưng không có Tapescript kèm theo');
      }
      if (phantomPassageSecs.length > 0) {
        issues.push(phantomPassageSecs.slice(0, 3).join(', ') + ' thiếu đoạn văn bản/ngữ liệu đọc hiểu (hoặc thông báo/tờ rơi) phía trên câu hỏi');
      }
      if (keyLeakQs.length > 0) {
        issues.push('Câu ' + keyLeakQs.slice(0, 5).join(', ') + ' bị lộ chữ cái đáp án ngay sau số thứ tự câu');
      }
      if (dupOptQs.length > 0) {
        issues.push('Câu ' + dupOptQs.slice(0, 5).join(', ') + ' có hai phương án A/B/C/D trùng hệt nội dung');
      }

      return { ok: issues.length === 0, issues: issues.slice(0, 4) };
    },

    renderMarkdownSafe: function (md) {
      var str = this.stripHiddenDraftTags(this.stripAndCaptureWeakTag(md || ''));
      var mathStore = [];
      var blankStore = [];
      var boxStore = [];
      var self = this;

      var parseMd = function (s) {
        return (window.marked && typeof window.marked.parse === 'function')
          ? window.marked.parse(s, { breaks: true, gfm: true })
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

      str = str.replace(
        /```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\[([\s\S]+?)\\\]|\\\(([^\n]+?)\\\)|(_{3,})/g,
        function (m, dispInner, inlInner, blankRun, offset, fullStr) {
          if (m.charAt(0) === '`') {
            return m;
          }
          if (typeof blankRun === 'string') {
            var prevCh = offset > 0 ? fullStr.charAt(offset - 1) : '';
            var nextCh = fullStr.charAt(offset + m.length);
            var isWordRe = /[A-Za-z0-9À-ỹđĐ]/;
            // Giữ nguyên ký tự thoát \_, tên biến nối giữa 2 từ, ___bold-italic___ và <hr> đứng riêng dòng
            if (prevCh === '\\') return m;
            if (isWordRe.test(prevCh) && isWordRe.test(nextCh)) return m;
            if (m.length === 3 && (isWordRe.test(prevCh) || isWordRe.test(nextCh))) return m;
            if (m.length === 3 && (!prevCh || prevCh === '\n') && (!nextCh || nextCh === '\n' || nextCh === '\r')) {
              return m;
            }
            var minW = Math.min(Math.max(m.length * 10, 44), 180);
            var blIdx = blankStore.length;
            blankStore.push(
              '<span class="ait-blank" style="display:inline-block;min-width:' + minW + 'px;border-bottom:1.5px solid currentColor;margin:0 3px;vertical-align:baseline;line-height:1;">&nbsp;</span>'
            );
            return '@@BLANK_' + blIdx + '@@';
          }
          if (typeof dispInner === 'string') {
            var cleanDisp = dispInner.trim();
            if (!cleanDisp) return m;
            m = '$$' + cleanDisp + '$$';
          } else if (typeof inlInner === 'string') {
            var cleanInl = inlInner.trim();
            if (!cleanInl) return m;
            m = '$' + cleanInl + '$';
          }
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
        }
      );
      // Chống marked.js chuyển danh sách số trần (7. Đáp án..., 13. ...) thành <ol> bị reset về 1. ở mỗi phần
      str = str.replace(/(^|\n)([ \t]{0,2})(\d{1,2})\.\s+(?=\S)/g, function (full, nl, indent, numStr) {
        var n = parseInt(numStr, 10);
        if (n >= 1 && n <= 60) {
          return nl + indent + '**' + numStr + '.** ';
        }
        return full;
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
      html = html.replace(/@@BLANK_(\d+)@@/g, function (_, idx) {
        return blankStore[Number(idx)] || '';
      });
      html = html.replace(/@@MATH_(\d+)@@/g, function (_, idx) {
        return mathStore[Number(idx)] || '';
      });
      return html;
    },
    printExamA4: function (sourceEl, rawCombinedText, docKind) {
      var self = this;
      var sheet = document.getElementById('ait-print-sheet');
      if (!sheet) {
        sheet = document.createElement('div');
        sheet.id = 'ait-print-sheet';
        document.body.appendChild(sheet);
      }

      var ctx = this.currentContext || {};
      var esc = function (s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      };
      var subj = esc(ctx.subject || 'Ôn tập');
      var grade = ctx.grade ? ('Lớp ' + esc(ctx.grade)) : 'Phổ thông';
      var isSol = (docKind === 'solution');

      var headHtml = ''
        + '<div class="ait-pr-head">'
        + '  <div class="ait-pr-col">'
        + '    <b>EDUMASTER • S-NOTE</b><br>'
        + '    <span>Hệ thống ôn luyện chuẩn GDPT 2018</span>'
        + '  </div>'
        + '  <div class="ait-pr-col">'
        + '    <b>' + (isSol ? 'ĐÁP ÁN &amp; HƯỚNG DẪN CHẤM' : 'ĐỀ ÔN TẬP TỰ LUYỆN') + '</b><br>'
        + '    <span>Môn: ' + subj + ' &bull; ' + grade + '</span>'
        + '  </div>'
        + '</div>'
        + (isSol
            ? ''
            : '<div class="ait-pr-meta">Họ và tên thí sinh: ........................................................................ Lớp: ................... Điểm: ...............</div>');

      sheet.innerHTML = headHtml + '<div id="ait-print-body"></div>';
      var bodyEl = document.getElementById('ait-print-body');

      var stripChatter = function (container) {
        var rmNodes = container.querySelectorAll('.ait-no-print, .ait-action-bar, button');
        for (var i = 0; i < rmNodes.length; i++) {
          if (rmNodes[i].parentNode) rmNodes[i].parentNode.removeChild(rmNodes[i]);
        }
        var ps = container.getElementsByTagName('p');
        if (ps.length > 0 && /^chào em/i.test((ps[0].textContent || '').trim())) {
          ps[0].parentNode.removeChild(ps[0]);
        }
        ps = container.getElementsByTagName('p');
        if (ps.length > 0) {
          var lastP = ps[ps.length - 1];
          var lastTxt = (lastP.textContent || '').trim();
          if (/^(thầy chúc em|chúc em|thầy hy vọng|đừng ngần ngại|em hãy cố gắng)/i.test(lastTxt)) {
            lastP.parentNode.removeChild(lastP);
          }
        }
      };

      var triggerPrint = function () {
        document.body.classList.add('ait-printing');
        var cleaned = false;
        var cleanup = function () {
          if (cleaned) return;
          cleaned = true;
          document.body.classList.remove('ait-printing');
          if (window.removeEventListener) {
            window.removeEventListener('afterprint', cleanup);
          }
        };
        if (window.addEventListener) {
          window.addEventListener('afterprint', cleanup);
        }
        setTimeout(function () {
          try { window.print(); } catch (e) {}
          setTimeout(cleanup, 1200);
        }, 60);
      };

      if (rawCombinedText) {
        bodyEl.innerHTML = this.renderMarkdownSafe(rawCombinedText);
        stripChatter(bodyEl);
        this.typesetMath(bodyEl);
        setTimeout(triggerPrint, 220);
      } else if (sourceEl) {
        var cloned = sourceEl.cloneNode(true);
        stripChatter(cloned);
        bodyEl.innerHTML = cloned.innerHTML;
        triggerPrint();
      }
    },
    
    typesetMath: function (el) {
      if (!el) return;
      setTimeout(function () {
        if (window.renderMathInElement) {
          try {
            window.renderMathInElement(el, {
              delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
                { left: '\\[', right: '\\]', display: true },
                { left: '\\(', right: '\\)', display: false }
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
