/* ============================================================================
 * EDUMASTER MALL 2026 - KHU GIAI TRI 10 MINI-GAME GEN Z & GEN ALPHA (V2.0)
 * File: assets/mall-arcade-v2.js
 * 5 Sieu Pham Moi (Game #6 -> #10):
 *   6. Suika Hop Nhat (Watermelon Drop Physics 60fps)
 *   7. Edu-Wordle (Doan tu 5 chu Tieng Anh / Khoa hoc + Goi y nghia Viet)
 *   8. Flappy Linh Thu (Dieu khien chinh Linh Thu dang nuoi bay ne Laser)
 *   9. Piano Tiles Neon (4 lan am nhac Cyber Beat dung chung 1 AudioContext)
 *  10. Simon Says Neon (Chuoi den pha le ren tri nho lam viec)
 * Tuong thich 100% Safari iOS 12 (ES5 thuan, khong optional chaining/nullish/roundRect)
 * ============================================================================ */
(function (root) {
    'use strict';

    function esc(s) {
        if (!s) return '';
        return String(s).replace(/[&<>'"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
        });
    }

    /* Dung chung 1 AudioContext duy nhat (an toan Safari iOS 12) */
    var _sharedAudioCtx = null;
    function getAudioCtx() {
        try {
            var AC = root.AudioContext || root.webkitAudioContext;
            if (!AC) return null;
            if (!_sharedAudioCtx) _sharedAudioCtx = new AC();
            if (_sharedAudioCtx.state === 'suspended' && _sharedAudioCtx.resume) {
                _sharedAudioCtx.resume();
            }
            return _sharedAudioCtx;
        } catch (e) { return null; }
    }

    function playTone(freq, dur, waveType, vol) {
        var ctx = getAudioCtx();
        if (!ctx) return;
        try {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = waveType || 'sine';
            osc.frequency.value = freq || 440;
            var now = ctx.currentTime;
            gain.gain.setValueAtTime(vol || 0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + (dur || 0.16));
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + (dur || 0.16) + 0.02);
        } catch (e) {}
    }

    var WORDLE_BANK = [
        { w: 'STUDY', h: 'Học tập, nghiên cứu' },
        { w: 'BRAIN', h: 'Bộ não tư duy' },
        { w: 'SMART', h: 'Thông minh, nhanh trí' },
        { w: 'MAGIC', h: 'Phép màu, kỳ diệu' },
        { w: 'LOGIC', h: 'Tư duy suy luận chặt chẽ' },
        { w: 'LIGHT', h: 'Ánh sáng' },
        { w: 'EARTH', h: 'Trái Đất' },
        { w: 'POWER', h: 'Năng lượng, sức mạnh' },
        { w: 'SOLAR', h: 'Thuộc về Mặt Trời' },
        { w: 'ORBIT', h: 'Quỹ đạo hành tinh' },
        { w: 'LASER', h: 'Tia sáng hội tụ năng lượng cao' },
        { w: 'WATER', h: 'Nước (H2O)' },
        { w: 'MUSIC', h: 'Âm nhạc' },
        { w: 'DREAM', h: 'Ước mơ' },
        { w: 'GLORY', h: 'Vinh quang' },
        { w: 'CROWN', h: 'Vương miện nhà vô địch' },
        { w: 'FLAME', h: 'Ngọn lửa rực cháy' },
        { w: 'FROST', h: 'Sương giá băng lãnh' },
        { w: 'STORM', h: 'Cơn bão lớn' },
        { w: 'CYBER', h: 'Không gian mạng, công nghệ số' },
        { w: 'ROBOT', h: 'Người máy tự động' },
        { w: 'QUEST', h: 'Nhiệm vụ, hành trình khám phá' },
        { w: 'SKILL', h: 'Kỹ năng thành thạo' },
        { w: 'SCORE', h: 'Điểm số đạt được' },
        { w: 'FOCUS', h: 'Sự tập trung cao độ' },
        { w: 'LEARN', h: 'Học hỏi kiến thức mới' },
        { w: 'THINK', h: 'Suy nghĩ, phân tích' },
        { w: 'WORLD', h: 'Thế giới' },
        { w: 'SPACE', h: 'Vũ trụ, không gian' },
        { w: 'PLANT', h: 'Thực vật, cây xanh' },
        { w: 'OCEAN', h: 'Đại dương bao la' },
        { w: 'RIVER', h: 'Dòng sông' },
        { w: 'CLOUD', h: 'Đám mây' },
        { w: 'SPARK', h: 'Tia lửa điện' },
        { w: 'FLASH', h: 'Tia chớp nhanh' },
        { w: 'TIGER', h: 'Chúa sơn lâm (con hổ)' },
        { w: 'EAGLE', h: 'Chim đại bàng' },
        { w: 'ALPHA', h: 'Chữ cái đầu tiên bảng Hy Lạp' },
        { w: 'DELTA', h: 'Ký hiệu biệt thức trong Toán học' },
        { w: 'PRIME', h: 'Số nguyên tố' },
        { w: 'GRAPH', h: 'Đồ thị hàm số' },
        { w: 'ANGLE', h: 'Góc trong hình học' },
        { w: 'FORCE', h: 'Lực trong Vật lý' },
        { w: 'SPEED', h: 'Tốc độ di chuyển' },
        { w: 'PRISM', h: 'Lăng kính tán sắc ánh sáng' }
    ];

    var SUIKA_LEVELS = [
        { r: 15, emoji: '🍒', color: '#f43f5e', score: 2 },
        { r: 20, emoji: '🍓', color: '#fb7185', score: 5 },
        { r: 25, emoji: '🍊', color: '#fb923c', score: 10 },
        { r: 31, emoji: '🍋', color: '#facc15', score: 18 },
        { r: 37, emoji: '🥝', color: '#4ade80', score: 28 },
        { r: 44, emoji: '🍑', color: '#f472b6', score: 42 },
        { r: 52, emoji: '🍍', color: '#fbbf24', score: 60 },
        { r: 60, emoji: '🍉', color: '#10b981', score: 85 },
        { r: 68, emoji: '👑', color: '#c084fc', score: 120 }
    ];

    var PIANO_MELODY = [
        261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66,
        329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 261.63,
        392.00, 440.00, 523.25, 587.33, 523.25, 440.00, 392.00, 329.63
    ];

    var SIMON_PADS = [
        { id: 0, label: 'LAM',   color: '#06b6d4', glow: 'rgba(6,182,212,0.85)',   freq: 329.63 },
        { id: 1, label: 'HỒNG',  color: '#ec4899', glow: 'rgba(236,72,153,0.85)',  freq: 392.00 },
        { id: 2, label: 'VÀNG',  color: '#f59e0b', glow: 'rgba(245,158,11,0.85)',  freq: 493.88 },
        { id: 3, label: 'LỤC',   color: '#10b981', glow: 'rgba(16,185,129,0.85)',  freq: 587.33 }
    ];

    var PET_FLAPPY_META = {
        owl:     { emoji: '🦉', color: '#818cf8' },
        cat:     { emoji: '🐺', color: '#22d3ee' },
        fox:     { emoji: '⚡', color: '#c084fc' },
        robot:   { emoji: '🤖', color: '#34d399' },
        dragon:  { emoji: '🐉', color: '#f97316' },
        unicorn: { emoji: '🔥', color: '#fbbf24' },
        z_ty:    { emoji: '🐭', color: '#fbbf24' },
        z_suu:   { emoji: '🐃', color: '#10b981' },
        z_dan:   { emoji: '🐯', color: '#f97316' },
        z_mao:   { emoji: '🐱', color: '#38bdf8' },
        z_thin:  { emoji: '🐲', color: '#34d399' },
        z_ran:   { emoji: '🐍', color: '#2dd4bf' },
        z_ngo:   { emoji: '🐴', color: '#fb923c' },
        z_mui:   { emoji: '🐐', color: '#6ee7b7' },
        z_than:  { emoji: '🐵', color: '#f59e0b' },
        z_dau:   { emoji: '🐔', color: '#fde047' },
        z_tuat:  { emoji: '🐶', color: '#fbbf24' },
        z_hoi:   { emoji: '🐷', color: '#f472b6' }
    };

    var EduArcadeV2 = {
        _raf: null,
        _timers: [],
        _suika: null,
        _wordle: null,
        _flappy: null,
        _piano: null,
        _simon: null,

        stopAll: function () {
            if (this._raf) {
                if (root.cancelAnimationFrame) root.cancelAnimationFrame(this._raf);
                clearTimeout(this._raf);
                this._raf = null;
            }
            for (var i = 0; i < this._timers.length; i++) {
                clearTimeout(this._timers[i]);
                clearInterval(this._timers[i]);
            }
            this._timers = [];
        },

        isV2Mode: function (mode) {
            return mode === 'suika' || mode === 'wordle' || mode === 'flappy' || mode === 'piano' || mode === 'simon';
        },
        _weeklyBoard: [],
        _weeklyLoadedKey: '',

        getWeekKey: function (offsetWeeks) {
            var d = new Date();
            if (offsetWeeks) d.setDate(d.getDate() + offsetWeeks * 7);
            var tmp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
            var dayNum = tmp.getUTCDay() || 7;
            tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
            var yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
            var weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
            return tmp.getUTCFullYear() + '-W' + (weekNo < 10 ? '0' : '') + weekNo;
        },

        submitWeeklyScore: function (points, gameName) {
            var pts = Math.max(0, Math.round(Number(points) || 0));
            if (pts <= 0 || !root.MallApp || !root.MallApp.uid) return;
            var db = root.MallApp.getDB ? root.MallApp.getDB() : null;
            if (!db) return;
            var wk = this.getWeekKey(0);
            var u = root.MallApp.user || {};
            var ref = db.ref('arcade_weekly/' + wk + '/' + root.MallApp.uid);
            ref.transaction(function (cur) {
                var prevScore = (cur && Number(cur.score)) ? Number(cur.score) : 0;
                return {
                    uid: root.MallApp.uid,
                    name: u.name || 'Học sinh',
                    className: u.class || '',
                    frame: u.frame || 'frame-default',
                    score: prevScore + pts,
                    lastGame: gameName || 'Arcade',
                    updatedAt: Date.now()
                };
            }).catch(function () {});
        },

        loadWeeklyBoard: function () {
            if (!root.MallApp || !root.MallApp.getDB) return;
            var db = root.MallApp.getDB();
            if (!db) return;
            var wk = this.getWeekKey(0);
            if (this._weeklyLoadedKey === wk) return;
            this._weeklyLoadedKey = wk;
            var self = this;
            db.ref('arcade_weekly/' + wk).orderByChild('score').limitToLast(10).on('value', function (snap) {
                var val = snap.val() || {};
                var arr = [];
                for (var k in val) {
                    if (val[k] && val[k].name) arr.push(val[k]);
                }
                arr.sort(function (a, b) { return (Number(b.score) || 0) - (Number(a.score) || 0); });
                self._weeklyBoard = arr.slice(0, 5);
                if (root.MallApp && root.MallApp.activeTab === 'arcade' && root.MallApp._arcadeMode === 'menu') {
                    root.MallApp.renderTabContent();
                }
            });
        },

        claimLastWeekReward: function () {
            if (!root.MallApp || !root.MallApp.uid || !root.MallApp.getDB) return;
            var db = root.MallApp.getDB();
            if (!db) return;
            var prevWk = this.getWeekKey(-1);
            var u = root.MallApp.user || {};
            var claimedMap = (u.claimedArcadeWeeks && typeof u.claimedArcadeWeeks === 'object') ? u.claimedArcadeWeeks : {};
            if (claimedMap[prevWk]) {
                if (root.MallUtils) root.MallUtils.toast('Bạn đã nhận thưởng Giải Đấu Tuần ' + prevWk + ' rồi!', 'info');
                return;
            }
            var myUid = root.MallApp.uid;
            db.ref('arcade_weekly/' + prevWk).orderByChild('score').limitToLast(10).once('value').then(function (snap) {
                var val = snap.val() || {};
                var arr = [];
                for (var k in val) { if (val[k]) arr.push(val[k]); }
                arr.sort(function (a, b) { return (Number(b.score) || 0) - (Number(a.score) || 0); });
                var rank = -1;
                for (var i = 0; i < Math.min(3, arr.length); i++) {
                    if (arr[i].uid === myUid) { rank = i + 1; break; }
                }
                if (rank === -1) {
                    if (root.MallUtils) root.MallUtils.toast('Tuần trước (' + prevWk + ') bạn chưa lọt Top 3 toàn trường. Tuần này bứt phá nhé!', 'info');
                    return;
                }
                var goldRw = rank === 1 ? 300 : (rank === 2 ? 200 : 120);
                var shardRw = rank === 1 ? 80 : (rank === 2 ? 50 : 30);
                var nextClaimed = Object.assign({}, claimedMap);
                nextClaimed[prevWk] = rank;
                root.MallApp.savePatch({
                    coins: (Number(u.coins) || 0) + goldRw,
                    shards: (Number(u.shards) || 0) + shardRw,
                    arcadeWeeklyWins: (Number(u.arcadeWeeklyWins) || 0) + 1,
                    claimedArcadeWeeks: nextClaimed
                });
                if (root.MallUtils) root.MallUtils.toast('🏆 Quán quân Top ' + rank + ' Tuần ' + prevWk + '! Nhận +' + goldRw + ' 💰 & +' + shardRw + ' 💎 Mảnh Vỡ!', 'success');
            }).catch(function () {});
        },

        renderWeeklyBoardHTML: function () {
            this.loadWeeklyBoard();
            var wk = this.getWeekKey(0);
            var rows = '';
            if (!this._weeklyBoard || this._weeklyBoard.length === 0) {
                rows = '<p class="text-[11px] text-slate-400 italic py-2">Chưa có ai ghi điểm tuần này — hãy là người đầu tiên lên Top 1!</p>';
            } else {
                var medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
                rows = this._weeklyBoard.map(function (it, idx) {
                    var safeUid = esc(it.uid || '').replace(/'/g, "\\'");
                    var safeName = esc(it.name || '').replace(/'/g, "\\'");
                    return '<div class="flex items-center justify-between py-1.5 border-b border-slate-800/80 text-xs">' +
                        '<div class="flex items-center space-x-2 min-w-0 pr-2">' +
                            '<span class="text-sm shrink-0">' + (medals[idx] || '•') + '</span>' +
                            '<button type="button" onclick="if(window.StudentCard){ StudentCard.open(\'' + safeUid + '\', { name:\'' + safeName + '\', class:\'' + esc(it.className || '') + '\', frame:\'' + esc(it.frame || 'frame-default') + '\' }); }" class="font-black text-white hover:text-amber-300 truncate">' + esc(it.name) + (it.className ? (' <span class="text-[10px] text-slate-400 font-bold">(' + esc(it.className) + ')</span>') : '') + '</button>' +
                        '</div>' +
                        '<span class="font-mono font-black text-amber-300 shrink-0">' + (Number(it.score) || 0) + ' đ</span>' +
                    '</div>';
                }).join('');
            }
            return '<div class="p-3.5 rounded-2xl bg-slate-900 border-2 border-amber-400/50 mb-3">' +
                '<div class="flex flex-wrap items-center justify-between mb-2">' +
                    '<div><p class="text-xs font-black uppercase tracking-wider text-amber-300">🏆 Giải Đấu Tuần Arcade (' + wk + ')</p>' +
                    '<p class="text-[10px] text-slate-400 font-semibold">Top 1: +300💰+80💎 • Top 2: +200💰+50💎 • Top 3: +120💰+30💎</p></div>' +
                    '<button type="button" onclick="EduArcadeV2.claimLastWeekReward()" class="mt-1 sm:mt-0 px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-[10px] font-black shadow">🎁 Nhận thưởng tuần trước</button>' +
                '</div>' +
                '<div>' + rows + '</div>' +
            '</div>';
        },

        renderMenuCardsHTML: function () {
            return '' +
                '<div class="mall-card-3d p-4 rounded-2xl bg-slate-900 border-2 border-pink-500/40 flex flex-col justify-between">' +
                    '<div><div class="flex items-center justify-between mb-1"><p class="text-sm font-black text-pink-300">🍉 Suika Hợp Nhất</p><span class="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-black">+40 💰</span></div>' +
                    '<p class="text-xs text-slate-300 leading-relaxed mb-3.5">Trend hot Gen Z/Alpha! Thả trái cây hợp nhất tiến hóa tới <b>🍉 Dưa Hấu / 👑 Vương Miện</b>. Đạt 150đ nhận thưởng!</p></div>' +
                    '<button type="button" onclick="EduArcadeV2.startSuika()" class="w-full py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-black text-xs uppercase shadow">▶ Chơi Suika</button>' +
                '</div>' +
                '<div class="mall-card-3d p-4 rounded-2xl bg-slate-900 border-2 border-emerald-500/40 flex flex-col justify-between">' +
                    '<div><div class="flex items-center justify-between mb-1"><p class="text-sm font-black text-emerald-300">🔤 Edu-Wordle (5 Chữ)</p><span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-black">+35 💰</span></div>' +
                    '<p class="text-xs text-slate-300 leading-relaxed mb-3.5">6 lượt đoán từ vựng Tiếng Anh / Khoa học 5 chữ cái (có gợi ý nghĩa Việt). Rèn từ vựng cực cuốn!</p></div>' +
                    '<button type="button" onclick="EduArcadeV2.startWordle()" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase shadow">▶ Chơi Wordle</button>' +
                '</div>' +
                '<div class="mall-card-3d p-4 rounded-2xl bg-slate-900 border-2 border-sky-500/40 flex flex-col justify-between">' +
                    '<div><div class="flex items-center justify-between mb-1"><p class="text-sm font-black text-sky-300">🚀 Flappy Linh Thú</p><span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-black">+35 💰</span></div>' +
                    '<p class="text-xs text-slate-300 leading-relaxed mb-3.5">Điều khiển <b>chính Linh Thú bạn đang nuôi</b> bay qua các cổng Laser! Vượt 8 cổng nhận ngay thưởng Vàng.</p></div>' +
                    '<button type="button" onclick="EduArcadeV2.startFlappy()" class="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-black text-xs uppercase shadow">▶ Bay Cùng Linh Thú</button>' +
                '</div>' +
                '<div class="mall-card-3d p-4 rounded-2xl bg-slate-900 border-2 border-fuchsia-500/40 flex flex-col justify-between">' +
                    '<div><div class="flex items-center justify-between mb-1"><p class="text-sm font-black text-fuchsia-300">🎵 Piano Tiles Neon</p><span class="px-2 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300 text-[10px] font-black">+35 💰</span></div>' +
                    '<p class="text-xs text-slate-300 leading-relaxed mb-3.5">Gõ đúng nhịp 4 làn phím phát sáng (phím D-F-J-K hoặc chạm tay) tạo giai điệu thật. Chạm 25 nốt thắng ngay!</p></div>' +
                    '<button type="button" onclick="EduArcadeV2.startPiano()" class="w-full py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-black text-xs uppercase shadow">▶ Chơi Piano Neon</button>' +
                '</div>' +
                '<div class="mall-card-3d p-4 rounded-2xl bg-slate-900 border-2 border-yellow-500/40 flex flex-col justify-between sm:col-span-2">' +
                    '<div class="flex flex-col sm:flex-row sm:items-center justify-between">' +
                        '<div class="pr-3"><div class="flex items-center space-x-2 mb-1"><p class="text-sm font-black text-yellow-300">🧠 Simon Says Neon (Chuỗi Đèn IQ)</p><span class="px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 text-[10px] font-black">+35 💰</span></div>' +
                        '<p class="text-xs text-slate-300 leading-relaxed mb-3 sm:mb-0">Ghi nhớ và lặp lại chuỗi pha lê phát sáng ngày càng dài. Vượt qua <b>Cấp 5</b> để nhận thưởng trí nhớ siêu phàm!</p></div>' +
                        '<button type="button" onclick="EduArcadeV2.startSimon()" class="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-xs uppercase shadow shrink-0">▶ Thử Thách IQ</button>' +
                    '</div>' +
                '</div>';
        },

        renderActiveMode: function (mode) {
            if (mode === 'suika') return this.renderSuikaUI();
            if (mode === 'wordle') return this.renderWordleUI();
            if (mode === 'flappy') return this.renderFlappyUI();
            if (mode === 'piano') return this.renderPianoUI();
            if (mode === 'simon') return this.renderSimonUI();
            return '';
        },

        handleKeyDown: function (e) {
            if (!root.MallApp || root.MallApp.activeTab !== 'arcade') return false;
            var mode = root.MallApp._arcadeMode;
            var k = e.keyCode || e.which;

            if (mode === 'flappy') {
                if (k === 32 || k === 38) {
                    e.preventDefault();
                    this.flapNow();
                    return true;
                }
            } else if (mode === 'piano') {
                // D=68, F=70, J=74, K=75
                var laneMap = { 68: 0, 70: 1, 74: 2, 75: 3 };
                if (typeof laneMap[k] === 'number') {
                    e.preventDefault();
                    this.hitPianoLane(laneMap[k]);
                    return true;
                }
            } else if (mode === 'wordle') {
                if (k === 13) { e.preventDefault(); this.wordleSubmit(); return true; }
                if (k === 8) { e.preventDefault(); this.wordleBackspace(); return true; }
                if (k >= 65 && k <= 90) {
                    this.wordleType(String.fromCharCode(k));
                    return true;
                }
            }
            return false;
        },

        // ====================================================================
        // GAME #6: SUIKA HOP NHAT (WATERMELON DROP PHYSICS)
        // ====================================================================
        startSuika: function () {
            if (root.MallApp) root.MallApp.stopArcadeTimers();
            this.stopAll();
            this._suika = {
                w: 320,
                h: 380,
                balls: [],
                aimX: 160,
                curLv: Math.floor(Math.random() * 3),
                nextLv: Math.floor(Math.random() * 3),
                score: 0,
                rewarded: false,
                over: false,
                dropCool: 0,
                dangerTicks: 0
            };
            if (root.MallApp) {
                root.MallApp._arcadeMode = 'suika';
                root.MallApp.renderTabContent();
            }
            var self = this;
            setTimeout(function () { self.bindSuikaCanvas(); self.loopSuika(); }, 50);
        },

        renderSuikaUI: function () {
            var st = this._suika;
            if (!st) return '';
            var nextEmoji = SUIKA_LEVELS[st.nextLv].emoji;
            return '<div class="p-4 rounded-2xl bg-slate-900 border border-pink-500/40">' +
                '<div class="flex flex-wrap items-center justify-between mb-3">' +
                    '<div><span class="text-xs font-black text-pink-300">🍉 Suika Hợp Nhất • Điểm: <b id="suika-score-val" class="text-white text-sm">' + st.score + '</b> / 150</span>' +
                    '<span class="ml-2 text-[11px] font-bold text-slate-300">Tiếp theo: <b id="suika-next-emoji">' + nextEmoji + '</b></span></div>' +
                    '<div class="flex items-center space-x-1.5">' +
                        '<button type="button" onclick="EduArcadeV2.startSuika()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-pink-300 text-xs font-bold">🔄 Chơi lại</button>' +
                        '<button type="button" onclick="MallApp.exitArcade()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold">✕ Thoát</button>' +
                    '</div>' +
                '</div>' +
                '<div class="flex justify-center">' +
                    '<canvas id="suika-canvas" width="320" height="380" style="width:320px;max-width:100%;height:auto;border-radius:18px;border:2px solid #475569;background:#020617;touch-action:none;cursor:crosshair;"></canvas>' +
                '</div>' +
                '<p class="text-[10px] text-slate-400 font-semibold text-center mt-2">💡 Di chuột/chạm để căn vị trí rồi nhấn thả trái cây — 2 quả giống nhau chạm nhau sẽ hợp nhất!</p>' +
            '</div>';
        },

        bindSuikaCanvas: function () {
            var cv = document.getElementById('suika-canvas');
            if (!cv || cv._bound) return;
            cv._bound = true;
            var self = this;
            var getX = function (clientX) {
                var rect = cv.getBoundingClientRect();
                var scale = cv.width / (rect.width || cv.width);
                return Math.max(24, Math.min(cv.width - 24, (clientX - rect.left) * scale));
            };
            cv.addEventListener('mousemove', function (e) {
                if (self._suika) self._suika.aimX = getX(e.clientX);
            });
            cv.addEventListener('click', function (e) {
                if (!self._suika) return;
                self._suika.aimX = getX(e.clientX);
                self.dropSuikaBall();
            });
            cv.addEventListener('touchstart', function (e) {
                if (!self._suika || !e.touches || !e.touches[0]) return;
                self._suika.aimX = getX(e.touches[0].clientX);
            }, { passive: true });
            cv.addEventListener('touchend', function () {
                self.dropSuikaBall();
            });
        },

        dropSuikaBall: function () {
            var st = this._suika;
            if (!st || st.over || st.dropCool > 0) return;
            var lv = st.curLv;
            var meta = SUIKA_LEVELS[lv];
            st.balls.push({
                x: Math.max(meta.r + 4, Math.min(st.w - meta.r - 4, st.aimX)),
                y: 36,
                vx: (Math.random() - 0.5) * 0.6,
                vy: 1.2,
                lv: lv,
                r: meta.r,
                age: 0
            });
            playTone(320 + lv * 45, 0.08, 'sine', 0.1);
            st.curLv = st.nextLv;
            st.nextLv = Math.floor(Math.random() * 4);
            st.dropCool = 22;
            var ne = document.getElementById('suika-next-emoji');
            if (ne) ne.innerText = SUIKA_LEVELS[st.nextLv].emoji;
        },

        loopSuika: function () {
            var self = this;
            var step = function () {
                if (!root.MallApp || root.MallApp._arcadeMode !== 'suika' || !self._suika) return;
                var cv = document.getElementById('suika-canvas');
                if (!cv) return;
                var ctx = cv.getContext('2d');
                var st = self._suika;
                if (st.dropCool > 0) st.dropCool--;

                if (!st.over) {
                    var balls = st.balls;
                    var i, j;
                    for (i = 0; i < balls.length; i++) {
                        var b = balls[i];
                        b.vy += 0.34;
                        b.vx *= 0.992;
                        b.x += b.vx;
                        b.y += b.vy;
                        b.age++;

                        if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.45; }
                        if (b.x + b.r > st.w) { b.x = st.w - b.r; b.vx = -Math.abs(b.vx) * 0.45; }
                        if (b.y + b.r > st.h) { b.y = st.h - b.r; b.vy = -Math.abs(b.vy) * 0.25; b.vx *= 0.9; }
                    }

                    // 2 passes of collision & merge resolution
                    for (var pass = 0; pass < 2; pass++) {
                        for (i = 0; i < balls.length; i++) {
                            for (j = i + 1; j < balls.length; j++) {
                                var a = balls[i], b2 = balls[j];
                                if (!a || !b2 || a._dead || b2._dead) continue;
                                var dx = b2.x - a.x;
                                var dy = b2.y - a.y;
                                var dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
                                var minD = a.r + b2.r;
                                if (dist < minD) {
                                    if (a.lv === b2.lv && a.lv < SUIKA_LEVELS.length - 1) {
                                        // MERGE!
                                        var nextLv = a.lv + 1;
                                        var nm = SUIKA_LEVELS[nextLv];
                                        a.x = (a.x + b2.x) * 0.5;
                                        a.y = (a.y + b2.y) * 0.5;
                                        a.vx = (a.vx + b2.vx) * 0.4;
                                        a.vy = -1.6;
                                        a.lv = nextLv;
                                        a.r = nm.r;
                                        b2._dead = true;
                                        st.score += nm.score;
                                        playTone(440 + nextLv * 65, 0.14, 'triangle', 0.14);
                                        var scEl = document.getElementById('suika-score-val');
                                        if (scEl) scEl.innerText = st.score;
                                        if (!st.rewarded && st.score >= 150) {
                                            st.rewarded = true;
                                            if (root.MallApp) root.MallApp.awardArcadeGold(40, 'Suika Hợp Nhất (' + st.score + 'đ)');
                                        }
                                    } else {
                                        var overlap = (minD - dist) * 0.52;
                                        var nx = dx / dist, ny = dy / dist;
                                        a.x -= nx * overlap;
                                        a.y -= ny * overlap;
                                        b2.x += nx * overlap;
                                        b2.y += ny * overlap;
                                        var rvx = b2.vx - a.vx, rvy = b2.vy - a.vy;
                                        var vn = rvx * nx + rvy * ny;
                                        if (vn < 0) {
                                            var imp = -0.62 * vn;
                                            a.vx -= imp * nx; a.vy -= imp * ny;
                                            b2.vx += imp * nx; b2.vy += imp * ny;
                                        }
                                    }
                                }
                            }
                        }
                    }

                    st.balls = balls.filter(function (x) { return !x._dead; });

                    // Check overflow danger line (y < 64 for mature balls)
                    var inDanger = false;
                    for (i = 0; i < st.balls.length; i++) {
                        if (st.balls[i].age > 70 && (st.balls[i].y - st.balls[i].r) < 62) {
                            inDanger = true;
                            break;
                        }
                    }
                    st.dangerTicks = inDanger ? (st.dangerTicks + 1) : 0;
                    if (st.dangerTicks > 65) {
                        st.over = true;
                        playTone(180, 0.35, 'sawtooth', 0.12);
                    }
                }

                // Draw scene
                ctx.clearRect(0, 0, st.w, st.h);
                // Danger line
                ctx.save();
                ctx.strokeStyle = st.dangerTicks > 15 ? '#f43f5e' : 'rgba(148,163,184,0.35)';
                ctx.setLineDash([6, 6]);
                ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(st.w, 62); ctx.stroke();
                ctx.restore();

                // Aim guide & current fruit
                if (!st.over) {
                    var cm = SUIKA_LEVELS[st.curLv];
                    ctx.save();
                    ctx.strokeStyle = 'rgba(244,114,182,0.35)';
                    ctx.beginPath(); ctx.moveTo(st.aimX, 36); ctx.lineTo(st.aimX, st.h); ctx.stroke();
                    ctx.beginPath(); ctx.arc(st.aimX, 34, cm.r, 0, Math.PI * 2);
                    ctx.fillStyle = cm.color; ctx.globalAlpha = 0.85; ctx.fill();
                    ctx.globalAlpha = 1;
                    ctx.font = Math.round(cm.r * 1.15) + 'px sans-serif';
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(cm.emoji, st.aimX, 35);
                    ctx.restore();
                }

                // Draw balls
                for (var k = 0; k < st.balls.length; k++) {
                    var bl = st.balls[k];
                    var m = SUIKA_LEVELS[bl.lv];
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(bl.x, bl.y, bl.r, 0, Math.PI * 2);
                    ctx.fillStyle = m.color;
                    ctx.fill();
                    ctx.lineWidth = 2;
                    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
                    ctx.stroke();
                    ctx.font = Math.round(bl.r * 1.15) + 'px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(m.emoji, bl.x, bl.y + 1);
                    ctx.restore();
                }

                if (st.over) {
                    ctx.fillStyle = 'rgba(2,6,23,0.78)';
                    ctx.fillRect(0, 0, st.w, st.h);
                    ctx.fillStyle = '#fde047';
                    ctx.font = 'bold 20px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('HẾT CHỖ CHỨA!', st.w / 2, st.h / 2 - 12);
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 14px sans-serif';
                    ctx.fillText('Tổng điểm: ' + st.score + ' • Bấm Chơi lại nhé!', st.w / 2, st.h / 2 + 16);
                }

                self._raf = (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 20); })(step);
            };
            this._raf = (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 20); })(step);
        },

        // ====================================================================
        // GAME #7: EDU-WORDLE (5 CHU TIENG ANH / KHOA HOC)
        // ====================================================================
        startWordle: function () {
            if (root.MallApp) root.MallApp.stopArcadeTimers();
            this.stopAll();
            var pick = WORDLE_BANK[Math.floor(Math.random() * WORDLE_BANK.length)];
            this._wordle = {
                secret: pick.w,
                hint: pick.h,
                showHint: false,
                rows: [],
                cur: '',
                ended: false,
                won: false,
                keyState: {}
            };
            if (root.MallApp) {
                root.MallApp._arcadeMode = 'wordle';
                root.MallApp.renderTabContent();
            }
        },

        wordleToggleHint: function () {
            if (!this._wordle) return;
            this._wordle.showHint = true;
            if (root.MallApp) root.MallApp.renderTabContent();
        },

        wordleType: function (ch) {
            var st = this._wordle;
            if (!st || st.ended || st.cur.length >= 5) return;
            st.cur += String(ch).toUpperCase();
            playTone(520, 0.04, 'sine', 0.06);
            if (root.MallApp) root.MallApp.renderTabContent();
        },

        wordleBackspace: function () {
            var st = this._wordle;
            if (!st || st.ended || st.cur.length === 0) return;
            st.cur = st.cur.slice(0, -1);
            if (root.MallApp) root.MallApp.renderTabContent();
        },

        wordleSubmit: function () {
            var st = this._wordle;
            if (!st || st.ended) return;
            if (st.cur.length < 5) {
                if (root.MallUtils) root.MallUtils.toast('Hãy nhập đủ 5 chữ cái tiếng Anh!', 'info');
                return;
            }
            var guess = st.cur;
            var sec = st.secret;
            var evalArr = ['absent', 'absent', 'absent', 'absent', 'absent'];
            var secChars = sec.split('');
            var i;
            for (i = 0; i < 5; i++) {
                if (guess[i] === secChars[i]) {
                    evalArr[i] = 'correct';
                    secChars[i] = null;
                }
            }
            for (i = 0; i < 5; i++) {
                if (evalArr[i] === 'correct') continue;
                var idx = secChars.indexOf(guess[i]);
                if (idx !== -1) {
                    evalArr[i] = 'present';
                    secChars[idx] = null;
                }
            }
            for (i = 0; i < 5; i++) {
                var c = guess[i], prev = st.keyState[c];
                if (evalArr[i] === 'correct' || (evalArr[i] === 'present' && prev !== 'correct') || (!prev && evalArr[i] === 'absent')) {
                    st.keyState[c] = evalArr[i];
                }
            }
            st.rows.push({ word: guess, evals: evalArr });
            st.cur = '';

            if (guess === sec) {
                st.ended = true;
                st.won = true;
                playTone(659.25, 0.22, 'triangle', 0.14);
                if (root.MallApp) root.MallApp.awardArcadeGold(35, 'Edu-Wordle (' + sec + ')');
            } else if (st.rows.length >= 6) {
                st.ended = true;
                playTone(220, 0.25, 'sawtooth', 0.1);
                if (root.MallUtils) root.MallUtils.toast('Đáp án là: ' + sec + ' (' + st.hint + ')', 'info');
            }
            if (root.MallApp) root.MallApp.renderTabContent();
        },

        renderWordleUI: function () {
            var st = this._wordle;
            if (!st) return '';
            var gridHtml = '';
            for (var r = 0; r < 6; r++) {
                var rowObj = st.rows[r];
                var isCur = (r === st.rows.length && !st.ended);
                gridHtml += '<div class="grid grid-cols-5 gap-1.5 mb-1.5">';
                for (var c = 0; c < 5; c++) {
                    var ch = rowObj ? rowObj.word[c] : (isCur ? (st.cur[c] || '') : '');
                    var ev = rowObj ? rowObj.evals[c] : '';
                    var cls = 'bg-slate-950 border-slate-700 text-white';
                    if (ev === 'correct') cls = 'bg-emerald-600 border-emerald-400 text-white';
                    else if (ev === 'present') cls = 'bg-amber-500 border-amber-300 text-slate-900';
                    else if (ev === 'absent') cls = 'bg-slate-800 border-slate-700 text-slate-400';
                    else if (ch) cls = 'bg-slate-800 border-indigo-400 text-white';
                    gridHtml += '<div class="h-11 rounded-xl border-2 font-black text-lg flex items-center justify-center ' + cls + '">' + esc(ch) + '</div>';
                }
                gridHtml += '</div>';
            }

            var kbRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
            var kbHtml = kbRows.map(function (line, li) {
                var btns = line.split('').map(function (ch) {
                    var ks = st.keyState[ch];
                    var kcls = ks === 'correct' ? 'bg-emerald-600 text-white' : (ks === 'present' ? 'bg-amber-500 text-slate-900' : (ks === 'absent' ? 'bg-slate-800 text-slate-500' : 'bg-slate-700 hover:bg-slate-600 text-white'));
                    return '<button type="button" onclick="EduArcadeV2.wordleType(\'' + ch + '\')" class="px-2 sm:px-2.5 py-2 rounded-lg font-black text-xs ' + kcls + '">' + ch + '</button>';
                }).join('');
                if (li === 2) {
                    btns = '<button type="button" onclick="EduArcadeV2.wordleSubmit()" class="px-2.5 py-2 rounded-lg bg-indigo-600 text-white font-black text-xs">OK</button>' + btns +
                           '<button type="button" onclick="EduArcadeV2.wordleBackspace()" class="px-2.5 py-2 rounded-lg bg-rose-600 text-white font-black text-xs">⌫</button>';
                }
                return '<div class="flex justify-center space-x-1 mb-1">' + btns + '</div>';
            }).join('');

            return '<div class="p-4 rounded-2xl bg-slate-900 border border-emerald-500/40">' +
                '<div class="flex flex-wrap items-center justify-between mb-3">' +
                    '<span class="text-xs font-black text-emerald-300">🔤 Edu-Wordle • Lượt: ' + st.rows.length + '/6</span>' +
                    '<div class="flex items-center space-x-1.5">' +
                        '<button type="button" onclick="EduArcadeV2.wordleToggleHint()" class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-bold">💡 Gợi ý nghĩa</button>' +
                        '<button type="button" onclick="EduArcadeV2.startWordle()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-300 text-xs font-bold">🔄 Từ mới</button>' +
                        '<button type="button" onclick="MallApp.exitArcade()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold">✕ Thoát</button>' +
                    '</div>' +
                '</div>' +
                (st.showHint ? '<div class="mb-2.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-center text-xs font-bold text-amber-200">💡 Nghĩa tiếng Việt: ' + esc(st.hint) + '</div>' : '') +
                '<div class="max-w-xs mx-auto mb-3">' + gridHtml + '</div>' +
                (st.ended ? '<div class="mb-3 p-2.5 rounded-xl text-center text-xs font-black ' + (st.won ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300') + '">' + (st.won ? '🏆 Chính xác! Từ khóa là ' : '💡 Đáp án đúng là ') + '<b>' + st.secret + '</b> (' + esc(st.hint) + ')</div>' : '') +
                '<div>' + kbHtml + '</div>' +
            '</div>';
        },

        // ====================================================================
        // GAME #8: FLAPPY LINH THU (DIEU KHIEN CHINH LINH THU CUA BAN)
        // ====================================================================
        startFlappy: function () {
            if (root.MallApp) root.MallApp.stopArcadeTimers();
            this.stopAll();
            var u = (root.MallApp && root.MallApp.user) ? root.MallApp.user : {};
            var petId = u.mascot || 'owl';
            var realSt = (root.EDU_MALL && typeof root.EDU_MALL.getPetStage === 'function')
                ? root.EDU_MALL.getPetStage(u.totalCorrect || 0).stage
                : 1;
            var dispSt = (u.petDisplayStages && u.petDisplayStages[petId]) ? Number(u.petDisplayStages[petId]) : realSt;
            if (dispSt < 1 || dispSt > 3) dispSt = realSt;
            var petObj = (root.EDU_MALL && typeof root.EDU_MALL.getPet === 'function') ? root.EDU_MALL.getPet(petId) : null;
            var petName = (petObj && petObj.stageNames && petObj.stageNames[dispSt - 1]) ? petObj.stageNames[dispSt - 1] : (petObj ? petObj.name : 'Linh Thú');
            var pm = PET_FLAPPY_META[petId] || PET_FLAPPY_META.owl;
            this._flappy = {
                w: 340,
                h: 340,
                y: 150,
                vy: 0,
                pipes: [],
                frame: 0,
                score: 0,
                started: false,
                over: false,
                rewarded: false,
                petId: petId,
                stage: dispSt,
                petName: petName,
                emoji: pm.emoji,
                color: pm.color
            };
            if (root.MallApp) {
                root.MallApp._arcadeMode = 'flappy';
                root.MallApp.renderTabContent();
            }
            var self = this;
            setTimeout(function () { self.loopFlappy(); }, 50);
        },

        flapNow: function () {
            var st = this._flappy;
            if (!st) return;
            if (st.over) { this.startFlappy(); return; }
            st.started = true;
            st.vy = -5.6;
            playTone(540, 0.07, 'sine', 0.09);
        },

        renderFlappyUI: function () {
            var st = this._flappy;
            if (!st) return '';
            var petSpriteHtml = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(st.petId, st.stage, { size: 46, pedestal: false, vfx: false, allowGlb: false })
                : '<span style="font-size:28px;">' + st.emoji + '</span>';

            return '<div class="p-4 rounded-2xl bg-slate-900 border border-sky-500/40">' +
                '<div class="flex flex-wrap items-center justify-between mb-3">' +
                    '<span class="text-xs font-black text-sky-300">🚀 Flappy ' + esc(st.petName) + ' • Vượt cổng: <b id="flappy-score-val" class="text-white text-sm">' + st.score + '</b> / 8</span>' +
                    '<div class="flex items-center space-x-1.5">' +
                        '<button type="button" onclick="EduArcadeV2.startFlappy()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-sky-300 text-xs font-bold">🔄 Bay lại</button>' +
                        '<button type="button" onclick="MallApp.exitArcade()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold">✕ Thoát</button>' +
                    '</div>' +
                '</div>' +
                '<div class="flex justify-center">' +
                    '<div onclick="EduArcadeV2.flapNow()" ontouchstart="event.preventDefault();EduArcadeV2.flapNow();" style="position:relative;width:340px;max-width:100%;aspect-ratio:1/1;border-radius:18px;border:2px solid #0284c7;background:#020617;overflow:hidden;cursor:pointer;touch-action:none;">' +
                        '<canvas id="flappy-canvas" width="340" height="340" style="width:100%;height:100%;display:block;"></canvas>' +
                        '<div id="flappy-pet-sprite" style="position:absolute;left:22.35%;top:44.1%;width:46px;height:46px;margin-left:-23px;margin-top:-23px;pointer-events:none;z-index:4;display:flex;align-items:center;justify-content:center;">' +
                            petSpriteHtml +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<p class="text-[10px] text-slate-400 font-semibold text-center mt-2">💡 Chạm vào màn hình hoặc bấm phím Space / ▲ để Linh Thú vỗ cánh bay qua cột Laser!</p>' +
            '</div>';
        },

        loopFlappy: function () {
            var self = this;
            var step = function () {
                if (!root.MallApp || root.MallApp._arcadeMode !== 'flappy' || !self._flappy) return;
                var cv = document.getElementById('flappy-canvas');
                if (!cv) return;
                var ctx = cv.getContext('2d');
                var st = self._flappy;

                if (st.started && !st.over) {
                    st.frame++;
                    st.vy += 0.28;
                    st.y += st.vy;

                    if (st.frame % 92 === 0) {
                        var gapH = 104;
                        var topH = 44 + Math.floor(Math.random() * (st.h - gapH - 88));
                        st.pipes.push({ x: st.w + 20, topH: topH, gapH: gapH, passed: false });
                    }

                    for (var i = st.pipes.length - 1; i >= 0; i--) {
                        var p = st.pipes[i];
                        p.x -= 2.35;
                        // Collision with pet at x=76, radius=14
                        if (76 + 13 > p.x && 76 - 13 < p.x + 42) {
                            if (st.y - 13 < p.topH || st.y + 13 > p.topH + p.gapH) {
                                st.over = true;
                                playTone(170, 0.3, 'sawtooth', 0.12);
                            }
                        }
                        if (!p.passed && p.x + 42 < 76) {
                            p.passed = true;
                            st.score++;
                            playTone(680, 0.09, 'triangle', 0.1);
                            var scEl = document.getElementById('flappy-score-val');
                            if (scEl) scEl.innerText = st.score;
                            if (!st.rewarded && st.score >= 8) {
                                st.rewarded = true;
                                if (root.MallApp) root.MallApp.awardArcadeGold(35, 'Flappy Linh Thú (' + st.score + ' cổng)');
                            }
                        }
                        if (p.x < -60) st.pipes.splice(i, 1);
                    }

                    if (st.y < 14 || st.y > st.h - 14) {
                        st.over = true;
                        playTone(170, 0.3, 'sawtooth', 0.12);
                    }
                }

                // Draw background
                ctx.clearRect(0, 0, st.w, st.h);
                ctx.fillStyle = '#020617';
                ctx.fillRect(0, 0, st.w, st.h);

                // Draw laser pipes
                for (var j = 0; j < st.pipes.length; j++) {
                    var pp = st.pipes[j];
                    ctx.fillStyle = '#0ea5e9';
                    ctx.fillRect(pp.x, 0, 42, pp.topH);
                    ctx.fillRect(pp.x, pp.topH + pp.gapH, 42, st.h - (pp.topH + pp.gapH));
                    ctx.fillStyle = '#bae6fd';
                    ctx.fillRect(pp.x + 4, 0, 4, pp.topH);
                    ctx.fillRect(pp.x + 4, pp.topH + pp.gapH, 4, st.h - (pp.topH + pp.gapH));
                }

                // Sync live Pet Sprite overlay (exact match with roaming pet outside!)
                var spEl = document.getElementById('flappy-pet-sprite');
                if (spEl) {
                    var topPct = (st.y / st.h) * 100;
                    var tiltDeg = Math.max(-24, Math.min(32, st.vy * 4.5));
                    spEl.style.top = topPct.toFixed(2) + '%';
                    var tf = 'rotate(' + tiltDeg.toFixed(1) + 'deg)';
                    spEl.style.webkitTransform = tf;
                    spEl.style.transform = tf;
                }

                if (!st.started) {
                    ctx.fillStyle = '#fde047';
                    ctx.font = 'bold 15px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('CHẠM ĐỂ CẤT CÁNH!', st.w / 2, st.h / 2 - 52);
                } else if (st.over) {
                    ctx.fillStyle = 'rgba(2,6,23,0.75)';
                    ctx.fillRect(0, 0, st.w, st.h);
                    ctx.fillStyle = '#fb7185';
                    ctx.font = 'bold 20px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('CHẠM LASER RỒI!', st.w / 2, st.h / 2 - 12);
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 13px sans-serif';
                    ctx.fillText('Đạt ' + st.score + ' cổng • Chạm màn hình để bay lại', st.w / 2, st.h / 2 + 16);
                }

                self._raf = (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 20); })(step);
            };
            this._raf = (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 20); })(step);
        },

        // ====================================================================
        // GAME #9: PIANO TILES NEON (4 LAN CYBER BEAT)
        // ====================================================================
        startPiano: function () {
            if (root.MallApp) root.MallApp.stopArcadeTimers();
            this.stopAll();
            var rows = [];
            for (var i = 0; i < 5; i++) {
                rows.push({ lane: Math.floor(Math.random() * 4), hit: false });
            }
            this._piano = {
                rows: rows,
                score: 0,
                noteIdx: 0,
                timeLeft: 30,
                ended: false,
                rewarded: false
            };
            if (root.MallApp) {
                root.MallApp._arcadeMode = 'piano';
                root.MallApp.renderTabContent();
            }
            var self = this;
            var t = setInterval(function () {
                if (!self._piano || self._piano.ended) return;
                self._piano.timeLeft--;
                var el = document.getElementById('piano-timer-val');
                if (el) el.innerText = self._piano.timeLeft + 's';
                if (self._piano.timeLeft <= 0) {
                    self._piano.ended = true;
                    self.stopAll();
                    if (self._piano.score < 25 && root.MallUtils) {
                        root.MallUtils.toast('⏰ Hết giờ! Bạn gõ được ' + self._piano.score + '/25 nốt. Thử lại nhé!', 'info');
                    }
                    if (root.MallApp) root.MallApp.renderTabContent();
                }
            }, 1000);
            this._timers.push(t);
        },

        hitPianoLane: function (laneIdx) {
            var st = this._piano;
            if (!st || st.ended) return;
            var bottomRow = st.rows[st.rows.length - 1];
            if (bottomRow && bottomRow.lane === laneIdx) {
                var freq = PIANO_MELODY[st.noteIdx % PIANO_MELODY.length];
                st.noteIdx++;
                st.score++;
                playTone(freq, 0.16, 'triangle', 0.15);
                st.rows.pop();
                st.rows.unshift({ lane: Math.floor(Math.random() * 4), hit: false });
                if (!st.rewarded && st.score >= 25) {
                    st.rewarded = true;
                    if (root.MallApp) root.MallApp.awardArcadeGold(35, 'Piano Tiles Neon (' + st.score + ' nốt)');
                }
            } else {
                st.ended = true;
                this.stopAll();
                playTone(150, 0.3, 'sawtooth', 0.13);
                if (root.MallUtils) root.MallUtils.toast('🎵 Nhấn lệch phím rồi! Điểm của bạn: ' + st.score, 'error');
            }
            if (root.MallApp) root.MallApp.renderTabContent();
        },

        renderPianoUI: function () {
            var st = this._piano;
            if (!st) return '';
            var laneColors = ['#38bdf8', '#c084fc', '#f472b6', '#34d399'];
            var keysLbl = ['D', 'F', 'J', 'K'];
            var gridRows = st.rows.map(function (row, rIdx) {
                var isTarget = (rIdx === st.rows.length - 1);
                var cols = '';
                for (var c = 0; c < 4; c++) {
                    var isActive = (row.lane === c);
                    var bg = isActive
                        ? ('background:' + laneColors[c] + ';box-shadow:0 0 14px ' + laneColors[c] + ';color:#0f172a;')
                        : 'background:#0f172a;color:transparent;';
                    cols += '<button type="button" onclick="EduArcadeV2.hitPianoLane(' + c + ')" class="h-14 rounded-xl border ' + (isTarget ? 'border-amber-300' : 'border-slate-800') + ' font-black text-xs flex items-center justify-center transition" style="' + bg + '">' + (isActive ? (isTarget ? '🎵 ' + keysLbl[c] : '♪') : '') + '</button>';
                }
                return '<div class="grid grid-cols-4 gap-2 mb-2">' + cols + '</div>';
            }).join('');

            return '<div class="p-4 rounded-2xl bg-slate-900 border border-fuchsia-500/40">' +
                '<div class="flex flex-wrap items-center justify-between mb-3">' +
                    '<span class="text-xs font-black text-fuchsia-300">🎵 Piano Neon • Nốt: <b class="text-white text-sm">' + st.score + '</b> / 25</span>' +
                    '<div class="flex items-center space-x-1.5">' +
                        '<span id="piano-timer-val" class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono font-black text-xs">' + st.timeLeft + 's</span>' +
                        '<button type="button" onclick="EduArcadeV2.startPiano()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-fuchsia-300 text-xs font-bold">🔄 Chơi lại</button>' +
                        '<button type="button" onclick="MallApp.exitArcade()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold">✕ Thoát</button>' +
                    '</div>' +
                '</div>' +
                '<div class="max-w-xs mx-auto p-2.5 rounded-2xl bg-slate-950 border border-slate-800">' + gridRows + '</div>' +
                '<p class="text-[10px] text-slate-400 font-semibold text-center mt-2">💡 Bấm đúng phím sáng ở <b>HÀNG DƯỚI CÙNG</b> (viền vàng) hoặc nhấn phím D, F, J, K!</p>' +
            '</div>';
        },

        // ====================================================================
        // GAME #10: SIMON SAYS NEON (CHUOI DEN PHA LE IQ)
        // ====================================================================
        startSimon: function () {
            if (root.MallApp) root.MallApp.stopArcadeTimers();
            this.stopAll();
            this._simon = {
                seq: [],
                userIdx: 0,
                level: 0,
                litId: -1,
                lock: true,
                ended: false,
                rewarded: false,
                statusText: '👀 Hãy nhìn kỹ chuỗi pha lê phát sáng...'
            };
            if (root.MallApp) {
                root.MallApp._arcadeMode = 'simon';
                root.MallApp.renderTabContent();
            }
            var self = this;
            this._timers.push(setTimeout(function () { self.nextSimonRound(); }, 500));
        },

        nextSimonRound: function () {
            var st = this._simon;
            if (!st || st.ended) return;
            st.level++;
            st.seq.push(Math.floor(Math.random() * 4));
            st.userIdx = 0;
            st.lock = true;
            st.statusText = '👀 Cấp ' + st.level + ': Đang phát chuỗi ' + st.seq.length + ' nhịp...';
            if (root.MallApp) root.MallApp.renderTabContent();

            var self = this;
            var playStep = function (idx) {
                if (!self._simon || self._simon.ended) return;
                if (idx >= st.seq.length) {
                    st.litId = -1;
                    st.lock = false;
                    st.statusText = '👆 Đến lượt bạn lặp lại ' + st.seq.length + ' nhịp!';
                    if (root.MallApp) root.MallApp.renderTabContent();
                    return;
                }
                var pid = st.seq[idx];
                st.litId = pid;
                playTone(SIMON_PADS[pid].freq, 0.22, 'sine', 0.14);
                if (root.MallApp) root.MallApp.renderTabContent();
                self._timers.push(setTimeout(function () {
                    if (!self._simon) return;
                    self._simon.litId = -1;
                    if (root.MallApp) root.MallApp.renderTabContent();
                    self._timers.push(setTimeout(function () { playStep(idx + 1); }, 180));
                }, 420));
            };
            this._timers.push(setTimeout(function () { playStep(0); }, 350));
        },

        pressSimonPad: function (pid) {
            var st = this._simon;
            if (!st || st.ended || st.lock) return;
            playTone(SIMON_PADS[pid].freq, 0.16, 'sine', 0.14);
            st.litId = pid;
            if (root.MallApp) root.MallApp.renderTabContent();
            var self = this;
            this._timers.push(setTimeout(function () {
                if (self._simon && !self._simon.lock) {
                    self._simon.litId = -1;
                    if (root.MallApp) root.MallApp.renderTabContent();
                }
            }, 180));

            if (st.seq[st.userIdx] !== pid) {
                st.ended = true;
                st.lock = true;
                st.statusText = '❌ Sai nhịp ở Cấp ' + st.level + '! Thử lại nhé!';
                playTone(160, 0.35, 'sawtooth', 0.12);
                if (root.MallApp) root.MallApp.renderTabContent();
                return;
            }

            st.userIdx++;
            if (st.userIdx >= st.seq.length) {
                st.lock = true;
                if (!st.rewarded && st.level >= 5) {
                    st.rewarded = true;
                    if (root.MallApp) root.MallApp.awardArcadeGold(35, 'Simon Says IQ (Cấp ' + st.level + ')');
                }
                st.statusText = '✅ Chính xác! Chuẩn bị lên Cấp ' + (st.level + 1) + '...';
                if (root.MallApp) root.MallApp.renderTabContent();
                this._timers.push(setTimeout(function () { self.nextSimonRound(); }, 750));
            }
        },

        renderSimonUI: function () {
            var st = this._simon;
            if (!st) return '';
            var padsHtml = SIMON_PADS.map(function (p) {
                var isLit = (st.litId === p.id);
                var styleCss = isLit
                    ? ('background:' + p.color + ';box-shadow:0 0 28px ' + p.glow + ';border-color:#ffffff;transform:scale(1.04);')
                    : ('background:' + p.color + ';opacity:0.32;border-color:' + p.color + ';');
                return '<button type="button" onclick="EduArcadeV2.pressSimonPad(' + p.id + ')" class="h-24 rounded-2xl border-2 font-black text-sm text-white flex items-center justify-center transition" style="' + styleCss + '">' + p.label + '</button>';
            }).join('');

            return '<div class="p-4 rounded-2xl bg-slate-900 border border-yellow-500/40 text-center">' +
                '<div class="flex flex-wrap items-center justify-between mb-3">' +
                    '<span class="text-xs font-black text-yellow-300">🧠 Simon Says Neon • Cấp: <b class="text-white text-sm">' + st.level + '</b> / 5</span>' +
                    '<div class="flex items-center space-x-1.5">' +
                        '<button type="button" onclick="EduArcadeV2.startSimon()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-yellow-300 text-xs font-bold">🔄 Chơi lại</button>' +
                        '<button type="button" onclick="MallApp.exitArcade()" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold">✕ Thoát</button>' +
                    '</div>' +
                '</div>' +
                '<p class="text-xs font-bold text-sky-200 mb-3">' + esc(st.statusText) + '</p>' +
                '<div class="grid grid-cols-2 gap-3 max-w-xs mx-auto">' + padsHtml + '</div>' +
            '</div>';
        }
    };

    root.EduArcadeV2 = EduArcadeV2;
})(typeof window !== 'undefined' ? window : this);
