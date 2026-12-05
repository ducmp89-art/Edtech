// ============================================================================
// EDUMASTER 2026 - LÕI FIREBASE, PRESENCE & BROADCAST DÙNG CHUNG (iOS 12 SAFE)
// ============================================================================

// 1. Polyfill ResizeObserver cho Chart.js 3.x trên Safari iOS 12
if (typeof window.ResizeObserver === 'undefined') {
    window.ResizeObserver = function(callback) {
        this._callback = callback;
        this._targets = [];
        var self = this;
        this._onResize = function() {
            if (!self._targets.length) return;
            var entries = self._targets.map(function(el) {
                return { target: el, contentRect: el.getBoundingClientRect() };
            });
            try { self._callback(entries, self); } catch (e) {}
        };
        window.addEventListener('resize', this._onResize);
    };
    window.ResizeObserver.prototype.observe = function(el) {
        if (this._targets.indexOf(el) === -1) {
            this._targets.push(el);
            var self = this;
            setTimeout(function() { self._onResize(); }, 60);
        }
    };
    window.ResizeObserver.prototype.unobserve = function(el) {
        this._targets = this._targets.filter(function(t) { return t !== el; });
    };
    window.ResizeObserver.prototype.disconnect = function() {
        this._targets = [];
        window.removeEventListener('resize', this._onResize);
    };
}

// 2. Module lõi EduCore
window.EduCore = {
    FIREBASE_CONFIG: {
        databaseURL: "https://edumaster-quiz-default-rtdb.asia-southeast1.firebasedatabase.app"
    },
    _presenceRef: null,
    _watchingBroadcast: false,
    _watchingGrading: false,

    getDB: function() {
        if (!window.firebase || !firebase.database) return null;
        if (!firebase.apps.length) {
            firebase.initializeApp(this.FIREBASE_CONFIG);
        }
        return firebase.database();
    },

    escapeHTML: function(str) {
        if (str === undefined || str === null) return "";
        return String(str).replace(/[&<>'"]/g, function(tag) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag];
        });
    },

    safeKey: function(str) {
        return String(str || '').trim().toLowerCase().replace(/\s+/g, '').replace(/[.#$\[\]\/]/g, '_');
    },

    getUser: function() {
        var u = {};
        try { u = JSON.parse(localStorage.getItem('eduMasterLastUser') || '{}'); } catch (e) { u = {}; }
        var uid = u.uid || "";
        if (!uid && u.name) {
            uid = this.safeKey(u.name + '_' + (u.class || u.className || ''));
        }
        return {
            uid: uid,
            name: u.name || "",
            className: u.class || u.className || "",
            grade: u.grade || ""
        };
    },

    // Đồng bộ trạng thái Online đa phân hệ (arena | exam | snote)
    initPresence: function(pageName, initialActivity) {
        var db = this.getDB();
        var user = this.getUser();
        if (!db || !user.name) return;

        var self = this;
        db.ref('.info/connected').on('value', function(snap) {
            if (snap.val() === true) {
                if (self._presenceRef) {
                    try {
                        self._presenceRef.onDisconnect().cancel();
                        self._presenceRef.remove();
                    } catch (e) {}
                }
                self._presenceRef = db.ref('online_users').push();
                self._presenceRef.onDisconnect().remove();
                self._presenceRef.set({
                    onlineAt: firebase.database.ServerValue.TIMESTAMP,
                    uid: user.uid,
                    name: user.name.trim(),
                    className: String(user.className || '').trim(),
                    page: pageName || 'arena',
                    activity: initialActivity || 'Đang hoạt động',
                    score: 0
                });
            }
        });
    },

    updateActivity: function(pageName, activityText, extraFields) {
        if (!this._presenceRef) return;
        var payload = { page: pageName, activity: activityText };
        if (extraFields && typeof extraFields === 'object') {
            Object.assign(payload, extraFields);
        }
        try { this._presenceRef.update(payload); } catch (e) {}
    },

    // Lắng nghe Thông báo ghim cố định từ Admin (system_announcement)
    watchBroadcast: function() {
        var db = this.getDB();
        if (!db || this._watchingBroadcast) return;
        this._watchingBroadcast = true;
        var self = this;

        db.ref('system_announcement').on('value', function(snap) {
            var data = snap.val();
            var oldBar = document.getElementById('edumaster-broadcast-bar');
            if (!data || !data.id || !data.message) {
                if (oldBar) oldBar.remove();
                return;
            }
            if (localStorage.getItem('eduMaster_dismissedAnnId') === data.id) {
                if (oldBar) oldBar.remove();
                return;
            }
            if (oldBar) oldBar.remove();

            var bar = document.createElement('div');
            bar.id = 'edumaster-broadcast-bar';
            bar.style.cssText = 'position:fixed;top:16px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:9999;width:92%;max-width:520px;';
            bar.innerHTML =
                '<div class="bg-slate-900 text-white border-2 border-amber-400 rounded-2xl p-4 shadow-2xl flex items-start space-x-3">' +
                    '<span class="text-2xl shrink-0">📢</span>' +
                    '<div class="flex-1 min-w-0">' +
                        '<div class="flex items-center justify-between mb-1">' +
                            '<span class="text-[10px] font-black uppercase tracking-widest text-amber-400">Thông Báo Từ Giáo Viên</span>' +
                            '<span class="text-[9px] text-slate-400 font-mono">' + self.escapeHTML(data.sentAt || '') + '</span>' +
                        '</div>' +
                        '<p class="text-xs md:text-sm font-bold text-white leading-relaxed break-words">' + self.escapeHTML(data.message) + '</p>' +
                        '<div class="mt-3 flex justify-end">' +
                            '<button type="button" id="btn-dismiss-broadcast" class="bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-[11px] uppercase px-4 py-1.5 rounded-lg shadow transition">Đã đọc ✓</button>' +
                        '</div>' +
                    '</div>' +
                '</div>';
            document.body.appendChild(bar);
            var btn = document.getElementById('btn-dismiss-broadcast');
            if (btn) {
                btn.onclick = function() {
                    try { localStorage.setItem('eduMaster_dismissedAnnId', data.id); } catch (e) {}
                    bar.remove();
                };
            }
        });
    },

    // Lắng nghe thông báo Giáo viên duyệt điểm Arena xuyên phân hệ
    watchGradingNotif: function(onNotifyCallback) {
        var db = this.getDB();
        var user = this.getUser();
        if (!db || !user.uid || this._watchingGrading) return;
        this._watchingGrading = true;

        var notifiedKey = 'eduMasterNotifiedSubs_' + user.uid;
        db.ref('users/' + user.uid + '/history').on('value', function(snap) {
            if (!snap.exists()) return;
            var rawVal = snap.val();
            var list = Array.isArray(rawVal) ? rawVal : Object.values(rawVal || {});
            var seen = [];
            try { seen = JSON.parse(localStorage.getItem(notifiedKey) || '[]'); } catch (e) { seen = []; }
            var changed = false;
            list.forEach(function(sub) {
                if (sub && sub.status === 'PUBLISHED' && seen.indexOf(sub.id) === -1) {
                    seen.push(sub.id);
                    changed = true;
                    var msg = '🎉 Giáo viên đã duyệt bài "' + (sub.roomName || 'Arena') + '" — Điểm: ' + sub.finalScore + '/10';
                    if (typeof onNotifyCallback === 'function') onNotifyCallback(msg, sub);
                }
            });
            if (changed) {
                try { localStorage.setItem(notifiedKey, JSON.stringify(seen)); } catch (e) {}
            }
        });
    }
};