// ============================================================================
// EDUMASTER MALL 2026 - VÕ ĐÀI LINH THÚ 3D (PET BATTLE ARENA V4.1)
// Cross-Page Realtime PvP + SRS Auto-Clear/Repeat + Dynamic data_exam Loader
// ES5 & Safari iOS 12 Safe | 0 Token AI | Tamagotchi Vitality & Guard Reports
// ============================================================================

(function(root) {
    'use strict';
    if (root.EduPetBattle && root.EduPetBattle._v === '4.1') return;

    var MAX_DAILY_REWARDS = 5;
    var CARE_PILL_COST = 15;
    var INJURY_THRESHOLD = 40;

    var DUEL_ROOMS_PATH   = 'mall_presence/pet_duel_rooms';
    var DUEL_SIGNALS_PATH = 'mall_presence/pet_duel_signals';
    var DUEL_STANCES_PATH = 'mall_presence/pet_stances';
    var DUEL_REPORTS_PATH = 'mall_presence/pet_battle_reports';

    var PET_ULTIMATES = {
        owl:     { name: 'Trí Tuệ Minh Triết', icon: '📚', mult: 1.75, healPct: 0.15, color: '#38bdf8', desc: 'Gây 175% sát thương & hồi 15% máu' },
        cat:     { name: 'Vuốt Sói Băng Giá',  icon: '❄️', mult: 2.05, healPct: 0,    color: '#67e8f9', desc: 'Gây 205% sát thương chí mạng cực cao' },
        fox:     { name: 'Lôi Hồ Xung Kích',   icon: '⚡', mult: 1.95, healPct: 0.05, color: '#fbbf24', desc: 'Gây 195% sát thương tia chớp' },
        robot:   { name: 'Pháo Lõi Cyber AI',  icon: '🤖', mult: 1.90, shieldPct: 0.15, color: '#818cf8', desc: 'Gây 190% sát thương & tạo khiên 15% HP' },
        dragon:  { name: 'Hỏa Long Phần Thiên',icon: '🐉', mult: 2.15, healPct: 0,    color: '#f97316', desc: 'Gây 215% sát thương lửa hủy diệt' },
        unicorn: { name: 'Phượng Hoàng Tái Sinh',icon:'🔥', mult: 1.85, healPct: 0.22, color: '#f43f5e', desc: 'Gây 185% sát thương & hồi 22% máu' },
        z_ty:    { name: 'Kim Tý Đột Kích',    icon: '🐭', mult: 1.95, healPct: 0.08, color: '#fbbf24', desc: 'Đòn chớp nhoáng 195% sát thương' },
        z_suu:   { name: 'Thần Ngưu Hộ Thể',   icon: '🐃', mult: 1.80, shieldPct: 0.25, color: '#34d399', desc: 'Gây 180% sát thương & giáp 25% HP' },
        z_dan:   { name: 'Mãnh Hổ Khiếu Sơn',  icon: '🐯', mult: 2.20, healPct: 0,    color: '#fb923c', desc: 'Gây 220% sát thương bá vương' },
        z_mao:   { name: 'Linh Miêu Ảo Ảnh',   icon: '🐱', mult: 1.90, healPct: 0.15, color: '#f472b6', desc: 'Gây 190% sát thương & hồi 15% máu' },
        z_thin:  { name: 'Thanh Long Xuất Hải',icon: '🐲', mult: 2.25, healPct: 0.10, color: '#10b981', desc: 'Gây 225% sát thương Chân Long' },
        z_ran:   { name: 'Ngọc Xà Xuyên Giáp', icon: '🐍', mult: 2.00, healPct: 0.12, color: '#22d3ee', desc: 'Gây 200% sát thương xuyên giáp' },
        z_ngo:   { name: 'Xích Thố Tung Hoành',icon: '🐴', mult: 2.10, healPct: 0,    color: '#ef4444', desc: 'Gây 210% sát thương mã đáo' },
        z_mui:   { name: 'Tiên Dương Chữa Lành',icon:'🐐', mult: 1.75, healPct: 0.25, color: '#a78bfa', desc: 'Gây 175% sát thương & hồi 25% máu' },
        z_than:  { name: 'Kim Cô Bổng Pháp',   icon: '🐵', mult: 2.20, healPct: 0.05, color: '#facc15', desc: 'Gây 220% sát thương Tề Thiên' },
        z_dau:   { name: 'Kim Kê Nhật Xuất',   icon: '🐔', mult: 2.00, shieldPct: 0.12, color: '#fbbf24', desc: 'Gây 200% sát thương ánh dương' },
        z_tuat:  { name: 'Thần Khuyển Hộ Chủ', icon: '🐶', mult: 1.85, shieldPct: 0.22, color: '#60a5fa', desc: 'Gây 185% sát thương & khiên 22% HP' },
        z_hoi:   { name: 'Phúc Lộc Thiên Giáng',icon:'🐷', mult: 1.90, healPct: 0.18, color: '#fb7185', desc: 'Gây 190% sát thương & hồi 18% máu' }
    };

    var AI_BOTS = [
        { uid: 'bot_1', name: 'Học Giả Cú Đêm (AI)', className: 'Tập Sự', mascot: 'owl', frame: 'frame-default', totalCorrect: 35, petAffection: { owl: 120 }, petElo: 1020, petVitality: 100, petDefenseMode: 'auto', isBot: true },
        { uid: 'bot_2', name: 'Chiến Thần Hỏa Long (AI)', className: 'Tinh Anh', mascot: 'dragon', frame: 'frame-fire', totalCorrect: 240, petAffection: { dragon: 350 }, petElo: 1250, petVitality: 100, petDefenseMode: 'auto', isBot: true },
        { uid: 'bot_3', name: 'Chân Long Tối Thượng (AI)', className: 'Huyền Thoại', mascot: 'z_thin', frame: 'frame-legend', totalCorrect: 550, petAffection: { z_thin: 650 }, petElo: 1500, petVitality: 100, petDefenseMode: 'auto', isBot: true }
    ];

    // Giữ nguyên 20 câu hỏi dự phòng đa môn chuẩn GDPT 2018
    var BUILTIN_QUIZ_POOL = [
        { q: 'Toán: Đạo hàm của hàm số y = x³ là gì?', opts: ['3x²', 'x²', '3x', '2x³'], ans: 0 },
        { q: 'Toán: Giá trị của log₂(8) bằng bao nhiêu?', opts: ['2', '3', '4', '8'], ans: 1 },
        { q: 'Toán: Tổng 3 góc trong của một tam giác bằng?', opts: ['90°', '180°', '270°', '360°'], ans: 1 },
        { q: 'Toán: Nghiệm của phương trình 2x - 6 = 0 là?', opts: ['x = 2', 'x = 3', 'x = 4', 'x = 6'], ans: 1 },
        { q: 'Toán: Diện tích hình tròn bán kính R là?', opts: ['2πR', 'πR²', 'πR', '4πR²'], ans: 1 },
        { q: 'Vật Lý: Đơn vị đo cường độ dòng điện là gì?', opts: ['Vôn (V)', 'Ôm (Ω)', 'Ampe (A)', 'Oát (W)'], ans: 2 },
        { q: 'Vật Lý: Công thức định luật II Newton là?', opts: ['F = m.a', 'F = m/a', 'P = U.I', 'v = s.t'], ans: 0 },
        { q: 'Vật Lý: Tốc độ ánh sáng trong chân không xấp xỉ?', opts: ['3×10⁵ m/s', '3×10⁸ m/s', '340 m/s', '3×10⁶ m/s'], ans: 1 },
        { q: 'Hóa Học: Công thức hóa học của nước là gì?', opts: ['CO₂', 'H₂O', 'NaCl', 'O₂'], ans: 1 },
        { q: 'Hóa Học: Nguyên tố hóa học có ký hiệu Fe là?', opts: ['Đồng', 'Nhôm', 'Sắt', 'Kẽm'], ans: 2 },
        { q: 'Hóa Học: Dung dịch axit làm quỳ tím chuyển sang màu?', opts: ['Xanh', 'Đỏ', 'Vàng', 'Không đổi màu'], ans: 1 },
        { q: 'Tiếng Anh: Choose the correct past tense of "go":', opts: ['goed', 'went', 'gone', 'going'], ans: 1 },
        { q: 'Tiếng Anh: She ___ to school every day.', opts: ['go', 'going', 'goes', 'gone'], ans: 2 },
        { q: 'Tiếng Anh: Opposite meaning of "ancient" is:', opts: ['old', 'modern', 'large', 'fast'], ans: 1 },
        { q: 'Tiếng Anh: "Bền vững" trong Tiếng Anh là từ nào?', opts: ['sustainable', 'temporary', 'fragile', 'narrow'], ans: 0 },
        { q: 'Sinh Học: Bào quan được mệnh danh là "nhà máy năng lượng" của tế bào?', opts: ['Ribôxôm', 'Ti thể', 'Không bào', 'Lưới nội chất'], ans: 1 },
        { q: 'Lịch Sử: Chiến thắng Điện Biên Phủ diễn ra vào năm nào?', opts: ['1945', '1954', '1975', '1968'], ans: 1 },
        { q: 'Địa Lý: Đỉnh núi cao nhất Việt Nam là đỉnh nào?', opts: ['Ngọc Linh', 'Fansipan', 'Bà Đen', 'Bạch Mã'], ans: 1 },
        { q: 'Tin Học: 1 Byte bằng bao nhiêu Bit?', opts: ['4 Bit', '8 Bit', '16 Bit', '32 Bit'], ans: 1 },
        { q: 'Ngữ Văn: Tác giả của tác phẩm "Truyện Kiều" là ai?', opts: ['Nguyễn Trãi', 'Nguyễn Du', 'Hồ Xuân Hương', 'Nguyễn Khuyến'], ans: 1 }
    ];

    var AFFECTION_THRESHOLDS = [0, 100, 250, 470, 770, 1170, 1690, 2350, 3170, 4170];
    function calcAffectionLevel(xp) {
        var val = Math.max(0, Number(xp) || 0);
        for (var i = AFFECTION_THRESHOLDS.length - 1; i >= 0; i--) {
            if (val >= AFFECTION_THRESHOLDS[i]) return i + 1;
        }
        return 1;
    }

    function cloneMapES5(src) {
        var out = {};
        if (src && typeof src === 'object') {
            for (var k in src) {
                if (Object.prototype.hasOwnProperty.call(src, k)) out[k] = src[k];
            }
        }
        return out;
    }

    function normKey(s) {
        return String(s || '').trim().toLowerCase();
    }

    function safeFbKey(s) {
        return String(s || '').replace(/[.#$\[\]\/]/g, '_');
    }

    function clampVitality(v) {
        if (v === undefined || v === null || isNaN(Number(v))) return 100;
        return Math.max(0, Math.min(100, Math.round(Number(v))));
    }

    function esc(s) {
        return String(s || '').replace(/[&<>'"]/g, function(c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
        });
    }

    // Cho phép giữ thẻ <u>...</u>, <b>...</b>, <i>...</i>, <sub>, <sup> trong câu hỏi Tiếng Anh / Hóa / Toán của data_exam nhưng khóa sạch XSS
    function formatSafeQuizHTML(s) {
        var safe = esc(s);
        return safe
            .replace(/&lt;(u|b|i|sub|sup)&gt;/gi, '<$1>')
            .replace(/&lt;\/(u|b|i|sub|sup)&gt;/gi, '</$1>');
    }

    var EduPetBattle = {
        _v: '4.1',
        _opponents: [],
        _searchQuery: '',
        _battle: null,
        _autoMode: false,
        _defenseMode: 'ask',
        _vitality: 100,
        _turnTimer: null,
        _quizTimer: null,
        _quizState: null,
        _careQuizState: null,
        _activeTab: 'lobby',
        _pvpRoomId: null,
        _pvpRoomRef: null,
        _pvpRoomData: null,
        _pvpPendingOpp: null,
        _pvpWaitTimer: null,
        _pvpWaitCountdown: null,
        _pvpTurnTimer: null,
        _pvpTurnLeft: 15,
        _pvpRewardedDuelId: null,
        _signalRef: null,
        _legacyInboxRef: null,
        _reportCheckedSig: '',
        _boundIdentitySig: '',
        _handledDuelIds: {},
        _inviteToastTimer: null,
        _inviteCountdownTimer: null,
        _serverTimeOffset: 0,
        _activeRootPath: DUEL_ROOMS_PATH,
        _pendingReports: [],
        _srsCloudSyncedUid: '',
        _examBankBootedGrade: '',
        _examBankLoading: false,
        _loadedExamFiles: {},
        _recentAskedKeys: {},
        _recentAskedOrder: [],
        _urlDuelChecked: false,

        _isOnMallPage: function() {
            var p = String((root.location && root.location.pathname) || '').toLowerCase();
            return Boolean(root.MallApp || p.indexOf('mall.html') !== -1);
        },

        _isBusyDoingExam: function() {
            if (root.EduPet3D && typeof root.EduPet3D.isExamInProgress === 'function') {
                if (root.EduPet3D.isExamInProgress()) return true;
            }
            var arenaExam = document.getElementById('exam-screen');
            if (arenaExam && !arenaExam.classList.contains('hidden') && arenaExam.style.display !== 'none') return true;
            var quizScreen = document.getElementById('quiz-screen');
            if (quizScreen && !quizScreen.classList.contains('hidden') && quizScreen.style.display !== 'none') return true;
            return false;
        },

        _toast: function(msg, kind) {
            if (root.MallUtils && typeof root.MallUtils.toast === 'function') {
                root.MallUtils.toast(msg, kind || 'info');
                return;
            }
            if (root.EduPet3D && typeof root.EduPet3D.say === 'function') {
                root.EduPet3D.say(msg);
                return;
            }
        },

        _typesetQuizMath: function(container) {
            var box = container || document.getElementById('epb-body');
            if (!box) return;
            setTimeout(function() {
                if (root.MathJax && typeof root.MathJax.typesetPromise === 'function') {
                    root.MathJax.typesetPromise([box]).catch(function() {});
                } else if (typeof root.renderMathInElement === 'function') {
                    try {
                        root.renderMathInElement(box, {
                            delimiters: [
                                { left: '$$', right: '$$', display: true },
                                { left: '$', right: '$', display: false }
                            ],
                            throwOnError: false
                        });
                    } catch (e) {}
                }
            }, 60);
        },

        _resolveDB: function() {
            if (root.MallApp && typeof root.MallApp.getDB === 'function') {
                var mdb = root.MallApp.getDB();
                if (mdb) return mdb;
            }
            if (root.EduCore && typeof root.EduCore.getDB === 'function') {
                var cdb = root.EduCore.getDB();
                if (cdb) return cdb;
            }
            if (root.EduPet3D && typeof root.EduPet3D.getRealtimeDB === 'function') {
                var pdb = root.EduPet3D.getRealtimeDB();
                if (pdb) return pdb;
            }
            if (root.firebase && typeof root.firebase.database === 'function') {
                try { return root.firebase.database(); } catch (e) {}
            }
            return null;
        },

        _collectMyTokens: function() {
            var tokens = [];
            function pushTok(v) {
                var s = String(v || '').trim();
                if (!s) return;
                for (var i = 0; i < tokens.length; i++) {
                    if (tokens[i].toLowerCase() === s.toLowerCase()) return;
                }
                tokens.push(s);
            }

            if (root.MallApp) {
                pushTok(root.MallApp.uid);
                if (root.MallApp.user) {
                    pushTok(root.MallApp.user.uid);
                    pushTok(root.MallApp.user.username);
                    pushTok(root.MallApp.user.id);
                    if (root.MallApp.user.name) {
                        pushTok('nc:' + normKey(root.MallApp.user.name) + '|' + normKey(root.MallApp.user.class || root.MallApp.user.className || ''));
                        pushTok('n:' + normKey(root.MallApp.user.name));
                    }
                }
            }
            if (root.EduPet3D && root.EduPet3D._userContext) {
                var uctx = root.EduPet3D._userContext;
                pushTok(uctx.uid);
                if (uctx.name) {
                    pushTok('nc:' + normKey(uctx.name) + '|' + normKey(uctx.className || ''));
                    pushTok('n:' + normKey(uctx.name));
                }
            }
            try {
                var last = JSON.parse(localStorage.getItem('eduMasterLastUser') || 'null');
                if (last) {
                    pushTok(last.uid);
                    pushTok(last.username);
                    pushTok(last.id);
                    if (last.name) {
                        pushTok('nc:' + normKey(last.name) + '|' + normKey(last.class || last.className || ''));
                        pushTok('n:' + normKey(last.name));
                    }
                }
            } catch (e) {}
            return tokens;
        },

        _resolveMyUid: function() {
            var toks = this._collectMyTokens();
            for (var i = 0; i < toks.length; i++) {
                if (toks[i].indexOf('nc:') !== 0 && toks[i].indexOf('n:') !== 0) return toks[i];
            }
            return toks[0] || '';
        },

        _isMe: function(candidateTokens) {
            var myToks = this._collectMyTokens();
            if (!myToks.length || !candidateTokens || !candidateTokens.length) return false;
            for (var i = 0; i < myToks.length; i++) {
                var a = myToks[i].toLowerCase();
                if (a.indexOf('n:') === 0) continue;
                for (var j = 0; j < candidateTokens.length; j++) {
                    if (a === String(candidateTokens[j] || '').toLowerCase()) return true;
                }
            }
            return false;
        },

        _matchesMyIdentity: function(inv) {
            if (!inv) return false;
            var myToks = this._collectMyTokens();
            if (!myToks.length) return false;

            if (inv.fromUid) {
                for (var f = 0; f < myToks.length; f++) {
                    if (myToks[f].indexOf('n:') !== 0 && myToks[f].toLowerCase() === String(inv.fromUid).toLowerCase()) {
                        if (String(inv.toUid || '').toLowerCase() !== String(inv.fromUid).toLowerCase()) return false;
                    }
                }
            }

            var targets = Array.isArray(inv.targetTokens) ? inv.targetTokens.slice() : [];
            if (inv.toUid) targets.push(String(inv.toUid));
            if (inv.toName) {
                targets.push('nc:' + normKey(inv.toName) + '|' + normKey(inv.toClass || ''));
            }

            for (var i = 0; i < myToks.length; i++) {
                var mt = myToks[i].toLowerCase();
                if (mt.indexOf('n:') === 0) continue;
                for (var j = 0; j < targets.length; j++) {
                    if (mt === String(targets[j] || '').toLowerCase()) return true;
                }
            }
            return false;
        },

        _resolveMyUser: function() {
            if (root.MallApp && root.MallApp.user) {
                var mu = root.MallApp.user;
                if (!mu.uid) mu.uid = this._resolveMyUid();
                return mu;
            }
            try {
                var last = JSON.parse(localStorage.getItem('eduMasterLastUser') || 'null');
                var allP = JSON.parse(localStorage.getItem('eduMasterProfiles') || '{}');
                var uid = last ? String(last.uid || last.username || last.id || '') : this._resolveMyUid();
                var prof = (uid && allP && allP[uid]) ? allP[uid] : {};
                if (last || uid) {
                    return {
                        uid: uid,
                        name: (last && last.name) || prof.name || 'Học sinh',
                        class: (last && (last.class || last.className)) || prof.class || prof.className || '',
                        grade: (last && last.grade) || prof.grade || '',
                        mascot: prof.mascot || (last && last.mascot) || 'owl',
                        frame: prof.frame || (last && last.frame) || 'frame-default',
                        totalCorrect: Number(prof.totalCorrect !== undefined ? prof.totalCorrect : (last && last.totalCorrect)) || 0,
                        petAffection: prof.petAffection || (last && last.petAffection) || {},
                        petElo: Number(prof.petElo !== undefined ? prof.petElo : (last && last.petElo)) || 1000,
                        petVitality: (prof.petVitality !== undefined) ? clampVitality(prof.petVitality) : ((last && last.petVitality !== undefined) ? clampVitality(last.petVitality) : 100),
                        petDefenseMode: prof.petDefenseMode || (last && last.petDefenseMode) || 'ask',
                        coins: Number(prof.coins !== undefined ? prof.coins : (last && last.coins)) || 0
                    };
                }
            } catch (e) {}
            return null;
        },

        _detectMyGradeKey: function() {
            var u = this._resolveMyUser() || {};
            var raw = String(u.grade || '') + ' ' + String(u.class || u.className || '');
            if (!raw.trim() && root.EduPet3D && root.EduPet3D._userContext) {
                raw = String(root.EduPet3D._userContext.grade || '') + ' ' + String(root.EduPet3D._userContext.className || '');
            }
            var m = raw.match(/(1[0-2]|[6-9])/);
            if (m && m[1]) return 'Lớp ' + m[1];
            return '';
        },

        _getServerNow: function() {
            return Date.now() + (Number(this._serverTimeOffset) || 0);
        },

        // ====================================================================
        // KHO CÂU HỎI THÔNG MINH V4.1:
        // Tầng 1: Sổ câu sai SRS của chính học sinh (Đúng -> tự trừ/xóa; Sai -> lặp lại)
        // Tầng 2: Ngân hàng đề tĩnh data_exam/_manifest.js theo đúng Khối lớp học sinh
        // Tầng 3: Kho 20 câu dự phòng BUILTIN_QUIZ_POOL
        // ====================================================================
        _normalizeSrsRecord: function(m, idx) {
            if (!m || typeof m !== 'object') return null;
            var qText = String(m.q || m.question || m.text || '').trim();
            if (!qText) return null;
            var rawOpts = Array.isArray(m.options) ? m.options : (Array.isArray(m.a) ? m.a : (Array.isArray(m.opts) ? m.opts : null));
            if (!rawOpts || rawOpts.length < 2) return null;

            var ansIdx = -1;
            if (typeof m.a === 'number') ansIdx = m.a;
            else if (typeof m.correct === 'number') ansIdx = m.correct;
            else if (typeof m.ans === 'number') ansIdx = m.ans;
            else if (typeof m.correctIndex === 'number') ansIdx = m.correctIndex;
            else if (typeof m.correct === 'string' && /^[0-3]$/.test(m.correct)) ansIdx = parseInt(m.correct, 10);
            else if (typeof m.a === 'string' && /^[0-3]$/.test(m.a)) ansIdx = parseInt(m.a, 10);

            if (ansIdx < 0 || ansIdx >= rawOpts.length || ansIdx >= 4) return null;
            var opts4 = [];
            for (var i = 0; i < Math.min(4, rawOpts.length); i++) {
                opts4.push(String(rawOpts[i] !== undefined && rawOpts[i] !== null ? rawOpts[i] : ''));
            }
            var srsKey = String(m.id || m.qid || '') + '||' + qText;
            var subjTag = m.subject ? (' [' + String(m.subject).toUpperCase() + ']') : '';
            return {
                q: '🧠 [Câu sai SRS' + subjTag + '] ' + qText,
                rawQ: qText,
                opts: opts4,
                ans: ansIdx,
                isSrs: true,
                srsId: String(m.id || m.qid || ''),
                srsKey: srsKey,
                srsIndex: idx
            };
        },

        _readLocalMistakesRaw: function(uid) {
            if (!uid) return [];
            try {
                var raw = JSON.parse(localStorage.getItem('eduMasterMistakes_' + uid) || '[]');
                if (Array.isArray(raw)) return raw;
                if (raw && typeof raw === 'object') {
                    var arr = [];
                    for (var k in raw) {
                        if (Object.prototype.hasOwnProperty.call(raw, k) && raw[k]) arr.push(raw[k]);
                    }
                    return arr;
                }
            } catch (e) {}
            return [];
        },

        _writeLocalAndCloudMistakes: function(uid, nextArr) {
            if (!uid) return;
            var cleanArr = Array.isArray(nextArr) ? nextArr : [];
            try {
                localStorage.setItem('eduMasterMistakes_' + uid, JSON.stringify(cleanArr));
            } catch (e) {}

            var db = this._resolveDB();
            if (db) {
                try {
                    db.ref('users/' + safeFbKey(uid) + '/mistakes').set(JSON.parse(JSON.stringify(cleanArr))).catch(function() {});
                } catch (e2) {}
            }

            // Đồng bộ lại huy hiệu số câu SRS trên Linh thú góc màn hình & hồ sơ Mall
            var nowMs = Date.now();
            var dueCnt = 0;
            for (var i = 0; i < cleanArr.length; i++) {
                var item = cleanArr[i];
                if (item && (item.q || item.question) && (!item.nextReviewAt || Number(item.nextReviewAt) <= nowMs)) {
                    dueCnt++;
                }
            }
            if (root.MallApp && root.MallApp.user && root.MallApp.user._studyStats) {
                root.MallApp.user._studyStats.dueSrs = dueCnt;
            }
            if (root.EduPet3D && root.EduPet3D._userContext) {
                root.EduPet3D._userContext.dueSrs = dueCnt;
                if (typeof root.EduPet3D.refreshRoamerBadge === 'function') {
                    root.EduPet3D.refreshRoamerBadge();
                }
            }
        },

        // Tự kéo SRS từ Firebase users/{uid}/mistakes nếu localStorage trên máy này đang trống
        _ensureCloudSrsSynced: function() {
            var uid = this._resolveMyUid();
            var db = this._resolveDB();
            if (!uid || !db || this._srsCloudSyncedUid === uid) return;
            this._srsCloudSyncedUid = uid;

            var localArr = this._readLocalMistakesRaw(uid);
            if (localArr.length > 0) return;

            var self = this;
            db.ref('users/' + safeFbKey(uid) + '/mistakes').once('value').then(function(snap) {
                var val = snap.val();
                if (!val) return;
                var cloudArr = [];
                if (Array.isArray(val)) {
                    cloudArr = val.filter(Boolean);
                } else if (typeof val === 'object') {
                    for (var k in val) {
                        if (Object.prototype.hasOwnProperty.call(val, k) && val[k]) cloudArr.push(val[k]);
                    }
                }
                if (cloudArr.length > 0 && self._readLocalMistakesRaw(uid).length === 0) {
                    try { localStorage.setItem('eduMasterMistakes_' + uid, JSON.stringify(cloudArr)); } catch (e) {}
                }
            }).catch(function() {});
        },

        // Xử lý kết quả trả lời câu SRS: ĐÚNG -> tự xóa khỏi sổ lỗi SRS; SAI -> đặt srsStreak=0 & giữ lại để lặp lại
        _applySrsAnswerOutcome: function(qObj, isCorrect) {
            if (!qObj || !qObj.isSrs) return null;
            var uid = this._resolveMyUid();
            if (!uid) return null;
            var list = this._readLocalMistakesRaw(uid);
            if (!list.length) return null;

            var targetIdx = -1;
            for (var i = 0; i < list.length; i++) {
                var it = list[i];
                if (!it) continue;
                var iq = String(it.q || it.question || it.text || '').trim();
                var iid = String(it.id || it.qid || '');
                if ((qObj.srsId && iid && qObj.srsId === iid) || (qObj.rawQ && iq === qObj.rawQ)) {
                    targetIdx = i;
                    break;
                }
            }
            if (targetIdx === -1) return null;

            if (isCorrect) {
                list.splice(targetIdx, 1);
                this._writeLocalAndCloudMistakes(uid, list);
                return { removed: true, remain: list.length };
            } else {
                // Trả lời sai -> reset streak về 0 và mở hạn ôn ngay để có thể lặp lại tiếp
                if (typeof list[targetIdx] === 'object') {
                    list[targetIdx].srsStreak = 0;
                    list[targetIdx].nextReviewAt = 0;
                    list[targetIdx].wrongCount = (Number(list[targetIdx].wrongCount) || 1) + 1;
                }
                this._writeLocalAndCloudMistakes(uid, list);
                return { removed: false, remain: list.length };
            }
        },

        // Tự động nạp ngân hàng đề data_exam/_manifest.js + data_exam/lop_X_*.js theo đúng khối học sinh
        _loadScriptOnce: function(src, cb) {
            if (this._loadedExamFiles[src] === 'done') {
                if (typeof cb === 'function') cb(true);
                return;
            }
            if (this._loadedExamFiles[src] === 'loading') {
                if (typeof cb === 'function') setTimeout(function() { cb(true); }, 350);
                return;
            }
            var existing = document.querySelector('script[src*="' + src.replace(/^.*\//, '') + '"]');
            if (existing && (src.indexOf('_manifest.js') !== -1 ? Boolean(root.EDU_EXAM_MANIFEST) : true)) {
                this._loadedExamFiles[src] = 'done';
                if (typeof cb === 'function') cb(true);
                return;
            }
            this._loadedExamFiles[src] = 'loading';
            var self = this;
            var sc = document.createElement('script');
            sc.src = src;
            sc.async = true;
            sc.onload = function() {
                self._loadedExamFiles[src] = 'done';
                if (typeof cb === 'function') cb(true);
            };
            sc.onerror = function() {
                self._loadedExamFiles[src] = 'err';
                if (typeof cb === 'function') cb(false);
            };
            document.head.appendChild(sc);
        },

        _pickBestManifestGradeKey: function(manifestGrades, wantedGradeKey) {
            if (!manifestGrades || typeof manifestGrades !== 'object') return '';
            if (wantedGradeKey && manifestGrades[wantedGradeKey]) return wantedGradeKey;

            // Nếu khối của HS chưa có trong manifest (VD Lớp 7), tìm khối gần nhất có sẵn
            var wantedNum = wantedGradeKey ? (parseInt(wantedGradeKey.replace(/\D/g, ''), 10) || 0) : 0;
            var bestKey = '';
            var bestDiff = 999;
            for (var gk in manifestGrades) {
                if (!Object.prototype.hasOwnProperty.call(manifestGrades, gk)) continue;
                if (gk.indexOf('Lớp ') !== 0) continue;
                var gNum = parseInt(gk.replace(/\D/g, ''), 10) || 0;
                if (!gNum) continue;
                var diff = wantedNum ? Math.abs(gNum - wantedNum) : 0;
                if (!bestKey || diff < bestDiff) {
                    bestDiff = diff;
                    bestKey = gk;
                }
            }
            if (bestKey) return bestKey;
            var allKeys = Object.keys(manifestGrades);
            return allKeys.length ? allKeys[0] : '';
        },

        _preloadExamBankForStudent: function(cb) {
            var self = this;
            var wantedGrade = this._detectMyGradeKey();

            var loadGradeSubjects = function() {
                var mf = root.EDU_EXAM_MANIFEST;
                if (!mf || !mf.grades) {
                    if (typeof cb === 'function') cb(false);
                    return;
                }
                var targetGrade = self._pickBestManifestGradeKey(mf.grades, wantedGrade);
                if (!targetGrade || !mf.grades[targetGrade]) {
                    if (typeof cb === 'function') cb(false);
                    return;
                }
                if (self._examBankBootedGrade === targetGrade && root.EDU_EXAM_BANK && root.EDU_EXAM_BANK[targetGrade]) {
                    if (typeof cb === 'function') cb(true);
                    return;
                }
                self._examBankBootedGrade = targetGrade;
                var subjMap = mf.grades[targetGrade];
                var sKeys = Object.keys(subjMap);
                var pending = sKeys.length;
                if (pending === 0) {
                    if (typeof cb === 'function') cb(false);
                    return;
                }
                for (var i = 0; i < sKeys.length; i++) {
                    var info = subjMap[sKeys[i]];
                    if (!info || !info.file) {
                        pending--;
                        if (pending <= 0 && typeof cb === 'function') cb(true);
                        continue;
                    }
                    self._loadScriptOnce('data_exam/' + info.file, function() {
                        pending--;
                        if (pending <= 0 && typeof cb === 'function') cb(true);
                    });
                }
            };

            if (root.EDU_EXAM_MANIFEST && root.EDU_EXAM_MANIFEST.grades) {
                loadGradeSubjects();
            } else {
                this._loadScriptOnce('data_exam/_manifest.js', function(ok) {
                    if (ok && root.EDU_EXAM_MANIFEST) loadGradeSubjects();
                    else if (typeof cb === 'function') cb(false);
                });
            }
        },

        _collectExamBankQuestions: function() {
            var bank = root.EDU_EXAM_BANK;
            if (!bank || typeof bank !== 'object') return [];

            var wantedGrade = this._detectMyGradeKey();
            var gradeKey = '';
            if (wantedGrade && bank[wantedGrade]) {
                gradeKey = wantedGrade;
            } else if (this._examBankBootedGrade && bank[this._examBankBootedGrade]) {
                gradeKey = this._examBankBootedGrade;
            } else {
                var gKeys = Object.keys(bank);
                for (var g = 0; g < gKeys.length; g++) {
                    if (bank[gKeys[g]] && typeof bank[gKeys[g]] === 'object') {
                        gradeKey = gKeys[g];
                        break;
                    }
                }
            }
            if (!gradeKey || !bank[gradeKey]) return [];

            var gradeObj = bank[gradeKey];
            var out = [];
            for (var subj in gradeObj) {
                if (!Object.prototype.hasOwnProperty.call(gradeObj, subj)) continue;
                var pack = gradeObj[subj];
                var qList = (pack && Array.isArray(pack.questions)) ? pack.questions : (Array.isArray(pack) ? pack : []);
                var sTitle = (pack && pack.title) ? pack.title : subj;
                var sIcon = (pack && pack.icon) ? (pack.icon + ' ') : '📘 ';

                for (var i = 0; i < qList.length; i++) {
                    var item = qList[i];
                    if (!item || !item.q) continue;
                    // Loại câu phụ thuộc ảnh hình vẽ hoặc đoạn đọc dài > 360 ký tự để kịp trả lời trong 12s
                    if (item.img && String(item.img).trim() !== '') continue;
                    if (item.passage || String(item.q).length > 360) continue;
                    var opts = Array.isArray(item.a) ? item.a : (Array.isArray(item.options) ? item.options : null);
                    var corr = (typeof item.correct === 'number') ? item.correct : ((typeof item.ans === 'number') ? item.ans : -1);
                    if (!opts || opts.length < 2 || corr < 0 || corr >= opts.length || corr >= 4) continue;

                    var cleanOpts = [];
                    var tooLongOpt = false;
                    for (var oi = 0; oi < Math.min(4, opts.length); oi++) {
                        var os = String(opts[oi] !== undefined && opts[oi] !== null ? opts[oi] : '');
                        if (os.length > 140) tooLongOpt = true;
                        cleanOpts.push(os);
                    }
                    if (tooLongOpt) continue;

                    out.push({
                        q: sIcon + '[' + gradeKey + ' • ' + sTitle + '] ' + String(item.q),
                        rawQ: String(item.q),
                        opts: cleanOpts,
                        ans: corr,
                        isSrs: false,
                        isExamBank: true,
                        examId: String(item.id || (gradeKey + '_' + subj + '_' + i))
                    });
                }
            }
            return out;
        },

        _rememberAskedKey: function(k) {
            if (!k) return;
            this._recentAskedKeys[k] = true;
            this._recentAskedOrder.push(k);
            if (this._recentAskedOrder.length > 45) {
                var old = this._recentAskedOrder.shift();
                delete this._recentAskedKeys[old];
            }
        },

        pickQuizQuestion: function() {
            this._ensureCloudSrsSynced();
            var uid = this._resolveMyUid();

            // 1. ƯU TIÊN TUYỆT ĐỐI (100%): Sổ câu sai SRS của đúng học sinh này
            if (uid) {
                var rawSrs = this._readLocalMistakesRaw(uid);
                var dueSrsPool = [];
                var allSrsPool = [];
                var nowMs = Date.now();
                for (var i = 0; i < rawSrs.length; i++) {
                    var normItem = this._normalizeSrsRecord(rawSrs[i], i);
                    if (!normItem) continue;
                    allSrsPool.push(normItem);
                    if (!rawSrs[i].nextReviewAt || Number(rawSrs[i].nextReviewAt) <= nowMs) {
                        dueSrsPool.push(normItem);
                    }
                }
                var activeSrs = dueSrsPool.length > 0 ? dueSrsPool : allSrsPool;
                if (activeSrs.length > 0) {
                    // Ưu tiên câu chưa vừa hỏi ngay lượt trước nếu trong sổ có từ 2 câu trở lên
                    var freshSrs = [];
                    for (var s = 0; s < activeSrs.length; s++) {
                        if (!this._recentAskedKeys[activeSrs[s].srsKey]) freshSrs.push(activeSrs[s]);
                    }
                    var chosenPool = freshSrs.length > 0 ? freshSrs : activeSrs;
                    var pickedSrs = chosenPool[Math.floor(Math.random() * chosenPool.length)];
                    this._rememberAskedKey(pickedSrs.srsKey);
                    return pickedSrs;
                }
            }

            // 2. KHI KHÔNG CÓ CÂU SRS: Rút trực tiếp từ Ngân hàng đề data_exam đúng khối lớp
            var examPool = this._collectExamBankQuestions();
            if (examPool.length === 0) {
                // Kích hoạt nạp ngầm cho lượt kế tiếp ngay lập tức
                this._preloadExamBankForStudent();
            } else {
                var freshExam = [];
                for (var e = 0; e < examPool.length; e++) {
                    if (!this._recentAskedKeys[examPool[e].examId]) freshExam.push(examPool[e]);
                }
                var eSource = freshExam.length > 0 ? freshExam : examPool;
                var pickedExam = eSource[Math.floor(Math.random() * eSource.length)];
                this._rememberAskedKey(pickedExam.examId);
                return pickedExam;
            }

            // 3. DỰ PHÒNG CUỐI: Kho 20 câu hỏi mặc định BUILTIN_QUIZ_POOL
            return BUILTIN_QUIZ_POOL[Math.floor(Math.random() * BUILTIN_QUIZ_POOL.length)];
        },

        // ====================================================================
        // QUẢN LÝ SINH LỰC (VITALITY), LƯU HỒ SƠ XUYÊN TRANG & 3 CHẾ ĐỘ HỘ VỆ
        // ====================================================================
        _syncLocalVitalityAndMode: function() {
            var uid = this._resolveMyUid() || 'guest';
            var u = this._resolveMyUser();
            var vit = 100;
            var mode = 'ask';

            try {
                var sv = localStorage.getItem('eduPetVitality_' + uid);
                if (sv !== null) vit = clampVitality(sv);
                else if (u && u.petVitality !== undefined) vit = clampVitality(u.petVitality);
            } catch (e) {
                if (u && u.petVitality !== undefined) vit = clampVitality(u.petVitality);
            }

            try {
                var sm = localStorage.getItem('eduPetDefenseMode_' + uid);
                if (sm === 'ask' || sm === 'auto' || sm === 'peace') mode = sm;
                else if (u && (u.petDefenseMode === 'ask' || u.petDefenseMode === 'auto' || u.petDefenseMode === 'peace')) mode = u.petDefenseMode;
            } catch (e2) {
                if (u && u.petDefenseMode) mode = u.petDefenseMode;
            }

            if (vit <= 0 && mode === 'auto') {
                mode = 'peace';
            }

            this._vitality = vit;
            this._defenseMode = mode;
            if (u) {
                u.petVitality = vit;
                u.petDefenseMode = mode;
            }
        },

        _saveVitalityAndMode: function(newVit, newMode, extraPatch) {
            var uid = this._resolveMyUid();
            var u = this._resolveMyUser();
            var vit = clampVitality(newVit !== undefined && newVit !== null ? newVit : this._vitality);
            var mode = newMode || this._defenseMode || 'ask';

            if (vit <= 0 && mode === 'auto') {
                mode = 'peace';
            }

            this._vitality = vit;
            this._defenseMode = mode;

            try {
                if (uid) {
                    localStorage.setItem('eduPetVitality_' + uid, String(vit));
                    localStorage.setItem('eduPetDefenseMode_' + uid, mode);
                }
            } catch (e) {}

            if (u) {
                u.petVitality = vit;
                u.petDefenseMode = mode;
            }

            var patch = extraPatch ? cloneMapES5(extraPatch) : {};
            patch.petVitality = vit;
            patch.petDefenseMode = mode;

            if (root.MallApp && typeof root.MallApp.savePatch === 'function') {
                try { root.MallApp.savePatch(patch); } catch (e2) {}
            } else if (uid) {
                // Đang ở trang khác (snote / exam / roadmap) -> lưu thẳng lên Firebase users/{uid} & eduMasterProfiles
                try {
                    var allP = JSON.parse(localStorage.getItem('eduMasterProfiles') || '{}');
                    if (!allP[uid]) allP[uid] = {};
                    for (var pk in patch) {
                        if (Object.prototype.hasOwnProperty.call(patch, pk)) allP[uid][pk] = patch[pk];
                    }
                    localStorage.setItem('eduMasterProfiles', JSON.stringify(allP));
                } catch (e3) {}
                var db = this._resolveDB();
                if (db) {
                    try { db.ref('users/' + safeFbKey(uid)).update(JSON.parse(JSON.stringify(patch))).catch(function() {}); } catch (e4) {}
                }
            }

            this._publishPublicStance();
        },

        _publishPublicStance: function() {
            var db = this._resolveDB();
            var myUid = this._resolveMyUid();
            var u = this._resolveMyUser();
            if (!db || !myUid || !u) return;
            var payload = {
                uid: String(myUid),
                name: String(u.name || ''),
                className: String(u.class || u.className || ''),
                mode: this._defenseMode || 'ask',
                vitality: clampVitality(this._vitality),
                mascot: u.mascot || 'owl',
                updatedAt: this._getServerNow()
            };
            db.ref(DUEL_STANCES_PATH + '/' + safeFbKey(myUid)).set(payload).catch(function() {});
        },

        setDefenseMode: function(mode) {
            if (mode !== 'ask' && mode !== 'auto' && mode !== 'peace') return;
            if (mode === 'auto' && this._vitality <= 0) {
                this._toast('🩹 Linh thú đang kiệt sức (0% Sinh lực), hãy chăm sóc hồi phục trước khi bật Hộ Vệ!', 'info');
                return;
            }
            this._saveVitalityAndMode(this._vitality, mode);
            var labelMap = {
                ask: '🛡️ Đã bật: Hỏi tôi trước khi Online (Offline nghỉ ngơi)',
                auto: '⚔️ Đã bật: Tự động Hộ Vệ 24/7 (Kể cả Offline vẫn nghênh chiến & báo cáo!)',
                peace: '🕊️ Đã bật: Bế quan Hòa bình (Tắt nhận mọi lời khiêu chiến)'
            };
            this._toast(labelMap[mode], 'success');
            this.renderLobby();
        },

        healWithCoins: function() {
            this._syncLocalVitalityAndMode();
            if (this._vitality >= 100) {
                this._toast('💚 Linh thú đang tràn đầy 100% Sinh lực!', 'info');
                return;
            }
            var u = this._resolveMyUser();
            if (!u) return;
            var curCoins = Number(u.coins) || 0;
            if (curCoins < CARE_PILL_COST) {
                this._toast('⚠️ Bạn cần ' + CARE_PILL_COST + ' 💰 để mua Linh Đan! Bạn có thể bấm "🧠 Ôn 3 câu chữa lành" miễn phí nhé!', 'error');
                return;
            }

            var petId = u.mascot || 'owl';
            var affMap = cloneMapES5(u.petAffection);
            affMap[petId] = (Number(affMap[petId]) || 0) + 8;

            this._saveVitalityAndMode(100, this._defenseMode, {
                coins: curCoins - CARE_PILL_COST,
                petAffection: affMap
            });
            this._playSoundFX('heal');
            this._triggerRoamingPetEmotion('heal');
            try { if (root.confetti) root.confetti({ particleCount: 55, spread: 60, origin: { y: 0.6 } }); } catch (e) {}
            this._toast('💖 Linh thú đã hồi đầy 100% Sinh lực, mở phong ấn cấp độ & +8 Thân mật!', 'success');
            this.renderLobby();
        },

        startCareStudyQuiz: function() {
            this._syncLocalVitalityAndMode();
            if (this._vitality >= 100) {
                this._toast('💚 Linh thú đang sung mãn 100% Sinh lực!', 'info');
                return;
            }
            this._preloadExamBankForStudent();
            this._careQuizState = {
                step: 1,
                total: 3,
                correctCount: 0,
                srsCleared: 0,
                currentQ: this.pickQuizQuestion()
            };
            this.renderCareQuizModal();
        },

        renderCareQuizModal: function() {
            var body = document.getElementById('epb-body');
            var cq = this._careQuizState;
            var u = this._resolveMyUser();
            if (!body || !cq || !u) return;
            var me = this.computeFighter(u);
            var q = cq.currentQ;
            var labels = ['A', 'B', 'C', 'D'];

            var optsHtml = q.opts.map(function(opt, idx) {
                return '<button type="button" onclick="EduPetBattle.answerCareQuiz(' + idx + ')" style="width:100%;text-align:left;padding:10px 12px;margin-bottom:7px;border-radius:12px;background:#1e293b;border:1.5px solid #334155;color:#f8fafc;font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;">' +
                    '<span style="width:24px;height:24px;border-radius:8px;background:#10b981;color:#022c22;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;margin-right:9px;flex-shrink:0;">' + labels[idx] + '</span>' +
                    '<span>' + formatSafeQuizHTML(opt) + '</span>' +
                '</button>';
            }).join('');

            body.innerHTML =
                '<div style="padding:14px;border-radius:18px;background:linear-gradient(135deg,#064e3b,#0f172a);border:2px solid #34d399;">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
                        '<span style="font-size:11.5px;font-weight:900;color:#6ee7b7;text-transform:uppercase;">💊 CHỮA LÀNH BẰNG TRI THỨC (' + cq.step + '/' + cq.total + ')</span>' +
                        '<span style="font-size:10.5px;font-weight:900;color:#fde047;">Đúng: ' + cq.correctCount + '/' + cq.total + '</span>' +
                    '</div>' +
                    '<div style="font-size:11px;color:#cbd5e1;margin-bottom:10px;">Trả lời đúng để truyền năng lượng giúp <b>' + esc(me.petName) + '</b> phục hồi chấn thương' + (q.isSrs ? ' &amp; <b style="color:#6ee7b7;">xóa luôn câu sai SRS</b>!' : '!') + '</div>' +
                    '<div style="padding:11px;border-radius:12px;background:rgba(2,6,23,0.65);border:1px solid rgba(52,211,153,0.3);font-size:13px;font-weight:900;color:#fff;line-height:1.45;margin-bottom:12px;">' + formatSafeQuizHTML(q.q) + '</div>' +
                    '<div>' + optsHtml + '</div>' +
                    '<div style="text-align:right;margin-top:6px;">' +
                        '<button type="button" onclick="EduPetBattle._careQuizState=null;EduPetBattle.renderLobby();" style="padding:6px 12px;border-radius:8px;background:#1e293b;color:#94a3b8;border:1px solid #334155;font-size:10.5px;font-weight:800;cursor:pointer;">↺ Quay lại</button>' +
                    '</div>' +
                '</div>';
            this._typesetQuizMath(body);
        },

        answerCareQuiz: function(idx) {
            var cq = this._careQuizState;
            if (!cq) return;
            var isOk = (idx === cq.currentQ.ans);
            var srsRes = this._applySrsAnswerOutcome(cq.currentQ, isOk);
            if (isOk) {
                cq.correctCount++;
                if (srsRes && srsRes.removed) cq.srsCleared++;
                this._playSoundFX('healStep');
            } else {
                if (root.MallAudioEngine) root.MallAudioEngine.play('error');
            }

            if (cq.step < cq.total) {
                cq.step++;
                cq.currentQ = this.pickQuizQuestion();
                this.renderCareQuizModal();
                return;
            }

            var gainedVit = cq.correctCount * 15;
            var clearedCnt = cq.srsCleared;
            this._careQuizState = null;
            if (gainedVit > 0) {
                var nextVit = Math.min(100, this._vitality + gainedVit);
                var u = this._resolveMyUser();
                var petId = (u && u.mascot) ? u.mascot : 'owl';
                var affMap = cloneMapES5(u ? u.petAffection : {});
                affMap[petId] = (Number(affMap[petId]) || 0) + cq.correctCount * 3;
                this._saveVitalityAndMode(nextVit, this._defenseMode, { petAffection: affMap });
                this._playSoundFX('heal');
                this._triggerRoamingPetEmotion('heal');
                this._toast('💚 Đúng ' + cq.correctCount + '/3 câu! Hồi +' + gainedVit + '% Sinh lực' + (clearedCnt > 0 ? (' & xóa ' + clearedCnt + ' câu sai SRS!') : '!'), 'success');
            } else {
                this._toast('😅 Chưa đúng câu nào, hãy thử ôn lại lần nữa để chữa cho Linh thú nhé!', 'info');
            }
            this.renderLobby();
        },

        // ====================================================================
        // CSS & ÂM THANH CẢM XÚC ESPORTS
        // ====================================================================
        injectStyles: function() {
            if (document.getElementById('epb-styles-v4')) return;
            var old = document.getElementById('epb-styles');
            if (old && old.parentNode) old.parentNode.removeChild(old);

            var css = '' +
                '@-webkit-keyframes epbLungeRight{0%{-webkit-transform:translateX(0);}45%{-webkit-transform:translateX(44px) scale(1.14);}100%{-webkit-transform:translateX(0);}}' +
                '@keyframes epbLungeRight{0%{transform:translateX(0);}45%{transform:translateX(44px) scale(1.14);}100%{transform:translateX(0);}}' +
                '@-webkit-keyframes epbLungeLeft{0%{-webkit-transform:translateX(0);}45%{-webkit-transform:translateX(-44px) scale(1.14);}100%{-webkit-transform:translateX(0);}}' +
                '@keyframes epbLungeLeft{0%{transform:translateX(0);}45%{transform:translateX(-44px) scale(1.14);}100%{transform:translateX(0);}}' +
                '@-webkit-keyframes epbHitShake{0%,100%{-webkit-transform:translateX(0);}20%{-webkit-transform:translateX(-9px) rotate(-3deg);}45%{-webkit-transform:translateX(9px) rotate(3deg);}70%{-webkit-transform:translateX(-6px);}}' +
                '@keyframes epbHitShake{0%,100%{transform:translateX(0);}20%{transform:translateX(-9px) rotate(-3deg);}45%{transform:translateX(9px) rotate(3deg);}70%{transform:translateX(-6px);}}' +
                '@-webkit-keyframes epbFloatDmg{0%{opacity:1;-webkit-transform:translateY(0) scale(0.9);}40%{opacity:1;-webkit-transform:translateY(-24px) scale(1.2);}100%{opacity:0;-webkit-transform:translateY(-46px) scale(0.95);}}' +
                '@keyframes epbFloatDmg{0%{opacity:1;transform:translateY(0) scale(0.9);}40%{opacity:1;transform:translateY(-24px) scale(1.2);}100%{opacity:0;transform:translateY(-46px) scale(0.95);}}' +
                '@-webkit-keyframes epbPulseAlert{0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,0.75),0 18px 45px rgba(0,0,0,0.92);}50%{box-shadow:0 0 0 12px rgba(251,191,36,0),0 18px 45px rgba(0,0,0,0.92);}}' +
                '@keyframes epbPulseAlert{0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,0.75),0 18px 45px rgba(0,0,0,0.92);}50%{box-shadow:0 0 0 12px rgba(251,191,36,0),0 18px 45px rgba(0,0,0,0.92);}}' +
                '@-webkit-keyframes epbVictoryJump{0%,100%{-webkit-transform:translateY(0) scale(1);}35%{-webkit-transform:translateY(-18px) scale(1.13) rotate(-4deg);}55%{-webkit-transform:translateY(-14px) scale(1.13) rotate(4deg);}75%{-webkit-transform:translateY(-6px) scale(1.06);}}' +
                '@keyframes epbVictoryJump{0%,100%{transform:translateY(0) scale(1);}35%{transform:translateY(-18px) scale(1.13) rotate(-4deg);}55%{transform:translateY(-14px) scale(1.13) rotate(4deg);}75%{transform:translateY(-6px) scale(1.06);}}' +
                '@-webkit-keyframes epbGoldAura{0%,100%{box-shadow:0 0 18px rgba(250,204,21,0.45),inset 0 0 18px rgba(16,185,129,0.25);}50%{box-shadow:0 0 36px rgba(250,204,21,0.85),inset 0 0 28px rgba(16,185,129,0.45);}}' +
                '@keyframes epbGoldAura{0%,100%{box-shadow:0 0 18px rgba(250,204,21,0.45),inset 0 0 18px rgba(16,185,129,0.25);}50%{box-shadow:0 0 36px rgba(250,204,21,0.85),inset 0 0 28px rgba(16,185,129,0.45);}}' +
                '@-webkit-keyframes epbDefeatSlump{0%{-webkit-transform:translateY(0) rotate(0deg);}30%{-webkit-transform:translateX(-6px) translateY(6px) rotate(-8deg);}60%{-webkit-transform:translateX(4px) translateY(10px) rotate(-10deg);}100%{-webkit-transform:translateY(10px) scale(0.88) rotate(-9deg);}}' +
                '@keyframes epbDefeatSlump{0%{transform:translateY(0) rotate(0deg);}30%{transform:translateX(-6px) translateY(6px) rotate(-8deg);}60%{transform:translateX(4px) translateY(10px) rotate(-10deg);}100%{transform:translateY(10px) scale(0.88) rotate(-9deg);}}' +
                '@-webkit-keyframes epbTearDrop{0%{opacity:0;-webkit-transform:translateY(-4px) scale(0.7);}30%{opacity:1;}100%{opacity:0;-webkit-transform:translateY(22px) scale(1.05);}}' +
                '@keyframes epbTearDrop{0%{opacity:0;transform:translateY(-4px) scale(0.7);}30%{opacity:1;}100%{opacity:0;transform:translateY(22px) scale(1.05);}}' +
                '@-webkit-keyframes epbInjuryTremble{0%,100%{-webkit-transform:translateX(0) scale(0.92);}50%{-webkit-transform:translateX(-2px) translateY(2px) scale(0.92);}}' +
                '@keyframes epbInjuryTremble{0%,100%{transform:translateX(0) scale(0.92);}50%{transform:translateX(-2px) translateY(2px) scale(0.92);}}' +
                '@-webkit-keyframes epbRedFlash{0%{background:rgba(225,29,72,0.42);}100%{background:transparent;}}' +
                '@keyframes epbRedFlash{0%{background:rgba(225,29,72,0.42);}100%{background:transparent;}}' +
                '.epb-lunge-r{-webkit-animation:epbLungeRight 0.42s ease;animation:epbLungeRight 0.42s ease;}' +
                '.epb-lunge-l{-webkit-animation:epbLungeLeft 0.42s ease;animation:epbLungeLeft 0.42s ease;}' +
                '.epb-hit{-webkit-animation:epbHitShake 0.38s ease;animation:epbHitShake 0.38s ease;}' +
                '.epb-duel-alert{-webkit-animation:epbPulseAlert 1.2s infinite;animation:epbPulseAlert 1.2s infinite;}' +
                '.epb-victory-jump{-webkit-animation:epbVictoryJump 0.95s ease-in-out infinite;animation:epbVictoryJump 0.95s ease-in-out infinite;filter:drop-shadow(0 0 14px rgba(250,204,21,0.85));}' +
                '.epb-victory-stage{-webkit-animation:epbGoldAura 1.5s ease-in-out infinite;animation:epbGoldAura 1.5s ease-in-out infinite;border-color:#fbbf24 !important;}' +
                '.epb-defeat-slump{-webkit-animation:epbDefeatSlump 0.75s ease forwards;animation:epbDefeatSlump 0.75s ease forwards;-webkit-filter:grayscale(0.65) brightness(0.78);filter:grayscale(0.65) brightness(0.78);}' +
                '.epb-injured-idle{-webkit-animation:epbInjuryTremble 1.6s ease-in-out infinite;animation:epbInjuryTremble 1.6s ease-in-out infinite;-webkit-filter:grayscale(0.38) brightness(0.88);filter:grayscale(0.38) brightness(0.88);}' +
                '.epb-defeat-flash{-webkit-animation:epbRedFlash 0.7s ease-out;animation:epbRedFlash 0.7s ease-out;}' +
                '.epb-tear-fx{position:absolute;top:24px;left:50%;margin-left:18px;font-size:15px;pointer-events:none;z-index:32;-webkit-animation:epbTearDrop 1.2s infinite;animation:epbTearDrop 1.2s infinite;}' +
                '.epb-bandage-fx{position:absolute;top:12px;left:50%;margin-left:-34px;font-size:16px;pointer-events:none;z-index:33;-webkit-transform:rotate(-18deg);transform:rotate(-18deg);filter:drop-shadow(0 2px 4px rgba(0,0,0,0.8));}' +
                '@-webkit-keyframes epbUltCallout{0%{opacity:0;-webkit-transform:translateY(10px) scale(0.75);}18%{opacity:1;-webkit-transform:translateY(-4px) scale(1.08);}82%{opacity:1;-webkit-transform:translateY(-8px) scale(1);}100%{opacity:0;-webkit-transform:translateY(-18px) scale(0.95);}}' +
                '@keyframes epbUltCallout{0%{opacity:0;transform:translateY(10px) scale(0.75);}18%{opacity:1;transform:translateY(-4px) scale(1.08);}82%{opacity:1;transform:translateY(-8px) scale(1);}100%{opacity:0;transform:translateY(-18px) scale(0.95);}}' +
                '.epb-ult-banner{position:absolute;top:-14px;left:50%;margin-left:-88px;width:176px;padding:4px 8px;border-radius:999px;text-align:center;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.03em;color:#ffffff;pointer-events:none;z-index:35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 4px 18px rgba(0,0,0,0.85);-webkit-animation:epbUltCallout 1.25s ease-out forwards;animation:epbUltCallout 1.25s ease-out forwards;}' +
                '.epb-dmg-pop{position:absolute;top:6px;left:50%;margin-left:-48px;width:96px;text-align:center;font-weight:900;font-size:16px;pointer-events:none;z-index:34;text-shadow:0 2px 8px rgba(0,0,0,0.95);-webkit-animation:epbFloatDmg 0.85s ease-out forwards;animation:epbFloatDmg 0.85s ease-out forwards;}' +
                'html[data-edu-gfx="lite"] .epb-lunge-r,html[data-edu-gfx="lite"] .epb-lunge-l,html[data-edu-gfx="lite"] .epb-hit,html[data-edu-gfx="lite"] .epb-victory-jump,html[data-edu-gfx="lite"] .epb-injured-idle{-webkit-animation:none !important;animation:none !important;}';
            var st = document.createElement('style');
            st.id = 'epb-styles-v4';
            st.type = 'text/css';
            st.appendChild(document.createTextNode(css));
            document.head.appendChild(st);
        },

        _playSoundFX: function(type) {
            try {
                var AC = root.AudioContext || root.webkitAudioContext;
                if (!AC) return;
                if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
                if (!root.__eduSharedAudioCtx) root.__eduSharedAudioCtx = new AC();
                var ctx = root.__eduSharedAudioCtx;
                if (ctx.state === 'suspended') ctx.resume();

                var seq = [];
                if (type === 'horn') {
                    seq = [{ f: 523.25, d: 0.12, t: 'triangle' }, { f: 659.25, d: 0.12, t: 'triangle' }, { f: 783.99, d: 0.22, t: 'triangle' }];
                } else if (type === 'victory') {
                    seq = [
                        { f: 523.25, d: 0.11, t: 'triangle' },
                        { f: 659.25, d: 0.11, t: 'triangle' },
                        { f: 783.99, d: 0.11, t: 'triangle' },
                        { f: 1046.50, d: 0.34, t: 'triangle' }
                    ];
                } else if (type === 'defeat') {
                    seq = [
                        { f: 392.00, d: 0.18, t: 'sine' },
                        { f: 349.23, d: 0.18, t: 'sine' },
                        { f: 311.13, d: 0.22, t: 'sine' },
                        { f: 261.63, d: 0.42, t: 'sine' }
                    ];
                } else if (type === 'heal') {
                    seq = [{ f: 587.33, d: 0.10, t: 'sine' }, { f: 783.99, d: 0.12, t: 'sine' }, { f: 987.77, d: 0.24, t: 'sine' }];
                } else if (type === 'healStep') {
                    seq = [{ f: 659.25, d: 0.12, t: 'sine' }, { f: 880.00, d: 0.16, t: 'sine' }];
                }

                var offset = 0;
                for (var i = 0; i < seq.length; i++) {
                    var n = seq[i];
                    var osc = ctx.createOscillator();
                    var g = ctx.createGain();
                    osc.type = n.t || 'triangle';
                    osc.frequency.value = n.f;
                    var t0 = ctx.currentTime + offset;
                    g.gain.setValueAtTime(0.14, t0);
                    g.gain.exponentialRampToValueAtTime(0.001, t0 + n.d);
                    osc.connect(g);
                    g.connect(ctx.destination);
                    osc.start(t0);
                    osc.stop(t0 + n.d + 0.02);
                    offset += n.d * 0.92;
                }
            } catch (e) {}
        },

        _triggerRoamingPetEmotion: function(kind, customMsg) {
            if (this._isBusyDoingExam()) return;
            var pet = root.EduPet3D || root.RoamingPet || null;
            var msg = customMsg || '';
            if (!msg) {
                if (kind === 'victory') msg = '🏆 Tuyệt đỉnh chủ nhân ơi! Ta đại thắng rực rỡ trên Võ Đài rồi!! ✨';
                else if (kind === 'defeat') msg = '🩹 Hu hu đau quá chủ nhân ơi... Ta bị thương mất Sinh lực rồi, mau chăm sóc cho ta nhé 😢';
                else if (kind === 'heal') msg = '💚 Aaa khỏe khoắn quá! Sinh lực tràn trề, sức mạnh tiến hóa đã trở lại rồi! ✨';
            }
            if (pet) {
                try {
                    if (typeof pet.show === 'function') pet.show();
                    else if (typeof pet.toggleMinimize === 'function' && pet._isMinimized && pet.getGraphicsTier && pet.getGraphicsTier() !== 'lite') pet.toggleMinimize(false);
                } catch (e0) {}
                try {
                    if (typeof pet.say === 'function') pet.say(msg);
                    else if (typeof pet.interactRoamer === 'function') pet.interactRoamer(msg);
                    else if (typeof pet.showBubble === 'function') pet.showBubble(msg, 7500);
                } catch (e1) {}
            }
        },

        wakeUpRoamingPetForDuel: function(inv) {
            if (this._isBusyDoingExam()) return;
            this._playSoundFX('horn');
            var msg = '⚔️ Chủ nhân ơi! ' + (inv.fromName || 'Đối thủ') + ' đang thả ' + (inv.petName || 'Linh thú') + ' thách đấu kìa! Bấm Chấp nhận ở góc phải để xuất chiến nhé!';

            try { localStorage.removeItem('eduPetHidden'); localStorage.removeItem('roamingPetHidden'); } catch (e) {}
            var petHostIds = ['ep3d-roamer', 'ep3d-roaming-root', 'edu-roaming-pet', 'roaming-pet-root', 'ep3d-widget'];
            for (var i = 0; i < petHostIds.length; i++) {
                var hostEl = document.getElementById(petHostIds[i]);
                if (hostEl) {
                    hostEl.style.opacity = '1';
                    hostEl.style.visibility = 'visible';
                }
            }
            this._triggerRoamingPetEmotion('duel', msg);
        },

        _getDailyKey: function() {
            var d = new Date();
            var m = d.getMonth() + 1;
            var day = d.getDate();
            var uid = this._resolveMyUid() || 'guest';
            return 'eduPetBattleCnt_' + uid + '_' + d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
        },

        getDailyCount: function() {
            try { return parseInt(localStorage.getItem(this._getDailyKey()) || '0', 10) || 0; } catch (e) { return 0; }
        },

        computeFighter: function(userObj) {
            var u = userObj || {};
            var petId = u.mascot || 'owl';
            var petMeta = (root.EDU_MALL && root.EDU_MALL.getPet) ? root.EDU_MALL.getPet(petId) : { id: petId, name: 'Linh Thú', rarity: 'common', img: '' };
            var tc = Number(u.totalCorrect) || 0;
            var stageObj = (root.EDU_MALL && root.EDU_MALL.getPetStage) ? root.EDU_MALL.getPetStage(tc) : { stage: 1, label: 'Cấp 1' };
            var baseStage = stageObj.stage || 1;
            var affXp = Number((u.petAffection && u.petAffection[petId]) || 0);
            var affLv = calcAffectionLevel(affXp);

            var vitality = u.isBot ? 100 : clampVitality(u.petVitality);
            var isInjured = (!u.isBot && vitality < INJURY_THRESHOLD);
            var effectiveStage = (isInjured && baseStage > 1) ? (baseStage - 1) : baseStage;
            var injuryMult = isInjured ? 0.75 : 1.0;

            var rarBonusMap = { common: 0, rare: 12, epic: 26, legendary: 42 };
            var rarB = rarBonusMap[petMeta.rarity] || 0;

            var hasSoul = false;
            if (root.EDU_MALL && typeof root.EDU_MALL.getSoulLink === 'function') {
                var sl = root.EDU_MALL.getSoulLink(u.frame || 'frame-default', petId);
                hasSoul = Boolean(sl && sl.active);
            }

            var srsClean = Boolean(u._studyStats && u._studyStats.dueSrs === 0 && tc >= 5);

            var rawHp = 480 + Math.min(400, tc * 0.75) + (effectiveStage - 1) * 95 + rarB * 2.5;
            var rawAtk = 42 + (effectiveStage - 1) * 14 + affLv * 5 + rarB * 0.6;
            var maxHp = Math.round(rawHp * injuryMult);
            var atk = Math.round(rawAtk * injuryMult);
            var critPct = Math.max(5, 12 + (hasSoul ? 15 : 0) + (effectiveStage === 3 ? 5 : 0) - (isInjured ? 5 : 0));
            var initShield = (srsClean && !isInjured) ? Math.round(maxHp * 0.12) : 0;

            var stageName = (petMeta.stageNames && petMeta.stageNames[effectiveStage - 1]) ? petMeta.stageNames[effectiveStage - 1] : petMeta.name;
            var ult = PET_ULTIMATES[petId] || PET_ULTIMATES.owl;

            return {
                uid: u.uid || '',
                dbKey: u.dbKey || u.uid || '',
                ownerName: u.name || 'Học sinh',
                className: u.class || u.className || '',
                petId: petId,
                petName: stageName || 'Linh Thú',
                baseStage: baseStage,
                stage: effectiveStage,
                vitality: vitality,
                isInjured: isInjured,
                defenseMode: u.petDefenseMode || 'ask',
                affLv: affLv,
                rarity: petMeta.rarity || 'common',
                maxHp: maxHp,
                hp: maxHp,
                shield: initShield,
                atk: atk,
                critPct: critPct,
                rage: 15,
                quizStreak: 0,
                defending: false,
                hasSoul: hasSoul,
                srsClean: srsClean,
                ult: ult,
                elo: Number(u.petElo) || 1000,
                isBot: Boolean(u.isBot)
            };
        },

        // ====================================================================
        // SỔ CHIẾN BÁO HỘ VỆ KHI VẮNG MẶT (HIỂN THỊ TRÊN MỌI TRANG KHI ONLINE)
        // ====================================================================
        _pushDefenseReportToOpponent: function(oppObj, challengerFighter, challengerWon) {
            if (!oppObj || oppObj.isBot) return;
            var db = this._resolveDB();
            var oppKey = safeFbKey(oppObj.uid || oppObj.dbKey || '');
            if (!db || !oppKey) return;

            var defenderWon = !challengerWon;
            var repId = 'rep_' + Date.now() + '_' + Math.floor(Math.random() * 999);
            var reportPayload = {
                id: repId,
                ts: this._getServerNow(),
                attackerUid: String(challengerFighter.uid || ''),
                attackerName: String(challengerFighter.ownerName || 'Đối thủ'),
                attackerPet: String(challengerFighter.petName || 'Linh Thú'),
                defenderWon: defenderWon,
                vitDelta: defenderWon ? -5 : -25,
                goldDelta: defenderWon ? 20 : 5,
                eloDelta: defenderWon ? 12 : 0
            };
            db.ref(DUEL_REPORTS_PATH + '/' + oppKey + '/' + repId).set(reportPayload).catch(function() {});
        },

        checkDefenseReportsOnOnline: function() {
            if (this._isBusyDoingExam()) return;
            var self = this;
            var db = this._resolveDB();
            var myToks = this._collectMyTokens();
            var myUid = this._resolveMyUid();
            if (!db || !myUid) return;

            var keysToCheck = [safeFbKey(myUid)];
            for (var i = 0; i < myToks.length; i++) {
                if (myToks[i].indexOf('nc:') === 0 || myToks[i].indexOf('n:') === 0) continue;
                var sk = safeFbKey(myToks[i]);
                if (sk && keysToCheck.indexOf(sk) === -1) keysToCheck.push(sk);
            }

            var collected = [];
            var refsToClean = [];
            Promise.all(keysToCheck.map(function(k) {
                return db.ref(DUEL_REPORTS_PATH + '/' + k).once('value').then(function(snap) {
                    var val = snap.val();
                    if (val && typeof val === 'object') {
                        refsToClean.push(DUEL_REPORTS_PATH + '/' + k);
                        for (var rid in val) {
                            if (Object.prototype.hasOwnProperty.call(val, rid) && val[rid]) {
                                collected.push(val[rid]);
                            }
                        }
                    }
                }).catch(function() {});
            })).then(function() {
                if (!collected.length || self._isBusyDoingExam()) return;
                collected.sort(function(a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); });

                for (var c = 0; c < refsToClean.length; c++) {
                    db.ref(refsToClean[c]).remove().catch(function() {});
                }

                self._syncLocalVitalityAndMode();
                var totalVitDelta = 0, totalGold = 0, totalElo = 0, wins = 0, losses = 0;
                for (var j = 0; j < collected.length; j++) {
                    var r = collected[j];
                    totalVitDelta += Number(r.vitDelta) || 0;
                    totalGold += Number(r.goldDelta) || 0;
                    totalElo += Number(r.eloDelta) || 0;
                    if (r.defenderWon) wins++; else losses++;
                }

                var oldVit = self._vitality;
                var nextVit = clampVitality(oldVit + totalVitDelta);
                var u = self._resolveMyUser();
                var extra = {};
                if (u) {
                    extra.coins = (Number(u.coins) || 0) + totalGold;
                    extra.petElo = (Number(u.petElo) || 1000) + totalElo;
                }
                self._saveVitalityAndMode(nextVit, self._defenseMode, extra);

                if (losses > 0 && nextVit < INJURY_THRESHOLD) {
                    self._playSoundFX('defeat');
                    self._triggerRoamingPetEmotion('defeat', '🩹 Chủ nhân ơi! Lúc người vắng mặt có ' + collected.length + ' kẻ tới khiêu chiến, ta bị thương còn ' + nextVit + '% Sinh lực rồi, mau chăm sóc ta!');
                } else if (wins >= losses) {
                    self._playSoundFX('victory');
                    self._triggerRoamingPetEmotion('victory', '🏆 Chủ nhân ơi! Khi người vắng mặt ta đã hộ vệ thắng ' + wins + '/' + collected.length + ' trận, mang về +' + totalGold + ' Vàng!');
                } else {
                    self._playSoundFX('horn');
                    self._triggerRoamingPetEmotion('duel', '📜 Chủ nhân ơi! Có Chiến Báo Hộ Vệ mới (' + wins + ' Thắng / ' + losses + ' Thua), xem chi tiết ngay nhé!');
                }

                self._pendingReports = collected;
                self.showDefenseReportBanner(collected, oldVit, nextVit, totalGold, totalElo);
            });
        },

        showDefenseReportBanner: function(reports, oldVit, nextVit, totalGold, totalElo) {
            var oldEl = document.getElementById('epb-report-modal');
            if (oldEl && oldEl.parentNode) oldEl.parentNode.removeChild(oldEl);
            this.injectStyles();

            var wins = 0, losses = 0;
            for (var i = 0; i < reports.length; i++) {
                if (reports[i].defenderWon) wins++; else losses++;
            }
            var injured = nextVit < INJURY_THRESHOLD;
            var u = this._resolveMyUser();
            var me = this.computeFighter(u || {});
            var onMall = Boolean(root.MallApp);

            var petVis = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(me.petId, me.stage, { size: 74, pedestal: true, allowGlb: false })
                : '<span style="font-size:40px;">🐾</span>';

            var rows = reports.slice(-6).reverse().map(function(r) {
                return '<div style="padding:8px 10px;border-radius:10px;background:#020617;border:1px solid ' + (r.defenderWon ? 'rgba(52,211,153,0.35)' : 'rgba(244,63,94,0.35)') + ';margin-bottom:6px;font-size:11px;display:flex;justify-content:space-between;align-items:center;">' +
                    '<div style="min-width:0;padding-right:8px;">' +
                        '<div style="font-weight:900;color:' + (r.defenderWon ? '#6ee7b7' : '#fda4af') + ';">' + (r.defenderWon ? '🏆 Hộ Vệ Thắng' : '🩹 Hộ Vệ Thất Thủ') + ' trước ' + esc(r.attackerName) + '</div>' +
                        '<div style="font-size:10px;color:#94a3b8;margin-top:1px;">Linh thú đối phương: ' + esc(r.attackerPet) + '</div>' +
                    '</div>' +
                    '<div style="text-align:right;font-size:10px;font-weight:800;flex-shrink:0;">' +
                        '<div style="color:#fbbf24;">+' + (r.goldDelta || 0) + ' 💰' + (r.eloDelta ? (' • +' + r.eloDelta + ' 🏆') : '') + '</div>' +
                        '<div style="color:#fb7185;">' + (r.vitDelta || 0) + '% ❤️ Sinh lực</div>' +
                    '</div>' +
                '</div>';
            }).join('');

            var ov = document.createElement('div');
            ov.id = 'epb-report-modal';
            ov.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:10008;background:rgba(2,6,23,0.88);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Be Vietnam Pro",-apple-system,sans-serif;';
            ov.innerHTML =
                '<div style="width:100%;max-width:440px;max-height:85vh;background:#0f172a;border:2px solid ' + (injured ? '#fb7185' : '#fbbf24') + ';border-radius:22px;padding:16px;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.9);display:flex;flex-direction:column;">' +
                    '<div style="text-align:center;margin-bottom:10px;">' +
                        '<div style="position:relative;display:inline-block;" class="' + (injured ? 'epb-defeat-slump' : 'epb-victory-jump') + '">' +
                            (injured ? '<span class="epb-bandage-fx">🩹</span><span class="epb-tear-fx">💧</span>' : '') +
                            petVis +
                        '</div>' +
                        '<h3 style="margin:6px 0 2px;font-size:15px;font-weight:900;color:' + (injured ? '#fda4af' : '#fde047') + ';">' + (injured ? '🩹 LINH THÚ BỊ THƯƠNG KHI HỘ VỆ!' : '📜 CHIẾN BÁO LINH THÚ HỘ VỆ') + '</h3>' +
                        '<div style="font-size:11.5px;color:#cbd5e1;">Thắng <b style="color:#34d399;">' + wins + '</b> • Thua <b style="color:#fb7185;">' + losses + '</b> • Thu về <b style="color:#fbbf24;">+' + totalGold + ' 💰</b>' + (totalElo > 0 ? (' &amp; <b style="color:#34d399;">+' + totalElo + ' 🏆 ELO</b>') : '') + '</div>' +
                        '<div style="font-size:11px;margin-top:4px;color:' + (injured ? '#fda4af' : '#6ee7b7') + ';font-weight:800;">❤️ Sinh lực: ' + oldVit + '% ➔ ' + nextVit + '%' + (injured ? ' (Tạm thời giảm cấp — cần chăm sóc!)' : '') + '</div>' +
                    '</div>' +
                    '<div style="flex:1;min-height:0;overflow-y:auto;margin-bottom:12px;">' + rows + '</div>' +
                    '<div style="display:flex;">' +
                        '<button type="button" id="epb-rep-care" style="flex:1.3;padding:10px;border-radius:12px;background:linear-gradient(135deg,#10b981,#059669);color:#022c22;border:none;font-size:12px;font-weight:900;cursor:pointer;margin-right:8px;">' + (nextVit < 100 ? '💊 Mở Võ Đài Chăm Sóc' : '⚔️ Mở Võ Đài') + '</button>' +
                        '<button type="button" id="epb-rep-close" style="flex:0.7;padding:10px;border-radius:12px;background:#1e293b;color:#cbd5e1;border:1px solid #475569;font-size:12px;font-weight:800;cursor:pointer;">Đóng</button>' +
                    '</div>' +
                '</div>';
            document.body.appendChild(ov);

            document.getElementById('epb-rep-close').onclick = function() {
                if (ov.parentNode) ov.parentNode.removeChild(ov);
            };
            document.getElementById('epb-rep-care').onclick = function() {
                if (ov.parentNode) ov.parentNode.removeChild(ov);
                if (onMall) EduPetBattle.open();
                else root.location.href = 'mall.html?openBattle=1';
            };
        },

        // ====================================================================
        // NẠP DANH SÁCH ĐỐI THỦ TOÀN HỆ SINH THÁI (MALL + S-NOTE + EXAM + ROADMAP)
        // ====================================================================
        loadOpponents: function(cb, forceRefresh) {
            var self = this;
            var db = this._resolveDB();

            if (!forceRefresh && this._opponents.length > 0 && this._lastFetchTs && (Date.now() - this._lastFetchTs < 12000)) {
                if (typeof cb === 'function') cb(this._opponents);
                return;
            }

            if (!db) {
                this._opponents = AI_BOTS.slice();
                if (typeof cb === 'function') cb(this._opponents);
                return;
            }

            Promise.all([
                db.ref('users').once('value'),
                db.ref('mall_presence/global').once('value').catch(function() { return { val: function() { return {}; } }; }),
                db.ref('online_users').once('value').catch(function() { return { val: function() { return {}; } }; }),
                db.ref(DUEL_STANCES_PATH).once('value').catch(function() { return { val: function() { return {}; } }; })
            ]).then(function(results) {
                var val = (results[0] && results[0].val) ? (results[0].val() || {}) : {};
                var presMall = (results[1] && results[1].val) ? (results[1].val() || {}) : {};
                var presGlobal = (results[2] && results[2].val) ? (results[2].val() || {}) : {};
                var stancesMap = (results[3] && results[3].val) ? (results[3].val() || {}) : {};
                var nowMs = self._getServerNow();

                var activeTokensMap = {};
                var mallPresenceEntries = [];

                function markActive(keyStr, node, levelVal) {
                    if (!node) return;
                    var ts = (typeof node === 'number') ? node : Number(node.ts || node.lastSeen || node.updatedAt || node.onlineAt || 0);
                    var fresh = Boolean((ts > 0 && Math.abs(nowMs - ts) < 300000) || (ts === 0 && (node.online === true || node.name)));
                    if (!fresh) return;
                    function reg(t) {
                        var s = normKey(t);
                        if (!s) return;
                        if (!activeTokensMap[s] || activeTokensMap[s] < levelVal) activeTokensMap[s] = levelVal;
                    }
                    reg(keyStr);
                    if (typeof node === 'object') {
                        reg(node.uid);
                        reg(node.username);
                        reg(node.id);
                        if (node.name) {
                            reg('nc:' + normKey(node.name) + '|' + normKey(node.class || node.className || ''));
                        }
                        if (levelVal === 2 && node.name) {
                            mallPresenceEntries.push({ key: keyStr, node: node });
                        }
                    }
                }

                for (var pk in presMall) {
                    if (Object.prototype.hasOwnProperty.call(presMall, pk)) markActive(pk, presMall[pk], 2);
                }
                for (var ok in presGlobal) {
                    if (Object.prototype.hasOwnProperty.call(presGlobal, ok)) markActive(ok, presGlobal[ok], 1);
                }

                var stanceLookup = {};
                for (var sk in stancesMap) {
                    if (!Object.prototype.hasOwnProperty.call(stancesMap, sk)) continue;
                    var stObj = stancesMap[sk];
                    if (!stObj) continue;
                    stanceLookup[normKey(sk)] = stObj;
                    if (stObj.uid) stanceLookup[normKey(stObj.uid)] = stObj;
                    if (stObj.name) stanceLookup['nc:' + normKey(stObj.name) + '|' + normKey(stObj.className || '')] = stObj;
                    // Học sinh vừa phát tín hiệu stance từ trang S-Note/Exam/Roadmap trong 4 phút gần nhất -> cũng là đang Online!
                    if (stObj.updatedAt && Math.abs(nowMs - Number(stObj.updatedAt)) < 240000) {
                        markActive(sk, stObj, 1);
                    }
                }

                var arr = [];
                var coveredTokens = {};

                for (var k in val) {
                    if (!Object.prototype.hasOwnProperty.call(val, k)) continue;
                    var u = val[k];
                    if (!u || !u.name) continue;

                    var uClass = u.class || u.className || '';
                    var uToks = [String(k)];
                    if (u.uid && String(u.uid) !== String(k)) uToks.push(String(u.uid));
                    if (u.username) uToks.push(String(u.username));
                    if (u.id) uToks.push(String(u.id));
                    uToks.push('nc:' + normKey(u.name) + '|' + normKey(uClass));

                    if (self._isMe(uToks)) continue;

                    var onlLv = 0;
                    var matchedStance = null;
                    for (var ti = 0; ti < uToks.length; ti++) {
                        var tk = normKey(uToks[ti]);
                        coveredTokens[tk] = true;
                        if (activeTokensMap[tk] && activeTokensMap[tk] > onlLv) onlLv = activeTokensMap[tk];
                        if (!matchedStance && stanceLookup[tk]) matchedStance = stanceLookup[tk];
                    }

                    for (var mi = 0; mi < mallPresenceEntries.length; mi++) {
                        var mp = mallPresenceEntries[mi];
                        var mpNc = 'nc:' + normKey(mp.node.name) + '|' + normKey(mp.node.class || mp.node.className || '');
                        if (mpNc === ('nc:' + normKey(u.name) + '|' + normKey(uClass))) {
                            if (uToks.indexOf(String(mp.key)) === -1) uToks.push(String(mp.key));
                            if (mp.node.uid && uToks.indexOf(String(mp.node.uid)) === -1) uToks.push(String(mp.node.uid));
                            coveredTokens[normKey(mp.key)] = true;
                            onlLv = 2;
                        }
                    }

                    var oppMode = (matchedStance && matchedStance.mode) ? matchedStance.mode : (u.petDefenseMode || 'ask');
                    var oppVit = (matchedStance && matchedStance.vitality !== undefined)
                        ? clampVitality(matchedStance.vitality)
                        : clampVitality(u.petVitality);

                    arr.push({
                        uid: String(u.uid || k),
                        dbKey: String(k),
                        targetTokens: uToks,
                        name: u.name,
                        className: uClass,
                        mascot: u.mascot || 'owl',
                        frame: u.frame || 'frame-default',
                        totalCorrect: Number(u.totalCorrect) || 0,
                        petAffection: u.petAffection || {},
                        petElo: Number(u.petElo) || 1000,
                        petVitality: oppVit,
                        petDefenseMode: oppMode,
                        onlineLevel: onlLv,
                        isOnline: onlLv > 0,
                        isBot: false
                    });
                }

                for (var mj = 0; mj < mallPresenceEntries.length; mj++) {
                    var mEntry = mallPresenceEntries[mj];
                    var mNode = mEntry.node;
                    var mClass = mNode.class || mNode.className || '';
                    var mNc = 'nc:' + normKey(mNode.name) + '|' + normKey(mClass);
                    var mToks = [String(mEntry.key)];
                    if (mNode.uid && mToks.indexOf(String(mNode.uid)) === -1) mToks.push(String(mNode.uid));
                    mToks.push(mNc);
                    if (self._isMe(mToks)) continue;
                    if (coveredTokens[normKey(mEntry.key)] || coveredTokens[mNc]) continue;

                    coveredTokens[normKey(mEntry.key)] = true;
                    var st2 = stanceLookup[normKey(mEntry.key)] || stanceLookup[mNc] || null;
                    arr.push({
                        uid: String(mNode.uid || mEntry.key),
                        dbKey: String(mEntry.key),
                        targetTokens: mToks,
                        name: mNode.name,
                        className: mClass,
                        mascot: mNode.mascot || 'owl',
                        frame: mNode.frame || 'frame-default',
                        totalCorrect: Number(mNode.totalCorrect) || 0,
                        petAffection: mNode.petAffection || {},
                        petElo: Number(mNode.petElo) || 1000,
                        petVitality: st2 ? clampVitality(st2.vitality) : 100,
                        petDefenseMode: st2 ? (st2.mode || 'ask') : 'ask',
                        onlineLevel: 2,
                        isOnline: true,
                        isBot: false
                    });
                }

                arr.sort(function(a, b) {
                    if (b.onlineLevel !== a.onlineLevel) return b.onlineLevel - a.onlineLevel;
                    var aAuto = a.petDefenseMode === 'auto' ? 1 : 0;
                    var bAuto = b.petDefenseMode === 'auto' ? 1 : 0;
                    if (bAuto !== aAuto) return bAuto - aAuto;
                    if (b.petElo !== a.petElo) return b.petElo - a.petElo;
                    return b.totalCorrect - a.totalCorrect;
                });

                self._opponents = arr.concat(AI_BOTS);
                self._lastFetchTs = Date.now();
                if (typeof cb === 'function') cb(self._opponents);
            }).catch(function() {
                self._opponents = AI_BOTS.slice();
                if (typeof cb === 'function') cb(self._opponents);
            });
        },

        close: function() {
            this.leavePvPRoom(true);
            if (this._turnTimer) { clearTimeout(this._turnTimer); this._turnTimer = null; }
            if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
            this._quizState = null;
            this._careQuizState = null;
            this._battle = null;
            this._autoMode = false;
            var ov = document.getElementById('epb-modal');
            if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
        },

        open: function(targetUid, skipLobbyRender) {
            var myUser = this._resolveMyUser();
            if (!myUser) return;
            this._syncLocalVitalityAndMode();
            this._ensureCloudSrsSynced();
            this._preloadExamBankForStudent();
            this.injectStyles();
            this.initRealtimeInbox();
            this._publishPublicStance();

            var existingModal = document.getElementById('epb-modal');
            if (!existingModal) {
                this._activeTab = 'lobby';
                this._searchQuery = '';
                var ov = document.createElement('div');
                ov.id = 'epb-modal';
                ov.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:9996;background:rgba(2,6,23,0.92);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Be Vietnam Pro",-apple-system,sans-serif;';
                ov.onclick = function(ev) { if (ev.target === ov) EduPetBattle.close(); };

                ov.innerHTML =
                    '<div onclick="event.stopPropagation()" style="width:100%;max-width:560px;max-height:85vh;background:#0f172a;border:2px solid rgba(251,191,36,0.55);border-radius:24px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,0.85);color:#f8fafc;">' +
                        '<div style="padding:12px 16px;background:linear-gradient(135deg,#1e1b4b,#312e81);border-bottom:1px solid #334155;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">' +
                            '<div>' +
                                '<h3 style="margin:0;font-size:15px;font-weight:900;color:#fde047;text-transform:uppercase;letter-spacing:0.04em;">⚔️ Võ Đài Linh Thú 3D <span style="font-size:10px;color:#34d399;">V4.1</span></h3>' +
                                '<p style="margin:2px 0 0;font-size:10.5px;color:#c7d2fe;font-weight:700;">Ôn SRS tự xóa câu sai • Đề chuẩn Khối lớp • Thách đấu xuyên trang 24/7</p>' +
                            '</div>' +
                            '<button type="button" onclick="EduPetBattle.close()" style="width:30px;height:30px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:1px solid #475569;font-weight:900;cursor:pointer;">✕</button>' +
                        '</div>' +
                        '<div id="epb-body" style="flex:1;min-height:0;overflow-y:auto;padding:14px;background:#020617;-webkit-overflow-scrolling:touch;">' +
                            '<div style="text-align:center;padding:30px;color:#94a3b8;font-size:12px;font-weight:700;">⏳ Đang mở cổng Võ Đài Linh Thú...</div>' +
                        '</div>' +
                    '</div>';

                document.body.appendChild(ov);
            }

            if (skipLobbyRender) return;

            var self = this;
            this.loadOpponents(function(list) {
                if (targetUid) {
                    var tLow = normKey(targetUid);
                    var foundIdx = -1;
                    for (var i = 0; i < list.length; i++) {
                        if (normKey(list[i].uid) === tLow || normKey(list[i].dbKey) === tLow) { foundIdx = i; break; }
                        if (list[i].targetTokens) {
                            for (var j = 0; j < list[i].targetTokens.length; j++) {
                                if (normKey(list[i].targetTokens[j]) === tLow) { foundIdx = i; break; }
                            }
                        }
                        if (foundIdx >= 0) break;
                    }
                    if (foundIdx >= 0) {
                        self.initiateChallenge(foundIdx);
                        return;
                    }
                }
                self.renderLobby();
            }, true);
        },

        refreshOpponents: function() {
            var body = document.getElementById('epb-body');
            if (body) {
                body.innerHTML = '<div style="text-align:center;padding:28px;color:#38bdf8;font-size:12px;font-weight:800;">🔄 Đang quét người chơi Online toàn trường &amp; Linh thú Hộ Vệ...</div>';
            }
            var self = this;
            this.loadOpponents(function() {
                self.renderLobby();
            }, true);
        },

        onSearchInput: function(val) {
            this._searchQuery = String(val || '');
            this.renderOpponentRowsOnly();
        },

        switchViewTab: function(tab) {
            this._activeTab = tab === 'rank' ? 'rank' : 'lobby';
            this.renderLobby();
        },

        _buildOpponentRowsHTML: function() {
            var q = normKey(this._searchQuery);
            var shown = 0;
            var html = '';
            for (var idx = 0; idx < this._opponents.length; idx++) {
                var opp = this._opponents[idx];
                if (q) {
                    var hay = normKey(opp.name + ' ' + (opp.className || ''));
                    if (hay.indexOf(q) === -1) continue;
                } else if (shown >= 35 && !opp.isBot && !opp.isOnline && opp.petDefenseMode !== 'auto') {
                    continue;
                }
                shown++;
                var f = EduPetBattle.computeFighter(opp);

                var onlineTag = opp.onlineLevel === 2
                    ? ' <span style="padding:1px 6px;border-radius:6px;background:rgba(16,185,129,0.25);color:#34d399;font-size:9px;font-weight:900;">🟢 DẠO MALL</span>'
                    : (opp.isOnline
                        ? ' <span style="padding:1px 6px;border-radius:6px;background:rgba(56,189,248,0.2);color:#38bdf8;font-size:9px;font-weight:900;">🟢 ĐANG HỌC</span>'
                        : '');

                var stanceTag = '';
                if (!opp.isBot) {
                    if (opp.petDefenseMode === 'peace' || f.vitality <= 0) {
                        stanceTag = ' <span style="padding:1px 6px;border-radius:6px;background:rgba(148,163,184,0.18);color:#cbd5e1;font-size:9px;font-weight:800;">🕊️ BẾ QUAN</span>';
                    } else if (opp.petDefenseMode === 'auto') {
                        stanceTag = ' <span style="padding:1px 6px;border-radius:6px;background:rgba(245,158,11,0.22);color:#fde047;font-size:9px;font-weight:900;">⚔️ HỘ VỆ 24/7</span>';
                    }
                    if (f.isInjured && f.vitality > 0) {
                        stanceTag += ' <span style="padding:1px 5px;border-radius:6px;background:rgba(244,63,94,0.22);color:#fda4af;font-size:9px;font-weight:900;">🩹 ' + f.vitality + '%</span>';
                    }
                }

                var badge = opp.isBot
                    ? '<span style="padding:1px 6px;border-radius:6px;background:rgba(245,158,11,0.2);color:#fbbf24;font-size:9px;font-weight:900;">AI LUYỆN TẬP</span>'
                    : '<span style="padding:1px 6px;border-radius:6px;background:rgba(56,189,248,0.18);color:#7dd3fc;font-size:9px;font-weight:900;">Lớp ' + esc(f.className || '---') + '</span>' + onlineTag + stanceTag;

                var btns = '';
                if (opp.isBot) {
                    btns = '<button type="button" onclick="EduPetBattle.challengeByIndex(' + idx + ')" style="padding:7px 12px;border-radius:10px;background:linear-gradient(135deg,#e11d48,#f97316);color:#fff;border:none;font-size:11px;font-weight:900;cursor:pointer;flex-shrink:0;">⚔️ Đấu AI</button>';
                } else if (opp.petDefenseMode === 'peace' || f.vitality <= 0) {
                    btns = '<span style="padding:6px 10px;border-radius:10px;background:#1e293b;color:#64748b;border:1px solid #334155;font-size:10px;font-weight:800;flex-shrink:0;">🕊️ Bế quan</span>';
                } else if (opp.isOnline) {
                    btns = '<button type="button" onclick="EduPetBattle.initiateChallenge(' + idx + ')" style="padding:7px 11px;border-radius:10px;background:linear-gradient(135deg,#10b981,#0284c7);color:#fff;border:none;font-size:10.5px;font-weight:900;cursor:pointer;flex-shrink:0;">⚡ Mời đấu 1vs1</button>';
                } else if (opp.petDefenseMode === 'auto') {
                    btns = '<button type="button" onclick="EduPetBattle.initiateChallenge(' + idx + ')" style="padding:7px 11px;border-radius:10px;background:linear-gradient(135deg,#d97706,#e11d48);color:#fff;border:none;font-size:10.5px;font-weight:900;cursor:pointer;flex-shrink:0;">⚔️ Đấu Hộ Vệ</button>';
                } else {
                    btns = '<button type="button" onclick="EduPetBattle.initiateChallenge(' + idx + ')" title="Gửi lời mời xuyên trang nếu bạn này đang học trên S-Note / Exam" style="padding:7px 10px;border-radius:10px;background:#1e293b;color:#94a3b8;border:1px solid #334155;font-size:10px;font-weight:800;cursor:pointer;flex-shrink:0;">🔔 Gửi lời mời</button>';
                }

                html += '<div style="padding:10px 12px;border-radius:14px;background:#0f172a;border:1px solid ' + (opp.onlineLevel === 2 ? '#10b981' : (opp.isOnline ? 'rgba(56,189,248,0.45)' : (opp.petDefenseMode === 'auto' ? 'rgba(245,158,11,0.45)' : '#1e293b'))) + ';margin-bottom:7px;display:flex;align-items:center;justify-content:space-between;">' +
                    '<div style="min-width:0;padding-right:8px;">' +
                        '<div style="font-size:12px;font-weight:900;color:#ffffff;">' + esc(f.ownerName) + ' ' + badge + '</div>' +
                        '<div style="font-size:10.5px;color:#94a3b8;margin-top:2px;">🐾 ' + esc(f.petName) + ' (Lv.' + f.stage + (f.isInjured ? '↓' : '') + ') • ❤️ ' + f.maxHp + ' • ⚔️ ' + f.atk + ' • 🏆 ' + f.elo + '</div>' +
                    '</div>' +
                    btns +
                '</div>';
            }
            if (!html) {
                html = '<div style="text-align:center;padding:18px;color:#94a3b8;font-size:11.5px;">Không tìm thấy đối thủ phù hợp.</div>';
            }
            return html;
        },

        renderOpponentRowsOnly: function() {
            var box = document.getElementById('epb-opp-list');
            if (box) box.innerHTML = this._buildOpponentRowsHTML();
        },

        renderLobby: function() {
            var body = document.getElementById('epb-body');
            var myUser = this._resolveMyUser();
            if (!body || !myUser) return;
            this._syncLocalVitalityAndMode();
            var me = this.computeFighter(myUser);
            var myUid = this._resolveMyUid();
            var remain = Math.max(0, MAX_DAILY_REWARDS - this.getDailyCount());
            var srsCount = this._readLocalMistakesRaw(myUid).length;

            var myPetVisual = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(me.petId, me.stage, { size: 70, pedestal: false, allowGlb: false })
                : '<span style="font-size:36px;">🐾</span>';

            var vitColor = me.vitality >= 70 ? '#10b981' : (me.vitality >= INJURY_THRESHOLD ? '#f59e0b' : '#f43f5e');
            var vitStatusText = me.vitality <= 0
                ? '🆘 Kiệt sức (0%) — Đang tự Bế quan!'
                : (me.isInjured
                    ? ('🩹 Trọng thương (' + me.vitality + '%) — Tạm rớt Lv.' + me.baseStage + '➔Lv.' + me.stage + ' & -25% sức mạnh!')
                    : ('💚 Sung mãn (' + me.vitality + '%) — 100% phong độ'));

            var careHtml = me.vitality < 100
                ? ('<div style="display:flex;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(148,163,184,0.25);">' +
                        '<button type="button" onclick="EduPetBattle.startCareStudyQuiz()" style="flex:1.15;padding:7px 8px;border-radius:10px;background:linear-gradient(135deg,#10b981,#059669);color:#022c22;border:none;font-size:10.5px;font-weight:900;cursor:pointer;margin-right:6px;">🧠 Ôn 3 câu chữa lành (Free)</button>' +
                        '<button type="button" onclick="EduPetBattle.healWithCoins()" style="flex:0.95;padding:7px 8px;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#022c22;border:none;font-size:10.5px;font-weight:900;cursor:pointer;">💊 Linh Đan (' + CARE_PILL_COST + ' 💰)</button>' +
                   '</div>')
                : '';

            var qSourceBadge = srsCount > 0
                ? ('🧠 Đạn Tuyệt chiêu: <b style="color:#fda4af;">' + srsCount + ' câu sai SRS</b> (Đúng tự xóa!)')
                : ('📘 Đạn Tuyệt chiêu: <b style="color:#38bdf8;">Ngân hàng đề ' + esc(this._detectMyGradeKey() || 'Exam') + '</b>');

            var myCard =
                '<div style="padding:12px;border-radius:18px;background:linear-gradient(135deg,rgba(30,41,59,0.96),rgba(15,23,42,0.98));border:1.5px solid ' + (me.isInjured ? '#f43f5e' : 'rgba(56,189,248,0.45)') + ';margin-bottom:10px;">' +
                    '<div style="display:flex;align-items:center;">' +
                        '<div style="position:relative;width:74px;height:74px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-right:10px;" class="' + (me.isInjured ? 'epb-injured-idle' : '') + '">' +
                            (me.isInjured ? '<span class="epb-bandage-fx">🩹</span><span class="epb-tear-fx">💧</span>' : '') +
                            myPetVisual +
                        '</div>' +
                        '<div style="min-width:0;flex:1;">' +
                            '<div style="font-size:13px;font-weight:900;color:#ffffff;">' + esc(me.petName) + ' <span style="font-size:10.5px;color:' + (me.isInjured ? '#fda4af' : '#38bdf8') + ';">(Lv.' + me.stage + (me.isInjured && me.baseStage > me.stage ? (' / Gốc Lv.' + me.baseStage) : '') + ')</span></div>' +
                            '<div style="font-size:10.5px;color:#cbd5e1;margin-top:2px;">❤️ HP: <b>' + me.maxHp + '</b> • ⚔️ ATK: <b>' + me.atk + '</b> • ⚡ Crit: <b>' + me.critPct + '%</b></div>' +
                            '<div style="margin-top:5px;">' +
                                '<div style="display:flex;justify-content:space-between;font-size:9.5px;font-weight:800;color:' + vitColor + ';margin-bottom:2px;"><span>' + vitStatusText + '</span></div>' +
                                '<div style="height:6px;border-radius:999px;background:#020617;overflow:hidden;border:1px solid #334155;"><div style="height:100%;width:' + me.vitality + '%;background:' + vitColor + ';transition:width 0.35s;"></div></div>' +
                            '</div>' +
                            '<div style="font-size:9.5px;color:#94a3b8;margin-top:4px;">🏆 ELO: <b style="color:#34d399;">' + me.elo + '</b> • Thưởng: <b style="color:#fbbf24;">' + remain + '/' + MAX_DAILY_REWARDS + '</b> • ' + qSourceBadge + '</div>' +
                        '</div>' +
                    '</div>' +
                    careHtml +
                '</div>';

            var mCur = this._defenseMode;
            var stanceBar =
                '<div style="padding:8px 10px;border-radius:14px;background:#0f172a;border:1px solid #1e293b;margin-bottom:10px;">' +
                    '<div style="font-size:10px;font-weight:800;color:#94a3b8;margin-bottom:6px;">🛡️ Chế độ tiếp nhận khiêu chiến của Linh thú (Hoạt động xuyên mọi trang):</div>' +
                    '<div style="display:flex;">' +
                        '<button type="button" onclick="EduPetBattle.setDefenseMode(\'ask\')" style="flex:1;padding:6px 4px;border-radius:9px;border:1px solid ' + (mCur === 'ask' ? '#38bdf8' : '#334155') + ';background:' + (mCur === 'ask' ? 'rgba(56,189,248,0.2)' : '#020617') + ';color:' + (mCur === 'ask' ? '#7dd3fc' : '#94a3b8') + ';font-size:10px;font-weight:900;cursor:pointer;margin-right:5px;">🛡️ Hỏi khi Online</button>' +
                        '<button type="button" onclick="EduPetBattle.setDefenseMode(\'auto\')" style="flex:1.1;padding:6px 4px;border-radius:9px;border:1px solid ' + (mCur === 'auto' ? '#fbbf24' : '#334155') + ';background:' + (mCur === 'auto' ? 'rgba(245,158,11,0.22)' : '#020617') + ';color:' + (mCur === 'auto' ? '#fde047' : '#94a3b8') + ';font-size:10px;font-weight:900;cursor:pointer;margin-right:5px;">⚔️ Tự Hộ Vệ 24/7</button>' +
                        '<button type="button" onclick="EduPetBattle.setDefenseMode(\'peace\')" style="flex:0.95;padding:6px 4px;border-radius:9px;border:1px solid ' + (mCur === 'peace' ? '#94a3b8' : '#334155') + ';background:' + (mCur === 'peace' ? 'rgba(148,163,184,0.22)' : '#020617') + ';color:' + (mCur === 'peace' ? '#f8fafc' : '#94a3b8') + ';font-size:10px;font-weight:900;cursor:pointer;">🕊️ Bế quan</button>' +
                    '</div>' +
                '</div>';

            var tabBar =
                '<div style="display:flex;margin-bottom:8px;">' +
                    '<button type="button" onclick="EduPetBattle.switchViewTab(\'lobby\')" style="flex:1;padding:7px;border-radius:10px;border:none;font-size:11px;font-weight:900;cursor:pointer;margin-right:6px;' + (this._activeTab === 'lobby' ? 'background:#4f46e5;color:#fff;' : 'background:#1e293b;color:#94a3b8;') + '">⚔️ Chọn Đối Thủ</button>' +
                    '<button type="button" onclick="EduPetBattle.switchViewTab(\'rank\')" style="flex:1;padding:7px;border-radius:10px;border:none;font-size:11px;font-weight:900;cursor:pointer;margin-right:6px;' + (this._activeTab === 'rank' ? 'background:#d97706;color:#fff;' : 'background:#1e293b;color:#94a3b8;') + '">🏆 BXH Võ Đài</button>' +
                    '<button type="button" onclick="EduPetBattle.refreshOpponents()" title="Quét lại danh sách Online & Hộ Vệ" style="padding:7px 10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#38bdf8;font-size:11px;font-weight:900;cursor:pointer;">🔄</button>' +
                '</div>';

            var listHtml = '';
            if (this._activeTab === 'rank') {
                var ranked = this._opponents.filter(function(o) { return !o.isBot; }).concat([myUser]);
                ranked.sort(function(a, b) { return (Number(b.petElo) || 1000) - (Number(a.petElo) || 1000); });
                listHtml = ranked.slice(0, 15).map(function(u, idx) {
                    var f = EduPetBattle.computeFighter(u);
                    var isMe = String(u.uid) === String(myUid);
                    var medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : ('#' + (idx + 1))));
                    return '<div style="padding:9px 11px;border-radius:12px;background:' + (isMe ? 'rgba(79,70,229,0.22)' : '#0f172a') + ';border:1px solid ' + (isMe ? '#818cf8' : '#1e293b') + ';margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;">' +
                        '<div style="min-width:0;padding-right:8px;">' +
                            '<span style="font-weight:900;color:#fde047;margin-right:6px;">' + medal + '</span>' +
                            '<span style="font-size:12px;font-weight:900;color:#fff;">' + esc(f.ownerName) + '</span>' +
                            '<span style="font-size:10px;color:#94a3b8;margin-left:5px;">(' + esc(f.petName) + ')</span>' +
                        '</div>' +
                        '<span style="font-size:11px;font-weight:900;color:#34d399;flex-shrink:0;">🏆 ' + f.elo + '</span>' +
                    '</div>';
                }).join('');
            } else {
                var searchBar =
                    '<div style="margin-bottom:8px;">' +
                        '<input type="text" value="' + esc(this._searchQuery) + '" oninput="EduPetBattle.onSearchInput(this.value)" placeholder="🔍 Tìm nhanh tên bạn học hoặc lớp (VD: thư, 12A1)..." style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:11px;background:#0f172a;border:1px solid #334155;color:#f8fafc;font-size:11.5px;outline:none;" />' +
                    '</div>';
                listHtml = searchBar + '<div id="epb-opp-list">' + this._buildOpponentRowsHTML() + '</div>';
            }

            body.innerHTML = myCard + stanceBar + tabBar + listHtml;
        },

        initiateChallenge: function(idx) {
            var opp = this._opponents[idx];
            if (!opp) return;
            this._syncLocalVitalityAndMode();
            if (this._vitality <= 0) {
                this._toast('🩹 Linh thú của bạn đã cạn 0% Sinh lực! Hãy bấm Chăm sóc trước khi ra trận nhé!', 'error');
                return;
            }
            if (opp.isBot) {
                this.startBattle(opp, false);
                return;
            }
            if (opp.petDefenseMode === 'peace' || clampVitality(opp.petVitality) <= 0) {
                this._toast('🕊️ Linh thú của ' + opp.name + ' đang Bế quan nghỉ dưỡng, không nhận khiêu chiến!', 'info');
                return;
            }
            if (!opp.isOnline && opp.petDefenseMode === 'auto') {
                this.startBattle(opp, true);
                return;
            }
            this.sendPvPInvite(idx);
        },

        challengeByIndex: function(idx) {
            var opp = this._opponents[idx];
            if (!opp) return;
            this._syncLocalVitalityAndMode();
            if (this._vitality <= 0) {
                this._toast('🩹 Linh thú đang kiệt sức (0% Sinh lực), hãy chăm sóc trước!', 'error');
                return;
            }
            this.startBattle(opp, false);
        },

        // ====================================================================
        // ĐẤU VỚI AI HOẶC LINH THÚ HỘ VỆ (OFFLINE AUTO-GUARD)
        // ====================================================================
        startBattle: function(oppUser, isGuardBattle) {
            if (this._turnTimer) { clearTimeout(this._turnTimer); this._turnTimer = null; }
            if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
            this._quizState = null;
            this._autoMode = false;
            var myUser = this._resolveMyUser();
            if (!myUser) return;
            this._syncLocalVitalityAndMode();
            this._preloadExamBankForStudent();
            var p1 = this.computeFighter(myUser);
            var p2 = this.computeFighter(oppUser);
            this._battle = {
                p1: p1,
                p2: p2,
                oppRaw: oppUser,
                isGuardBattle: Boolean(isGuardBattle),
                turn: 1,
                busy: false,
                ended: false,
                winner: null,
                logs: ['⚔️ ' + (isGuardBattle ? 'Trận đấu Hộ Vệ bắt đầu! ' : 'Trận đấu bắt đầu! ') + p1.petName + ' đối đầu ' + p2.petName + '!']
            };
            if (p1.isInjured) this._battle.logs.push('🩹 ' + p1.petName + ' đang mang thương tích (' + p1.vitality + '% Sinh lực)!');
            if (p1.shield > 0) this._battle.logs.push('🛡️ Sổ lỗi SRS sạch kích hoạt Khiên +' + p1.shield + ' HP cho ' + p1.petName + '!');
            this.renderBattleStage();
        },

        renderBattleStage: function(fx) {
            var body = document.getElementById('epb-body');
            var b = this._battle;
            if (!body || !b) return;
            var p1 = b.p1, p2 = b.p2;
            var hp1Pct = Math.max(0, Math.min(100, Math.round((p1.hp / p1.maxHp) * 100)));
            var hp2Pct = Math.max(0, Math.min(100, Math.round((p2.hp / p2.maxHp) * 100)));
            var r1Pct = Math.min(100, p1.rage);
            var r2Pct = Math.min(100, p2.rage);

            var v1 = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(p1.petId, p1.stage, { size: 96, pedestal: true, allowGlb: false })
                : '<span style="font-size:48px;">🐾</span>';
            var v2 = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(p2.petId, p2.stage, { size: 96, pedestal: true, allowGlb: false })
                : '<span style="font-size:48px;">🐾</span>';

            var cls1 = (fx && fx.p1Cls) ? fx.p1Cls : (p1.isInjured && !b.ended ? 'epb-injured-idle' : '');
            var cls2 = (fx && fx.p2Cls) ? fx.p2Cls : (p2.isInjured && !b.ended ? 'epb-injured-idle' : '');
            var stageExtraCls = '';
            var extraDecor1 = p1.isInjured && !b.ended ? '<span class="epb-bandage-fx">🩹</span>' : '';
            var extraDecor2 = p2.isInjured && !b.ended ? '<span class="epb-bandage-fx">🩹</span>' : '';

            if (b.ended) {
                if (b.winner === 'p1') {
                    cls1 = 'epb-victory-jump';
                    cls2 = 'epb-defeat-slump';
                    stageExtraCls = 'epb-victory-stage';
                    extraDecor2 = '<span class="epb-bandage-fx">🩹</span><span class="epb-tear-fx">💧</span>';
                } else {
                    cls1 = 'epb-defeat-slump';
                    cls2 = 'epb-victory-jump';
                    stageExtraCls = 'epb-defeat-flash';
                    extraDecor1 = '<span class="epb-bandage-fx">🩹</span><span class="epb-tear-fx">💧</span>';
                }
            }

            var pop1 = (fx && fx.p1Pop) ? ('<div class="epb-dmg-pop" style="color:' + (fx.p1PopCol || '#f43f5e') + ';">' + esc(fx.p1Pop) + '</div>') : '';
            var pop2 = (fx && fx.p2Pop) ? ('<div class="epb-dmg-pop" style="color:' + (fx.p2PopCol || '#fde047') + ';">' + esc(fx.p2Pop) + '</div>') : '';
            var ult1 = (fx && fx.p1Ult) ? ('<div class="epb-ult-banner" style="background:linear-gradient(135deg,' + (fx.p1Ult.color || '#f59e0b') + ',#e11d48);border:1.5px solid #fef08a;">' + fx.p1Ult.icon + ' ' + (fx.p1Ult.boosted ? 'SIÊU ' : '') + esc(fx.p1Ult.name) + (fx.p1Ult.boosted ? ' x2!' : '!') + '</div>') : '';
            var ult2 = (fx && fx.p2Ult) ? ('<div class="epb-ult-banner" style="background:linear-gradient(135deg,' + (fx.p2Ult.color || '#e11d48') + ',#7c3aed);border:1.5px solid #fda4af;">' + fx.p2Ult.icon + ' ' + esc(fx.p2Ult.name) + '!</div>') : '';

            var controlsHtml = '';
            if (b.ended) {
                var won = b.winner === 'p1';
                controlsHtml =
                    '<div style="padding:13px;border-radius:16px;background:' + (won ? 'linear-gradient(135deg,rgba(16,185,129,0.22),rgba(234,179,8,0.16))' : 'linear-gradient(135deg,rgba(244,63,94,0.2),rgba(15,23,42,0.95))') + ';border:1.5px solid ' + (won ? '#fbbf24' : '#fb7185') + ';text-align:center;">' +
                        '<div style="font-size:15.5px;font-weight:900;color:' + (won ? '#fde047' : '#fda4af') + ';">' + (won ? '🏆 ĐẠI THẮNG HUY HOÀNG! LINH THÚ PHẤN KHÍCH!' : '🩹 THẤT BẠI! LINH THÚ BỊ THƯƠNG & BUỒN BÃ...') + '</div>' +
                        '<div style="font-size:11px;color:#f8fafc;margin-top:4px;font-weight:700;">' + esc(b.rewardSummary || '') + '</div>' +
                        '<div style="font-size:10.5px;color:' + (won ? '#6ee7b7' : '#fda4af') + ';margin-top:3px;font-weight:800;">' + esc(b.vitalitySummary || '') + '</div>' +
                        '<div style="display:flex;margin-top:10px;">' +
                            '<button type="button" onclick="EduPetBattle.renderLobby()" style="flex:1.2;padding:9px;border-radius:12px;background:' + (won ? '#4f46e5' : '#10b981') + ';color:' + (won ? '#fff' : '#022c22') + ';border:none;font-size:12px;font-weight:900;cursor:pointer;margin-right:8px;">' + (won ? '⚔️ Tiếp tục chinh chiến' : '💊 Về Sảnh Chăm Sóc Linh Thú') + '</button>' +
                            '<button type="button" onclick="EduPetBattle.close()" style="padding:9px 14px;border-radius:12px;background:#1e293b;color:#cbd5e1;border:1px solid #475569;font-size:12px;font-weight:900;cursor:pointer;">Đóng</button>' +
                        '</div>' +
                    '</div>';
            } else {
                var dis = b.busy ? 'disabled style="opacity:0.55;cursor:not-allowed;' : 'style="cursor:pointer;';
                controlsHtml =
                    '<div style="display:flex;margin-bottom:8px;">' +
                        '<button type="button" ' + dis + 'flex:1;padding:10px 6px;border-radius:12px;background:#2563eb;color:#fff;border:none;font-size:11.5px;font-weight:900;margin-right:6px;" onclick="EduPetBattle.playerAction(\'attack\')">⚔️ Tấn công</button>' +
                        '<button type="button" ' + dis + 'flex:1;padding:10px 6px;border-radius:12px;background:#0f766e;color:#fff;border:none;font-size:11.5px;font-weight:900;margin-right:6px;" onclick="EduPetBattle.playerAction(\'defend\')">🛡️ Thủ &amp; Hồi</button>' +
                        '<button type="button" ' + (b.busy ? 'disabled style="opacity:0.55;cursor:not-allowed;' : 'style="cursor:pointer;box-shadow:0 0 16px rgba(251,191,36,0.75);') + 'flex:1.35;padding:10px 6px;border-radius:12px;background:linear-gradient(135deg,#f59e0b,#e11d48);color:#fff;border:none;font-size:11.5px;font-weight:900;" onclick="EduPetBattle.playerAction(\'ult\')">⭐ Tuyệt chiêu' + (p1.quizStreak > 0 ? (' (x' + (p1.quizStreak + 1) + ')') : '') + '</button>' +
                    '</div>' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                        '<button type="button" onclick="EduPetBattle.toggleAuto()" style="padding:5px 10px;border-radius:8px;background:' + (this._autoMode ? '#059669' : '#1e293b') + ';color:#fff;border:1px solid #334155;font-size:10px;font-weight:800;cursor:pointer;">' + (this._autoMode ? '⚡ Đang tự đánh...' : '⚡ Tự đánh nhanh') + '</button>' +
                        '<button type="button" onclick="EduPetBattle.renderLobby()" style="padding:5px 10px;border-radius:8px;background:#1e293b;color:#94a3b8;border:1px solid #334155;font-size:10px;font-weight:800;cursor:pointer;">↺ Quay lại Sảnh</button>' +
                    '</div>';
            }

            var logHtml = b.logs.slice(-4).map(function(line) {
                return '<div style="font-size:11px;color:#cbd5e1;margin-bottom:3px;line-height:1.35;">• ' + esc(line) + '</div>';
            }).join('');

            body.innerHTML =
                '<div class="' + stageExtraCls + '" style="padding:14px 10px;border-radius:18px;background:radial-gradient(circle at 50% 45%, rgba(79,70,229,0.28), #020617 85%);border:1.5px solid #334155;margin-bottom:10px;">' +
                    '<div style="text-align:center;font-size:10px;font-weight:900;color:#94a3b8;text-transform:uppercase;margin-bottom:10px;">Hiệp ' + b.turn + ' • ' + (b.isGuardBattle ? '⚔️ Công Phá Linh Thú Hộ Vệ' : '🤖 Đấu Luyện Tập AI') + '</div>' +
                    '<div style="display:flex;align-items:flex-end;justify-content:space-between;">' +
                        '<div style="width:46%;text-align:center;position:relative;">' +
                            ult1 + pop1 + extraDecor1 +
                            '<div class="' + cls1 + '" style="display:flex;justify-content:center;min-height:102px;align-items:flex-end;">' + v1 + '</div>' +
                            '<div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p1.petName) + ' (Lv.' + p1.stage + ')</div>' +
                            '<div style="font-size:9.5px;color:#94a3b8;margin-bottom:4px;">' + esc(p1.ownerName) + '</div>' +
                            '<div style="height:10px;border-radius:999px;background:#1e293b;overflow:hidden;border:1px solid #334155;"><div style="height:100%;width:' + hp1Pct + '%;background:linear-gradient(90deg,#10b981,#34d399);transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:10px;font-weight:800;color:#6ee7b7;margin-top:2px;">❤️ ' + p1.hp + '/' + p1.maxHp + (p1.shield > 0 ? (' 🛡️+' + p1.shield) : '') + '</div>' +
                            '<div style="height:5px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:3px;"><div style="height:100%;width:' + r1Pct + '%;background:#fbbf24;transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:9px;color:#fde047;margin-top:1px;">⭐ Chuỗi: <b>' + p1.quizStreak + '</b> • 🔥 Nộ: ' + p1.rage + '%</div>' +
                        '</div>' +
                        '<div style="font-size:16px;font-weight:900;color:#fbbf24;padding-bottom:68px;">VS</div>' +
                        '<div style="width:46%;text-align:center;position:relative;">' +
                            ult2 + pop2 + extraDecor2 +
                            '<div class="' + cls2 + '" style="display:flex;justify-content:center;min-height:102px;align-items:flex-end;">' + v2 + '</div>' +
                            '<div style="font-size:11.5px;font-weight:900;color:#fb7185;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p2.petName) + ' (Lv.' + p2.stage + ')</div>' +
                            '<div style="font-size:9.5px;color:#94a3b8;margin-bottom:4px;">' + esc(p2.ownerName) + (b.isGuardBattle ? ' (Hộ Vệ)' : '') + '</div>' +
                            '<div style="height:10px;border-radius:999px;background:#1e293b;overflow:hidden;border:1px solid #334155;"><div style="height:100%;width:' + hp2Pct + '%;background:linear-gradient(90deg,#e11d48,#fb7185);transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:10px;font-weight:800;color:#fda4af;margin-top:2px;">❤️ ' + p2.hp + '/' + p2.maxHp + (p2.shield > 0 ? (' 🛡️+' + p2.shield) : '') + '</div>' +
                            '<div style="height:5px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:3px;"><div style="height:100%;width:' + r2Pct + '%;background:#fbbf24;transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:9px;color:#fde047;margin-top:1px;">🔥 Nộ: ' + p2.rage + '%</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div style="padding:9px 11px;border-radius:12px;background:#0f172a;border:1px solid #1e293b;margin-bottom:10px;min-height:66px;">' + logHtml + '</div>' +
                controlsHtml;
        },

        toggleAuto: function() {
            this._autoMode = !this._autoMode;
            this.renderBattleStage();
            if (this._autoMode && this._battle && !this._battle.busy && !this._battle.ended) {
                var act = (this._battle.p1.rage >= 100) ? 'ult' : 'attack';
                this.playerAction(act);
            }
        },

        applyDamage: function(attacker, defender, mult) {
            var variance = 0.9 + Math.random() * 0.2;
            var raw = Math.round(attacker.atk * mult * variance);
            var isCrit = (Math.random() * 100) < attacker.critPct;
            if (isCrit) raw = Math.round(raw * 1.5);
            if (defender.defending) raw = Math.round(raw * 0.5);

            var dmg = Math.max(8, raw);
            var absorbed = 0;
            if (defender.shield > 0) {
                absorbed = Math.min(defender.shield, dmg);
                defender.shield -= absorbed;
                dmg -= absorbed;
            }
            defender.hp = Math.max(0, defender.hp - dmg);
            return { dmg: dmg, absorbed: absorbed, isCrit: isCrit };
        },

        startUltimateQuiz: function() {
            var b = this._battle;
            if (!b || b.busy || b.ended) return;
            if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
            b.busy = true;
            var qObj = this.pickQuizQuestion();
            var maxSec = 12;
            this._quizState = { qObj: qObj, timeLeft: maxSec, maxSec: maxSec, answered: false };
            this.renderQuizOverlay();

            var self = this;
            this._quizTimer = setInterval(function() {
                if (!self._quizState || self._quizState.answered) {
                    if (self._quizTimer) { clearInterval(self._quizTimer); self._quizTimer = null; }
                    return;
                }
                self._quizState.timeLeft--;
                var bar = document.getElementById('epb-q-bar');
                var lbl = document.getElementById('epb-q-time');
                if (bar) bar.style.width = Math.max(0, Math.round((self._quizState.timeLeft / maxSec) * 100)) + '%';
                if (lbl) lbl.innerText = self._quizState.timeLeft + 's';
                if (self._quizState.timeLeft <= 0) {
                    clearInterval(self._quizTimer);
                    self._quizTimer = null;
                    self.answerUltimateQuiz(-1);
                }
            }, 1000);
        },

        renderQuizOverlay: function() {
            var body = document.getElementById('epb-body');
            var qs = this._quizState;
            var b = this._battle;
            if (!body || !qs || !b) return;
            var q = qs.qObj;
            var maxSec = qs.maxSec || 12;
            var labels = ['A', 'B', 'C', 'D'];
            var optsHtml = q.opts.map(function(opt, idx) {
                return '<button type="button" onclick="EduPetBattle.answerUltimateQuiz(' + idx + ')" style="width:100%;text-align:left;padding:10px 12px;margin-bottom:7px;border-radius:12px;background:#1e293b;border:1.5px solid #475569;color:#f8fafc;font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;">' +
                    '<span style="width:24px;height:24px;border-radius:8px;background:#4f46e5;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;margin-right:9px;flex-shrink:0;">' + labels[idx] + '</span>' +
                    '<span>' + formatSafeQuizHTML(opt) + '</span>' +
                '</button>';
            }).join('');

            var srsHint = q.isSrs
                ? '<div style="font-size:10px;color:#6ee7b7;text-align:center;margin-bottom:6px;font-weight:800;">🧠 Trả lời ĐÚNG câu này sẽ tự xóa khỏi Sổ lỗi SRS • Trả lời SAI sẽ lặp lại để ôn tiếp!</div>'
                : '';

            body.innerHTML =
                '<div style="padding:14px;border-radius:18px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border:2px solid #fbbf24;box-shadow:0 0 28px rgba(251,191,36,0.35);">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
                        '<span style="font-size:11px;font-weight:900;color:#fde047;text-transform:uppercase;">' + b.p1.ult.icon + ' ⭐ NGÔI SAO HY VỌNG • TUYỆT CHIÊU</span>' +
                        '<span id="epb-q-time" style="padding:2px 8px;border-radius:999px;background:#e11d48;color:#fff;font-size:11px;font-weight:900;">' + qs.timeLeft + 's</span>' +
                    '</div>' +
                    '<div style="height:6px;border-radius:999px;background:#1e293b;overflow:hidden;margin-bottom:10px;">' +
                        '<div id="epb-q-bar" style="height:100%;width:' + Math.round((qs.timeLeft / maxSec) * 100) + '%;background:linear-gradient(90deg,#fbbf24,#f43f5e);transition:width 0.9s linear;"></div>' +
                    '</div>' +
                    srsHint +
                    '<div style="font-size:13px;font-weight:900;color:#ffffff;line-height:1.45;margin-bottom:12px;">' + formatSafeQuizHTML(q.q) + '</div>' +
                    '<div>' + optsHtml + '</div>' +
                    '<div style="font-size:10px;color:#94a3b8;text-align:center;margin-top:4px;">⚡ Trả lời <b>ĐÚNG</b>: Tung Tuyệt chiêu x2 + <b>18% Máu tối đa đối thủ</b> (xuyên cấp)! • <b>SAI / Hết giờ</b>: Trượt chiêu (<b>0 sát thương</b>)!</div>' +
                '</div>';
            this._typesetQuizMath(body);
        },

        answerUltimateQuiz: function(chosenIdx) {
            var qs = this._quizState;
            if (!qs || qs.answered) return;
            qs.answered = true;
            if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }

            var isCorrect = (chosenIdx === qs.qObj.ans);
            var correctText = qs.qObj.opts[qs.qObj.ans] || '';
            var isPvp = Boolean(qs.isPvp);
            var srsOutcome = this._applySrsAnswerOutcome(qs.qObj, isCorrect);
            this._quizState = null;

            if (isPvp) {
                this.pvpExecuteUltimate(isCorrect, correctText, srsOutcome);
            } else {
                if (!this._battle) return;
                this.executeUltimate(isCorrect, correctText, srsOutcome);
            }
        },

        executeUltimate: function(isBoosted, correctText, srsOutcome) {
            var b = this._battle;
            if (!b || b.ended) return;
            var p1 = b.p1, p2 = b.p2;
            p1.defending = false;

            if (!isBoosted) {
                p1.quizStreak = 0;
                var srsMissNote = srsOutcome ? ' (Câu SRS giữ lại để ôn lại lượt sau)' : '';
                b.logs.push('❌ Trượt Ngôi Sao Hy Vọng (0 ST)! Đáp án đúng: "' + correctText + '"' + srsMissNote + '.');
                var missFx = { p1Pop: 'TRƯỢT! (0 ST)', p1PopCol: '#94a3b8' };
                if (root.MallAudioEngine) root.MallAudioEngine.play('error');
                this.renderBattleStage(missFx);
                var selfMiss = this;
                this._turnTimer = setTimeout(function() { selfMiss.enemyTurn(); }, 1050);
                return;
            }

            p1.quizStreak = (p1.quizStreak || 0) + 1;
            var comboMult = 1 + Math.min(0.6, (p1.quizStreak - 1) * 0.15);
            var rageBonus = (p1.rage >= 100) ? 1.25 : 1.0;
            if (p1.rage >= 100) p1.rage = 0;
            else p1.rage = Math.min(100, p1.rage + 20);

            var baseRes = this.applyDamage(p1, p2, 1.5 * comboMult * rageBonus);
            var pierceDmg = Math.round(p2.maxHp * 0.18 * comboMult);
            p2.hp = Math.max(0, p2.hp - pierceDmg);
            var totalDmg = baseRes.dmg + pierceDmg;

            var extra = '';
            if (p1.ult.healPct) {
                var uh = Math.round(p1.maxHp * p1.ult.healPct);
                p1.hp = Math.min(p1.maxHp, p1.hp + uh);
                extra = ' & hồi +' + uh + ' HP';
            } else if (p1.ult.shieldPct) {
                var us = Math.round(p1.maxHp * p1.ult.shieldPct);
                p1.shield += us;
                extra = ' & khiên +' + us;
            }

            var comboTag = p1.quizStreak > 1 ? (' [Combo x' + p1.quizStreak + ']') : '';
            var srsCleanTag = (srsOutcome && srsOutcome.removed) ? (' • ✅ Đã xóa 1 câu SRS (còn ' + srsOutcome.remain + ')!') : '!';
            b.logs.push('⭐ CHÍNH XÁC!' + comboTag + ' ' + p1.ult.icon + ' [' + p1.ult.name + '] gây ' + totalDmg + ' ST (xuyên cấp!)' + extra + srsCleanTag);
            if (root.confetti) { try { root.confetti({ particleCount: 60, spread: 65, origin: { y: 0.55 } }); } catch (e) {} }

            var fx = {
                p1Cls: 'epb-lunge-r',
                p2Cls: 'epb-hit',
                p1Ult: { icon: p1.ult.icon, name: p1.ult.name, color: p1.ult.color, boosted: true },
                p2Pop: '⭐ -' + totalDmg,
                p2PopCol: '#34d399'
            };
            if (root.MallAudioEngine) root.MallAudioEngine.play('buy');

            if (p2.hp <= 0) {
                this.finishBattle('p1', fx);
                return;
            }
            this.renderBattleStage(fx);

            var self = this;
            this._turnTimer = setTimeout(function() { self.enemyTurn(); }, 1050);
        },

        playerAction: function(act) {
            var b = this._battle;
            if (!b || b.busy || b.ended) return;
            b.busy = true;
            var p1 = b.p1, p2 = b.p2;
            p1.defending = false;

            var fx = {};
            if (act === 'defend') {
                p1.defending = true;
                var heal = Math.round(p1.maxHp * 0.10);
                p1.hp = Math.min(p1.maxHp, p1.hp + heal);
                p1.rage = Math.min(100, p1.rage + 30);
                b.logs.push('🛡️ ' + p1.petName + ' thủ thế, hồi +' + heal + ' HP & tụ +30% Nộ!');
                fx = { p1Pop: '+' + heal + ' HP', p1PopCol: '#34d399' };
                if (root.MallAudioEngine) root.MallAudioEngine.play('equip');
            } else if (act === 'ult') {
                if (!this._autoMode) { b.busy = false; this.startUltimateQuiz(); return; }
                p1.rage = 0;
                var uRes = this.applyDamage(p1, p2, p1.ult.mult);
                var extra = '';
                if (p1.ult.healPct) {
                    var uh = Math.round(p1.maxHp * p1.ult.healPct);
                    p1.hp = Math.min(p1.maxHp, p1.hp + uh);
                    extra = ' & hồi +' + uh + ' HP';
                } else if (p1.ult.shieldPct) {
                    var us = Math.round(p1.maxHp * p1.ult.shieldPct);
                    p1.shield += us;
                    extra = ' & khiên +' + us;
                }
                b.logs.push(p1.ult.icon + ' ' + p1.petName + ' tung [' + p1.ult.name + '] gây ' + uRes.dmg + (uRes.isCrit ? ' CHÍ MẠNG!' : ' ST') + extra + '!');
                fx = { p1Cls: 'epb-lunge-r', p2Cls: 'epb-hit', p1Ult: { icon: p1.ult.icon, name: p1.ult.name, color: p1.ult.color, boosted: false }, p2Pop: (uRes.isCrit ? 'CRIT -' : '-') + uRes.dmg, p2PopCol: '#fde047' };
                if (root.MallAudioEngine) root.MallAudioEngine.play('gavel');
            } else {
                var aRes = this.applyDamage(p1, p2, 1.0);
                p1.rage = Math.min(100, p1.rage + 15);
                p2.rage = Math.min(100, p2.rage + 12);
                b.logs.push('⚔️ ' + p1.petName + ' tấn công gây ' + aRes.dmg + (aRes.isCrit ? ' CHÍ MẠNG!' : ' sát thương!'));
                fx = { p1Cls: 'epb-lunge-r', p2Cls: 'epb-hit', p2Pop: (aRes.isCrit ? 'CRIT -' : '-') + aRes.dmg, p2PopCol: aRes.isCrit ? '#fde047' : '#fb7185' };
                if (root.MallAudioEngine) root.MallAudioEngine.play('pop');
            }

            if (p2.hp <= 0) {
                this.finishBattle('p1', fx);
                return;
            }
            this.renderBattleStage(fx);

            var self = this;
            this._turnTimer = setTimeout(function() { self.enemyTurn(); }, 1050);
        },

        enemyTurn: function() {
            var b = this._battle;
            if (!b || b.ended) return;
            var p1 = b.p1, p2 = b.p2;
            p2.defending = false;

            var fx = {};
            if (p2.rage >= 100) {
                p2.rage = 0;
                var uRes = this.applyDamage(p2, p1, p2.ult.mult);
                if (p2.ult.healPct) p2.hp = Math.min(p2.maxHp, p2.hp + Math.round(p2.maxHp * p2.ult.healPct));
                b.logs.push(p2.ult.icon + ' ' + p2.petName + ' tung [' + p2.ult.name + '] gây ' + uRes.dmg + ' sát thương!');
                fx = { p2Cls: 'epb-lunge-l', p1Cls: 'epb-hit', p2Ult: { icon: p2.ult.icon, name: p2.ult.name, color: p2.ult.color }, p1Pop: '-' + uRes.dmg, p1PopCol: '#f43f5e' };
            } else {
                var eRes = this.applyDamage(p2, p1, 1.0);
                p2.rage = Math.min(100, p2.rage + 25);
                p1.rage = Math.min(100, p1.rage + 12);
                b.logs.push('💥 ' + p2.petName + ' phản công gây ' + eRes.dmg + (eRes.isCrit ? ' CHÍ MẠNG!' : ' sát thương!'));
                fx = { p2Cls: 'epb-lunge-l', p1Cls: 'epb-hit', p1Pop: '-' + eRes.dmg, p1PopCol: '#fb7185' };
            }

            if (p1.hp <= 0) {
                this.finishBattle('p2', fx);
                return;
            }

            b.turn++;
            b.busy = false;
            this.renderBattleStage(fx);

            if (this._autoMode && !b.ended) {
                var self = this;
                this._turnTimer = setTimeout(function() {
                    if (!self._battle || self._battle.ended || !self._autoMode) return;
                    self.playerAction(self._battle.p1.rage >= 100 ? 'ult' : 'attack');
                }, 950);
            }
        },

        finishBattle: function(winner, fx) {
            var b = this._battle;
            if (!b) return;
            b.ended = true;
            b.busy = false;
            b.winner = winner;
            this._autoMode = false;

            var won = (winner === 'p1');
            var cnt = this.getDailyCount();
            var goldAdd = 0, affAdd = 0, eloAdd = won ? 15 : 0;

            if (cnt < MAX_DAILY_REWARDS) {
                goldAdd = won ? 30 : 10;
                affAdd = won ? 15 : 5;
                try { localStorage.setItem(this._getDailyKey(), String(cnt + 1)); } catch (e) {}
            }

            this._syncLocalVitalityAndMode();
            var oldVit = this._vitality;
            var vitLoss = won ? 5 : 25;
            var nextVit = clampVitality(oldVit - vitLoss);

            var u = this._resolveMyUser();
            var extraPatch = {};
            if (u) {
                var petId = u.mascot || 'owl';
                var affMap = cloneMapES5(u.petAffection);
                if (affAdd > 0) affMap[petId] = (Number(affMap[petId]) || 0) + affAdd;
                extraPatch.coins = (Number(u.coins) || 0) + goldAdd;
                extraPatch.petAffection = affMap;
                extraPatch.petElo = (Number(u.petElo) || 1000) + eloAdd;
            }
            this._saveVitalityAndMode(nextVit, this._defenseMode, extraPatch);

            if (b.isGuardBattle && b.oppRaw && !b.oppRaw.isBot) {
                this._pushDefenseReportToOpponent(b.oppRaw, b.p1, won);
            }

            if (goldAdd > 0) {
                b.rewardSummary = 'Phần thưởng: +' + goldAdd + ' 💰 • +' + affAdd + ' 💖 Thân mật' + (eloAdd > 0 ? (' • +' + eloAdd + ' 🏆 ELO') : '');
            } else {
                b.rewardSummary = 'Đã nhận đủ ' + MAX_DAILY_REWARDS + ' lượt thưởng hôm nay' + (eloAdd > 0 ? (' (vẫn cộng +' + eloAdd + ' 🏆 ELO)') : '');
            }

            b.vitalitySummary = '❤️ Sinh lực Linh thú: ' + oldVit + '% ➔ ' + nextVit + '% (-' + vitLoss + '%)' +
                (nextVit < INJURY_THRESHOLD ? ' • 🩹 LINH THÚ ĐÃ TRỌNG THƯƠNG, CẦN CHĂM SÓC!' : '');

            if (won) {
                this._playSoundFX('victory');
                this._triggerRoamingPetEmotion('victory');
                try { if (root.confetti) root.confetti({ particleCount: 130, spread: 88, origin: { y: 0.56 } }); } catch (e) {}
            } else {
                this._playSoundFX('defeat');
                this._triggerRoamingPetEmotion('defeat');
            }
            this.renderBattleStage(fx);
        },

        // ====================================================================
        // REALTIME 1VS1 PVP ENGINE V4.1 (XUYÊN MỌI TRANG + BẢO VỆ PHÒNG THI)
        // ====================================================================
        _handleIncomingInviteObj: function(inv, signalKey, roomsBasePath) {
            var self = this;
            var db = this._resolveDB();
            if (!db || !inv || !inv.duelId || inv.status !== 'pending') return;
            if (this._pvpRoomId === inv.duelId || this._handledDuelIds[inv.duelId]) return;
            if (!this._matchesMyIdentity(inv)) return;

            // Đang trong phòng thi Arena / đang làm đề thi -> tuyệt đối không làm phiền học sinh!
            if (this._isBusyDoingExam()) {
                this._handledDuelIds[inv.duelId] = true;
                var rbExam = inv.roomsPath || roomsBasePath || DUEL_ROOMS_PATH;
                if (signalKey) db.ref(DUEL_SIGNALS_PATH + '/' + signalKey).remove().catch(function() {});
                db.ref(rbExam + '/' + inv.duelId + '/status').set('declined').catch(function() {});
                return;
            }

            this._syncLocalVitalityAndMode();
            if (this._defenseMode === 'peace' || this._vitality <= 0) {
                this._handledDuelIds[inv.duelId] = true;
                var rb0 = inv.roomsPath || roomsBasePath || DUEL_ROOMS_PATH;
                if (signalKey) db.ref(DUEL_SIGNALS_PATH + '/' + signalKey).remove().catch(function() {});
                db.ref(rb0 + '/' + inv.duelId + '/status').set('peace').catch(function() {});
                return;
            }

            var srvNow = this._getServerNow();
            var invTs = Number(inv.serverTs || inv.ts || 0);
            if (invTs > 0 && (srvNow - invTs > 40000)) {
                if (signalKey) db.ref(DUEL_SIGNALS_PATH + '/' + signalKey).remove().catch(function() {});
                return;
            }

            var rBase = inv.roomsPath || roomsBasePath || DUEL_ROOMS_PATH;
            db.ref(rBase + '/' + inv.duelId + '/status').once('value').then(function(stSnap) {
                if (stSnap.val() !== 'waiting') {
                    if (signalKey) db.ref(DUEL_SIGNALS_PATH + '/' + signalKey).remove().catch(function() {});
                    return;
                }
                inv._signalKey = signalKey || '';
                inv._roomsBase = rBase;
                self.wakeUpRoamingPetForDuel(inv);
                self.showInviteToast(inv);
            });
        },

        initRealtimeInbox: function() {
            if (this._isBusyDoingExam()) return false;
            var self = this;
            var myToks = this._collectMyTokens();
            var db = this._resolveDB();
            if (!myToks.length || !db) return false;

            var sig = myToks.join('|');
            if (this._boundIdentitySig === sig && this._signalRef) {
                this._checkUrlPendingDuel();
                return true;
            }
            this._boundIdentitySig = sig;

            this._syncLocalVitalityAndMode();
            this._ensureCloudSrsSynced();
            this.injectStyles();
            this._publishPublicStance();

            try {
                db.ref('.info/serverTimeOffset').on('value', function(s) {
                    self._serverTimeOffset = Number(s.val()) || 0;
                });
            } catch (e0) {}

            if (this._signalRef) { try { this._signalRef.off(); } catch (e) {} }
            if (this._legacyInboxRef) { try { this._legacyInboxRef.off(); } catch (e2) {} }

            this._signalRef = db.ref(DUEL_SIGNALS_PATH).limitToLast(15);
            this._signalRef.on('value', function(snap) {
                var all = snap.val();
                if (!all || typeof all !== 'object') return;
                for (var sk in all) {
                    if (Object.prototype.hasOwnProperty.call(all, sk)) {
                        self._handleIncomingInviteObj(all[sk], sk, DUEL_ROOMS_PATH);
                    }
                }
            });

            var primaryUid = safeFbKey(this._resolveMyUid());
            if (primaryUid) {
                this._legacyInboxRef = db.ref('pet_duels_inbox/' + primaryUid);
                this._legacyInboxRef.on('value', function(snap) {
                    var inv = snap.val();
                    if (inv && inv.duelId) {
                        inv.toUid = primaryUid;
                        self._handleIncomingInviteObj(inv, '', inv.roomsPath || 'pet_duels');
                    }
                });
            }

            if (this._reportCheckedSig !== sig) {
                this._reportCheckedSig = sig;
                setTimeout(function() { self.checkDefenseReportsOnOnline(); }, 1300);
            }

            this._checkUrlPendingDuel();
            return true;
        },

        // Xử lý khi học sinh bấm Chấp nhận thách đấu từ S-Note/Exam/Roadmap nhảy sang mall.html?duel=...&rbase=...
        _checkUrlPendingDuel: function() {
            if (this._urlDuelChecked) return;
            try {
                var search = String((root.location && root.location.search) || '');
                if (!search) return;

                var mOpen = search.match(/[?&]openBattle=1/);
                var mDuel = search.match(/[?&]duel=([^&]+)/);
                if (!mOpen && !mDuel) return;

                // Trên trang mall.html: chờ MallApp.user nạp xong để chỉ số Linh thú chính xác 100% trước khi vào bàn đấu
                if (this._isOnMallPage() && (!root.MallApp || !root.MallApp.user)) {
                    var selfWait = this;
                    setTimeout(function() { selfWait._checkUrlPendingDuel(); }, 350);
                    return;
                }

                this._urlDuelChecked = true;
                var mBase = search.match(/[?&]rbase=([^&]+)/);
                var rBase = (mBase && mBase[1]) ? decodeURIComponent(mBase[1]) : DUEL_ROOMS_PATH;

                if (root.history && root.history.replaceState) {
                    var cleanSearch = search
                        .replace(/([?&])duel=[^&]+(&|$)/, '$1')
                        .replace(/([?&])rbase=[^&]+(&|$)/, '$1')
                        .replace(/([?&])openBattle=1(&|$)/, '$1')
                        .replace(/[?&]+$/, '');
                    root.history.replaceState({}, document.title, root.location.pathname + cleanSearch);
                }

                var self = this;
                if (mDuel && mDuel[1]) {
                    var duelId = decodeURIComponent(mDuel[1]);
                    if (this._handledDuelIds[duelId]) return;
                    setTimeout(function() {
                        self.respondPvPInvite({ duelId: duelId, _roomsBase: rBase }, true);
                    }, 200);
                } else if (mOpen) {
                    setTimeout(function() { self.open(); }, 250);
                }
            } catch (e) {}
        },

        hideInviteToast: function() {
            if (this._inviteToastTimer) { clearTimeout(this._inviteToastTimer); this._inviteToastTimer = null; }
            if (this._inviteCountdownTimer) { clearInterval(this._inviteCountdownTimer); this._inviteCountdownTimer = null; }
            var el = document.getElementById('epb-invite-toast');
            if (el && el.parentNode) el.parentNode.removeChild(el);
        },

        showInviteToast: function(inv) {
            var curBox = document.getElementById('epb-invite-toast');
            if (curBox && curBox.getAttribute('data-duel-id') === inv.duelId) return;

            this.hideInviteToast();
            var self = this;
            var leftSec = 15;
            var crossPageHint = !root.MallApp
                ? '<div style="font-size:9.5px;color:#38bdf8;margin-bottom:4px;font-weight:800;">🚀 Bấm Chấp nhận để bay thẳng sang Võ Đài Linh Thú!</div>'
                : '';

            var petIconHtml = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function' && inv.petId)
                ? root.EduPet3D.renderFramelessHTML(inv.petId, inv.petStage || 1, { size: 52, pedestal: false, allowGlb: false })
                : '<span style="font-size:32px;">⚔️</span>';

            var box = document.createElement('div');
            box.id = 'epb-invite-toast';
            box.setAttribute('data-duel-id', inv.duelId);
            box.className = 'epb-duel-alert';
            box.style.cssText = 'position:fixed;top:70px;right:14px;z-index:10005;width:334px;max-width:92vw;padding:13px 14px;border-radius:20px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border:2px solid #fbbf24;color:#fff;font-family:"Be Vietnam Pro",-apple-system,sans-serif;';
            box.innerHTML =
                '<div style="display:flex;align-items:center;margin-bottom:8px;">' +
                    '<div style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-right:10px;border-radius:14px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.4);">' + petIconHtml + '</div>' +
                    '<div style="min-width:0;flex:1;">' +
                        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                            '<span style="font-size:10.5px;font-weight:900;color:#fde047;text-transform:uppercase;">⚡ LỜI THÁCH ĐẤU 1VS1</span>' +
                            '<span id="epb-inv-sec" style="padding:1px 7px;border-radius:999px;background:#e11d48;color:#fff;font-size:10px;font-weight:900;">' + leftSec + 's</span>' +
                        '</div>' +
                        '<div style="font-size:12px;font-weight:700;color:#f8fafc;line-height:1.35;margin-top:3px;"><b>' + esc(inv.fromName) + '</b> thả <b style="color:#38bdf8;">' + esc(inv.petName || 'Linh Thú') + '</b> thách đấu!</div>' +
                    '</div>' +
                '</div>' +
                crossPageHint +
                '<div style="font-size:10px;color:#cbd5e1;margin-bottom:9px;">⚠️ Thua trận Linh thú sẽ mất <b>-25% Sinh lực</b>. Bạn có đồng ý xuất chiến?</div>' +
                '<div style="display:flex;">' +
                    '<button type="button" id="epb-inv-acc" style="flex:1.25;padding:8px;border-radius:11px;background:linear-gradient(135deg,#10b981,#059669);color:#022c22;border:none;font-size:11.5px;font-weight:900;cursor:pointer;margin-right:6px;">⚔️ Chấp nhận Đấu</button>' +
                    '<button type="button" id="epb-inv-dec" style="flex:0.85;padding:8px;border-radius:11px;background:#334155;color:#cbd5e1;border:none;font-size:11px;font-weight:900;cursor:pointer;">✕ Từ chối</button>' +
                '</div>';
            document.body.appendChild(box);

            document.getElementById('epb-inv-acc').onclick = function() { self.respondPvPInvite(inv, true); };
            document.getElementById('epb-inv-dec').onclick = function() { self.respondPvPInvite(inv, false); };

            this._inviteCountdownTimer = setInterval(function() {
                leftSec--;
                var sEl = document.getElementById('epb-inv-sec');
                if (sEl && leftSec >= 0) sEl.innerText = leftSec + 's';
                if (leftSec <= 0) {
                    self.hideInviteToast();
                }
            }, 1000);

            this._inviteToastTimer = setTimeout(function() {
                self.hideInviteToast();
            }, 16000);
        },

        respondPvPInvite: function(inv, accept) {
            this.hideInviteToast();
            var db = this._resolveDB();
            var myUid = this._resolveMyUid();
            if (!db || !myUid || !inv || !inv.duelId) return;

            this._handledDuelIds[inv.duelId] = true;
            var roomsBase = inv._roomsBase || inv.roomsPath || DUEL_ROOMS_PATH;

            if (inv._signalKey) {
                db.ref(DUEL_SIGNALS_PATH + '/' + inv._signalKey).remove().catch(function() {});
            }
            db.ref(DUEL_SIGNALS_PATH + '/' + inv.duelId).remove().catch(function() {});
            db.ref('pet_duels_inbox/' + safeFbKey(myUid)).remove().catch(function() {});

            if (!accept) {
                db.ref(roomsBase + '/' + inv.duelId + '/status').set('declined').catch(function() {});
                return;
            }

            // Nếu đang ở trang khác ngoài mall.html -> chuyển trang sang mall.html kèm mã phòng để vào thẳng bàn đấu!
            if (!this._isOnMallPage()) {
                root.location.href = 'mall.html?duel=' + encodeURIComponent(inv.duelId) + '&rbase=' + encodeURIComponent(roomsBase);
                return;
            }

            this.open(null, true);
            var body = document.getElementById('epb-body');
            if (body) {
                body.innerHTML = '<div style="text-align:center;padding:34px 16px;color:#34d399;font-size:13px;font-weight:900;">🐾 Linh thú đang nhảy lên Võ Đài 1vs1...</div>';
            }

            var self = this;
            this._syncLocalVitalityAndMode();
            var myUser = this._resolveMyUser();
            db.ref(roomsBase + '/' + inv.duelId).once('value').then(function(snap) {
                var room = snap.val();
                if (!room || (room.status !== 'waiting' && room.status !== 'active')) {
                    self._toast('Lời mời thách đấu đã hết hạn!', 'info');
                    self.renderLobby();
                    return;
                }
                if (room.status === 'waiting') {
                    room.status = 'active';
                    if (myUser) {
                        var p2Fighter = self.computeFighter(myUser);
                        p2Fighter.uid = String(myUid);
                        room.p2 = p2Fighter;
                    }
                    room.updatedAt = self._getServerNow();
                    room.logs = ['⚡ ' + (room.p2.ownerName || 'Đối thủ') + ' đã chấp nhận khiêu chiến! ' + room.p1.petName + ' VS ' + room.p2.petName + '!'];
                    db.ref(roomsBase + '/' + inv.duelId).set(JSON.parse(JSON.stringify(room))).then(function() {
                        self.joinPvPRoom(inv.duelId, roomsBase);
                    });
                } else {
                    self.joinPvPRoom(inv.duelId, roomsBase);
                }
            });
        },

        _writeRoomWithFallback: function(duelId, roomObj, signalObj, oppUid, onOk, onFail) {
            var db = this._resolveDB();
            var cleanRoom = JSON.parse(JSON.stringify(roomObj));
            db.ref(DUEL_ROOMS_PATH + '/' + duelId).set(cleanRoom).then(function() {
                signalObj.roomsPath = DUEL_ROOMS_PATH;
                db.ref(DUEL_SIGNALS_PATH + '/' + duelId).set(signalObj).catch(function() {});
                if (oppUid) {
                    db.ref('pet_duels_inbox/' + safeFbKey(oppUid)).set(signalObj).catch(function() {});
                }
                onOk(DUEL_ROOMS_PATH);
            }).catch(function(err1) {
                var altBase = 'challenges/pet_duels';
                db.ref(altBase + '/' + duelId).set(cleanRoom).then(function() {
                    signalObj.roomsPath = altBase;
                    db.ref(DUEL_SIGNALS_PATH + '/' + duelId).set(signalObj).catch(function() {});
                    if (oppUid) {
                        db.ref('pet_duels_inbox/' + safeFbKey(oppUid)).set(signalObj).catch(function() {});
                    }
                    onOk(altBase);
                }).catch(function(err2) {
                    console.error('[EduPetBattle] Firebase write blocked:', err1, err2);
                    onFail(err2 || err1);
                });
            });
        },

        sendPvPInvite: function(oppIdx) {
            var opp = this._opponents[oppIdx];
            var db = this._resolveDB();
            var myUid = this._resolveMyUid();
            var myUser = this._resolveMyUser();
            if (!opp || opp.isBot || !db || !myUid || !myUser) return;

            this._syncLocalVitalityAndMode();
            if (this._vitality <= 0) {
                this._toast('🩹 Linh thú đang cạn 0% Sinh lực, hãy chăm sóc trước!', 'error');
                return;
            }
            this._preloadExamBankForStudent();

            this.leavePvPRoom(false);
            this._pvpPendingOpp = opp;
            var duelId = 'duel_' + safeFbKey(myUid) + '_' + Date.now();
            var p1 = this.computeFighter(myUser);
            p1.uid = String(myUid);
            var p2 = this.computeFighter(opp);
            var srvTimeToken = (root.firebase && root.firebase.database && root.firebase.database.ServerValue)
                ? root.firebase.database.ServerValue.TIMESTAMP
                : this._getServerNow();

            var initRoom = {
                duelId: duelId,
                status: 'waiting',
                turn: 1,
                turnUid: String(myUid),
                p1: p1,
                p2: p2,
                logs: ['⏳ Đang chờ ' + opp.name + ' bấm Chấp nhận thách đấu...'],
                lastFx: null,
                winnerUid: '',
                updatedAt: this._getServerNow()
            };

            var targetToks = Array.isArray(opp.targetTokens) ? opp.targetTokens.slice() : [String(opp.uid)];
            if (opp.dbKey && targetToks.indexOf(String(opp.dbKey)) === -1) targetToks.push(String(opp.dbKey));
            targetToks.push('nc:' + normKey(opp.name) + '|' + normKey(opp.className || ''));

            var signalPayload = {
                duelId: duelId,
                fromUid: String(myUid),
                fromName: p1.ownerName,
                toUid: String(opp.uid || opp.dbKey || ''),
                toName: String(opp.name || ''),
                toClass: String(opp.className || ''),
                targetTokens: targetToks,
                petId: p1.petId,
                petStage: p1.stage,
                petName: p1.petName,
                ts: this._getServerNow(),
                serverTs: srvTimeToken,
                status: 'pending'
            };

            var self = this;
            // Tặng thêm 4s thời gian chờ (19s) để đối thủ kịp chuyển trang từ S-Note/Exam sang Mall nếu chấp nhận xuyên trang
            var waitTotalSec = 19;
            this._writeRoomWithFallback(duelId, initRoom, signalPayload, opp.uid || opp.dbKey, function(usedRoomsBase) {
                self._activeRootPath = usedRoomsBase;
                self.joinPvPRoom(duelId, usedRoomsBase);

                var waitLeft = waitTotalSec;
                if (self._pvpWaitCountdown) clearInterval(self._pvpWaitCountdown);
                self._pvpWaitCountdown = setInterval(function() {
                    waitLeft--;
                    var cdEl = document.getElementById('epb-wait-sec');
                    if (cdEl && waitLeft >= 0) cdEl.innerText = waitLeft + 's';
                    if (waitLeft <= 0) {
                        clearInterval(self._pvpWaitCountdown);
                        self._pvpWaitCountdown = null;
                    }
                }, 1000);

                self._pvpWaitTimer = setTimeout(function() {
                    if (self._pvpRoomId === duelId && self._pvpRoomData && self._pvpRoomData.status === 'waiting') {
                        db.ref(DUEL_SIGNALS_PATH + '/' + duelId).remove().catch(function() {});
                        if (opp.uid) db.ref('pet_duels_inbox/' + safeFbKey(opp.uid)).remove().catch(function() {});
                        db.ref(usedRoomsBase + '/' + duelId).remove().catch(function() {});
                        var fallbackOpp = self._pvpPendingOpp || opp;
                        self.leavePvPRoom(false);
                        if (fallbackOpp.petDefenseMode === 'auto') {
                            self._toast('⚔️ ' + opp.name + ' đang bận — Linh thú Hộ Vệ 24/7 tự động ra nghênh chiến!', 'info');
                            self.startBattle(fallbackOpp, true);
                        } else {
                            self._toast('⏳ ' + opp.name + ' hiện không nhận lời mời (chưa bật Tự Hộ Vệ 24/7). Hãy chọn đối thủ khác nhé!', 'info');
                            self.renderLobby();
                        }
                    }
                }, (waitTotalSec * 1000) + 500);
            }, function() {
                self._toast('⚠️ Không tạo được phòng Live, vui lòng thử lại!', 'error');
                self.renderLobby();
            });
        },

        leavePvPRoom: function(cleanupRoom) {
            if (this._pvpWaitTimer) { clearTimeout(this._pvpWaitTimer); this._pvpWaitTimer = null; }
            if (this._pvpWaitCountdown) { clearInterval(this._pvpWaitCountdown); this._pvpWaitCountdown = null; }
            if (this._pvpTurnTimer) { clearInterval(this._pvpTurnTimer); this._pvpTurnTimer = null; }
            var db = this._resolveDB();
            if (cleanupRoom && db && this._pvpRoomId) {
                db.ref(DUEL_SIGNALS_PATH + '/' + this._pvpRoomId).remove().catch(function() {});
            }
            if (this._pvpRoomRef) {
                try { this._pvpRoomRef.off(); } catch (e) {}
                if (cleanupRoom && this._pvpRoomData && (this._pvpRoomData.status === 'waiting' || this._pvpRoomData.status === 'ended')) {
                    try {
                        if (this._pvpRoomData.status === 'waiting' && this._pvpRoomData.p2 && this._pvpRoomData.p2.uid && db) {
                            db.ref('pet_duels_inbox/' + safeFbKey(this._pvpRoomData.p2.uid)).remove().catch(function() {});
                        }
                        this._pvpRoomRef.remove();
                    } catch (e2) {}
                }
                this._pvpRoomRef = null;
            }
            this._pvpRoomId = null;
            this._pvpRoomData = null;
        },

        joinPvPRoom: function(duelId, roomsBase) {
            var db = this._resolveDB();
            if (!db || !duelId) return;
            this.leavePvPRoom(false);

            var rBase = roomsBase || this._activeRootPath || DUEL_ROOMS_PATH;
            this._activeRootPath = rBase;
            this._pvpRoomId = duelId;
            this._pvpRoomRef = db.ref(rBase + '/' + duelId);
            var self = this;

            this._pvpRoomRef.on('value', function(snap) {
                var room = snap.val();
                if (!room) {
                    self.leavePvPRoom(false);
                    self.renderLobby();
                    return;
                }
                self._pvpRoomData = room;

                if (room.status === 'declined') {
                    self.leavePvPRoom(true);
                    self._toast('❌ Đối thủ đang bận / đang làm bài và đã từ chối lời thách đấu!', 'info');
                    self.renderLobby();
                    return;
                }

                if (room.status === 'peace') {
                    self.leavePvPRoom(true);
                    self._toast('🕊️ Linh thú đối phương đang Bế quan nghỉ dưỡng!', 'info');
                    self.renderLobby();
                    return;
                }

                if (room.status === 'waiting') {
                    self.renderPvPWaiting(room);
                    return;
                }

                if (self._pvpWaitTimer) { clearTimeout(self._pvpWaitTimer); self._pvpWaitTimer = null; }
                if (self._pvpWaitCountdown) { clearInterval(self._pvpWaitCountdown); self._pvpWaitCountdown = null; }

                if (room.status === 'ended') {
                    if (self._pvpTurnTimer) { clearInterval(self._pvpTurnTimer); self._pvpTurnTimer = null; }
                    var vitReport = self.grantPvPRewardsOnce(room);
                    self.renderPvPStage(room, vitReport);
                    return;
                }

                if (!self._quizState) {
                    self.renderPvPStage(room);
                }
                self.resetPvPTurnCountdown(room);
            });
        },

        renderPvPWaiting: function(room) {
            var body = document.getElementById('epb-body');
            if (!body) return;
            var opp = this._pvpPendingOpp;
            var oppAuto = Boolean(opp && opp.petDefenseMode === 'auto');
            var oppPetVis = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function' && room.p2)
                ? root.EduPet3D.renderFramelessHTML(room.p2.petId, room.p2.stage || 1, { size: 78, pedestal: true, allowGlb: false })
                : '<div style="font-size:38px;">⚡</div>';

            body.innerHTML =
                '<div style="text-align:center;padding:26px 16px;">' +
                    '<div style="display:flex;justify-content:center;margin-bottom:10px;">' + oppPetVis + '</div>' +
                    '<div style="font-size:14px;font-weight:900;color:#fde047;">⚡ Đang gửi lời thách đấu xuyên trang tới ' + esc(room.p2.ownerName) + '...</div>' +
                    '<div style="font-size:11.5px;color:#cbd5e1;margin-top:6px;">Thời gian chờ đối thủ bấm Chấp nhận: <b id="epb-wait-sec" style="color:#34d399;">19s</b></div>' +
                    '<div style="font-size:10.5px;color:#94a3b8;margin-top:5px;">' +
                        (oppAuto
                            ? '⚔️ Bạn này có bật <b>Tự Hộ Vệ 24/7</b>: Nếu hết giờ không bấm, Linh thú Hộ Vệ sẽ tự ra tiếp chiêu!'
                            : '🛡️ Bạn này đặt chế độ <b>Hỏi ý kiến</b>: Cần bạn ấy bấm Chấp nhận trên màn hình (dù đang ở S-Note, Exam hay Mall).') +
                    '</div>' +
                    '<div style="display:flex;justify-content:center;margin-top:16px;">' +
                        '<button type="button" onclick="EduPetBattle.leavePvPRoom(true);EduPetBattle.renderLobby();" style="padding:8px 18px;border-radius:10px;background:#334155;color:#cbd5e1;border:none;font-size:11px;font-weight:900;cursor:pointer;">✕ Hủy lời mời</button>' +
                    '</div>' +
                '</div>';
        },

        resetPvPTurnCountdown: function(room) {
            if (this._pvpTurnTimer) { clearInterval(this._pvpTurnTimer); this._pvpTurnTimer = null; }
            var myUid = this._resolveMyUid();
            if (!room || room.status !== 'active' || String(room.turnUid) !== String(myUid)) return;

            this._pvpTurnLeft = 15;
            var self = this;
            this._pvpTurnTimer = setInterval(function() {
                if (!self._pvpRoomData || self._pvpRoomData.status !== 'active' || String(self._pvpRoomData.turnUid) !== String(myUid)) {
                    clearInterval(self._pvpTurnTimer);
                    self._pvpTurnTimer = null;
                    return;
                }
                if (self._quizState) return;
                self._pvpTurnLeft--;
                var tEl = document.getElementById('epb-pvp-timer');
                if (tEl) tEl.innerText = self._pvpTurnLeft + 's';
                if (self._pvpTurnLeft <= 0) {
                    clearInterval(self._pvpTurnTimer);
                    self._pvpTurnTimer = null;
                    self.pvpPlayerAction('attack');
                }
            }, 1000);
        },

        renderPvPStage: function(room, vitReport) {
            var body = document.getElementById('epb-body');
            if (!body || !room) return;
            var myUid = this._resolveMyUid();
            var amP1 = (room.p1 && String(room.p1.uid) === String(myUid));
            var me = amP1 ? room.p1 : room.p2;
            var opp = amP1 ? room.p2 : room.p1;
            var isMyTurn = (room.status === 'active' && String(room.turnUid) === String(myUid));

            var hp1Pct = Math.max(0, Math.min(100, Math.round((me.hp / me.maxHp) * 100)));
            var hp2Pct = Math.max(0, Math.min(100, Math.round((opp.hp / opp.maxHp) * 100)));
            var r1Pct = Math.min(100, me.rage || 0);
            var r2Pct = Math.min(100, opp.rage || 0);

            var v1 = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(me.petId, me.stage, { size: 96, pedestal: true, allowGlb: false })
                : '<span style="font-size:48px;">🐾</span>';
            var v2 = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(opp.petId, opp.stage, { size: 96, pedestal: true, allowGlb: false })
                : '<span style="font-size:48px;">🐾</span>';

            var fx = room.lastFx || null;
            var cls1 = '', cls2 = '', pop1 = '', pop2 = '', ult1 = '', ult2 = '';
            var extraDecor1 = '', extraDecor2 = '', stageExtraCls = '';

            if (fx && room.status !== 'ended') {
                var iWasActor = (String(fx.actorUid) === String(myUid));
                if (iWasActor) {
                    cls1 = fx.actorCls || '';
                    cls2 = fx.targetCls || '';
                    if (fx.actorPop) pop1 = '<div class="epb-dmg-pop" style="color:' + (fx.actorPopCol || '#34d399') + ';">' + esc(fx.actorPop) + '</div>';
                    if (fx.targetPop) pop2 = '<div class="epb-dmg-pop" style="color:' + (fx.targetPopCol || '#fde047') + ';">' + esc(fx.targetPop) + '</div>';
                    if (fx.ultBanner) ult1 = '<div class="epb-ult-banner" style="background:linear-gradient(135deg,' + (fx.ultBanner.color || '#f59e0b') + ',#e11d48);border:1.5px solid #fef08a;">' + fx.ultBanner.icon + ' SIÊU ' + esc(fx.ultBanner.name) + '!</div>';
                } else {
                    cls2 = fx.actorCls ? fx.actorCls.replace('epb-lunge-r', 'epb-lunge-l') : '';
                    cls1 = fx.targetCls || '';
                    if (fx.actorPop) pop2 = '<div class="epb-dmg-pop" style="color:' + (fx.actorPopCol || '#34d399') + ';">' + esc(fx.actorPop) + '</div>';
                    if (fx.targetPop) pop1 = '<div class="epb-dmg-pop" style="color:' + (fx.targetPopCol || '#f43f5e') + ';">' + esc(fx.targetPop) + '</div>';
                    if (fx.ultBanner) ult2 = '<div class="epb-ult-banner" style="background:linear-gradient(135deg,' + (fx.ultBanner.color || '#e11d48') + ',#7c3aed);border:1.5px solid #fda4af;">' + fx.ultBanner.icon + ' SIÊU ' + esc(fx.ultBanner.name) + '!</div>';
                }
            }

            if (room.status === 'ended') {
                var iWon = (String(room.winnerUid) === String(myUid));
                if (iWon) {
                    cls1 = 'epb-victory-jump';
                    cls2 = 'epb-defeat-slump';
                    stageExtraCls = 'epb-victory-stage';
                    extraDecor2 = '<span class="epb-bandage-fx">🩹</span><span class="epb-tear-fx">💧</span>';
                } else {
                    cls1 = 'epb-defeat-slump';
                    cls2 = 'epb-victory-jump';
                    stageExtraCls = 'epb-defeat-flash';
                    extraDecor1 = '<span class="epb-bandage-fx">🩹</span><span class="epb-tear-fx">💧</span>';
                }
            }

            var controlsHtml = '';
            if (room.status === 'ended') {
                var won = (String(room.winnerUid) === String(myUid));
                var vText = vitReport || this._lastPvpVitSummary || '';
                controlsHtml =
                    '<div style="padding:13px;border-radius:16px;background:' + (won ? 'linear-gradient(135deg,rgba(16,185,129,0.22),rgba(234,179,8,0.16))' : 'linear-gradient(135deg,rgba(244,63,94,0.2),rgba(15,23,42,0.95))') + ';border:1.5px solid ' + (won ? '#fbbf24' : '#fb7185') + ';text-align:center;">' +
                        '<div style="font-size:15.5px;font-weight:900;color:' + (won ? '#fde047' : '#fda4af') + ';">' + (won ? '🏆 ĐẠI THẮNG 1VS1! LINH THÚ GẦM VANG!' : '🩹 THẤT THỦ 1VS1! LINH THÚ TRỌNG THƯƠNG...') + '</div>' +
                        '<div style="font-size:11px;color:#f8fafc;margin-top:4px;font-weight:700;">' + (won ? 'Thưởng PvP Live: +50 💰 • +20 💖 Thân mật • +25 🏆 ELO' : 'Khích lệ PvP: +15 💰 • +10 💖 Thân mật') + '</div>' +
                        '<div style="font-size:10.5px;color:' + (won ? '#6ee7b7' : '#fda4af') + ';margin-top:3px;font-weight:800;">' + esc(vText) + '</div>' +
                        '<div style="display:flex;margin-top:10px;">' +
                            '<button type="button" onclick="EduPetBattle.leavePvPRoom(true);EduPetBattle.renderLobby();" style="flex:1.2;padding:9px;border-radius:12px;background:' + (won ? '#4f46e5' : '#10b981') + ';color:' + (won ? '#fff' : '#022c22') + ';border:none;font-size:12px;font-weight:900;cursor:pointer;margin-right:8px;">' + (won ? '⚔️ Về Sảnh Võ Đài' : '💊 Về Sảnh Chăm Sóc Ngay') + '</button>' +
                            '<button type="button" onclick="EduPetBattle.close()" style="padding:9px 14px;border-radius:12px;background:#1e293b;color:#cbd5e1;border:1px solid #475569;font-size:12px;font-weight:900;cursor:pointer;">Đóng</button>' +
                        '</div>' +
                    '</div>';
            } else if (isMyTurn) {
                controlsHtml =
                    '<div style="text-align:center;font-size:11px;font-weight:900;color:#34d399;margin-bottom:7px;">🟢 LƯỢT CỦA BẠN — Còn <span id="epb-pvp-timer">' + this._pvpTurnLeft + 's</span></div>' +
                    '<div style="display:flex;margin-bottom:8px;">' +
                        '<button type="button" onclick="EduPetBattle.pvpPlayerAction(\'attack\')" style="cursor:pointer;flex:1;padding:10px 6px;border-radius:12px;background:#2563eb;color:#fff;border:none;font-size:11.5px;font-weight:900;margin-right:6px;">⚔️ Tấn công</button>' +
                        '<button type="button" onclick="EduPetBattle.pvpPlayerAction(\'defend\')" style="cursor:pointer;flex:1;padding:10px 6px;border-radius:12px;background:#0f766e;color:#fff;border:none;font-size:11.5px;font-weight:900;margin-right:6px;">🛡️ Thủ &amp; Hồi</button>' +
                        '<button type="button" onclick="EduPetBattle.pvpPlayerAction(\'ult\')" style="cursor:pointer;box-shadow:0 0 16px rgba(251,191,36,0.75);flex:1.35;padding:10px 6px;border-radius:12px;background:linear-gradient(135deg,#f59e0b,#e11d48);color:#fff;border:none;font-size:11.5px;font-weight:900;">⭐ Tuyệt chiêu' + ((me.quizStreak || 0) > 0 ? (' (x' + ((me.quizStreak || 0) + 1) + ')') : '') + '</button>' +
                    '</div>';
            } else {
                controlsHtml =
                    '<div style="padding:12px;border-radius:14px;background:#1e293b;border:1px solid #334155;text-align:center;font-size:11.5px;font-weight:800;color:#fde047;">⏳ Đang chờ ' + esc(opp.ownerName) + ' ra chiêu trực tiếp...</div>';
            }

            var logHtml = (room.logs || []).slice(-4).map(function(line) {
                return '<div style="font-size:11px;color:#cbd5e1;margin-bottom:3px;line-height:1.35;">• ' + esc(line) + '</div>';
            }).join('');

            body.innerHTML =
                '<div class="' + stageExtraCls + '" style="padding:14px 10px;border-radius:18px;background:radial-gradient(circle at 50% 45%, rgba(16,185,129,0.22), #020617 85%);border:1.5px solid #10b981;margin-bottom:10px;">' +
                    '<div style="text-align:center;font-size:10px;font-weight:900;color:#34d399;text-transform:uppercase;margin-bottom:10px;">⚡ HIỆP ' + (room.turn || 1) + ' • ĐẤU 1VS1 TRỰC TIẾP (LIVE)</div>' +
                    '<div style="display:flex;align-items:flex-end;justify-content:space-between;">' +
                        '<div style="width:46%;text-align:center;position:relative;">' +
                            ult1 + pop1 + extraDecor1 +
                            '<div class="' + cls1 + '" style="display:flex;justify-content:center;min-height:102px;align-items:flex-end;">' + v1 + '</div>' +
                            '<div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(me.petName) + ' (Lv.' + me.stage + ')</div>' +
                            '<div style="font-size:9.5px;color:#94a3b8;margin-bottom:4px;">' + esc(me.ownerName) + ' (Bạn)</div>' +
                            '<div style="height:10px;border-radius:999px;background:#1e293b;overflow:hidden;border:1px solid #334155;"><div style="height:100%;width:' + hp1Pct + '%;background:linear-gradient(90deg,#10b981,#34d399);transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:10px;font-weight:800;color:#6ee7b7;margin-top:2px;">❤️ ' + me.hp + '/' + me.maxHp + (me.shield > 0 ? (' 🛡️+' + me.shield) : '') + '</div>' +
                            '<div style="height:5px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:3px;"><div style="height:100%;width:' + r1Pct + '%;background:#fbbf24;transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:9px;color:#fde047;margin-top:1px;">⭐ Chuỗi: <b>' + (me.quizStreak || 0) + '</b> • 🔥 Nộ: ' + (me.rage || 0) + '%</div>' +
                        '</div>' +
                        '<div style="font-size:16px;font-weight:900;color:#fbbf24;padding-bottom:68px;">VS</div>' +
                        '<div style="width:46%;text-align:center;position:relative;">' +
                            ult2 + pop2 + extraDecor2 +
                            '<div class="' + cls2 + '" style="display:flex;justify-content:center;min-height:102px;align-items:flex-end;">' + v2 + '</div>' +
                            '<div style="font-size:11.5px;font-weight:900;color:#fb7185;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(opp.petName) + ' (Lv.' + opp.stage + ')</div>' +
                            '<div style="font-size:9.5px;color:#94a3b8;margin-bottom:4px;">' + esc(opp.ownerName) + ' (Live)</div>' +
                            '<div style="height:10px;border-radius:999px;background:#1e293b;overflow:hidden;border:1px solid #334155;"><div style="height:100%;width:' + hp2Pct + '%;background:linear-gradient(90deg,#e11d48,#fb7185);transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:10px;font-weight:800;color:#fda4af;margin-top:2px;">❤️ ' + opp.hp + '/' + opp.maxHp + (opp.shield > 0 ? (' 🛡️+' + opp.shield) : '') + '</div>' +
                            '<div style="height:5px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:3px;"><div style="height:100%;width:' + r2Pct + '%;background:#fbbf24;transition:width 0.3s;"></div></div>' +
                            '<div style="font-size:9px;color:#fde047;margin-top:1px;">⭐ Chuỗi: <b>' + (opp.quizStreak || 0) + '</b> • 🔥 Nộ: ' + (opp.rage || 0) + '%</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div style="padding:9px 11px;border-radius:12px;background:#0f172a;border:1px solid #1e293b;margin-bottom:10px;min-height:66px;">' + logHtml + '</div>' +
                controlsHtml;
        },

        pvpPlayerAction: function(act) {
            var room = this._pvpRoomData;
            var myUid = this._resolveMyUid();
            if (!room || room.status !== 'active' || String(room.turnUid) !== String(myUid)) return;

            if (act === 'ult') {
                if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
                var qObj = this.pickQuizQuestion();
                var amP1 = (String(room.p1.uid) === String(myUid));
                var me = amP1 ? room.p1 : room.p2;
                var maxSec = 12;
                this._battle = { p1: me };
                this._quizState = { qObj: qObj, timeLeft: maxSec, maxSec: maxSec, answered: false, isPvp: true };
                this.renderQuizOverlay();
                var self = this;
                this._quizTimer = setInterval(function() {
                    if (!self._quizState || self._quizState.answered) { clearInterval(self._quizTimer); self._quizTimer = null; return; }
                    self._quizState.timeLeft--;
                    var bar = document.getElementById('epb-q-bar');
                    var lbl = document.getElementById('epb-q-time');
                    if (bar) bar.style.width = Math.max(0, Math.round((self._quizState.timeLeft / maxSec) * 100)) + '%';
                    if (lbl) lbl.innerText = self._quizState.timeLeft + 's';
                    if (self._quizState.timeLeft <= 0) {
                        clearInterval(self._quizTimer);
                        self._quizTimer = null;
                        self.answerUltimateQuiz(-1);
                    }
                }, 1000);
                return;
            }

            if (this._pvpTurnTimer) { clearInterval(this._pvpTurnTimer); this._pvpTurnTimer = null; }
            var next = JSON.parse(JSON.stringify(room));
            var isP1 = (String(next.p1.uid) === String(myUid));
            var actor = isP1 ? next.p1 : next.p2;
            var target = isP1 ? next.p2 : next.p1;
            actor.defending = false;

            if (act === 'defend') {
                actor.defending = true;
                var heal = Math.round(actor.maxHp * 0.10);
                actor.hp = Math.min(actor.maxHp, actor.hp + heal);
                actor.rage = Math.min(100, (actor.rage || 0) + 30);
                next.logs.push('🛡️ ' + actor.petName + ' thủ thế, hồi +' + heal + ' HP!');
                next.lastFx = { actorUid: myUid, actorPop: '+' + heal + ' HP', actorPopCol: '#34d399' };
            } else {
                var res = this.applyDamage(actor, target, 1.0);
                actor.rage = Math.min(100, (actor.rage || 0) + 20);
                target.rage = Math.min(100, (target.rage || 0) + 12);
                next.logs.push('⚔️ ' + actor.petName + ' tấn công gây ' + res.dmg + (res.isCrit ? ' CHÍ MẠNG!' : ' ST!'));
                next.lastFx = { actorUid: myUid, actorCls: 'epb-lunge-r', targetCls: 'epb-hit', targetPop: (res.isCrit ? 'CRIT -' : '-') + res.dmg, targetPopCol: res.isCrit ? '#fde047' : '#fb7185' };
            }

            if (target.hp <= 0) {
                next.status = 'ended';
                next.winnerUid = myUid;
            } else {
                next.turn = (next.turn || 1) + 1;
                next.turnUid = target.uid;
            }
            next.updatedAt = this._getServerNow();
            this._pvpRoomRef.set(next);
        },

        pvpExecuteUltimate: function(isCorrect, correctText, srsOutcome) {
            var room = this._pvpRoomData;
            var myUid = this._resolveMyUid();
            if (!room || room.status !== 'active' || String(room.turnUid) !== String(myUid)) return;
            if (this._pvpTurnTimer) { clearInterval(this._pvpTurnTimer); this._pvpTurnTimer = null; }

            var next = JSON.parse(JSON.stringify(room));
            var isP1 = (String(next.p1.uid) === String(myUid));
            var actor = isP1 ? next.p1 : next.p2;
            var target = isP1 ? next.p2 : next.p1;
            actor.defending = false;

            if (!isCorrect) {
                actor.quizStreak = 0;
                next.logs.push('❌ ' + actor.petName + ' trượt Ngôi Sao Hy Vọng (0 ST)! Đáp án: "' + correctText + '".');
                next.lastFx = { actorUid: myUid, actorPop: 'TRƯỢT! (0 ST)', actorPopCol: '#94a3b8' };
            } else {
                actor.quizStreak = (actor.quizStreak || 0) + 1;
                var comboMult = 1 + Math.min(0.6, (actor.quizStreak - 1) * 0.15);
                var rageBonus = ((actor.rage || 0) >= 100) ? 1.25 : 1.0;
                if ((actor.rage || 0) >= 100) actor.rage = 0;
                else actor.rage = Math.min(100, (actor.rage || 0) + 20);

                var baseRes = this.applyDamage(actor, target, 1.5 * comboMult * rageBonus);
                var pierceDmg = Math.round(target.maxHp * 0.18 * comboMult);
                target.hp = Math.max(0, target.hp - pierceDmg);
                var totalDmg = baseRes.dmg + pierceDmg;

                var extra = '';
                if (actor.ult && actor.ult.healPct) {
                    var uh = Math.round(actor.maxHp * actor.ult.healPct);
                    actor.hp = Math.min(actor.maxHp, actor.hp + uh);
                    extra = ' & hồi +' + uh + ' HP';
                } else if (actor.ult && actor.ult.shieldPct) {
                    var us = Math.round(actor.maxHp * actor.ult.shieldPct);
                    actor.shield = (actor.shield || 0) + us;
                    extra = ' & khiên +' + us;
                }
                var srsCleanNote = (srsOutcome && srsOutcome.removed) ? ' (✅ Xóa 1 câu SRS!)' : '!';
                next.logs.push('⭐ ' + actor.petName + ' tung [' + actor.ult.name + '] gây ' + totalDmg + ' ST (xuyên cấp!)' + extra + srsCleanNote);
                next.lastFx = {
                    actorUid: myUid,
                    actorCls: 'epb-lunge-r',
                    targetCls: 'epb-hit',
                    ultBanner: { icon: actor.ult.icon, name: actor.ult.name, color: actor.ult.color },
                    targetPop: '⭐ -' + totalDmg,
                    targetPopCol: '#34d399'
                };
            }

            if (target.hp <= 0) {
                next.status = 'ended';
                next.winnerUid = myUid;
            } else {
                next.turn = (next.turn || 1) + 1;
                next.turnUid = target.uid;
            }
            next.updatedAt = this._getServerNow();
            this._pvpRoomRef.set(next);
        },

        grantPvPRewardsOnce: function(room) {
            if (!room || !room.duelId) return '';
            if (this._pvpRewardedDuelId === room.duelId) return this._lastPvpVitSummary || '';
            this._pvpRewardedDuelId = room.duelId;
            var myUid = this._resolveMyUid();
            var won = (String(room.winnerUid) === String(myUid));

            var cnt = this.getDailyCount();
            var goldAdd = 0, affAdd = 0, eloAdd = won ? 25 : 0;
            if (cnt < MAX_DAILY_REWARDS) {
                goldAdd = won ? 50 : 15;
                affAdd = won ? 20 : 10;
                try { localStorage.setItem(this._getDailyKey(), String(cnt + 1)); } catch (e) {}
            }

            this._syncLocalVitalityAndMode();
            var oldVit = this._vitality;
            var vitLoss = won ? 5 : 25;
            var nextVit = clampVitality(oldVit - vitLoss);

            var u = this._resolveMyUser();
            var extraPatch = {};
            if (u) {
                var petId = u.mascot || 'owl';
                var affMap = cloneMapES5(u.petAffection);
                if (affAdd > 0) affMap[petId] = (Number(affMap[petId]) || 0) + affAdd;
                extraPatch.coins = (Number(u.coins) || 0) + goldAdd;
                extraPatch.petAffection = affMap;
                extraPatch.petElo = (Number(u.petElo) || 1000) + eloAdd;
            }
            this._saveVitalityAndMode(nextVit, this._defenseMode, extraPatch);

            this._lastPvpVitSummary = '❤️ Sinh lực Linh thú: ' + oldVit + '% ➔ ' + nextVit + '% (-' + vitLoss + '%)' +
                (nextVit < INJURY_THRESHOLD ? ' • 🩹 ĐÃ TRỌNG THƯƠNG, HÃY CHĂM SÓC!' : '');

            if (won) {
                this._playSoundFX('victory');
                this._triggerRoamingPetEmotion('victory');
                try { if (root.confetti) root.confetti({ particleCount: 135, spread: 90, origin: { y: 0.55 } }); } catch (e) {}
            } else {
                this._playSoundFX('defeat');
                this._triggerRoamingPetEmotion('defeat');
            }
            return this._lastPvpVitSummary;
        }
    };

    // Duy trì hộp thư xuyên trang, tự ngắt nếu học sinh bắt đầu vào ca thi, và phát heartbeat stance mỗi 2 phút
    var _hbTicks = 0;
    setInterval(function() {
        if (EduPetBattle._isBusyDoingExam()) {
            EduPetBattle.hideInviteToast();
            return;
        }
        var toks = EduPetBattle._collectMyTokens();
        if (toks.length && EduPetBattle._boundIdentitySig !== toks.join('|')) {
            EduPetBattle.initRealtimeInbox();
        }
        _hbTicks++;
        if (_hbTicks >= 60 && toks.length) {
            _hbTicks = 0;
            EduPetBattle._publishPublicStance();
        }
    }, 2000);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() { EduPetBattle.initRealtimeInbox(); });
    } else {
        setTimeout(function() { EduPetBattle.initRealtimeInbox(); }, 250);
    }

    root.EduPetBattle = EduPetBattle;
})(typeof window !== 'undefined' ? window : this);