// ============================================================================
// EDUMASTER 2026 - THANH ĐIỀU HƯỚNG OBSIDIAN DÙNG CHUNG + THẺ CĂN CƯỚC 3D (iOS 12 SAFE)
// Cách dùng: <script src="assets/core-navbar.js" data-active="roadmap"></script>
// data-active: "roadmap" | "snote" | "arena" | "exam" | "mall"
// ============================================================================

(function() {
    if (window.EduNavbar) return;

    var scriptTag = document.currentScript;
    var activePage = scriptTag ? (scriptTag.getAttribute('data-active') || '') : '';

    var AVATAR_FALLBACK_MAP = {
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

    var PET_FALLBACK_MAP = {
        'owl': { img: 'assets/mall/pets/pet_owl.jpg', emoji: '🦉', name: 'Cú Đêm Học Giả' },
        'cat': { img: 'assets/mall/pets/pet_wolf.jpg', emoji: '🐺', name: 'Sói Bạc Lãnh Huyết' },
        'fox': { img: 'assets/mall/pets/pet_falcon.jpg', emoji: '⚡', name: 'Lôi Ưng Tốc Độ' },
        'robot': { img: 'assets/mall/pets/pet_cyber.jpg', emoji: '🤖', name: 'Chiến Giáp Cyber AI' },
        'dragon': { img: 'assets/mall/pets/pet_dragon.jpg', emoji: '🐉', name: 'Hỏa Long Chiến Thần' },
        'unicorn': { img: 'assets/mall/pets/pet_phoenix.jpg', emoji: '🔥', name: 'Phượng Hoàng Bất Tử' }
    };

    var EduNavbar = {
        activePage: activePage,
        _cachedUserData: null,
        _cloudCatalog: null,

        ensureMallCatalog: function(cb) {
            if (window.EDU_MALL && typeof window.EDU_MALL.getAvatar === 'function') {
                if (this._cloudCatalog && typeof window.EDU_MALL.mergeDynamicCatalog === 'function') {
                    window.EDU_MALL.mergeDynamicCatalog(this._cloudCatalog);
                }
                if (typeof cb === 'function') cb();
                return;
            }
            var existing = document.getElementById('edu-mall-catalog-script');
            if (existing) {
                if (typeof cb === 'function') existing.addEventListener('load', cb);
                return;
            }
            var self = this;
            var s = document.createElement('script');
            s.id = 'edu-mall-catalog-script';
            s.src = 'assets/mall-catalog.js?v=10.6';
            s.onload = function() {
                if (self._cloudCatalog && window.EDU_MALL && typeof window.EDU_MALL.mergeDynamicCatalog === 'function') {
                    window.EDU_MALL.mergeDynamicCatalog(self._cloudCatalog);
                }
                if (typeof cb === 'function') cb();
            };
            document.head.appendChild(s);
        },

        ensureStudentCard: function(cb) {
            if (window.StudentCard && typeof window.StudentCard.open === 'function') {
                if (typeof cb === 'function') cb();
                return;
            }
            var existing = document.getElementById('edu-student-card-script');
            if (existing) {
                if (typeof cb === 'function') {
                    existing.addEventListener('load', cb);
                }
                return;
            }
            var s = document.createElement('script');
            s.id = 'edu-student-card-script';
            s.src = 'assets/student-card.js?v=10.6';
            if (typeof cb === 'function') s.onload = cb;
            document.head.appendChild(s);
        },

        ensureRoamingPet: function(petId, totalCorrect) {
            var mountNow = function() {
                if (window.EduPet3D && typeof window.EduPet3D.mountRoamingCompanion === 'function') {
                    window.EduPet3D.mountRoamingCompanion(petId || 'owl', Number(totalCorrect) || 0);
                }
            };
            if (window.EduPet3D) {
                mountNow();
                return;
            }
            var existing = document.getElementById('edu-roaming-pet-script');
            if (existing) {
                existing.addEventListener('load', mountNow);
                return;
            }
            var s = document.createElement('script');
            s.id = 'edu-roaming-pet-script';
            s.src = 'assets/roaming-pet.js?v=10.6';
            s.onload = mountNow;
            document.head.appendChild(s);
        },

        openMyCard: function(ev) {
            if (ev && ev.preventDefault) ev.preventDefault();
            var user = this.getUserInfo();
            var fallback = this._cachedUserData || {
                uid: user.uid,
                name: user.name,
                class: user.className,
                frame: user.frame,
                borderFrame: user.borderFrame,
                nameAura: user.nameAura,
                mascot: user.mascot,
                totalCorrect: user.totalCorrect,
                coins: user.coins || 0
            };
            this.ensureStudentCard(function() {
                if (window.StudentCard && typeof window.StudentCard.open === 'function') {
                    window.StudentCard.open(user.uid, fallback);
                }
            });
        },

        resolveAvatarUrl: function(frameId) {
            var fid = frameId || 'frame-default';
            if (typeof fid === 'string' && (fid.indexOf('http://') === 0 || fid.indexOf('https://') === 0 || fid.indexOf('data:image/') === 0)) {
                return fid;
            }
            if (window.EDU_MALL && typeof window.EDU_MALL.getAvatar === 'function') {
                var item = window.EDU_MALL.getAvatar(fid);
                if (item && item.icon) return item.icon;
            }
            if (this._cloudCatalog && this._cloudCatalog.avatars) {
                var avMap = this._cloudCatalog.avatars;
                var keys = Object.keys(avMap);
                for (var i = 0; i < keys.length; i++) {
                    var it = avMap[keys[i]];
                    if (it && it.id === fid && (it.icon || it.img)) return it.icon || it.img;
                }
            }
            return AVATAR_FALLBACK_MAP[fid] || AVATAR_FALLBACK_MAP['frame-default'];
        },

        resolvePetInfo: function(mascotId, totalCorrect) {
            var mid = mascotId || 'owl';
            var tc = Number(totalCorrect) || 0;
            var stage = tc >= 500 ? 3 : (tc >= 200 ? 2 : 1);
            var stageLabel = stage === 3 ? 'Cấp 3 • Thần Thú' : (stage === 2 ? 'Cấp 2 • Trưởng Thành' : 'Cấp 1 • Ấu Thú');
            var pet = (window.EDU_MALL && typeof window.EDU_MALL.getPet === 'function')
                ? window.EDU_MALL.getPet(mid)
                : (PET_FALLBACK_MAP[mid] || PET_FALLBACK_MAP['owl']);
            var petName = (pet.stageNames && pet.stageNames[stage - 1]) ? pet.stageNames[stage - 1] : (pet.name || 'Linh Thú');
            var stImg = (pet.stageImgs && pet.stageImgs[stage - 1]) ? pet.stageImgs[stage - 1] : (pet.img || '');
            return { img: stImg, emoji: pet.emoji || '🐾', name: petName, stage: stage, stageLabel: stageLabel };
        },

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
                '.edu-nav-links { flex: 1; min-width: 0; margin: 0 4px; display: flex; align-items: center; overflow-x: auto; -webkit-overflow-scrolling: touch; padding: 2px 4px; }' +
                '.edu-nav-links::-webkit-scrollbar { display: none; }' +
                '.edu-nav-item { flex-shrink: 0; display: inline-flex; align-items: center; text-decoration: none; color: #cbd5e1; font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 10px; margin: 0 2px; border: 1px solid transparent; white-space: nowrap; transition: background-color 0.2s, color 0.2s, border-color 0.2s; }' +
                '.edu-nav-item:hover { background: rgba(30,41,59,0.9); color: #ffffff; }' +
                '.edu-nav-item.active-roadmap { background: rgba(244,63,94,0.15); border-color: rgba(244,63,94,0.45); color: #fda4af; }' +
                '.edu-nav-item.active-snote { background: rgba(99,102,241,0.18); border-color: rgba(99,102,241,0.5); color: #a5b4fc; }' +
                '.edu-nav-item.active-arena { background: rgba(16,185,129,0.16); border-color: rgba(16,185,129,0.45); color: #6ee7b7; }' +
                '.edu-nav-item.active-exam { background: rgba(245,158,11,0.16); border-color: rgba(245,158,11,0.45); color: #fcd34d; }' +
                '.edu-nav-item.active-mall { background: rgba(236,72,153,0.18); border-color: rgba(236,72,153,0.5); color: #f9a8d4; }' +
                '.edu-nav-badge { display: none; margin-left: 5px; padding: 1px 6px; border-radius: 999px; font-size: 10px; font-weight: 900; background: #e11d48; color: #ffffff; }' +
                '.edu-nav-right { display: flex; align-items: center; flex-shrink: 0; }' +
                '.edu-nav-user { display: flex; align-items: center; background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 3px 9px 3px 5px; margin-right: 6px; font-size: 11px; font-weight: 700; color: #e2e8f0; max-width: 265px; text-decoration: none; cursor: pointer; }' +
                '.edu-nav-user:hover { border-color: #818cf8; background: #131c31; }' +
                '.edu-nav-avt { width: 26px; height: 26px; border-radius: 999px; overflow: hidden; margin-right: 5px; flex-shrink: 0; border: 2px solid #475569; background: #1e293b; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 900; }' +
                '.edu-nav-avt img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
                '.edu-nav-avt.vip-rare { border-color: #38bdf8; box-shadow: 0 0 8px rgba(56,189,248,0.55); }' +
                '.edu-nav-avt.vip-epic { border-color: #c084fc; box-shadow: 0 0 10px rgba(192,132,252,0.7); }' +
                '.edu-nav-avt.vip-legend { border-color: #fbbf24; box-shadow: 0 0 12px rgba(251,191,36,0.85); }' +
                '.edu-nav-pet { width: 24px; height: 24px; border-radius: 8px; overflow: hidden; margin-right: 7px; flex-shrink: 0; border: 1.5px solid #475569; background: #1e293b; display: flex; align-items: center; justify-content: center; font-size: 12px; }' +
                '.edu-nav-pet img { width: 100%; height: 100%; object-fit: cover; display: block; }' +
                '.edu-nav-pet.pet-stage-2 { border-color: #38bdf8; box-shadow: 0 0 7px rgba(56,189,248,0.6); }' +
                '.edu-nav-pet.pet-stage-3 { border-color: #fbbf24; box-shadow: 0 0 10px rgba(251,191,36,0.85); }' +
                '.edu-nav-uname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }' +
                '.edu-nav-aura-gold { color: #fbbf24 !important; text-shadow: 0 0 8px rgba(251,191,36,0.75); }' +
                '.edu-nav-aura-fire { color: #fb7185 !important; text-shadow: 0 0 8px rgba(244,63,94,0.8); }' +
                '.edu-nav-aura-rainbow { background: linear-gradient(90deg,#f472b6,#a78bfa,#38bdf8,#34d399,#fbbf24); -webkit-background-clip: text; background-clip: text; color: transparent !important; }' +
                '.edu-nav-coins { margin-left: 6px; padding: 1px 6px; border-radius: 8px; background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.35); color: #fcd34d; font-size: 10px; font-weight: 900; flex-shrink: 0; }' +
                '.edu-nav-icon-btn { width: 32px; height: 32px; border-radius: 10px; background: #0f172a; border: 1px solid #334155; color: #cbd5e1; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-size: 13px; margin-left: 4px; text-decoration: none; }' +
                '.edu-nav-icon-btn:hover { background: #1e293b; color: #ffffff; }' +
                '.edu-nav-icon-btn.eye-on { background: #f59e0b; border-color: #fbbf24; color: #0f172a; }.edu-nav-gfx-btn { height: 32px; padding: 0 8px; border-radius: 10px; background: #0f172a; border: 1px solid #334155; color: #fbbf24; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-size: 10px; font-weight: 900; margin-left: 4px; white-space: nowrap; }.edu-nav-gfx-btn:hover { background: #1e293b; border-color: #818cf8; }.edu-nav-gfx-btn.gfx-high { color: #38bdf8; border-color: rgba(56,189,248,0.45); }.edu-nav-gfx-btn.gfx-lite { color: #94a3b8; border-color: #334155; }.edu-nav-gfx-btn.gfx-ultra { color: #fbbf24; border-color: rgba(251,191,36,0.5); box-shadow: 0 0 10px rgba(251,191,36,0.2); }' +
                '.edu-nav-mob-mall { display: none; }' +
                '@media (max-width: 767px) { .edu-nav-title-wrap, .edu-nav-user { display: none !important; } .edu-nav-item { padding: 5px 7px; font-size: 11px; } .edu-nav-mob-mall { display: inline-flex !important; border-color: rgba(236,72,153,0.55); color: #f9a8d4; } }';
            document.head.appendChild(style);
        },

        getFrameTierCls: function(frameId) {
            if (!frameId || frameId === 'frame-default') return '';
            if (frameId === 'frame-legend-2' || frameId === 'frame-legend-3' || frameId === 'frame-mythic') return 'vip-legend';
            if (frameId === 'frame-ice' || frameId === 'frame-thunder' || frameId === 'frame-legend') return 'vip-epic';
            return 'vip-rare';
        },

        getUserInfo: function() {
            var base = (window.EduCore && typeof window.EduCore.getUser === 'function') ? window.EduCore.getUser() : null;
            var u = {};
            try { u = JSON.parse(localStorage.getItem('eduMasterLastUser') || '{}'); } catch (e) {}
            var uid = (base && base.uid) || u.uid || '';
            var name = (base && base.name) || u.name || 'Học sinh';
            var cls = (base && base.className) || u.class || '';
            var prof = {};
            try {
                var allP = JSON.parse(localStorage.getItem('eduMasterProfiles') || '{}');
                var pid = uid || (name + '_' + cls).toLowerCase().replace(/\s+/g, '');
                prof = allP[pid] || {};
            } catch (e2) {}

            return {
                uid: uid,
                name: name,
                className: cls,
                grade: (base && base.grade) || u.grade || '',
                frame: prof.frame || 'frame-default',
                borderFrame: prof.borderFrame || prof.frame || 'frame-default',
                nameAura: prof.nameAura || 'default',
                mascot: prof.mascot || 'owl',
                totalCorrect: Number(prof.totalCorrect) || 0,
                coins: typeof prof.coins === 'number' ? prof.coins : null
            };
        },

        applyVipVisual: function(frameId, auraId, coinsVal, mascotId, totalCorrect, borderFrameId) {
            var avtBox = document.getElementById('edu-nav-avt-box');
            var petBox = document.getElementById('edu-nav-pet-box');
            var nameSpan = document.getElementById('edu-nav-uname');
            var coinSpan = document.getElementById('edu-nav-coins');

            if (avtBox) {
                var tierCls = this.getFrameTierCls(borderFrameId || frameId);
                avtBox.className = 'edu-nav-avt' + (tierCls ? (' ' + tierCls) : '');
                avtBox.innerHTML = '<img src="' + this.resolveAvatarUrl(frameId) + '" alt="" onerror="this.style.display=\'none\';this.parentNode.innerText=\'👤\';">';
            }
            if (petBox) {
                var pInfo = this.resolvePetInfo(mascotId, totalCorrect);
                var stCls = pInfo.stage >= 3 ? ' pet-stage-3' : (pInfo.stage === 2 ? ' pet-stage-2' : '');
                petBox.className = 'edu-nav-pet' + stCls;
                petBox.title = 'Linh thú đồng hành: ' + pInfo.name + ' (' + pInfo.stageLabel + ')';
                petBox.innerHTML = pInfo.img
                    ? '<img src="' + pInfo.img + '" alt="" onerror="this.style.display=\'none\';this.parentNode.innerText=\'' + pInfo.emoji + '\';">'
                    : pInfo.emoji;
            }
            if (nameSpan) {
                nameSpan.classList.remove('edu-nav-aura-gold', 'edu-nav-aura-fire', 'edu-nav-aura-rainbow');
                if (auraId && auraId !== 'default') nameSpan.classList.add('edu-nav-aura-' + auraId);
            }
            if (coinSpan && typeof coinsVal === 'number') {
                coinSpan.innerText = coinsVal + ' 💰';
                coinSpan.style.display = 'inline-block';
            }
            this.ensureRoamingPet(mascotId || 'owl', totalCorrect);
        },

        getInitialGfxTier: function() {
            if (window.EduPet3D && typeof window.EduPet3D.getGraphicsTier === 'function') {
                return window.EduPet3D.getGraphicsTier();
            }
            try {
                var s = localStorage.getItem('eduGraphicsTier');
                if (s === 'ultra' || s === 'high' || s === 'lite') return s;
            } catch (e) {}
            var oldIOS = /iP(ad|hone|od).+(OS 1[0-2]_|Version\/1[0-2])/i.test(navigator.userAgent || '');
            return oldIOS ? 'lite' : 'ultra';
        },

        refreshGfxButton: function() {
            var btn = document.getElementById('edu-nav-gfx-btn');
            if (!btn) return;
            var tier = this.getInitialGfxTier();
            btn.className = 'edu-nav-gfx-btn gfx-' + tier;
            if (tier === 'lite') {
                btn.innerHTML = '⚡ LITE';
                btn.title = 'Đồ họa: LITE (Siêu mượt cho iOS 12 / Máy yếu) • Bấm để nâng lên ULTRA';
            } else if (tier === 'high') {
                btn.innerHTML = '✨ HIGH';
                btn.title = 'Đồ họa: HIGH (2.5D Digital Art) • Bấm để chuyển sang LITE';
            } else {
                btn.innerHTML = '🔥 ULTRA';
                btn.title = 'Đồ họa: ULTRA (3D & Hạt Shader VFX cao cấp nhất) • Bấm để chuyển mức';
            }
        },

        toggleGraphics: function() {
            var self = this;
            if (window.EduPet3D && typeof window.EduPet3D.cycleGraphicsTier === 'function') {
                window.EduPet3D.cycleGraphicsTier();
                self.refreshGfxButton();
                return;
            }
            var cur = this.getInitialGfxTier();
            var next = cur === 'ultra' ? 'high' : (cur === 'high' ? 'lite' : 'ultra');
            try { localStorage.setItem('eduGraphicsTier', next); } catch (e) {}
            document.documentElement.setAttribute('data-edu-gfx', next);
            this.refreshGfxButton();
        },

        toggleEyeCare: function() {
            var on = document.body.classList.toggle('eye-care-mode');
            try { localStorage.setItem('snote_eye_care', on ? '1' : '0'); } catch (e) {}
            var btn = document.getElementById('edu-nav-eye-btn');
            if (btn) btn.classList.toggle('eye-on', on);
        },

        pushPetFullContext: function() {
            if (!window.EduPet3D || typeof window.EduPet3D.syncUserContext !== 'function') return;
            var uData = this._cachedUserData || this.getUserInfo();
            window.EduPet3D.syncUserContext(uData, this._dueSrsCount || 0, {
                remedialTasks: this._remedialList || [],
                mistakesBySubj: this._mistakesBySubj || {},
                teacherSchedules: this._teacherSchedules || []
            });
        },

        syncBadges: function(user) {
            if (!user || !user.uid) return;
            if (this._syncedUid === user.uid) return;
            this._syncedUid = user.uid;

            var db = (window.EduCore && typeof window.EduCore.getDB === 'function')
                ? window.EduCore.getDB()
                : ((window.firebase && firebase.apps && firebase.apps.length) ? firebase.database() : null);
            if (!db) return;

            var self = this;
            // Lắng nghe realtime bài phụ đạo Giáo viên giao để Linh thú tự bật nhắc ngay khi có bài mới
            db.ref('remedial_tasks/' + user.uid).on('value', function(snap) {
                var val = snap.val() || {};
                var cnt = 0;
                var rList = [];
                Object.keys(val).forEach(function(k) {
                    var t = val[k];
                    if (t && t.status !== 'done' && t.status !== 'completed') {
                        cnt++;
                        rList.push({
                            id: k,
                            title: t.title || t.lessonTitle || t.topic || 'Bài tập phụ đạo',
                            subject: t.subject || '',
                            grade: t.grade || '',
                            lessonId: t.lessonId || '',
                            roomId: t.roomId || '',
                            deadline: t.deadline || t.dueDate || '',
                            note: t.note || ''
                        });
                    }
                });
                self._remedialList = rList;
                var el = document.getElementById('edu-badge-arena');
                if (el) {
                    if (cnt > 0) { el.innerText = cnt; el.style.display = 'inline-block'; }
                    else { el.style.display = 'none'; }
                }
                self.pushPetFullContext();
            });

            // Lắng nghe realtime sổ câu sai SRS
            db.ref('users/' + user.uid + '/mistakes').on('value', function(snap) {
                var val = snap.val();
                var arr = Array.isArray(val) ? val : (val ? Object.values(val) : []);
                var nowMs = Date.now();
                var due = 0;
                var bySubj = {};
                for (var i = 0; i < arr.length; i++) {
                    if (arr[i] && arr[i].q && (!arr[i].nextReviewAt || Number(arr[i].nextReviewAt) <= nowMs)) {
                        due++;
                        var sb = String(arr[i].subject || 'KHAC').toUpperCase();
                        bySubj[sb] = (bySubj[sb] || 0) + 1;
                    }
                }
                var el = document.getElementById('edu-badge-exam');
                if (el) {
                    if (due > 0) { el.innerText = due > 99 ? '99+' : due; el.style.display = 'inline-block'; }
                    else { el.style.display = 'none'; }
                }
                self._dueSrsCount = due;
                self._mistakesBySubj = bySubj;
                self.pushPetFullContext();
            });

            // Đọc & đồng bộ lịch ca thi từ Giáo viên
            var cacheKey = 'eduNavRoomSched_' + user.uid;
            try {
                var cachedRaw = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
                if (cachedRaw && cachedRaw.exp > Date.now() && Array.isArray(cachedRaw.items)) {
                    self._teacherSchedules = cachedRaw.items;
                    self.pushPetFullContext();
                }
            } catch (e) {}

            var fetchRoomSchedules = function() {
                db.ref('room_settings').once('value').then(function(snap) {
                    var allRooms = snap.val() || {};
                    var matched = [];
                    if (window.EduPet3D && typeof window.EduPet3D.extractMatchingRoomSchedules === 'function') {
                        matched = window.EduPet3D.extractMatchingRoomSchedules(allRooms, user.className, user.grade);
                    }
                    self._teacherSchedules = matched;
                    try {
                        sessionStorage.setItem(cacheKey, JSON.stringify({ exp: Date.now() + 90000, items: matched }));
                    } catch (e2) {}
                    self.pushPetFullContext();
                }).catch(function() {});
            };
            fetchRoomSchedules();
            if (this._roomSchedPollTimer) clearInterval(this._roomSchedPollTimer);
            this._roomSchedPollTimer = setInterval(fetchRoomSchedules, 90000);
            var refreshNavVisual = function() {
                var uData = self._cachedUserData;
                if (!uData) return;
                self.applyVipVisual(
                    uData.frame || 'frame-default',
                    uData.nameAura || 'default',
                    typeof uData.coins === 'number' ? uData.coins : null,
                    uData.mascot || 'owl',
                    Number(uData.totalCorrect) || 0,
                    uData.borderFrame || uData.frame || 'frame-default'
                );
            };

            this.ensureMallCatalog(refreshNavVisual);

            db.ref('mall_dynamic_catalog').once('value').then(function(snap) {
                var cVal = snap.val();
                if (!cVal) return;
                self._cloudCatalog = cVal;
                if (window.EDU_MALL && typeof window.EDU_MALL.mergeDynamicCatalog === 'function') {
                    window.EDU_MALL.mergeDynamicCatalog(cVal);
                }
                refreshNavVisual();
            }).catch(function() {});

            db.ref('users/' + user.uid).on('value', function(snap) {
                if (!snap.exists()) return;
                var uData = snap.val() || {};
                if (!uData.uid) uData.uid = user.uid;
                self._cachedUserData = uData;
                self.pushPetFullContext();
                self.applyVipVisual(
                    uData.frame || 'frame-default',
                    uData.nameAura || 'default',
                    typeof uData.coins === 'number' ? uData.coins : null,
                    uData.mascot || 'owl',
                    Number(uData.totalCorrect) || 0,
                    uData.borderFrame || uData.frame || 'frame-default'
                );
            });
        },

        render: function() {
            if (document.getElementById('edu-global-nav')) return;
            this.injectStyles();
            this.ensureStudentCard();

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
                        '<a href="mall.html" class="edu-nav-item ' + (cur === 'mall' ? 'active-mall' : '') + '">🛍️ Mall</a>' +
                    '</div>' +
                    '<div class="edu-nav-right">' +
                        '<button type="button" onclick="EduNavbar.openMyCard(event)" class="edu-nav-user" title="Bấm để mở Thẻ Căn Cước 3D của bạn">' +
                            '<div id="edu-nav-avt-box" class="edu-nav-avt">👤</div>' +
                            '<div id="edu-nav-pet-box" class="edu-nav-pet">🦉</div>' +
                            '<span id="edu-nav-uname" class="edu-nav-uname">' + (user.name || 'Học sinh') + (user.className ? (' • ' + user.className) : '') + '</span>' +
                            '<span id="edu-nav-coins" class="edu-nav-coins" style="display:none;">0 💰</span>' +
                        '</button>' +
                        '<button type="button" id="edu-nav-gfx-btn" onclick="EduNavbar.toggleGraphics()" class="edu-nav-gfx-btn gfx-ultra" title="Chuyển chế độ Đồ họa (ULTRA / HIGH / LITE)">🔥 ULTRA</button>' +
                        '<a href="mall.html" class="edu-nav-icon-btn edu-nav-mob-mall" title="Mở EduMaster Mall">🛍️</a>' +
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

            document.documentElement.setAttribute('data-edu-gfx', this.getInitialGfxTier());
            this.refreshGfxButton();
            this.applyVipVisual(user.frame, user.nameAura, user.coins, user.mascot, user.totalCorrect, user.borderFrame);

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
