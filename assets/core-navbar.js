// ============================================================================
// EDUMASTER 2026 - THANH ĐIỀU HƯỚNG OBSIDIAN DÙNG CHUNG (iOS 12 SAFE)
// Cách dùng: <script src="assets/core-navbar.js" data-active="roadmap"></script>
// data-active: "roadmap" | "snote" | "arena" | "exam"
// ============================================================================

(function() {
    if (window.EduNavbar) return;

    var scriptTag = document.currentScript;
    var activePage = scriptTag ? (scriptTag.getAttribute('data-active') || '') : '';

    var EduNavbar = {
        activePage: activePage,

        injectStyles: function() {
            if (document.getElementById('edu-navbar-style')) return;
            var style = document.createElement('style');
            style.id = 'edu-navbar-style';
            style.innerHTML =
                '#edu-global-nav { position: sticky; top: 0; z-index: 45; width: 100%; background: #020617; border-bottom: 1px solid rgba(148,163,184,0.18); color: #f8fafc; font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif; }' +
                '#edu-global-nav * { box-sizing: border-box; }' +
                '.edu-nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 12px; height: 54px; display: flex; align-items: center; justify-content: space-between; }' +
                '.edu-nav-brand { display: flex; align-items: center; text-decoration: none; color: #ffffff; flex-shrink: 0; }' +
                '.edu-nav-logo { width: 32px; height: 32px; border-radius: 10px; background: linear-gradient(135deg, #10b981, #2563eb); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 15px; margin-right: 8px; flex-shrink: 0; }' +
                '.edu-nav-title { font-weight: 900; font-size: 13px; letter-spacing: 0.05em; text-transform: uppercase; line-height: 1.1; }' +
                '.edu-nav-sub { font-size: 10px; color: #94a3b8; font-weight: 600; display: block; }' +
                '.edu-nav-links { display: flex; align-items: center; overflow-x: auto; -webkit-overflow-scrolling: touch; padding: 2px 4px; }' +
                '.edu-nav-links::-webkit-scrollbar { display: none; }' +
                '.edu-nav-item { display: inline-flex; align-items: center; text-decoration: none; color: #cbd5e1; font-size: 12px; font-weight: 700; padding: 6px 11px; border-radius: 10px; margin: 0 2px; border: 1px solid transparent; white-space: nowrap; transition: background-color 0.2s, color 0.2s, border-color 0.2s; }' +
                '.edu-nav-item:hover { background: rgba(30,41,59,0.9); color: #ffffff; }' +
                '.edu-nav-item.active-roadmap { background: rgba(244,63,94,0.15); border-color: rgba(244,63,94,0.45); color: #fda4af; }' +
                '.edu-nav-item.active-snote { background: rgba(99,102,241,0.18); border-color: rgba(99,102,241,0.5); color: #a5b4fc; }' +
                '.edu-nav-item.active-arena { background: rgba(16,185,129,0.16); border-color: rgba(16,185,129,0.45); color: #6ee7b7; }' +
                '.edu-nav-item.active-exam { background: rgba(245,158,11,0.16); border-color: rgba(245,158,11,0.45); color: #fcd34d; }' +
                '.edu-nav-badge { display: none; margin-left: 5px; padding: 1px 6px; border-radius: 999px; font-size: 10px; font-weight: 900; background: #e11d48; color: #ffffff; }' +
                '.edu-nav-right { display: flex; align-items: center; flex-shrink: 0; }' +
                '.edu-nav-user { display: flex; align-items: center; background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 4px 9px; margin-right: 6px; font-size: 11px; font-weight: 700; color: #e2e8f0; max-width: 165px; }' +
                '.edu-nav-user span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }' +
                '.edu-nav-icon-btn { width: 32px; height: 32px; border-radius: 10px; background: #0f172a; border: 1px solid #334155; color: #cbd5e1; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-size: 13px; margin-left: 4px; text-decoration: none; }' +
                '.edu-nav-icon-btn:hover { background: #1e293b; color: #ffffff; }' +
                '.edu-nav-icon-btn.eye-on { background: #f59e0b; border-color: #fbbf24; color: #0f172a; }' +
                '@media (max-width: 767px) { .edu-nav-title-wrap, .edu-nav-user { display: none !important; } .edu-nav-item { padding: 6px 8px; font-size: 11px; } }';
            document.head.appendChild(style);
        },

        getUserInfo: function() {
            if (window.EduCore && typeof window.EduCore.getUser === 'function') {
                return window.EduCore.getUser();
            }
            var u = {};
            try { u = JSON.parse(localStorage.getItem('eduMasterLastUser') || '{}'); } catch (e) {}
            return { uid: u.uid || '', name: u.name || 'Học sinh', className: u.class || '' };
        },

        toggleEyeCare: function() {
            var on = document.body.classList.toggle('eye-care-mode');
            try { localStorage.setItem('snote_eye_care', on ? '1' : '0'); } catch (e) {}
            var btn = document.getElementById('edu-nav-eye-btn');
            if (btn) {
                if (on) btn.classList.add('eye-on');
                else btn.classList.remove('eye-on');
            }
        },

        syncBadges: function(user) {
            if (!user || !user.uid || !window.EduCore) return;
            var db = window.EduCore.getDB();
            if (!db) return;

            // 1. Đếm bài phụ đạo GV giao -> hiện trên tab Arena
            db.ref('remedial_tasks/' + user.uid).once('value').then(function(snap) {
                var val = snap.val() || {};
                var cnt = 0;
                Object.keys(val).forEach(function(k) {
                    var t = val[k];
                    if (t && t.status !== 'done' && t.status !== 'completed') cnt++;
                });
                var el = document.getElementById('edu-badge-arena');
                if (el && cnt > 0) { el.innerText = cnt; el.style.display = 'inline-block'; }
            }).catch(function() {});

            // 2. Đếm câu sai SRS đến hạn -> hiện trên tab PvP
            db.ref('users/' + user.uid + '/mistakes').once('value').then(function(snap) {
                var val = snap.val();
                var arr = Array.isArray(val) ? val : (val ? Object.values(val) : []);
                var nowMs = Date.now();
                var due = 0;
                for (var i = 0; i < arr.length; i++) {
                    if (arr[i] && arr[i].q && (!arr[i].nextReviewAt || Number(arr[i].nextReviewAt) <= nowMs)) due++;
                }
                var el = document.getElementById('edu-badge-exam');
                if (el && due > 0) { el.innerText = due > 99 ? '99+' : due; el.style.display = 'inline-block'; }
            }).catch(function() {});
        },

        render: function() {
            if (document.getElementById('edu-global-nav')) return;
            this.injectStyles();

            var user = this.getUserInfo();
            var cur = this.activePage;
            var eyeOn = false;
            try { eyeOn = (localStorage.getItem('snote_eye_care') === '1'); } catch (e) {}
            if (eyeOn) document.body.classList.add('eye-care-mode');

            var nav = document.createElement('nav');
            nav.id = 'edu-global-nav';
            nav.innerHTML =
                '<div class="edu-nav-inner">' +
                    '<a href="index.html" class="edu-nav-brand" title="Về trang chủ EduMaster">' +
                        '<div class="edu-nav-logo">⚡</div>' +
                        '<div class="edu-nav-title-wrap">' +
                            '<span class="edu-nav-title">EduMaster</span>' +
                            '<span class="edu-nav-sub">Hệ sinh thái 2026</span>' +
                        '</div>' +
                    '</a>' +
                    '<div class="edu-nav-links">' +
                        '<a href="roadmap.html" class="edu-nav-item ' + (cur === 'roadmap' ? 'active-roadmap' : '') + '">🧭 Lộ trình</a>' +
                        '<a href="snote.html" class="edu-nav-item ' + (cur === 'snote' ? 'active-snote' : '') + '">📚 S-Note AI</a>' +
                        '<a href="arena.html" class="edu-nav-item ' + (cur === 'arena' ? 'active-arena' : '') + '">🏛️ Live Arena<span id="edu-badge-arena" class="edu-nav-badge">0</span></a>' +
                        '<a href="exam.html" class="edu-nav-item ' + (cur === 'exam' ? 'active-exam' : '') + '">🎮 PvP & SRS<span id="edu-badge-exam" class="edu-nav-badge">0</span></a>' +
                    '</div>' +
                    '<div class="edu-nav-right">' +
                        '<div class="edu-nav-user" title="' + (user.name || '') + '"><span>👤 ' + (user.name || 'Học sinh') + (user.className ? (' • ' + user.className) : '') + '</span></div>' +
                        '<button type="button" id="edu-nav-eye-btn" onclick="EduNavbar.toggleEyeCare()" class="edu-nav-icon-btn ' + (eyeOn ? 'eye-on' : '') + '" title="Bật/Tắt chế độ bảo vệ mắt">👁️</button>' +
                        '<a href="index.html" class="edu-nav-icon-btn" title="Trang chủ / Đổi tài khoản">🏠</a>' +
                    '</div>' +
                '</div>';

            document.body.insertBefore(nav, document.body.firstChild);
           if (cur === 'snote' || cur === 'exam') {
               nav.style.position = 'fixed';
               nav.style.top = '0';
               nav.style.left = '0';
               nav.style.right = '0';
               nav.style.zIndex = '60';
               document.body.style.paddingTop = (cur === 'exam') ? '130px' : '54px';
            }

            if (window.EduCore) {
                window.EduCore.watchBroadcast();
                window.EduCore.watchGradingNotif();
            }
            this.syncBadges(user);
        },

        hide: function() {
            var nav = document.getElementById('edu-global-nav');
            if (nav) nav.style.display = 'none';
        },

        show: function() {
            var nav = document.getElementById('edu-global-nav');
            if (nav) nav.style.display = 'block';
        }
    };

    window.EduNavbar = EduNavbar;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() { EduNavbar.render(); });
    } else {
        EduNavbar.render();
    }
})();