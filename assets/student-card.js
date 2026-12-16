/* ============================================================================
 * EDUMASTER 2026 - THE CAN CUOC HOC SINH 3D HOLOGRAPHIC (IOS 12 SAFE)
 * Cach dung: <script src="assets/student-card.js"></script>
 * Goi mo the: StudentCard.open(uid, optionalFallbackObj)
 * Goi mac thu Full Showcase: StudentCard.openPreview(uid, mergedData, opts)
 * ============================================================================ */
(function (root) {
    'use strict';

    var AVT_FALLBACK = {
        'frame-default': 'assets/mall/avatars/avt_ac_c1.png',
        'frame-academy-m': 'assets/mall/avatars/avt_ac_rare.png',
        'frame-elite': 'assets/mall/avatars/avt_cy_epic.png',
        'frame-fire': 'assets/mall/avatars/avt_an_epic.png',
        'frame-ice': 'assets/mall/avatars/avt_ac_epic.png',
        'frame-thunder': 'assets/mall/avatars/avt_cy_leg.png',
        'frame-legend': 'assets/mall/avatars/avt_an_rare.png',
        'frame-legend-2': 'assets/mall/avatars/avt_an_leg.png',
        'frame-legend-3': 'assets/mall/avatars/avt_co_epic.png',
        'frame-mythic': 'assets/mall/avatars/avt_co_leg.png'
    };

    var PET_FALLBACK = {
        'owl': { img: 'assets/mall/pets/pet_owl.jpg', emoji: '🦉', name: 'Cú Đêm Học Giả' },
        'cat': { img: 'assets/mall/pets/pet_wolf.jpg', emoji: '🐺', name: 'Sói Bạc Lãnh Huyết' },
        'fox': { img: 'assets/mall/pets/pet_falcon.jpg', emoji: '⚡', name: 'Lôi Ưng Tốc Độ' },
        'robot': { img: 'assets/mall/pets/pet_cyber.jpg', emoji: '🤖', name: 'Chiến Giáp Cyber AI' },
        'dragon': { img: 'assets/mall/pets/pet_dragon.jpg', emoji: '🐉', name: 'Hỏa Long Chiến Thần' },
        'unicorn': { img: 'assets/mall/pets/pet_phoenix.jpg', emoji: '🔥', name: 'Phượng Hoàng Bất Tử' }
    };

    var BANNER_FALLBACK = {
        'banner-default': { name: 'Thẻ Học Viện Chuẩn', bg: 'linear-gradient(135deg, #1e3a8a, #3b82f6)' },
        'banner-academy': { name: 'Thư Viện Hoàng Gia', bg: 'linear-gradient(135deg, #172554, #1d4ed8, #d97706)' },
        'banner-cyber': { name: 'Đấu Trường Neon', bg: 'linear-gradient(135deg, #090d16, #6d28d9, #06b6d4)' },
        'banner-ancient': { name: 'Long Phụng Trình Tường', bg: 'linear-gradient(135deg, #450a0a, #b91c1c, #f59e0b)' },
        'banner-cosmic': { name: 'Dải Ngân Hà Vô Cực', bg: 'linear-gradient(135deg, #020617, #312e81, #a21caf, #f59e0b)' }
    };

    function esc(str) {
        if (!str) return '';
        return String(str).replace(/[&<>'"]/g, function (t) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[t];
        });
    }

    function getDB() {
        if (root.EduCore && typeof root.EduCore.getDB === 'function') return root.EduCore.getDB();
        if (root.firebase && root.firebase.apps && root.firebase.apps.length) return root.firebase.database();
        return null;
    }

    function getMyUid() {
        try {
            var u = JSON.parse(localStorage.getItem('eduMasterLastUser') || '{}');
            return u.uid || '';
        } catch (e) { return ''; }
    }

    var StudentCard = {
        _previewBuyFn: null,
        _previewResetFn: null,
        _lastRenderArgs: null,

        getAvatarMode: function () {
            try {
                var m = localStorage.getItem('eduCardAvatarMode');
                if (m === 'circle' || m === 'full') return m;
            } catch (e) {}
            return 'full';
        },

        setAvatarMode: function (mode) {
            var next = (mode === 'circle') ? 'circle' : 'full';
            try { localStorage.setItem('eduCardAvatarMode', next); } catch (e) {}
            if (this._lastRenderArgs) {
                this.renderData(this._lastRenderArgs.uid, this._lastRenderArgs.data, this._lastRenderArgs.opts);
            }
            if (root.MallApp && typeof root.MallApp.renderAll === 'function') {
                root.MallApp.renderAll();
            }
        },

        toggleAvatarMode: function () {
            this.setAvatarMode(this.getAvatarMode() === 'full' ? 'circle' : 'full');
        },

        injectStyles: function () {
            if (document.getElementById('edu-scard-style')) return;
            var st = document.createElement('style');
            st.id = 'edu-scard-style';
            st.innerHTML =
                '@-webkit-keyframes scBreathe { 0%,100% { -webkit-transform: scale(1) translateY(0); transform: scale(1) translateY(0); } 50% { -webkit-transform: scale(1.045) translateY(-2px); transform: scale(1.045) translateY(-2px); } }' +
                '@keyframes scBreathe { 0%,100% { transform: scale(1) translateY(0); } 50% { transform: scale(1.045) translateY(-2px); } }' +
                '@-webkit-keyframes scFloat { 0%,100% { -webkit-transform: translateY(0); transform: translateY(0); } 50% { -webkit-transform: translateY(-5px); transform: translateY(-5px); } }' +
                '@keyframes scFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }' +
                '@-webkit-keyframes scHoloSweep { 0% { -webkit-transform: translateX(-140%) skewX(-22deg); transform: translateX(-140%) skewX(-22deg); } 100% { -webkit-transform: translateX(240%) skewX(-22deg); transform: translateX(240%) skewX(-22deg); } }' +
                '@keyframes scHoloSweep { 0% { transform: translateX(-140%) skewX(-22deg); } 100% { transform: translateX(240%) skewX(-22deg); } }' +
                '@-webkit-keyframes scSpinAura { from { -webkit-transform: rotate(0deg); transform: rotate(0deg); } to { -webkit-transform: rotate(360deg); transform: rotate(360deg); } }' +
                '@keyframes scSpinAura { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }' +
                '#edu-scard-overlay { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 9995; background: rgba(2,6,23,0.86); display: none; align-items: center; justify-content: center; padding: 16px; font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif; -webkit-perspective: 1100px; perspective: 1100px; }' +
                '#edu-scard-stage { width: 100%; max-width: 430px; -webkit-transform-style: preserve-3d; transform-style: preserve-3d; transition: transform 0.14s ease-out; }' +
                '#edu-scard-box { width: 100%; background: #0f172a; color: #f8fafc; border-radius: 26px; overflow: hidden; border: 1.5px solid rgba(148,163,184,0.32); box-shadow: 0 30px 60px -12px rgba(0,0,0,0.85), 0 0 35px rgba(99,102,241,0.22); position: relative; }' +
                '.sc-holo-sheen { position: absolute; top: 0; left: 0; width: 48%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.16), rgba(251,191,36,0.14), transparent); pointer-events: none; z-index: 6; -webkit-animation: scHoloSweep 4.2s ease-in-out infinite; animation: scHoloSweep 4.2s ease-in-out infinite; }' +
                '.sc-banner { height: 150px; position: relative; background-size: cover; background-position: center; overflow: hidden; }' +
                '.sc-banner-img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.94; }' +
                '.sc-banner-grad { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(180deg, rgba(2,6,23,0.12) 0%, rgba(15,23,42,0.96) 100%); }' +
                '.sc-close { position: absolute; top: 12px; right: 12px; z-index: 8; width: 32px; height: 32px; border-radius: 999px; background: rgba(15,23,42,0.78); color: #e2e8f0; border: 1px solid rgba(255,255,255,0.24); font-weight: 900; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; }' +
                '.sc-close:hover { background: #e11d48; color: #fff; }' +
                '.sc-preview-pill { position: absolute; top: 12px; left: 12px; z-index: 8; padding: 4px 10px; border-radius: 999px; background: #fbbf24; color: #0f172a; font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; box-shadow: 0 4px 12px rgba(251,191,36,0.45); }' +
                '.sc-body { padding: 0 22px 22px 22px; position: relative; z-index: 4; }' +
                '.sc-top-row { display: flex; align-items: flex-end; justify-content: space-between; margin-top: -62px; margin-bottom: 12px; position: relative; z-index: 5; }' +
                '.sc-avt-shell { position: relative; width: 124px; height: 124px; flex-shrink: 0; }' +
                '.sc-avt-aura { position: absolute; top: -5px; right: -5px; bottom: -5px; left: -5px; border-radius: 999px; background: linear-gradient(135deg, #fbbf24, #ec4899, #38bdf8, #a855f7); opacity: 0.82; -webkit-animation: scSpinAura 6s linear infinite; animation: scSpinAura 6s linear infinite; }' +
                '.sc-avt-wrap { position: relative; z-index: 2; width: 100%; height: 100%; border-radius: 999px; padding: 3px; background: #0f172a; overflow: hidden; cursor: zoom-in; }' +
                '.sc-avt-wrap img { width: 100%; height: 100%; border-radius: 999px; object-fit: cover; object-position: 50% 18%; display: block; -webkit-transform: scale(1.18) translateY(3%); transform: scale(1.18) translateY(3%); -webkit-animation: scBreathe 3.8s ease-in-out infinite; animation: scBreathe 3.8s ease-in-out infinite; }' +
                '.sc-pet-mini { position: absolute; bottom: -14px; right: -22px; z-index: 6; width: 64px; height: 68px; background: transparent; overflow: visible; display: flex; align-items: center; justify-content: center; font-size: 20px; cursor: zoom-in; -webkit-filter: drop-shadow(0 8px 12px rgba(0,0,0,0.65)); filter: drop-shadow(0 8px 12px rgba(0,0,0,0.65)); }' +
                '#edu-scard-zoom { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 9999; background: rgba(2,6,23,0.92); display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif; }' +
                '.sc-zoom-shell { position: relative; width: 268px; height: 268px; max-width: 78vw; max-height: 78vw; }' +
                '.sc-zoom-aura { position: absolute; top: -8px; right: -8px; bottom: -8px; left: -8px; border-radius: 999px; background: linear-gradient(135deg, #fbbf24, #ec4899, #38bdf8, #a855f7); opacity: 0.88; -webkit-animation: scSpinAura 5s linear infinite; animation: scSpinAura 5s linear infinite; }' +
                '.sc-zoom-frame { position: relative; z-index: 2; width: 100%; height: 100%; border-radius: 999px; padding: 5px; background: #0f172a; overflow: hidden; box-shadow: 0 25px 60px rgba(0,0,0,0.85); }' +
                '.sc-zoom-frame.is-pet { border-radius: 28px; }' +
                '.sc-zoom-frame img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: inherit; -webkit-animation: scBreathe 3.8s ease-in-out infinite; animation: scBreathe 3.8s ease-in-out infinite; }' +
                '.sc-zoom-title { margin-top: 18px; font-size: 18px; font-weight: 900; color: #ffffff; text-align: center; }' +
                '.sc-zoom-sub { margin-top: 4px; font-size: 12px; font-weight: 600; color: #94a3b8; text-align: center; max-width: 320px; }' +
                '.sc-zoom-close { margin-top: 16px; padding: 8px 20px; border-radius: 12px; background: #1e293b; color: #e2e8f0; border: 1px solid #475569; font-size: 12px; font-weight: 800; cursor: pointer; }' +
                '.sc-pet-mini img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
                '.sc-like-btn { padding: 8px 13px; border-radius: 12px; background: rgba(244,63,94,0.16); border: 1px solid rgba(244,63,94,0.45); color: #fda4af; font-size: 11px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; }' +
                '.sc-like-btn:hover { background: #e11d48; color: #fff; }' +
                '.sc-name { font-size: 20px; font-weight: 900; line-height: 1.25; margin: 0; }' +
                '.sc-meta { font-size: 12px; color: #94a3b8; font-weight: 700; margin-top: 2px; }' +
                '.sc-badges { display: flex; flex-wrap: wrap; margin-top: 10px; }' +
                '.sc-badge { font-size: 10px; font-weight: 800; padding: 3px 9px; border-radius: 8px; margin-right: 6px; margin-bottom: 6px; border: 1px solid rgba(148,163,184,0.25); background: rgba(30,41,59,0.85); color: #e2e8f0; }' +
                '.sc-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; }' +
                '.sc-stat { background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.18); border-radius: 14px; padding: 10px 6px; text-align: center; }' +
                '.sc-stat-val { font-size: 16px; font-weight: 900; color: #fff; line-height: 1.2; }' +
                '.sc-stat-lbl { font-size: 9px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-top: 2px; }' +
                '.sc-actions { display: flex; align-items: center; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(148,163,184,0.16); }' +
                '.sc-btn-reset { flex: 1; padding: 10px 12px; border-radius: 12px; background: #1e293b; color: #e2e8f0; border: 1px solid #334155; font-size: 12px; font-weight: 800; cursor: pointer; margin-right: 8px; }' +
                '.sc-btn-buy { flex: 1; padding: 10px 12px; border-radius: 12px; background: linear-gradient(135deg, #f59e0b, #fbbf24); color: #0f172a; border: none; font-size: 12px; font-weight: 900; cursor: pointer; box-shadow: 0 6px 16px rgba(245,158,11,0.4); }' +
                '.sc-hint-3d { text-align: center; font-size: 10px; color: #64748b; font-weight: 700; margin-top: 8px; }' +
                '.sc-bdr-default, #edu-scard-box.sc-bdr-default { border: 3px solid #64748b !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 18px rgba(148,163,184,0.35) !important; }' +
                '.sc-bdr-elite, #edu-scard-box.sc-bdr-elite { border: 3px solid #38bdf8 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 26px rgba(56,189,248,0.8), inset 0 0 16px rgba(56,189,248,0.28) !important; }' +
                '.sc-bdr-fire, #edu-scard-box.sc-bdr-fire { border: 3px solid #f97316 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 28px rgba(249,115,22,0.85), inset 0 0 18px rgba(249,115,22,0.3) !important; }' +
                '.sc-bdr-ice, #edu-scard-box.sc-bdr-ice { border: 3px solid #67e8f9 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 28px rgba(103,232,249,0.85), inset 0 0 18px rgba(103,232,249,0.3) !important; }' +
                '.sc-bdr-thunder, #edu-scard-box.sc-bdr-thunder { border: 3px solid #a855f7 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 30px rgba(168,85,247,0.9), inset 0 0 20px rgba(168,85,247,0.32) !important; }' +
                '.sc-bdr-legend, #edu-scard-box.sc-bdr-legend { border: 3px solid #fbbf24 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 32px rgba(251,191,36,0.95), inset 0 0 22px rgba(251,191,36,0.35) !important; }' +
                '.sc-bdr-legend-2, #edu-scard-box.sc-bdr-legend-2 { border: 3px solid #fb7185 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 32px rgba(251,113,133,0.95), inset 0 0 22px rgba(251,113,133,0.35) !important; }' +
                '.sc-bdr-legend-3, #edu-scard-box.sc-bdr-legend-3 { border: 3px solid #c084fc !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 32px rgba(192,132,252,0.95), inset 0 0 22px rgba(192,132,252,0.35) !important; }' +
                '.sc-bdr-mythic, #edu-scard-box.sc-bdr-mythic { border: 3px solid #f472b6 !important; box-shadow: 0 25px 55px rgba(0,0,0,0.85), 0 0 36px rgba(236,72,153,0.98), inset 0 0 24px rgba(56,189,248,0.38) !important; }' +
                'html[data-edu-gfx="lite"] .sc-holo-sheen, html[data-edu-gfx="lite"] .sc-avt-aura, html[data-edu-gfx="lite"] #sc-dynamic-foil { display: none !important; -webkit-animation: none !important; animation: none !important; }' +
                'html[data-edu-gfx="lite"] .sc-avt-wrap img { -webkit-animation: none !important; animation: none !important; -webkit-transform: scale(1.14) translateY(3%) !important; transform: scale(1.14) translateY(3%) !important; }' +
                '.sc-mode-btn { position: absolute; top: 12px; right: 52px; z-index: 8; height: 32px; padding: 0 10px; border-radius: 999px; background: rgba(15,23,42,0.8); color: #fde047; border: 1px solid rgba(251,191,36,0.45); font-size: 10px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; }' +
                '.sc-mode-btn:hover { background: #1e293b; color: #fff; }' +
                '.sc-banner-full { height: 242px; position: relative; background-size: cover; background-position: center; overflow: hidden; }' +
                '.sc-full-char-wrap { position: absolute; right: 6px; bottom: 0; width: 64%; height: 96%; z-index: 5; display: flex; align-items: flex-end; justify-content: center; pointer-events: auto; cursor: zoom-in; }' +
                '.sc-full-char-img { max-width: 100%; max-height: 100%; object-fit: contain; object-position: bottom center; display: block; -webkit-filter: drop-shadow(0 12px 18px rgba(0,0,0,0.78)); filter: drop-shadow(0 12px 18px rgba(0,0,0,0.78)); -webkit-animation: scBreathe 3.8s ease-in-out infinite; animation: scBreathe 3.8s ease-in-out infinite; }' +
                '.sc-full-left-col { position: absolute; left: 16px; bottom: 14px; z-index: 6; display: flex; flex-direction: column; align-items: flex-start; max-width: 44%; }' +
                '.sc-full-pet-box { width: 70px; height: 74px; cursor: zoom-in; display: flex; align-items: center; justify-content: center; -webkit-filter: drop-shadow(0 8px 12px rgba(0,0,0,0.7)); filter: drop-shadow(0 8px 12px rgba(0,0,0,0.7)); margin-bottom: 6px; }' +
                '.sc-zoom-full-frame { position: relative; z-index: 2; width: 320px; height: 390px; max-width: 86vw; max-height: 66vh; border-radius: 24px; padding: 10px; background: radial-gradient(circle at 50% 45%, rgba(56,189,248,0.18), #0f172a 72%); border: 2px solid rgba(251,191,36,0.55); display: flex; align-items: flex-end; justify-content: center; box-shadow: 0 25px 60px rgba(0,0,0,0.9); }' +
                '.sc-zoom-full-frame img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; }' +
                'html[data-edu-gfx="lite"] .sc-full-char-img { -webkit-animation: none !important; animation: none !important; -webkit-filter: none !important; filter: none !important; }' +
                '@-webkit-keyframes epTitleShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }' +
                '@keyframes epTitleShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }' +
                '.ep-title-badge { display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px; font-size: 10px; font-weight: 900; letter-spacing: 0.03em; text-transform: uppercase; line-height: 1.3; margin-top: 4px; }' +
                '.ep-title-badge.ep-title-xs { padding: 1px 6px; font-size: 9px; margin-top: 2px; }' +
                '.ep-title-common { background: rgba(51,65,85,0.85); color: #e2e8f0; border: 1px solid #64748b; }' +
                '.ep-title-rare { background: linear-gradient(135deg, rgba(14,116,144,0.9), rgba(37,99,235,0.9)); color: #e0f2fe; border: 1px solid #38bdf8; box-shadow: 0 0 10px rgba(56,189,248,0.4); }' +
                '.ep-title-epic { background: linear-gradient(135deg, rgba(126,34,206,0.92), rgba(219,39,119,0.92)); color: #fdf4ff; border: 1px solid #e879f9; box-shadow: 0 0 12px rgba(232,121,249,0.5); }' +
                '.ep-title-legend { background: linear-gradient(90deg, #b45309, #fbbf24, #fef08a, #f59e0b, #b45309); background-size: 200% 100%; color: #0f172a; border: 1px solid #fde047; box-shadow: 0 0 14px rgba(251,191,36,0.75); -webkit-animation: epTitleShimmer 3.2s linear infinite; animation: epTitleShimmer 3.2s linear infinite; }' +
                'html[data-edu-gfx="lite"] .ep-title-legend { -webkit-animation: none !important; animation: none !important; }' +
                '.sc-trophies-box { margin-top: 12px; padding: 10px 12px; border-radius: 16px; background: rgba(15,23,42,0.75); border: 1px solid rgba(251,191,36,0.28); }' +
                '.sc-trophies-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 7px; }' +
                '.sc-trophies-grid { display: flex; flex-wrap: wrap; }' +
                '.sc-trophy-chip { display: inline-flex; align-items: center; padding: 4px 8px; border-radius: 10px; background: rgba(30,41,59,0.92); border: 1px solid rgba(251,191,36,0.38); font-size: 10px; font-weight: 800; color: #fde68a; margin-right: 5px; margin-bottom: 5px; }' +
                '.sc-trophy-chip.is-pick { cursor: pointer; } .sc-trophy-chip.is-off { opacity: 0.42; border-color: #334155; color: #94a3b8; }';
            document.head.appendChild(st);
        },

        bindTilt3D: function (stageEl) {
            if (!stageEl || stageEl._tiltBound) return;
            stageEl._tiltBound = true;

            var applyTilt = function (clientX, clientY) {
                if (root.EduPet3D && root.EduPet3D.getGraphicsTier && root.EduPet3D.getGraphicsTier() === 'lite') return;
                var rect = stageEl.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                var x = (clientX - rect.left) / rect.width;
                var y = (clientY - rect.top) / rect.height;
                var rotY = ((x - 0.5) * 18).toFixed(2);
                var rotX = ((0.5 - y) * 15).toFixed(2);
                var tf = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
                stageEl.style.webkitTransform = tf;
                stageEl.style.transform = tf;
                var spot = document.getElementById('sc-dynamic-foil');
                if (spot) {
                    var px = Math.round(x * 100);
                    var py = Math.round(y * 100);
                    spot.style.background = 'radial-gradient(circle at ' + px + '% ' + py + '%, rgba(255,255,255,0.25), rgba(251,191,36,0.14) 34%, transparent 66%)';
                }
                var avtLive = document.getElementById('sc-live-avt-img');
                if (avtLive) {
                    var tx = ((x - 0.5) * 6).toFixed(1);
                    var ty = ((y - 0.5) * 6).toFixed(1);
                    avtLive.style.objectPosition = (50 + Number(tx)) + '% ' + (50 + Number(ty)) + '%';
                }
            };

            var resetTilt = function () {
                stageEl.style.webkitTransform = 'rotateX(0deg) rotateY(0deg)';
                stageEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
            };

            stageEl.addEventListener('mousemove', function (e) { applyTilt(e.clientX, e.clientY); });
            stageEl.addEventListener('mouseleave', resetTilt);
            stageEl.addEventListener('touchmove', function (e) {
                if (e.touches && e.touches[0]) applyTilt(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
            stageEl.addEventListener('touchend', resetTilt);
        },

        ensureModal: function () {
            this.injectStyles();
            var ov = document.getElementById('edu-scard-overlay');
            if (!ov) {
                ov = document.createElement('div');
                ov.id = 'edu-scard-overlay';
                ov.onclick = function (e) { if (e.target === ov) StudentCard.close(); };
                ov.innerHTML = '<div id="edu-scard-stage"><div id="edu-scard-box"></div></div>';
                document.body.appendChild(ov);
                this.bindTilt3D(document.getElementById('edu-scard-stage'));
            }
            return ov;
        },

        close: function () {
            var ov = document.getElementById('edu-scard-overlay');
            if (ov) ov.style.display = 'none';
            this.closeZoom();
        },

        closeZoom: function () {
            var zm = document.getElementById('edu-scard-zoom');
            if (zm) zm.style.display = 'none';
        },

        openZoomPet3D: function (petId, stage, title, desc) {
            this.injectStyles();
            var zm = document.getElementById('edu-scard-zoom');
            if (!zm) {
                zm = document.createElement('div');
                zm.id = 'edu-scard-zoom';
                zm.onclick = function (e) { if (e.target === zm) StudentCard.closeZoom(); };
                document.body.appendChild(zm);
            }
            var pet3dHtml = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(petId, stage, { size: 220, pedestal: true })
                : '';
            zm.innerHTML =
                '<div onclick="event.stopPropagation()" style="display:flex;align-items:center;justify-content:center;padding:10px;">' + pet3dHtml + '</div>' +
                '<div class="sc-zoom-title">' + esc(title || '') + '</div>' +
                (desc ? '<div class="sc-zoom-sub">' + esc(desc) + '</div>' : '') +
                '<button type="button" class="sc-zoom-close" onclick="StudentCard.closeZoom()">Đóng mô hình 3D ✕</button>';
            zm.style.display = 'flex';
        },

        openZoomFull: function (imgUrl, title, desc) {
            if (!imgUrl) return;
            this.injectStyles();
            var zm = document.getElementById('edu-scard-zoom');
            if (!zm) {
                zm = document.createElement('div');
                zm.id = 'edu-scard-zoom';
                zm.onclick = function (e) { if (e.target === zm) StudentCard.closeZoom(); };
                document.body.appendChild(zm);
            }
            zm.innerHTML =
                '<div class="sc-zoom-full-frame" onclick="event.stopPropagation()">' +
                    '<img src="' + esc(imgUrl) + '" alt="' + esc(title || '') + '">' +
                '</div>' +
                '<div class="sc-zoom-title">' + esc(title || '') + '</div>' +
                (desc ? '<div class="sc-zoom-sub">' + esc(desc) + '</div>' : '') +
                '<button type="button" class="sc-zoom-close" onclick="StudentCard.closeZoom()">Đóng phóng to ✕</button>';
            zm.style.display = 'flex';
        },

        openZoom: function (imgUrl, title, desc, borderCls, isPet, showAura) {
            if (!imgUrl) return;
            this.injectStyles();
            var zm = document.getElementById('edu-scard-zoom');
            if (!zm) {
                zm = document.createElement('div');
                zm.id = 'edu-scard-zoom';
                zm.onclick = function (e) { if (e.target === zm) StudentCard.closeZoom(); };
                document.body.appendChild(zm);
            }
            var auraHtml = showAura ? '<div class="sc-zoom-aura" style="' + (isPet ? 'border-radius:32px;' : '') + '"></div>' : '';
            zm.innerHTML =
                '<div class="sc-zoom-shell" onclick="event.stopPropagation()">' +
                    auraHtml +
                    '<div class="sc-zoom-frame ' + (isPet ? 'is-pet ' : '') + esc(borderCls || 'sc-bdr-legend') + '">' +
                        '<img src="' + esc(imgUrl) + '" alt="' + esc(title || '') + '">' +
                    '</div>' +
                '</div>' +
                '<div class="sc-zoom-title">' + esc(title || '') + '</div>' +
                (desc ? '<div class="sc-zoom-sub">' + esc(desc) + '</div>' : '') +
                '<button type="button" class="sc-zoom-close" onclick="StudentCard.closeZoom()">Đóng phóng to ✕</button>';
            zm.style.display = 'flex';
        },

        resolveAvatar: function (frameId) {
            var fid = frameId || 'frame-default';
            if (typeof fid === 'string' && (fid.indexOf('http://') === 0 || fid.indexOf('https://') === 0 || fid.indexOf('data:image/') === 0)) {
                return { id: fid, name: 'Avatar Độc Bản', desc: 'Chế tác từ Xưởng Triệu Hồi Vô Tận', icon: fid, rarity: 'epic' };
            }
            if (root.EDU_MALL && typeof root.EDU_MALL.getAvatar === 'function') {
                var a = root.EDU_MALL.getAvatar(fid);
                if (a && a.icon) return a;
            }
            var fbIcon = AVT_FALLBACK[fid] || AVT_FALLBACK['frame-default'];
            var fbFull = fbIcon.indexOf('.png') !== -1 ? fbIcon.replace(/\.png$/, '_full.png') : '';
            return { id: fid, name: 'Học viên', icon: fbIcon, fullImg: fbFull, rarity: 'common' };
        },

        resolvePet: function (mascotId, totalCorrect, overrideStage) {
            var mid = mascotId || 'owl';
            var tc = Number(totalCorrect) || 0;
            var ovSt = Number(overrideStage) || 0;
            var stage = (ovSt >= 1 && ovSt <= 3) ? ovSt : (tc >= 500 ? 3 : (tc >= 200 ? 2 : 1));
            var pet = (root.EDU_MALL && typeof root.EDU_MALL.getPet === 'function')
                ? root.EDU_MALL.getPet(mid)
                : (PET_FALLBACK[mid] || PET_FALLBACK['owl']);
            var pname = (pet.stageNames && pet.stageNames[stage - 1]) ? pet.stageNames[stage - 1] : (pet.name || 'Linh Thú');
            var stImg = (pet.stageImgs && pet.stageImgs[stage - 1]) ? pet.stageImgs[stage - 1] : (pet.img || '');
            return { id: mid, img: stImg, emoji: pet.emoji || '🐾', name: pname, stage: stage, isOverridden: (ovSt >= 1 && ovSt <= 3) };
        },

        resolveBanner: function (bannerId) {
            var bid = bannerId || 'banner-default';
            if (root.EDU_MALL && typeof root.EDU_MALL.getBanner === 'function') {
                var b = root.EDU_MALL.getBanner(bid);
                if (b) return b;
            }
            return BANNER_FALLBACK[bid] || BANNER_FALLBACK['banner-default'];
        },

        getBorderClass: function (borderId) {
            var b = String(borderId || 'frame-default').replace(/^frame-/, '');
            return 'sc-bdr-' + b;
        },
        TROPHY_DEFS: [
            { id: 'trophy_laurel', icon: '🌿', name: 'Thủ Khoa Nguyệt Quế', check: function (u) { return (Number(u.laurels) || 0) >= 1; } },
            { id: 'trophy_scholar', icon: '👑', name: 'Đại Học Bá 500+', check: function (u) { return (Number(u.totalCorrect) || 0) >= 500; } },
            { id: 'trophy_pets', icon: '🐾', name: 'Bậc Thầy Linh Thú', check: function (u) { return Array.isArray(u.unlockedMascots) && u.unlockedMascots.length >= 5; } },
            { id: 'trophy_fashion', icon: '✨', name: 'Tín Đồ Thời Trang', check: function (u) { return Array.isArray(u.unlockedFrames) && u.unlockedFrames.length >= 6; } },
            { id: 'trophy_popular', icon: '💖', name: 'Ngôi Sao Cộng Đồng', check: function (u) { return (Number(u.likes) || 0) >= 10; } },
            { id: 'trophy_arcade', icon: '🏆', name: 'Quán Quân Arcade', check: function (u) { return (Number(u.arcadeWeeklyWins) || 0) >= 1; } }
        ],

        _editingTrophies: false,

        getUnlockedTrophies: function (u) {
            var res = [];
            for (var i = 0; i < this.TROPHY_DEFS.length; i++) {
                if (this.TROPHY_DEFS[i].check(u || {})) res.push(this.TROPHY_DEFS[i]);
            }
            return res;
        },

        toggleEditTrophies: function () {
            this._editingTrophies = !this._editingTrophies;
            if (this._lastRenderArgs) {
                this.renderData(this._lastRenderArgs.uid, this._lastRenderArgs.data, this._lastRenderArgs.opts);
            }
        },

        togglePinTrophy: function (trophyId) {
            if (!this._lastRenderArgs) return;
            var u = this._lastRenderArgs.data || {};
            var uid = this._lastRenderArgs.uid;
            if (!uid || uid !== getMyUid()) return;
            var pinned = Array.isArray(u.pinnedTrophies) ? u.pinnedTrophies.slice() : [];
            var idx = pinned.indexOf(trophyId);
            if (idx !== -1) {
                pinned.splice(idx, 1);
            } else {
                if (pinned.length >= 4) pinned.shift();
                pinned.push(trophyId);
            }
            u.pinnedTrophies = pinned;
            var db = getDB();
            if (db) db.ref('users/' + uid + '/pinnedTrophies').set(pinned).catch(function () {});
            this.renderData(uid, u, this._lastRenderArgs.opts);
        },

        sendLike: function (targetUid) {
            var db = getDB();
            if (!db || !targetUid) return;
            var myUid = getMyUid();
            if (myUid && myUid === targetUid) return;
            var today = new Date().toISOString().slice(0, 10);
            var lsKey = 'eduLike_' + targetUid + '_' + today;
            try { if (localStorage.getItem(lsKey) === '1') return; } catch (e) {}

            db.ref('users/' + targetUid + '/likes').transaction(function (cur) {
                return (Number(cur) || 0) + 1;
            }, function (err, committed, snap) {
                if (!err && committed) {
                    try { localStorage.setItem(lsKey, '1'); } catch (e) {}
                    var cntEl = document.getElementById('sc-like-cnt');
                    if (cntEl && snap) cntEl.innerText = snap.val() || 1;
                    var btn = document.getElementById('sc-like-btn');
                    if (btn) { btn.style.background = '#e11d48'; btn.style.color = '#fff'; }
                }
            });
        },

        triggerPreviewBuy: function () {
            if (typeof this._previewBuyFn === 'function') {
                var fn = this._previewBuyFn;
                this.close();
                fn();
            }
        },

        triggerPreviewReset: function () {
            if (typeof this._previewResetFn === 'function') this._previewResetFn();
            this.close();
        },

        renderData: function (uid, u, previewOpts) {
            var box = document.getElementById('edu-scard-box');
            if (!box) return;
            var data = u || {};
            var opts = previewOpts || {};
            this._lastRenderArgs = { uid: uid, data: data, opts: opts };
            var avt = this.resolveAvatar(data.frame || 'frame-default');
            var borderId = data.borderFrame || data.frame || 'frame-default';
            var banner = this.resolveBanner(data.banner || 'banner-default');
            var tc = Number(data.totalCorrect) || 0;
            var pet = this.resolvePet(data.mascot || 'owl', tc, data.previewPetStage || data.displayStageOverride);
            var rankName = tc >= 500 ? '👑 Cao Thủ' : (tc >= 300 ? '💎 Kim Cương' : (tc >= 180 ? '💠 Bạch Kim' : (tc >= 100 ? '🥇 Vàng' : (tc >= 40 ? '🥈 Bạc' : '🥉 Đồng'))));
            var auraCls = (data.nameAura && data.nameAura !== 'default') ? ('aura-' + data.nameAura) : '';
            var likes = Number(data.likes) || 0;
            var laurels = Number(data.laurels) || 0;
            var coins = Number(data.coins) || 0;
            var setBonus = (root.EDU_MALL && typeof root.EDU_MALL.getCollectionBonus === 'function')
                ? root.EDU_MALL.getCollectionBonus(data)
                : { activeSets: [] };

            var resolvedAvtTier = (root.EduPet3D && typeof root.EduPet3D.resolveAvatarTier === 'function')
                ? root.EduPet3D.resolveAvatarTier(avt.rarity, borderId)
                : (avt.rarity || 'common');
            var isLegendaryTier = (resolvedAvtTier === 'legendary');
            var isHighTier = (resolvedAvtTier === 'epic' || resolvedAvtTier === 'legendary');
            var safeUid = esc(uid || '').replace(/'/g, "\\'");
            var bannerImgHtml = banner.img
                ? '<img class="sc-banner-img" src="' + banner.img + '" alt="" onerror="this.style.display=\'none\';">'
                : '';

            var badges = '<span class="sc-badge" style="color:#fcd34d;border-color:rgba(251,191,36,0.4);">' + rankName + '</span>';
            badges += '<span class="sc-badge" style="color:#38bdf8;border-color:rgba(56,189,248,0.4);">👑 ' + esc(avt.name) + '</span>';
            if (laurels > 0) badges += '<span class="sc-badge" style="color:#6ee7b7;border-color:rgba(16,185,129,0.45);">🌿 ' + laurels + ' Nguyệt Quế</span>';
            if (data.activeTitle) badges += '<span class="sc-badge" style="color:#c4b5fd;border-color:rgba(167,139,250,0.45);">✦ ' + esc(data.activeTitle) + '</span>';
            if (setBonus.activeSets && setBonus.activeSets.length > 0) badges += '<span class="sc-badge" style="color:#f9a8d4;border-color:rgba(244,114,182,0.5);">🧩 Bộ Sưu Tập (+5% 💰)</span>';

            var previewActionsHtml = '';
            if (opts.isPreview) {
                previewActionsHtml =
                    '<div class="sc-actions">' +
                        '<button type="button" class="sc-btn-reset" onclick="StudentCard.triggerPreviewReset()">↺ Về đồ đang dùng</button>' +
                        (opts.canBuy ? '<button type="button" class="sc-btn-buy" onclick="StudentCard.triggerPreviewBuy()">🛒 ' + esc(opts.buyLabel || 'Mua ngay') + '</button>' : '') +
                    '</div>';
            }

            var hasFullImg = Boolean(avt.fullImg);
            var useFullBody = hasFullImg && (this.getAvatarMode() === 'full');
            var bdrCls = this.getBorderClass(borderId);
            var cardBorderId = (borderId && borderId !== 'frame-default') ? borderId : (avt.defaultFrame || borderId);
            box.className = useFullBody ? this.getBorderClass(cardBorderId) : '';

            var modeToggleBtn = hasFullImg
                ? '<button type="button" class="sc-mode-btn" onclick="StudentCard.toggleAvatarMode()" title="Đổi kiểu hiển thị Avatar Toàn thân / Khung tròn">' + (useFullBody ? '👤 Khung tròn' : '🧍 Toàn thân') + '</button>'
                : '';

            var petClickJs = 'event.stopPropagation(); if(window.EduPet3D){ StudentCard.openZoomPet3D(\'' + esc(pet.id).replace(/'/g, "\\'") + '\', ' + pet.stage + ', \'' + esc(pet.name).replace(/'/g, "\\'") + '\', \'Linh thú đồng hành • Tiến hóa Cấp ' + pet.stage + '\'); } else { StudentCard.openZoom(\'' + esc(pet.img || '').replace(/'/g, "\\'") + '\', \'' + esc(pet.name).replace(/'/g, "\\'") + '\', \'Linh thú đồng hành • Cấp ' + pet.stage + '\', \'sc-bdr-elite\', true, ' + (pet.stage >= 3 ? 'true' : 'false') + '); }';
            var petRenderHtml = (root.EduPet3D && typeof root.EduPet3D.renderFramelessHTML === 'function')
                ? root.EduPet3D.renderFramelessHTML(pet.id, pet.stage, { size: useFullBody ? 66 : 58, pedestal: false, allowGlb: false })
                : (pet.img ? '<img src="' + pet.img + '" alt="" style="width:42px;height:42px;border-radius:12px;">' : pet.emoji);

            var headerAndTopHtml = '';
            if (useFullBody) {
                headerAndTopHtml =
                    '<div class="sc-banner-full" style="background:' + (banner.bg || 'linear-gradient(135deg,#1e3a8a,#3b82f6)') + ';">' +
                        bannerImgHtml +
                        '<div class="sc-banner-grad"></div>' +
                        (opts.isPreview ? '<span class="sc-preview-pill">👁️ Đang mặc thử' + (opts.itemLabel ? (' • ' + esc(opts.itemLabel)) : '') + '</span>' : '') +
                        modeToggleBtn +
                        '<button type="button" class="sc-close" onclick="StudentCard.close()">✕</button>' +
                        '<div class="sc-full-left-col">' +
                            '<div class="sc-full-pet-box" title="Bấm để xem Mô hình Linh thú 3D: ' + esc(pet.name) + '" onclick="' + petClickJs + '">' + petRenderHtml + '</div>' +
                            '<button type="button" id="sc-like-btn" class="sc-like-btn" onclick="StudentCard.sendLike(\'' + safeUid + '\')">❤️ Thả tim (<span id="sc-like-cnt">' + likes + '</span>)</button>' +
                        '</div>' +
                        '<div class="sc-full-char-wrap" title="Bấm để phóng to Toàn thân" onclick="StudentCard.openZoomFull(\'' + esc(avt.fullImg).replace(/'/g, "\\'") + '\', \'' + esc(avt.name).replace(/'/g, "\\'") + '\', \'' + esc(avt.desc || '').replace(/'/g, "\\'") + '\')">' +
                            '<img id="sc-live-avt-img" class="sc-full-char-img" src="' + esc(avt.fullImg) + '" alt="' + esc(avt.name) + '" onerror="this.onerror=null;this.src=\'' + esc(avt.icon) + '\';">' +
                        '</div>' +
                    '</div>' +
                    '<div class="sc-body" style="padding-top:12px;">';
            } else {
                headerAndTopHtml =
                    '<div class="sc-banner" style="background:' + (banner.bg || 'linear-gradient(135deg,#1e3a8a,#3b82f6)') + ';">' +
                        bannerImgHtml +
                        '<div class="sc-banner-grad"></div>' +
                        (opts.isPreview ? '<span class="sc-preview-pill">👁️ Đang mặc thử' + (opts.itemLabel ? (' • ' + esc(opts.itemLabel)) : '') + '</span>' : '') +
                        modeToggleBtn +
                        '<button type="button" class="sc-close" onclick="StudentCard.close()">✕</button>' +
                    '</div>' +
                    '<div class="sc-body">' +
                        '<div class="sc-top-row">' +
                            '<div class="sc-avt-shell ep3d-crest-host">' +
                                (isLegendaryTier ? '<div class="sc-avt-aura"></div>' : '') +
                                ((root.EduPet3D && typeof root.EduPet3D.renderAvatarCrestSVG === 'function')
                                    ? root.EduPet3D.renderAvatarCrestSVG(avt.rarity || 'common', borderId, true)
                                    : '') +
                                '<div class="sc-avt-wrap ' + bdrCls + '" title="Bấm để phóng to Avatar" onclick="StudentCard.openZoom(\'' + esc(avt.icon).replace(/'/g, "\\'") + '\', \'' + esc(avt.name).replace(/'/g, "\\'") + '\', \'' + esc(avt.desc || '').replace(/'/g, "\\'") + '\', \'' + bdrCls + '\', false, ' + (isHighTier ? 'true' : 'false') + ')">' +
                                    '<img id="sc-live-avt-img" class="ep3d-avt-live-' + resolvedAvtTier + '" src="' + avt.icon + '" alt="Avatar" onerror="this.style.display=\'none\';">' + (resolvedAvtTier !== 'common' ? '<div class="ep3d-avt-gloss"></div>' : '') +
                                '</div>' +
                                '<div class="sc-pet-mini" title="Bấm để xem Mô hình Linh thú 3D: ' + esc(pet.name) + '" onclick="' + petClickJs + '">' + petRenderHtml + '</div>' +
                            '</div>' +
                            '<button type="button" id="sc-like-btn" class="sc-like-btn" onclick="StudentCard.sendLike(\'' + safeUid + '\')">❤️ Thả tim (<span id="sc-like-cnt">' + likes + '</span>)</button>' +
                        '</div>';
            }
            var unlockedTrophies = this.getUnlockedTrophies(data);
            var isMyCard = Boolean(uid && uid === getMyUid() && !opts.isPreview);
            var pinnedIds = Array.isArray(data.pinnedTrophies) ? data.pinnedTrophies : [];
            var shownTrophies = [];
            if (this._editingTrophies && isMyCard) {
                shownTrophies = unlockedTrophies;
            } else {
                for (var ti = 0; ti < unlockedTrophies.length; ti++) {
                    if (pinnedIds.length === 0 || pinnedIds.indexOf(unlockedTrophies[ti].id) !== -1) {
                        shownTrophies.push(unlockedTrophies[ti]);
                    }
                }
                shownTrophies = shownTrophies.slice(0, 4);
            }
            var trophyBoxHtml = '';
            if (unlockedTrophies.length > 0) {
                var tChips = shownTrophies.map(function (tr) {
                    if (StudentCard._editingTrophies && isMyCard) {
                        var isOn = pinnedIds.length === 0 || pinnedIds.indexOf(tr.id) !== -1;
                        return '<span class="sc-trophy-chip is-pick ' + (isOn ? '' : 'is-off') + '" onclick="StudentCard.togglePinTrophy(\'' + tr.id + '\')">' + tr.icon + ' ' + esc(tr.name) + (isOn ? ' ✓' : '') + '</span>';
                    }
                    return '<span class="sc-trophy-chip">' + tr.icon + ' ' + esc(tr.name) + '</span>';
                }).join('');
                trophyBoxHtml =
                    '<div class="sc-trophies-box">' +
                        '<div class="sc-trophies-head">' +
                            '<span style="font-size:10px;font-weight:900;text-transform:uppercase;color:#fbbf24;">🏆 Tủ Cúp Thành Tựu (' + unlockedTrophies.length + '/6)</span>' +
                            (isMyCard ? '<button type="button" onclick="StudentCard.toggleEditTrophies()" style="background:rgba(251,191,36,0.16);color:#fde047;border:1px solid rgba(251,191,36,0.4);border-radius:8px;padding:2px 8px;font-size:9px;font-weight:900;cursor:pointer;">' + (this._editingTrophies ? '✓ Xong' : '⚙️ Ghim Cúp') + '</button>' : '') +
                        '</div>' +
                        '<div class="sc-trophies-grid">' + tChips + '</div>' +
                    '</div>';
            }

            box.innerHTML =
                (isHighTier ? '<div class="sc-holo-sheen"></div>' : '') + (isLegendaryTier ? '<div style="position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;z-index:2;background:radial-gradient(circle at 25% 18%, rgba(251,191,36,0.22), transparent 55%);"></div>' : '') + '<div id="sc-dynamic-foil" style="position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;z-index:7;"></div>' +
                headerAndTopHtml +
                    '<h3 class="sc-name ' + auraCls + '">' + esc(data.name || 'Học sinh') + '</h3>' +
                    ((data.equippedTitle && root.EDU_MALL && typeof root.EDU_MALL.renderTitleBadge === 'function')
                        ? ('<div style="margin-top:2px;">' + root.EDU_MALL.renderTitleBadge(data.equippedTitle, 'sm') + '</div>')
                        : '') +
                    '<p class="sc-meta">Lớp ' + esc(data.class || data.className || '---') +' • 🐾 <b style="color:#38bdf8;">' + esc(pet.name) + '</b> (Cấp ' + pet.stage + (pet.isOverridden ? ' • Xem thử' : '') + ')</p>' +
                    '<div class="sc-badges">' + badges + '</div>' +
                    trophyBoxHtml +
                    '<div class="sc-stats">' +
                        '<div class="sc-stat"><div class="sc-stat-val" style="color:#38bdf8;">' + tc + '</div><div class="sc-stat-lbl">Câu Đúng</div></div>' +
                        '<div class="sc-stat"><div class="sc-stat-val" style="color:#fbbf24;">' + coins + '</div><div class="sc-stat-lbl">Vàng 💰</div></div>' +
                        '<div class="sc-stat"><div class="sc-stat-val" style="color:#34d399;">' + laurels + '</div><div class="sc-stat-lbl">Nguyệt Quế</div></div>' +
                    '</div>' +
                    previewActionsHtml +
                    '<p class="sc-hint-3d">🔍 Bấm vào Avatar hoặc Linh thú để phóng to • Di chuột để xoay 3D</p>' +
                '</div>';
        },

        open: function (uid, fallbackObj) {
            this._previewBuyFn = null;
            this._previewResetFn = null;
            var ov = this.ensureModal();
            ov.style.display = 'flex';
            this.renderData(uid, fallbackObj || { name: 'Đang tải hồ sơ...' }, { isPreview: false });

            var db = getDB();
            if (!db || !uid) return;
            var self = this;
            db.ref('users/' + uid).once('value').then(function (snap) {
                if (snap.exists()) {
                    self.renderData(uid, snap.val(), { isPreview: false });
                }
            }).catch(function () {});
        },

        openPreview: function (uid, mergedData, opts) {
            var o = opts || {};
            this._previewBuyFn = o.onBuy || null;
            this._previewResetFn = o.onReset || null;
            var ov = this.ensureModal();
            ov.style.display = 'flex';
            this.renderData(uid, mergedData, {
                isPreview: true,
                itemLabel: o.itemLabel || '',
                canBuy: typeof o.onBuy === 'function',
                buyLabel: o.buyLabel || 'Mua ngay'
            });
        }
    };

    root.StudentCard = StudentCard;
})(typeof window !== 'undefined' ? window : this);
