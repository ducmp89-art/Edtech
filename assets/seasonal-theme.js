// ============================================================================
// EDUMASTER 2026 - HỆ THỐNG GIAO DIỆN MÙA LỄ HỘI ULTRA 3D V2.2 (ES5 & iOS 12 SAFE)
// Tự động đổi mùa quanh năm | 0 Token AI | 0 Băng thông Firebase
// Nâng cấp V2.2 (Bước 1 - Săn Quà Rơi Theo Mùa):
//  - Tinh thể tuyết 6 cánh / Hoa đào-mai 5 cánh / Đèn lồng 3D + Bokeh đa lớp
//  - Tương tác chuột 3D: Gió đẩy hạt + Dải bụi sao ma thuật (ULTRA)
//  - Sự kiện điện ảnh nền trời: Tuần lộc Noel bay ngang / Sao băng Năm Mới
//  - Bấm vào Cây thông / Lồng đèn góc trái để bắn pháo sao & nhận Lời chúc
//  - Tự động ẩn hoàn toàn khi vào phòng thi Arena (#exam-screen / #waiting-screen)
//  - Nổi chuẩn trên Sảnh Arena (z-index: 48) & Chống đè nút Chat Toàn Trường
// ============================================================================

(function() {
    if (window.EduSeasonalTheme && window.EduSeasonalTheme._v === '2.2') return;

    var STORAGE_ENABLE_KEY = 'edumaster_seasonal_enabled_v1';
    var STORAGE_PREVIEW_KEY = 'edumaster_seasonal_preview_v1';

    // Bảng ngày Dương lịch của Mùng 1 Tết & Rằm Trung Thu (2026 - 2030)
    var LUNAR_EVENTS = {
        2026: { tet: [2, 17], midAutumn: [9, 25] },
        2027: { tet: [2, 6],  midAutumn: [9, 15] },
        2028: { tet: [1, 26], midAutumn: [10, 3] },
        2029: { tet: [2, 13], midAutumn: [9, 22] },
        2030: { tet: [2, 3],  midAutumn: [9, 12] }
    };

    var WISHES = {
        noel: [
            '🎄 Giáng Sinh an lành! Chúc em ôn thi thật đỉnh!',
            '❄️ Mùa đông ấm áp, điểm 10 rực rỡ nhé!',
            '🎅 Ông già Noel gửi tặng em 100% sự tập trung!',
            '✨ Merry Christmas! Bứt phá bảng xếp hạng nào!'
        ],
        newyear: [
            '🎆 Chúc Mừng Năm Mới! Học giỏi, bứt phá mọi mục tiêu!',
            '✨ Năm mới rực rỡ, giữ vững phong độ Thủ khoa!',
            '🥂 Happy New Year! Vạn sự hanh thông, thi đâu thắng đó!'
        ],
        tet: [
            '🧧 Chúc Mừng Năm Mới — Học hành tấn tới, điểm 10 đầy tay!',
            '🌸 An Khang Thịnh Vượng — Chinh phục mọi đỉnh cao tri thức!',
            '🏮 Xuân sang rộn ràng, rinh ngay Vòng Nguyệt Quế!'
        ],
        midautumn: [
            '🏮 Trung Thu vui vẻ! Ánh trăng rằm soi sáng ước mơ!',
            '🌕 Chúc em phá cỗ thật vui và học bài thật siêu!'
        ],
        teacher: [
            '💐 Tri ân Thầy Cô 20/11 — Gửi ngàn bông hoa điểm 10!',
            '🎓 Chúc Thầy Cô luôn mạnh khỏe và tràn đầy nhiệt huyết!'
        ],
        backtoschool: [
            '🎒 Chào năm học mới! Sẵn sàng bứt phá cùng EduMaster!',
            '🚀 Khởi đầu rực rỡ, chinh phục mọi thử thách!'
        ]
    };


    var GIFT_META = {
        noel: { icon: '🎁', label: 'Hộp Quà Noel' },
        newyear: { icon: '🎊', label: 'Túi Lộc Năm Mới' },
        tet: { icon: '🧧', label: 'Bao Lì Xì Tết' },
        midautumn: { icon: '🏮', label: 'Đèn Lồng May Mắn' },
        teacher: { icon: '💐', label: 'Hoa Điểm 10' },
        backtoschool: { icon: '🎒', label: 'Quà Khai Giảng' }
    };
    var MAX_GIFTS_PER_DAY = 3;

    var THEMES = {
        noel: {
            id: 'noel',
            name: 'Giáng Sinh An Lành',
            icon: '🎄',
            accent: '#38bdf8',
            accent2: '#f43f5e',
            trailColors: ['#ffffff', '#bae6fd', '#fde047', '#38bdf8'],
            aurora: 'radial-gradient(ellipse at 18% 0%, rgba(14,165,233,0.18) 0%, transparent 55%), radial-gradient(ellipse at 82% 0%, rgba(244,63,94,0.15) 0%, transparent 55%)',
            particleType: 'snow',
            lights: ['#fbbf24', '#f43f5e', '#38bdf8', '#34d399', '#e879f9']
        },
        newyear: {
            id: 'newyear',
            name: 'Chào Năm Mới',
            icon: '🎆',
            accent: '#fbbf24',
            accent2: '#a855f7',
            trailColors: ['#fde047', '#fbbf24', '#c084fc', '#38bdf8'],
            aurora: 'radial-gradient(ellipse at 50% 0%, rgba(251,191,36,0.17) 0%, transparent 60%), radial-gradient(ellipse at 85% 15%, rgba(168,85,247,0.15) 0%, transparent 50%)',
            particleType: 'firework',
            lights: ['#fbbf24', '#fde047', '#38bdf8', '#c084fc', '#fb7185']
        },
        tet: {
            id: 'tet',
            name: 'Tết Nguyên Đán',
            icon: '🧧',
            accent: '#f43f5e',
            accent2: '#fbbf24',
            trailColors: ['#fde047', '#fb7185', '#fbbf24', '#fda4af'],
            aurora: 'radial-gradient(ellipse at 15% 0%, rgba(225,29,72,0.20) 0%, transparent 55%), radial-gradient(ellipse at 85% 0%, rgba(245,158,11,0.18) 0%, transparent 55%)',
            particleType: 'blossom',
            lights: ['#ef4444', '#fbbf24', '#f97316', '#fde047', '#ef4444']
        },
        midautumn: {
            id: 'midautumn',
            name: 'Tết Trung Thu',
            icon: '🏮',
            accent: '#f59e0b',
            accent2: '#818cf8',
            trailColors: ['#fde047', '#fb923c', '#f59e0b', '#ffffff'],
            aurora: 'radial-gradient(ellipse at 85% 5%, rgba(251,191,36,0.20) 0%, transparent 50%), radial-gradient(ellipse at 20% 0%, rgba(99,102,241,0.18) 0%, transparent 55%)',
            particleType: 'lantern',
            lights: ['#f59e0b', '#fb923c', '#fde047', '#fb7185', '#f59e0b']
        },
        teacher: {
            id: 'teacher',
            name: 'Tri Ân 20/11',
            icon: '💐',
            accent: '#fb7185',
            accent2: '#fbbf24',
            trailColors: ['#fb7185', '#fde047', '#f472b6', '#ffffff'],
            aurora: 'radial-gradient(ellipse at 20% 0%, rgba(244,63,94,0.16) 0%, transparent 55%), radial-gradient(ellipse at 80% 0%, rgba(251,191,36,0.16) 0%, transparent 55%)',
            particleType: 'petal',
            lights: ['#fb7185', '#fde047', '#f472b6', '#fbbf24', '#38bdf8']
        },
        backtoschool: {
            id: 'backtoschool',
            name: 'Khai Giảng Năm Học Mới',
            icon: '🎒',
            accent: '#34d399',
            accent2: '#38bdf8',
            trailColors: ['#34d399', '#38bdf8', '#fbbf24', '#a78bfa'],
            aurora: 'radial-gradient(ellipse at 25% 0%, rgba(16,185,129,0.17) 0%, transparent 55%), radial-gradient(ellipse at 75% 0%, rgba(56,189,248,0.17) 0%, transparent 55%)',
            particleType: 'confetti',
            lights: ['#34d399', '#38bdf8', '#fbbf24', '#a78bfa', '#fb7185']
        }
    };

    var EduSeasonalTheme = {
        _v: '2.2',
        activeThemeId: null,
        enabled: true,
        canvas: null,
        ctx: null,
        rafId: null,
        particles: [],
        trails: [],
        bursts: [],
        fireworks: [],
        rockets: [],
        shootingStars: [],
        mouseX: -9999,
        mouseY: -9999,
        lastMouseX: -9999,
        lastMouseY: -9999,
        mouseVx: 0,
        lastTrailTs: 0,
        cinematicTimer: null,
        giftTimer: null,
        _giftEl: null,
        resizeTimer: null,
        gfxObserver: null,
        _isHidden: false,
        _examHidden: false,
        _menuOpen: false,

        _readStore: function(key) {
            try { return window.localStorage ? window.localStorage.getItem(key) : null; } catch (e) { return null; }
        },
        _writeStore: function(key, val) {
            try { if (window.localStorage) window.localStorage.setItem(key, val); } catch (e) {}
        },
        _removeStore: function(key) {
            try { if (window.localStorage) window.localStorage.removeItem(key); } catch (e) {}
        },

        checkArenaExamState: function() {
            var examEl = document.getElementById('exam-screen');
            var waitEl = document.getElementById('waiting-screen');
            if (!examEl && !waitEl) return;

            var isVisible = function(el) {
                if (!el) return false;
                if (el.style && el.style.display === 'none') return false;
                if (el.className && (' ' + el.className + ' ').indexOf(' hidden ') !== -1) return false;
                return true;
            };

            var inExam = isVisible(examEl) || isVisible(waitEl);
            if (inExam === this._examHidden) return;
            this._examHidden = inExam;

            var dock = document.getElementById('edu-seasonal-dock');
            var wish = document.getElementById('edu-seasonal-wish');
            if (inExam) {
                this.clearDecorDOM();
                if (dock) dock.style.display = 'none';
                if (wish) wish.classList.remove('show');
            } else {
                if (dock) dock.style.display = 'block';
                if (this.enabled && this.activeThemeId && THEMES[this.activeThemeId]) {
                    this.renderDecorDOM(THEMES[this.activeThemeId]);
                }
            }
        },

        getQueryParam: function(name) {
            try {
                var s = String(window.location.search || '');
                if (!s) return '';
                var re = new RegExp('[?&]' + name + '=([^&#]*)', 'i');
                var m = s.match(re);
                return m && m[1] ? decodeURIComponent(m[1]).trim().toLowerCase() : '';
            } catch (e) { return ''; }
        },

        getGfxMode: function() {
            var docEl = document.documentElement;
            if (docEl.className && docEl.className.indexOf('ios12-fallback') !== -1) return 'lite';
            var attr = docEl.getAttribute('data-edu-gfx');
            if (attr === 'lite' || attr === 'high' || attr === 'ultra') return attr;
            try {
                var saved = this._readStore('edumaster_gfx_mode');
                if (saved === 'lite' || saved === 'high' || saved === 'ultra') return saved;
            } catch (e) {}
            return 'ultra';
        },

        detectAutoTheme: function(dateObj) {
            var now = dateObj || new Date();
            var y = now.getFullYear();
            var m = now.getMonth() + 1;
            var d = now.getDate();

            if (m === 12 && d >= 15 && d <= 26) return 'noel';
            if ((m === 12 && d >= 27) || (m === 1 && d <= 3)) return 'newyear';
            if (m === 9 && d >= 1 && d <= 5) return 'backtoschool';
            if (m === 11 && d >= 15 && d <= 21) return 'teacher';

            var lunar = LUNAR_EVENTS[y];
            if (lunar) {
                var todayMs = new Date(y, m - 1, d).getTime();
                var dayMs = 86400000;
                if (lunar.tet) {
                    var tetMs = new Date(y, lunar.tet[0] - 1, lunar.tet[1]).getTime();
                    var diffTet = Math.round((todayMs - tetMs) / dayMs);
                    if (diffTet >= -10 && diffTet <= 6) return 'tet';
                }
                if (lunar.midAutumn) {
                    var maMs = new Date(y, lunar.midAutumn[0] - 1, lunar.midAutumn[1]).getTime();
                    var diffMa = Math.round((todayMs - maMs) / dayMs);
                    if (diffMa >= -7 && diffMa <= 1) return 'midautumn';
                }
            }
            return null;
        },

        resolveActiveTheme: function() {
            var qTheme = this.getQueryParam('theme');
            if (qTheme === 'off' || qTheme === 'none') {
                this.enabled = false;
                return null;
            }
            if (qTheme && THEMES[qTheme]) {
                this.enabled = true;
                return qTheme;
            }
            var savedEnabled = this._readStore(STORAGE_ENABLE_KEY);
            this.enabled = (savedEnabled !== '0');
            var preview = this._readStore(STORAGE_PREVIEW_KEY);
            if (preview && THEMES[preview]) return preview;
            return this.detectAutoTheme();
        },

        injectStyles: function() {
            var oldStyle = document.getElementById('edu-seasonal-styles');
            if (oldStyle && oldStyle.parentNode) oldStyle.parentNode.removeChild(oldStyle);

            var css = '' +
                '#edu-seasonal-aurora{position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none;z-index:1;opacity:1;-webkit-transition:opacity 0.5s ease;transition:opacity 0.5s ease;}' +
                '#edu-seasonal-canvas{position:fixed;top:0;right:0;bottom:0;left:0;width:100%;height:100%;pointer-events:none;z-index:48;}' +
                '#edu-seasonal-lights{position:fixed;top:0;left:0;right:0;height:28px;pointer-events:none;z-index:49;overflow:hidden;display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;-webkit-align-items:flex-start;align-items:flex-start;}' +
                '.edu-s-wire{position:absolute;top:-14px;left:0;right:0;height:22px;border-bottom:1.5px solid rgba(148,163,184,0.28);border-radius:50%;}' +
                '.edu-s-bulb{position:relative;width:9px;height:13px;border-radius:50% 50% 50% 50% / 38% 38% 62% 62%;margin-top:4px;-webkit-animation:eduBulbTwinkle 2.4s ease-in-out infinite;animation:eduBulbTwinkle 2.4s ease-in-out infinite;}' +
                '.edu-s-bulb:before{content:"";position:absolute;top:-4px;left:2px;width:5px;height:4px;background:#334155;border-radius:2px 2px 0 0;}' +
                '@-webkit-keyframes eduBulbTwinkle{0%,100%{opacity:0.5;-webkit-transform:scale(0.9);}50%{opacity:1;-webkit-transform:scale(1.16);}}' +
                '@keyframes eduBulbTwinkle{0%,100%{opacity:0.5;transform:scale(0.9);}50%{opacity:1;transform:scale(1.16);}}' +
                '@-webkit-keyframes eduSway{0%,100%{-webkit-transform:rotate(-5deg);}50%{-webkit-transform:rotate(5deg);}}' +
                '@keyframes eduSway{0%,100%{transform:rotate(-5deg);}50%{transform:rotate(5deg);}}' +
                '@-webkit-keyframes eduFloatSlow{0%,100%{-webkit-transform:translateY(0);}50%{-webkit-transform:translateY(-6px);}}' +
                '@keyframes eduFloatSlow{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}' +
                '@-webkit-keyframes eduPopClick{0%{-webkit-transform:scale(1);}35%{-webkit-transform:scale(1.22) rotate(-6deg);}70%{-webkit-transform:scale(0.95) rotate(4deg);}100%{-webkit-transform:scale(1) rotate(0deg);}}' +
                '@keyframes eduPopClick{0%{transform:scale(1);}35%{transform:scale(1.22) rotate(-6deg);}70%{transform:scale(0.95) rotate(4deg);}100%{transform:scale(1) rotate(0deg);}}' +
                '@-webkit-keyframes eduSleighFly{0%{-webkit-transform:translateX(-180px) translateY(14px) scale(0.9);opacity:0;}8%{opacity:0.95;}92%{opacity:0.95;}100%{-webkit-transform:translateX(115vw) translateY(-18px) scale(1.05);opacity:0;}}' +
                '@keyframes eduSleighFly{0%{transform:translateX(-180px) translateY(14px) scale(0.9);opacity:0;}8%{opacity:0.95;}92%{opacity:0.95;}100%{transform:translateX(115vw) translateY(-18px) scale(1.05);opacity:0;}}' +
                '#edu-seasonal-sleigh{position:fixed;top:66px;left:0;pointer-events:none;z-index:49;-webkit-animation:eduSleighFly 11s linear forwards;animation:eduSleighFly 11s linear forwards;filter:drop-shadow(0 0 14px rgba(253,224,71,0.85));}' +
                '#edu-seasonal-corner{position:fixed;bottom:14px;left:14px;z-index:49;cursor:pointer;opacity:0.96;-webkit-transition:transform 0.2s ease;transition:transform 0.2s ease;}' +
                '#edu-seasonal-corner:hover{-webkit-transform:scale(1.08);transform:scale(1.08);}' +
                '#edu-seasonal-corner.popping{-webkit-animation:eduPopClick 0.55s ease;animation:eduPopClick 0.55s ease;}' +
                '#edu-seasonal-wish{position:fixed;bottom:124px;left:18px;max-width:260px;padding:8px 13px;border-radius:14px;background:rgba(15,23,42,0.94);border:1.5px solid rgba(253,224,71,0.65);color:#fef08a;font-size:11px;font-weight:800;line-height:1.45;z-index:90;box-shadow:0 12px 28px rgba(0,0,0,0.55);pointer-events:none;opacity:0;-webkit-transform:translateY(8px);transform:translateY(8px);-webkit-transition:all 0.28s ease;transition:all 0.28s ease;}' +
                '#edu-seasonal-wish.show{opacity:1;-webkit-transform:translateY(0);transform:translateY(0);}' +
                '.edu-s-sway{-webkit-transform-origin:top center;transform-origin:top center;-webkit-animation:eduSway 4.2s ease-in-out infinite;animation:eduSway 4.2s ease-in-out infinite;}' +
                '.edu-s-float{-webkit-animation:eduFloatSlow 3.8s ease-in-out infinite;animation:eduFloatSlow 3.8s ease-in-out infinite;}' +
                'html[data-edu-gfx="lite"] .edu-s-bulb, html[data-edu-gfx="lite"] .edu-s-sway, html[data-edu-gfx="lite"] .edu-s-float{-webkit-animation:none !important;animation:none !important;}' +
                'html[data-edu-gfx="lite"] #edu-seasonal-canvas{display:none !important;}' +
                '#edu-seasonal-dock{position:fixed;bottom:68px;right:16px;z-index:88;font-family:"Be Vietnam Pro",-apple-system,BlinkMacSystemFont,sans-serif;}' +
                '@media (max-width:767px){#edu-seasonal-corner{display:none !important;}#edu-seasonal-dock{bottom:74px;right:12px;}}' +
                '.edu-s-pill{display:-webkit-inline-flex;display:inline-flex;-webkit-align-items:center;align-items:center;padding:6px 12px;border-radius:999px;background:rgba(15,23,42,0.88);border:1.5px solid rgba(255,255,255,0.2);color:#f8fafc;font-size:11px;font-weight:800;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.48);-webkit-transition:transform 0.18s ease,border-color 0.2s ease;transition:transform 0.18s ease,border-color 0.2s ease;}' +
                '.edu-s-pill:hover{border-color:#38bdf8;-webkit-transform:translateY(-1px);transform:translateY(-1px);}' +
                '#edu-seasonal-menu{position:absolute;bottom:42px;right:0;width:240px;background:rgba(15,23,42,0.96);border:1.5px solid rgba(148,163,184,0.28);border-radius:16px;padding:10px;box-shadow:0 16px 40px rgba(0,0,0,0.65);color:#f8fafc;display:none;}' +
                '#edu-seasonal-menu.open{display:block;}' +
                '.edu-s-mitem{width:100%;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;padding:7px 9px;margin-bottom:4px;border-radius:10px;background:rgba(30,41,59,0.7);border:1px solid transparent;color:#e2e8f0;font-size:11px;font-weight:700;cursor:pointer;text-align:left;}' +
                '.edu-s-mitem:hover{background:rgba(51,65,85,0.95);border-color:rgba(148,163,184,0.35);}' +
                '@-webkit-keyframes eduGiftFall{0%{top:-70px;opacity:0;-webkit-transform:rotate(-10deg);}8%{opacity:1;}50%{-webkit-transform:rotate(10deg);}92%{opacity:1;}100%{top:92vh;opacity:0;-webkit-transform:rotate(-8deg);}}' +
                '@keyframes eduGiftFall{0%{top:-70px;opacity:0;transform:rotate(-10deg);}8%{opacity:1;}50%{transform:rotate(10deg);}92%{opacity:1;}100%{top:92vh;opacity:0;transform:rotate(-8deg);}}' +
                '.edu-s-gift-drop{position:fixed;top:-70px;z-index:87;cursor:pointer;user-select:none;-webkit-user-select:none;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-animation:eduGiftFall 12s linear forwards;animation:eduGiftFall 12s linear forwards;}' +
                '.edu-s-gift-orb{width:54px;height:54px;border-radius:16px;background:radial-gradient(circle at 30% 30%, rgba(254,240,138,0.95), rgba(245,158,11,0.92));border:2px solid #ffffff;box-shadow:0 0 22px rgba(251,191,36,0.85), 0 8px 18px rgba(0,0,0,0.45);display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;font-size:28px;-webkit-transition:transform 0.15s ease;transition:transform 0.15s ease;}' +
                '.edu-s-gift-drop:hover .edu-s-gift-orb{-webkit-transform:scale(1.18);transform:scale(1.18);}' +
                '.edu-s-gift-tag{margin-top:4px;padding:2px 7px;border-radius:999px;background:rgba(15,23,42,0.9);border:1px solid rgba(253,224,71,0.7);color:#fef08a;font-size:9px;font-weight:900;white-space:nowrap;}' +
                '.edu-s-mitem.active{background:rgba(37,99,235,0.32);border-color:#60a5fa;color:#ffffff;}';

            var style = document.createElement('style');
            style.id = 'edu-seasonal-styles';
            style.type = 'text/css';
            style.appendChild(document.createTextNode(css));
            document.head.appendChild(style);
        },

        buildCornerSVG: function(themeId) {
            if (themeId === 'noel') {
                return '<div class="edu-s-float" title="Bấm vào Cây Thông để nhận phép màu Giáng Sinh!" style="width:94px;height:112px;filter:drop-shadow(0 10px 18px rgba(0,0,0,0.55));">' +
                    '<svg viewBox="0 0 100 120" width="94" height="112" xmlns="http://www.w3.org/2000/svg">' +
                    '<defs><linearGradient id="treeG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs>' +
                    '<rect x="43" y="96" width="14" height="18" rx="3" fill="#78350f"/>' +
                    '<polygon points="50,16 14,98 86,98" fill="url(#treeG2)"/>' +
                    '<polygon points="50,14 20,72 80,72" fill="#10b981" opacity="0.55"/>' +
                    '<polygon points="50,14 28,48 72,48" fill="#6ee7b7" opacity="0.35"/>' +
                    '<polygon points="50,4 53,13 62,13 55,18 57,27 50,22 43,27 45,18 38,13 47,13" fill="#fde047"/>' +
                    '<circle cx="42" cy="44" r="3.6" fill="#f43f5e"/><circle cx="58" cy="52" r="3.6" fill="#fbbf24"/>' +
                    '<circle cx="35" cy="68" r="4" fill="#38bdf8"/><circle cx="62" cy="74" r="4" fill="#f43f5e"/>' +
                    '<circle cx="48" cy="84" r="4" fill="#fde047"/><circle cx="28" cy="88" r="3.6" fill="#e879f9"/>' +
                    '<circle cx="71" cy="88" r="3.6" fill="#38bdf8"/>' +
                    '</svg></div>';
            }
            if (themeId === 'tet') {
                return '<div class="edu-s-sway" title="Bấm vào Lồng Đèn để nhận Lời Chúc Tết!" style="width:78px;height:108px;filter:drop-shadow(0 8px 16px rgba(225,29,72,0.45));">' +
                    '<svg viewBox="0 0 80 110" width="78" height="108" xmlns="http://www.w3.org/2000/svg">' +
                    '<line x1="40" y1="0" x2="40" y2="16" stroke="#fbbf24" stroke-width="2.5"/>' +
                    '<rect x="28" y="15" width="24" height="7" rx="2" fill="#fbbf24"/>' +
                    '<ellipse cx="40" cy="46" rx="26" ry="26" fill="#dc2626" stroke="#fbbf24" stroke-width="2"/>' +
                    '<ellipse cx="40" cy="46" rx="14" ry="25" fill="none" stroke="#fca5a5" stroke-width="1" opacity="0.6"/>' +
                    '<text x="40" y="53" text-anchor="middle" font-size="18" font-weight="900" fill="#fde047">TẾT</text>' +
                    '<rect x="28" y="70" width="24" height="7" rx="2" fill="#fbbf24"/>' +
                    '<line x1="34" y1="77" x2="32" y2="104" stroke="#f59e0b" stroke-width="2"/>' +
                    '<line x1="40" y1="77" x2="40" y2="108" stroke="#fde047" stroke-width="2.5"/>' +
                    '<line x1="46" y1="77" x2="48" y2="104" stroke="#f59e0b" stroke-width="2"/>' +
                    '</svg></div>';
            }
            if (themeId === 'midautumn') {
                return '<div class="edu-s-float" title="Bấm vào Trăng Rằm để nhận Lời Chúc!" style="width:86px;height:86px;filter:drop-shadow(0 0 18px rgba(251,191,36,0.55));">' +
                    '<svg viewBox="0 0 90 90" width="86" height="86" xmlns="http://www.w3.org/2000/svg">' +
                    '<circle cx="45" cy="45" r="34" fill="#fde047"/>' +
                    '<circle cx="34" cy="36" r="6" fill="#f59e0b" opacity="0.25"/>' +
                    '<circle cx="56" cy="54" r="9" fill="#f59e0b" opacity="0.2"/>' +
                    '<polygon points="45,18 50,35 68,35 53,45 59,62 45,52 31,62 37,45 22,35 40,35" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>' +
                    '</svg></div>';
            }
            if (themeId === 'newyear') {
                return '<div class="edu-s-float" title="Bấm để bắn Pháo Hoa Chào Năm Mới!" style="width:88px;height:88px;filter:drop-shadow(0 8px 18px rgba(251,191,36,0.45));">' +
                    '<svg viewBox="0 0 90 90" width="88" height="88" xmlns="http://www.w3.org/2000/svg">' +
                    '<circle cx="45" cy="45" r="36" fill="rgba(15,23,42,0.88)" stroke="#fbbf24" stroke-width="2.5"/>' +
                    '<text x="45" y="42" text-anchor="middle" font-size="13" font-weight="900" fill="#fde047">HAPPY</text>' +
                    '<text x="45" y="59" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">' + (new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0)) + '</text>' +
                    '</svg></div>';
            }
            if (themeId === 'teacher') {
                return '<div class="edu-s-float" title="Bấm để gửi lời chúc 20/11!" style="width:84px;height:84px;filter:drop-shadow(0 8px 16px rgba(244,63,94,0.4));">' +
                    '<svg viewBox="0 0 90 90" width="84" height="84" xmlns="http://www.w3.org/2000/svg">' +
                    '<circle cx="45" cy="45" r="34" fill="rgba(15,23,42,0.88)" stroke="#fb7185" stroke-width="2.5"/>' +
                    '<text x="45" y="42" text-anchor="middle" font-size="22">💐</text>' +
                    '<text x="45" y="63" text-anchor="middle" font-size="12" font-weight="900" fill="#fde047">20 / 11</text>' +
                    '</svg></div>';
            }
            return '<div class="edu-s-float" title="Bấm để nhận lời chúc Khai Giảng!" style="width:84px;height:84px;filter:drop-shadow(0 8px 16px rgba(52,211,153,0.4));">' +
                '<svg viewBox="0 0 90 90" width="84" height="84" xmlns="http://www.w3.org/2000/svg">' +
                '<circle cx="45" cy="45" r="34" fill="rgba(15,23,42,0.88)" stroke="#34d399" stroke-width="2.5"/>' +
                '<text x="45" y="42" text-anchor="middle" font-size="22">🎒</text>' +
                '<text x="45" y="63" text-anchor="middle" font-size="10" font-weight="900" fill="#6ee7b7">NEW YEAR</text>' +
                '</svg></div>';
        },

        triggerCornerMagic: function() {
            var corner = document.getElementById('edu-seasonal-corner');
            if (corner) {
                corner.classList.remove('popping');
                void corner.offsetWidth;
                corner.classList.add('popping');
            }
            var theme = this.activeThemeId ? THEMES[this.activeThemeId] : null;
            var colors = theme ? theme.trailColors : ['#fde047', '#38bdf8', '#f43f5e'];
            var bx = 62;
            var by = window.innerHeight - 68;
            for (var i = 0; i < 28; i++) {
                var ang = (Math.PI * 2 * i) / 28 + (Math.random() * 0.15);
                var spd = 2.4 + Math.random() * 4.5;
                this.bursts.push({
                    x: bx, y: by,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 1.5,
                    size: 2.2 + Math.random() * 2.2,
                    alpha: 1,
                    decay: 0.018 + Math.random() * 0.012,
                    color: colors[i % colors.length]
                });
            }

            var list = WISHES[this.activeThemeId] || WISHES.noel;
            var msg = list[Math.floor(Math.random() * list.length)];
            var wishEl = document.getElementById('edu-seasonal-wish');
            if (!wishEl) {
                wishEl = document.createElement('div');
                wishEl.id = 'edu-seasonal-wish';
                document.body.appendChild(wishEl);
            }
            wishEl.innerText = msg;
            wishEl.classList.add('show');
            if (this._wishTimer) clearTimeout(this._wishTimer);
            this._wishTimer = setTimeout(function() {
                if (wishEl) wishEl.classList.remove('show');
            }, 3400);

            if (this.activeThemeId === 'noel' && this.getGfxMode() === 'ultra') {
                this.spawnSantaSleigh();
            }
        },

        spawnSantaSleigh: function() {
            if (this._isHidden || this._examHidden || this.getGfxMode() !== 'ultra') return;
            if (document.getElementById('edu-seasonal-sleigh')) return;
            var el = document.createElement('div');
            el.id = 'edu-seasonal-sleigh';
            el.innerHTML = '<div style="display:flex;align-items:center;font-size:20px;font-weight:900;color:#fde047;letter-spacing:2px;white-space:nowrap;">' +
                '<span style="font-size:13px;opacity:0.85;margin-right:4px;">✨✨</span>' +
                '<span>🛷🎅</span><span style="font-size:15px;margin-left:2px;">🦌🦌</span>' +
            '</div>';
            document.body.appendChild(el);
            setTimeout(function() {
                if (el && el.parentNode) el.parentNode.removeChild(el);
            }, 11200);
        },


        _getGiftDateKey: function() {
            var d = new Date();
            var m = d.getMonth() + 1;
            var day = d.getDate();
            var uid = 'guest';
            try {
                var u = JSON.parse(this._readStore('eduMasterLastUser') || '{}');
                if (u && u.uid) uid = String(u.uid);
            } catch (e) {}
            return 'edumaster_seasonal_gifts_' + d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day) + '_' + uid;
        },

        getTodayGiftCount: function() {
            var val = parseInt(this._readStore(this._getGiftDateKey()) || '0', 10);
            return isNaN(val) ? 0 : val;
        },

        _awardSeasonalCoins: function(amount) {
            var uid = '';
            try {
                var u = JSON.parse(this._readStore('eduMasterLastUser') || '{}');
                if (u && u.uid) uid = String(u.uid);
            } catch (e) {}

            // 1. Cộng vào localStorage eduMasterProfiles
            try {
                if (uid) {
                    var profiles = JSON.parse(this._readStore('eduMasterProfiles') || '{}');
                    if (!profiles[uid]) profiles[uid] = { coins: 0 };
                    profiles[uid].coins = (Number(profiles[uid].coins) || 0) + amount;
                    this._writeStore('eduMasterProfiles', JSON.stringify(profiles));
                }
            } catch (e) {}

            // 2. Cộng an toàn bằng transaction lên Firebase RTDB
            try {
                if (uid && window.firebase && firebase.database) {
                    firebase.database().ref('users/' + uid + '/coins').transaction(function(cur) {
                        return (Number(cur) || 0) + amount;
                    });
                }
            } catch (e) {}

            // 3. Cập nhật hiển thị số dư trên Mall / Navbar nếu có
            try {
                if (window.MallApp && typeof window.MallApp.user === 'object' && window.MallApp.user) {
                    window.MallApp.user.coins = (Number(window.MallApp.user.coins) || 0) + amount;
                    if (typeof window.MallApp.renderHeader === 'function') window.MallApp.renderHeader();
                }
            } catch (e) {}
        },

        removeActiveGift: function() {
            if (this._giftEl && this._giftEl.parentNode) {
                this._giftEl.parentNode.removeChild(this._giftEl);
            }
            this._giftEl = null;
        },

        spawnSeasonalGift: function() {
            if (this._isHidden || this._examHidden || !this.enabled || !this.activeThemeId) return;
            if (this.getTodayGiftCount() >= MAX_GIFTS_PER_DAY) return;
            if (this._giftEl) return;

            var meta = GIFT_META[this.activeThemeId] || GIFT_META.noel;
            var el = document.createElement('div');
            el.className = 'edu-s-gift-drop';
            var leftPct = 14 + Math.floor(Math.random() * 68);
            el.style.left = leftPct + '%';
            el.innerHTML =
                '<div class="edu-s-gift-orb">' + meta.icon + '</div>' +
                '<span class="edu-s-gift-tag">Bấm nhận Vàng!</span>';

            var self = this;
            el.onclick = function(ev) {
                if (ev && ev.stopPropagation) ev.stopPropagation();
                var rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2 };
                self.claimSeasonalGift(rect.left + 27, rect.top + 27);
            };

            document.body.appendChild(el);
            this._giftEl = el;

            setTimeout(function() {
                if (self._giftEl === el) self.removeActiveGift();
            }, 12200);
        },

        claimSeasonalGift: function(cx, cy) {
            this.removeActiveGift();
            var curCnt = this.getTodayGiftCount();
            if (curCnt >= MAX_GIFTS_PER_DAY) return;

            var nextCnt = curCnt + 1;
            this._writeStore(this._getGiftDateKey(), String(nextCnt));

            var pool = [20, 30, 30, 50, 50, 80, 100];
            var reward = pool[Math.floor(Math.random() * pool.length)];
            this._awardSeasonalCoins(reward);

            // Pháo sao tại vị trí bấm trúng hộp quà
            var theme = this.activeThemeId ? THEMES[this.activeThemeId] : null;
            var colors = theme ? theme.trailColors : ['#fde047', '#38bdf8', '#f43f5e'];
            for (var i = 0; i < 32; i++) {
                var ang = (Math.PI * 2 * i) / 32 + (Math.random() * 0.15);
                var spd = 2.5 + Math.random() * 5.0;
                this.bursts.push({
                    x: cx, y: cy,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 1.2,
                    size: 2.5 + Math.random() * 2.5,
                    alpha: 1,
                    decay: 0.018 + Math.random() * 0.012,
                    color: colors[i % colors.length]
                });
            }

            var meta = GIFT_META[this.activeThemeId] || GIFT_META.noel;
            var msg = meta.icon + ' Chúc mừng! Bạn mở ' + meta.label + ' nhận +' + reward + ' Vàng! (' + nextCnt + '/' + MAX_GIFTS_PER_DAY + ' hôm nay)';
            var wishEl = document.getElementById('edu-seasonal-wish');
            if (!wishEl) {
                wishEl = document.createElement('div');
                wishEl.id = 'edu-seasonal-wish';
                document.body.appendChild(wishEl);
            }
            wishEl.innerText = msg;
            wishEl.classList.add('show');
            if (this._wishTimer) clearTimeout(this._wishTimer);
            this._wishTimer = setTimeout(function() {
                if (wishEl) wishEl.classList.remove('show');
            }, 4200);

            this.renderDockControl();
        },

        startGiftScheduler: function() {
            if (this.giftTimer) { clearTimeout(this.giftTimer); this.giftTimer = null; }
            if (!this.enabled || this._examHidden || !this.activeThemeId) return;
            if (this.getTodayGiftCount() >= MAX_GIFTS_PER_DAY) return;

            var self = this;
            var scheduleNext = function(delayMs) {
                self.giftTimer = setTimeout(function() {
                    if (!self.enabled || self._examHidden || self.getTodayGiftCount() >= MAX_GIFTS_PER_DAY) return;
                    self.spawnSeasonalGift();
                    scheduleNext(28000 + Math.floor(Math.random() * 16000));
                }, delayMs);
            };
            // Lần đầu rơi sau 8 giây để học sinh thấy ngay không khí săn quà
            scheduleNext(8000);
        },

        startCinematicScheduler: function(theme) {
            if (this.cinematicTimer) { clearInterval(this.cinematicTimer); this.cinematicTimer = null; }
            if (this.giftTimer) { clearTimeout(this.giftTimer); this.giftTimer = null; }
            this.removeActiveGift();
            if (!theme || this.getGfxMode() !== 'ultra') return;
            var self = this;
            this.cinematicTimer = setInterval(function() {
                if (self._isHidden || self._examHidden || !self.enabled || self.getGfxMode() !== 'ultra') return;
                if (theme.id === 'noel') {
                    self.spawnSantaSleigh();
                } else {
                    self.shootingStars.push({
                        x: window.innerWidth * (0.1 + Math.random() * 0.5),
                        y: 20 + Math.random() * 120,
                        vx: 9 + Math.random() * 4,
                        vy: 2.5 + Math.random() * 2,
                        len: 55 + Math.random() * 40,
                        alpha: 1,
                        color: theme.accent || '#fde047'
                    });
                }
            }, 26000);
        },

        renderDecorDOM: function(theme) {
            this.clearDecorDOM();
            if (!theme || !this.enabled || this._examHidden) return;

            var gfx = this.getGfxMode();

            var aurora = document.createElement('div');
            aurora.id = 'edu-seasonal-aurora';
            aurora.style.background = theme.aurora;
            document.body.appendChild(aurora);

            var lights = document.createElement('div');
            lights.id = 'edu-seasonal-lights';
            var bulbCount = (window.innerWidth < 768) ? 10 : 18;
            var html = '<div class="edu-s-wire"></div>';
            for (var i = 0; i < bulbCount; i++) {
                var col = theme.lights[i % theme.lights.length];
                var delay = ((i % 5) * 0.42).toFixed(2);
                var shadow = (gfx === 'ultra') ? ('box-shadow:0 0 12px ' + col + ',0 0 4px #ffffff;') : '';
                html += '<span class="edu-s-bulb" style="background:' + col + ';' + shadow + '-webkit-animation-delay:' + delay + 's;animation-delay:' + delay + 's;"></span>';
            }
            lights.innerHTML = html;
            document.body.appendChild(lights);

            var corner = document.createElement('div');
            corner.id = 'edu-seasonal-corner';
            corner.innerHTML = this.buildCornerSVG(theme.id);
            corner.onclick = function() { EduSeasonalTheme.triggerCornerMagic(); };
            document.body.appendChild(corner);

            if (gfx !== 'lite') {
                var cv = document.createElement('canvas');
                cv.id = 'edu-seasonal-canvas';
                document.body.appendChild(cv);
                this.canvas = cv;
                this.ctx = cv.getContext ? cv.getContext('2d') : null;
                this.resizeCanvas();
                this.initParticles(theme, gfx);
                this.startLoop(theme);
                this.startCinematicScheduler(theme);
            }
            this.startGiftScheduler();
        },

        clearDecorDOM: function() {
            this.stopLoop();
            if (this.cinematicTimer) { clearInterval(this.cinematicTimer); this.cinematicTimer = null; }
            var ids = ['edu-seasonal-aurora', 'edu-seasonal-lights', 'edu-seasonal-corner', 'edu-seasonal-canvas', 'edu-seasonal-sleigh'];
            for (var i = 0; i < ids.length; i++) {
                var el = document.getElementById(ids[i]);
                if (el && el.parentNode) el.parentNode.removeChild(el);
            }
            this.canvas = null;
            this.ctx = null;
            this.particles = [];
            this.trails = [];
            this.bursts = [];
            this.fireworks = [];
            this.rockets = [];
            this.shootingStars = [];
        },

        resizeCanvas: function() {
            if (!this.canvas) return;
            var dpr = (this.getGfxMode() === 'ultra') ? Math.min(window.devicePixelRatio || 1, 2) : 1;
            var w = window.innerWidth;
            var h = window.innerHeight;
            this.canvas.width = Math.floor(w * dpr);
            this.canvas.height = Math.floor(h * dpr);
            if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        },

        initParticles: function(theme, gfx) {
            this.particles = [];
            this.fireworks = [];
            this.rockets = [];
            var w = window.innerWidth;
            var h = window.innerHeight;
            var isMobile = w < 768;
            var count = (gfx === 'ultra') ? (isMobile ? 30 : 56) : (isMobile ? 14 : 24);
            if (theme.particleType === 'firework') count = Math.floor(count * 0.65);

            var paletteMap = {
                blossom: ['#fda4af', '#fb7185', '#fde047', '#fbbf24', '#fecdd3'],
                petal: ['#fb7185', '#f472b6', '#fda4af', '#fde047'],
                confetti: ['#34d399', '#38bdf8', '#fbbf24', '#f472b6', '#a78bfa'],
                lantern: ['#fbbf24', '#f97316', '#ef4444', '#fde047']
            };
            var pal = paletteMap[theme.particleType] || ['#ffffff', '#e0f2fe', '#bae6fd'];

            for (var i = 0; i < count; i++) {
                var depth = (i % 6 === 0) ? 2 : ((i % 2 === 0) ? 1 : 0);
                var isCrystal = (theme.particleType === 'snow' && depth === 1 && i % 4 === 0);
                var baseSize = depth === 2 ? (6.0 + Math.random() * 4.5) : (isCrystal ? (5.0 + Math.random() * 3.0) : (depth === 1 ? (2.6 + Math.random() * 2.2) : (1.2 + Math.random() * 1.3)));
                var vy = depth === 2 ? (1.1 + Math.random() * 0.85) : (depth === 1 ? (0.65 + Math.random() * 0.65) : (0.35 + Math.random() * 0.35));
                if (theme.particleType === 'lantern') vy = -vy * 0.65;

                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    size: baseSize,
                    depth: depth,
                    isCrystal: isCrystal,
                    vy: vy,
                    vx: (Math.random() - 0.5) * 0.5,
                    swayPhase: Math.random() * Math.PI * 2,
                    swaySpeed: 0.012 + Math.random() * 0.018,
                    rot: Math.random() * Math.PI * 2,
                    rotSpeed: (Math.random() - 0.5) * 0.03,
                    alpha: depth === 2 ? 0.5 : (depth === 1 ? 0.88 : 0.45),
                    color: pal[i % pal.length]
                });
            }
        },

        drawSnowflake: function(ctx, r) {
            ctx.strokeStyle = 'rgba(255,255,255,0.92)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            for (var a = 0; a < 6; a++) {
                var ang = (Math.PI / 3) * a;
                var x2 = Math.cos(ang) * r;
                var y2 = Math.sin(ang) * r;
                ctx.moveTo(0, 0);
                ctx.lineTo(x2, y2);
                var bx = Math.cos(ang) * (r * 0.58);
                var by = Math.sin(ang) * (r * 0.58);
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ang + 0.6) * (r * 0.32), by + Math.sin(ang + 0.6) * (r * 0.32));
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ang - 0.6) * (r * 0.32), by + Math.sin(ang - 0.6) * (r * 0.32));
            }
            ctx.stroke();
        },

        drawBlossom5: function(ctx, r, color) {
            ctx.fillStyle = color;
            for (var k = 0; k < 5; k++) {
                var ang = (Math.PI * 2 * k) / 5;
                ctx.beginPath();
                ctx.ellipse(Math.cos(ang) * r * 0.55, Math.sin(ang) * r * 0.55, r * 0.48, r * 0.32, ang, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
        },

        spawnAmbientFirework: function(w, h) {
            if (this.rockets.length >= 2) return;
            var colors = ['#fde047', '#38bdf8', '#fb7185', '#c084fc', '#34d399'];
            this.rockets.push({
                x: w * (0.15 + Math.random() * 0.7),
                y: h + 10,
                vx: (Math.random() - 0.5) * 1.2,
                vy: -(7.5 + Math.random() * 3.0),
                targetY: h * (0.12 + Math.random() * 0.28),
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        },

        startLoop: function(theme) {
            this.stopLoop();
            if (!this.ctx || !this.canvas) return;
            var self = this;
            var pType = theme.particleType;
            var isUltra = (this.getGfxMode() === 'ultra');
            var frameCount = 0;

            var tick = function() {
                if (self._isHidden || self._examHidden || !self.ctx || !self.canvas) {
                    self.rafId = null;
                    return;
                }
                var ctx = self.ctx;
                var w = window.innerWidth;
                var h = window.innerHeight;
                ctx.clearRect(0, 0, w, h);
                frameCount++;
                self.mouseVx *= 0.92;

                for (var i = 0; i < self.particles.length; i++) {
                    var p = self.particles[i];
                    p.swayPhase += p.swaySpeed;

                    var windPush = isUltra ? (self.mouseVx * (p.depth === 2 ? 0.06 : 0.025)) : 0;
                    if (isUltra && self.mouseX > -500) {
                        var dx = p.x - self.mouseX;
                        var dy = p.y - self.mouseY;
                        var distSq = dx * dx + dy * dy;
                        if (distSq < 11000 && distSq > 1) {
                            var dist = Math.sqrt(distSq);
                            var force = (105 - dist) / 105;
                            p.x += (dx / dist) * force * 2.2;
                            p.y += (dy / dist) * force * 1.2;
                        }
                    }

                    p.x += p.vx + windPush + Math.sin(p.swayPhase) * (p.depth === 2 ? 0.85 : 0.45);
                    p.y += p.vy;
                    p.rot += p.rotSpeed;

                    if (pType === 'lantern') {
                        if (p.y < -25) { p.y = h + 20; p.x = Math.random() * w; }
                    } else {
                        if (p.y > h + 20) { p.y = -15; p.x = Math.random() * w; }
                    }
                    if (p.x > w + 20) p.x = -15;
                    if (p.x < -20) p.x = w + 15;

                    ctx.save();
                    ctx.globalAlpha = p.alpha;
                    ctx.translate(p.x, p.y);

                    if (pType === 'snow' || pType === 'firework') {
                        if (p.isCrystal && isUltra) {
                            ctx.rotate(p.rot);
                            self.drawSnowflake(ctx, p.size);
                        } else {
                            var rad = p.size;
                            if (p.depth === 2) {
                                var grd = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
                                grd.addColorStop(0, 'rgba(255,255,255,0.95)');
                                grd.addColorStop(0.45, pType === 'firework' ? 'rgba(253,224,71,0.55)' : 'rgba(186,230,253,0.45)');
                                grd.addColorStop(1, 'rgba(255,255,255,0)');
                                ctx.fillStyle = grd;
                            } else {
                                ctx.fillStyle = pType === 'firework' ? '#fde047' : p.color;
                            }
                            ctx.beginPath();
                            ctx.arc(0, 0, rad, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    } else if (pType === 'blossom') {
                        ctx.rotate(p.rot);
                        if (p.depth >= 1 && isUltra) {
                            self.drawBlossom5(ctx, p.size * 1.1, p.color);
                        } else {
                            ctx.fillStyle = p.color;
                            ctx.beginPath();
                            ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.6, 0, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    } else if (pType === 'petal') {
                        ctx.rotate(p.rot);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.62, 0, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (pType === 'lantern') {
                        var lw = p.size * 1.3;
                        var lh = p.size * 1.75;
                        var lg = ctx.createRadialGradient(0, 0, 0, 0, 0, lh * 1.5);
                        lg.addColorStop(0, 'rgba(253,224,71,0.95)');
                        lg.addColorStop(0.5, 'rgba(249,115,22,0.45)');
                        lg.addColorStop(1, 'rgba(249,115,22,0)');
                        ctx.fillStyle = lg;
                        ctx.beginPath();
                        ctx.arc(0, 0, lh * 1.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.fillStyle = p.color;
                        ctx.fillRect(-lw / 2, -lh / 2, lw, lh);
                    } else {
                        ctx.rotate(p.rot);
                        ctx.fillStyle = p.color;
                        ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
                    }
                    ctx.restore();
                }

                if (self.trails.length > 0) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'lighter';
                    for (var t = self.trails.length - 1; t >= 0; t--) {
                        var tr = self.trails[t];
                        tr.x += tr.vx;
                        tr.y += tr.vy;
                        tr.alpha -= tr.decay;
                        tr.size *= 0.97;
                        if (tr.alpha <= 0) {
                            self.trails.splice(t, 1);
                        } else {
                            ctx.globalAlpha = tr.alpha;
                            ctx.fillStyle = tr.color;
                            ctx.beginPath();
                            ctx.arc(tr.x, tr.y, tr.size, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    ctx.restore();
                }

                if (self.bursts.length > 0) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'lighter';
                    for (var b = self.bursts.length - 1; b >= 0; b--) {
                        var bs = self.bursts[b];
                        bs.x += bs.vx;
                        bs.y += bs.vy;
                        bs.vy += 0.08;
                        bs.vx *= 0.97;
                        bs.alpha -= bs.decay;
                        if (bs.alpha <= 0) {
                            self.bursts.splice(b, 1);
                        } else {
                            ctx.globalAlpha = bs.alpha;
                            ctx.fillStyle = bs.color;
                            ctx.beginPath();
                            ctx.arc(bs.x, bs.y, bs.size, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    ctx.restore();
                }

                if (self.shootingStars.length > 0) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'lighter';
                    for (var ss = self.shootingStars.length - 1; ss >= 0; ss--) {
                        var st = self.shootingStars[ss];
                        st.x += st.vx;
                        st.y += st.vy;
                        st.alpha -= 0.018;
                        if (st.alpha <= 0 || st.x > w + 100) {
                            self.shootingStars.splice(ss, 1);
                        } else {
                            var grad = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.28);
                            grad.addColorStop(0, '#ffffff');
                            grad.addColorStop(0.4, st.color);
                            grad.addColorStop(1, 'rgba(255,255,255,0)');
                            ctx.globalAlpha = st.alpha;
                            ctx.strokeStyle = grad;
                            ctx.lineWidth = 2.2;
                            ctx.beginPath();
                            ctx.moveTo(st.x, st.y);
                            ctx.lineTo(st.x - st.len, st.y - st.len * 0.28);
                            ctx.stroke();
                        }
                    }
                    ctx.restore();
                }

                if (pType === 'firework') {
                    if (frameCount % 90 === 0) self.spawnAmbientFirework(w, h);
                    ctx.save();
                    ctx.globalCompositeOperation = 'lighter';
                    for (var r = self.rockets.length - 1; r >= 0; r--) {
                        var rk = self.rockets[r];
                        rk.x += rk.vx;
                        rk.y += rk.vy;
                        rk.vy += 0.12;
                        ctx.fillStyle = rk.color;
                        ctx.beginPath();
                        ctx.arc(rk.x, rk.y, 2.2, 0, Math.PI * 2);
                        ctx.fill();
                        if (rk.vy >= -0.8 || rk.y <= rk.targetY) {
                            var sparkCount = 26;
                            for (var s = 0; s < sparkCount; s++) {
                                var ang = (Math.PI * 2 * s) / sparkCount;
                                var spd = 1.6 + Math.random() * 2.5;
                                self.fireworks.push({
                                    x: rk.x, y: rk.y,
                                    vx: Math.cos(ang) * spd,
                                    vy: Math.sin(ang) * spd,
                                    alpha: 0.92,
                                    decay: 0.018 + Math.random() * 0.01,
                                    color: rk.color
                                });
                            }
                            self.rockets.splice(r, 1);
                        }
                    }
                    for (var f = self.fireworks.length - 1; f >= 0; f--) {
                        var fw = self.fireworks[f];
                        fw.x += fw.vx;
                        fw.y += fw.vy;
                        fw.vy += 0.04;
                        fw.vx *= 0.97;
                        fw.vy *= 0.97;
                        fw.alpha -= fw.decay;
                        if (fw.alpha <= 0) {
                            self.fireworks.splice(f, 1);
                        } else {
                            ctx.globalAlpha = fw.alpha;
                            ctx.fillStyle = fw.color;
                            ctx.beginPath();
                            ctx.arc(fw.x, fw.y, 2, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    ctx.restore();
                }

                self.rafId = window.requestAnimationFrame(tick);
            };
            this.rafId = window.requestAnimationFrame(tick);
        },

        stopLoop: function() {
            if (this.rafId) {
                try { window.cancelAnimationFrame(this.rafId); } catch (e) {}
                this.rafId = null;
            }
        },

        renderDockControl: function() {
            var old = document.getElementById('edu-seasonal-dock');
            if (old && old.parentNode) old.parentNode.removeChild(old);

            var curTheme = (this.activeThemeId && THEMES[this.activeThemeId]) ? THEMES[this.activeThemeId] : null;
            var dock = document.createElement('div');
            dock.id = 'edu-seasonal-dock';
            if (this._examHidden) dock.style.display = 'none';

            var pillLabel = (this.enabled && curTheme)
                ? (curTheme.icon + ' ' + curTheme.name)
                : '✨ Lễ hội: Tắt';

            var menuItems = '';
            var keys = ['noel', 'newyear', 'tet', 'midautumn', 'teacher', 'backtoschool'];
            for (var i = 0; i < keys.length; i++) {
                var t = THEMES[keys[i]];
                var isAct = this.enabled && this.activeThemeId === t.id;
                menuItems += '<button type="button" class="edu-s-mitem' + (isAct ? ' active' : '') + '" onclick="EduSeasonalTheme.selectPreview(\'' + t.id + '\')">' +
                    '<span>' + t.icon + ' ' + t.name + '</span>' +
                    (isAct ? '<span style="color:#60a5fa;">✓</span>' : '') +
                '</button>';
            }

            dock.innerHTML =
                '<div id="edu-seasonal-menu" class="' + (this._menuOpen ? 'open' : '') + '">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding:0 2px;">' +
                        '<span style="font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;">Lễ hội ULTRA 2.2</span>' +
                        '<button type="button" onclick="EduSeasonalTheme.resetAuto()" style="background:none;border:none;color:#38bdf8;font-size:10px;font-weight:800;cursor:pointer;">Tự động</button>' +
                    '</div>' +
                    '<div style="font-size:10px;font-weight:800;color:#fde047;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.35);border-radius:10px;padding:6px 8px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;"><span>🎁 Săn quà rơi hôm nay</span><span>' + this.getTodayGiftCount() + ' / ' + MAX_GIFTS_PER_DAY + '</span></div>' +
                    menuItems +
                    '<button type="button" class="edu-s-mitem" style="margin-top:6px;margin-bottom:0;background:rgba(244,63,94,0.16);border-color:rgba(244,63,94,0.35);color:#fda4af;" onclick="EduSeasonalTheme.toggleEnabled()">' +
                        '<span>' + (this.enabled ? '🌙 Tắt hiệu ứng mùa' : '✨ Bật hiệu ứng mùa') + '</span>' +
                    '</button>' +
                '</div>' +
                '<button type="button" class="edu-s-pill" onclick="EduSeasonalTheme.toggleMenu()" title="Đổi không khí lễ hội / Tắt mở hiệu ứng">' +
                    '<span>' + pillLabel + '</span>' +
                '</button>';

            document.body.appendChild(dock);
        },

        toggleMenu: function() {
            this._menuOpen = !this._menuOpen;
            var menu = document.getElementById('edu-seasonal-menu');
            if (menu) {
                if (this._menuOpen) menu.classList.add('open');
                else menu.classList.remove('open');
            }
        },

        selectPreview: function(themeId) {
            if (!THEMES[themeId]) return;
            this.enabled = true;
            this.activeThemeId = themeId;
            this._writeStore(STORAGE_ENABLE_KEY, '1');
            this._writeStore(STORAGE_PREVIEW_KEY, themeId);
            this._menuOpen = false;
            this.renderDecorDOM(THEMES[themeId]);
            this.renderDockControl();
        },

        resetAuto: function() {
            this._removeStore(STORAGE_PREVIEW_KEY);
            this.enabled = true;
            this._writeStore(STORAGE_ENABLE_KEY, '1');
            this.activeThemeId = this.detectAutoTheme();
            this._menuOpen = false;
            this.renderDecorDOM(this.activeThemeId ? THEMES[this.activeThemeId] : null);
            this.renderDockControl();
        },

        toggleEnabled: function() {
            this.enabled = !this.enabled;
            this._writeStore(STORAGE_ENABLE_KEY, this.enabled ? '1' : '0');
            this._menuOpen = false;
            if (this.enabled && !this.activeThemeId) {
                this.activeThemeId = this.detectAutoTheme() || 'noel';
            }
            this.renderDecorDOM((this.enabled && this.activeThemeId) ? THEMES[this.activeThemeId] : null);
            this.renderDockControl();
        },

        bindEvents: function() {
            var self = this;
            window.addEventListener('resize', function() {
                if (self.resizeTimer) clearTimeout(self.resizeTimer);
                self.resizeTimer = setTimeout(function() {
                    if (self.enabled && !self._examHidden && self.activeThemeId && THEMES[self.activeThemeId]) {
                        self.renderDecorDOM(THEMES[self.activeThemeId]);
                    }
                }, 260);
            });

            window.addEventListener('mousemove', function(ev) {
                if (!self.enabled || self._isHidden || self._examHidden || self.getGfxMode() !== 'ultra') return;
                var nx = ev.clientX;
                var ny = ev.clientY;
                if (self.lastMouseX > -500) {
                    self.mouseVx = Math.max(-18, Math.min(18, nx - self.lastMouseX));
                }
                self.lastMouseX = nx;
                self.lastMouseY = ny;
                self.mouseX = nx;
                self.mouseY = ny;

                var now = Date.now();
                if (now - self.lastTrailTs > 35 && self.trails.length < 36) {
                    self.lastTrailTs = now;
                    var theme = self.activeThemeId ? THEMES[self.activeThemeId] : null;
                    var cols = theme ? theme.trailColors : ['#ffffff', '#fde047'];
                    self.trails.push({
                        x: nx + (Math.random() - 0.5) * 6,
                        y: ny + (Math.random() - 0.5) * 6,
                        vx: (Math.random() - 0.5) * 0.6,
                        vy: 0.4 + Math.random() * 0.6,
                        size: 1.8 + Math.random() * 1.8,
                        alpha: 0.85,
                        decay: 0.032,
                        color: cols[Math.floor(Math.random() * cols.length)]
                    });
                }
            });

            document.addEventListener('visibilitychange', function() {
                self._isHidden = Boolean(document.hidden);
                if (self._isHidden) {
                    self.stopLoop();
                } else if (self.enabled && !self._examHidden && self.activeThemeId && THEMES[self.activeThemeId] && self.getGfxMode() !== 'lite') {
                    self.startLoop(THEMES[self.activeThemeId]);
                }
            });

            document.addEventListener('click', function(ev) {
                if (!self._menuOpen) return;
                var dock = document.getElementById('edu-seasonal-dock');
                if (dock && ev.target && !dock.contains(ev.target)) {
                    self._menuOpen = false;
                    var menu = document.getElementById('edu-seasonal-menu');
                    if (menu) menu.classList.remove('open');
                }
            });

            if (typeof MutationObserver !== 'undefined') {
                this.gfxObserver = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                        if (mutations[i].attributeName === 'data-edu-gfx') {
                            if (self.enabled && !self._examHidden && self.activeThemeId && THEMES[self.activeThemeId]) {
                                self.renderDecorDOM(THEMES[self.activeThemeId]);
                            }
                            break;
                        }
                    }
                });
                this.gfxObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-edu-gfx'] });
            }

            // Tự động ẩn toàn bộ hiệu ứng khi vào màn hình làm bài thi Arena
            var examEl = document.getElementById('exam-screen');
            var waitEl = document.getElementById('waiting-screen');
            if (examEl || waitEl) {
                if (typeof MutationObserver !== 'undefined') {
                    var examObs = new MutationObserver(function() {
                        self.checkArenaExamState();
                    });
                    if (examEl) examObs.observe(examEl, { attributes: true, attributeFilter: ['style', 'class'] });
                    if (waitEl) examObs.observe(waitEl, { attributes: true, attributeFilter: ['style', 'class'] });
                } else {
                    setInterval(function() { self.checkArenaExamState(); }, 1500);
                }
                self.checkArenaExamState();
            }
        },

        init: function() {
            this.injectStyles();
            this.activeThemeId = this.resolveActiveTheme();
            this.renderDecorDOM((this.enabled && this.activeThemeId && THEMES[this.activeThemeId]) ? THEMES[this.activeThemeId] : null);
            this.renderDockControl();
            this.bindEvents();
        }
    };

    window.EduSeasonalTheme = EduSeasonalTheme;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() { EduSeasonalTheme.init(); });
    } else {
        EduSeasonalTheme.init();
    }
})();
