// ============================================================================
// EDUMASTER 2026 - LÕI FIREBASE, PRESENCE, BROADCAST & AI FEEDBACK VIEWER (V3.1 - iOS 12 SAFE)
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
    _presenceHeartbeat: null,
    _watchingBroadcast: false,
    _watchingGrading: false,
    _watchingAppVersion: false,
    _recentPublishedSubs: {},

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

    // Định dạng chữ đậm/nghiêng Markdown nhưng bảo vệ tuyệt đối công thức LaTeX ($...$, $$...$$)
    formatRichText: function(str) {
        if (window.EduAI && typeof window.EduAI.formatText === 'function') {
            return window.EduAI.formatText(str);
        }
        var escaped = this.escapeHTML(str);
        var mathTokens = [];
        var protectedStr = escaped.replace(/(\$\$[\s\S]*?\$\$|\$[^\n$]+?\$)/g, function(match) {
            mathTokens.push(match);
            return "@@EC_MATH_" + (mathTokens.length - 1) + "@@";
        });
        var formatted = protectedStr
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/(^|[^\*])\*([^\s\*][^\*\n]{0,160}?)\*(?!\*)/g, "$1<em>$2</em>");
        return formatted.replace(/@@EC_MATH_(\d+)@@/g, function(_, idx) {
            return mathTokens[Number(idx)] || "";
        });
    },

    safeKey: function(str) {
        return String(str || '').trim().toLowerCase().replace(/\s+/g, '').replace(/[.#$\[\]\/]/g, '_');
    },

    safeRoomKey: function(roomId) {
        return String(roomId || '').replace(/[.#$\[\]\/]/g, '_');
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

    // Toast thông báo dùng chung xuyên phân hệ (hỗ trợ nút bấm hành động - iOS 12 Safe)
    showToast: function(msg, type, actionLabel, onActionClick) {
        var box = document.getElementById('educore-toast-wrap');
        if (!box) {
            box = document.createElement('div');
            box.id = 'educore-toast-wrap';
            box.style.cssText = 'position:fixed;top:68px;right:16px;z-index:9998;max-width:350px;pointer-events:none;';
            document.body.appendChild(box);
        }
        var bg = type === 'error' ? '#e11d48' : (type === 'info' ? '#2563eb' : '#0f172a');
        var bd = type === 'error' ? '#fb7185' : (type === 'info' ? '#60a5fa' : '#10b981');
        var item = document.createElement('div');
        item.style.cssText = 'background:' + bg + ';border:2px solid ' + bd + ';color:#ffffff;padding:12px 14px;border-radius:14px;font-size:12px;font-weight:700;margin-bottom:10px;box-shadow:0 12px 28px rgba(0,0,0,0.4);line-height:1.45;pointer-events:auto;';

        var textEl = document.createElement('div');
        textEl.innerText = String(msg || '');
        item.appendChild(textEl);

        if (actionLabel && typeof onActionClick === 'function') {
            var btnWrap = document.createElement('div');
            btnWrap.style.cssText = 'margin-top:8px;display:flex;justify-content:flex-end;';

            var actBtn = document.createElement('button');
            actBtn.type = 'button';
            actBtn.style.cssText = 'background:#10b981;color:#ffffff;border:none;padding:5px 11px;border-radius:8px;font-size:11px;font-weight:900;cursor:pointer;margin-right:6px;';
            actBtn.innerText = actionLabel;
            actBtn.onclick = function() {
                if (item && item.parentNode) item.parentNode.removeChild(item);
                onActionClick();
            };

            var closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.style.cssText = 'background:rgba(255,255,255,0.12);color:#cbd5e1;border:none;padding:5px 9px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;';
            closeBtn.innerText = 'Đóng';
            closeBtn.onclick = function() {
                if (item && item.parentNode) item.parentNode.removeChild(item);
            };

            btnWrap.appendChild(actBtn);
            btnWrap.appendChild(closeBtn);
            item.appendChild(btnWrap);
        }

        box.appendChild(item);
        var ttl = actionLabel ? 12000 : 4500;
        setTimeout(function() {
            if (item && item.parentNode) item.parentNode.removeChild(item);
        }, ttl);
    },

    // Đồng bộ trạng thái Online đa phân hệ + Heartbeat 60s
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

                if (self._presenceHeartbeat) clearInterval(self._presenceHeartbeat);
                self._presenceHeartbeat = setInterval(function() {
                    if (self._presenceRef) {
                        try {
                            self._presenceRef.update({ onlineAt: firebase.database.ServerValue.TIMESTAMP });
                        } catch (e) {}
                    }
                }, 60000);
            }
        });
    },

    updateActivity: function(pageName, activityText, extraFields) {
        if (!this._presenceRef) return;
        var payload = {
            page: pageName,
            activity: activityText,
            onlineAt: firebase.database.ServerValue.TIMESTAMP
        };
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
            bar.style.cssText = 'position:fixed;top:64px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:9999;width:92%;max-width:520px;';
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

    // Lắng nghe Giáo viên duyệt điểm & cho phép mở xem Lời phê AI ngay lập tức
    watchGradingNotif: function(onNotifyCallback) {
        var db = this.getDB();
        var user = this.getUser();
        if (!db || !user.uid || this._watchingGrading) return;
        this._watchingGrading = true;
        var self = this;

        var notifiedKey = 'eduMasterNotifiedSubs_' + user.uid;
        db.ref('users/' + user.uid + '/history').on('value', function(snap) {
            if (!snap.exists()) return;
            var rawVal = snap.val();
            var list = Array.isArray(rawVal) ? rawVal : Object.values(rawVal || {});
            var seen = [];
            try { seen = JSON.parse(localStorage.getItem(notifiedKey) || '[]'); } catch (e) { seen = []; }
            var changed = false;

            list.forEach(function(sub) {
                if (sub && sub.id) {
                    self._recentPublishedSubs[sub.id] = sub;
                }
                if (sub && sub.status === 'PUBLISHED' && seen.indexOf(sub.id) === -1) {
                    seen.push(sub.id);
                    changed = true;
                    var msg = '🎉 Giáo viên đã chấm & công bố bài "' + (sub.roomName || 'Arena') + '" — Tổng điểm: ' + sub.finalScore + '/10';
                    if (typeof onNotifyCallback === 'function') {
                        onNotifyCallback(msg, sub);
                    } else {
                        self.showToast(msg, 'success', '👁️ Xem bài chấm & lời phê', function() {
                            self.openFeedbackById(sub.id, sub);
                        });
                    }
                }
            });
            if (changed) {
                try {
                    if (seen.length > 80) seen = seen.slice(-80);
                    localStorage.setItem(notifiedKey, JSON.stringify(seen));
                } catch (e) {}
            }
        });
    },

    // Render công thức Toán/Lý/Hóa tương thích cả MathJax (Arena/Roadmap) và KaTeX (S-Note)
    renderMathInBox: function(containerEl) {
        if (!containerEl) return;
        if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
            if (typeof window.MathJax.typesetClear === 'function') {
                try { window.MathJax.typesetClear([containerEl]); } catch (e) {}
            }
            window.MathJax.typesetPromise([containerEl]).catch(function() {});
        } else if (typeof window.renderMathInElement === 'function') {
            try {
                window.renderMathInElement(containerEl, {
                    delimiters: [
                        { left: '$$', right: '$$', display: true },
                        { left: '$', right: '$', display: false },
                        { left: '\\(', right: '\\)', display: false },
                        { left: '\\[', right: '\\]', display: true }
                    ],
                    throwOnError: false
                });
            } catch (e) {}
        }
    },

    // Phóng to ảnh viết tay nội tuyến (Không dùng window.open data: URL bị chặn trên Chrome/Android & iOS 12 PWA)
    zoomImage: function(src) {
        if (!src) return;
        var z = document.getElementById('educore-img-zoom');
        if (!z) {
            z = document.createElement('div');
            z.id = 'educore-img-zoom';
            z.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(2,6,23,0.92);z-index:10005;display:none;align-items:center;justify-content:center;padding:14px;cursor:pointer;';
            z.onclick = function() { z.style.display = 'none'; };
            z.innerHTML =
                '<button type="button" style="position:fixed;top:16px;right:16px;width:38px;height:38px;border-radius:999px;background:#ffffff;color:#0f172a;border:none;font-weight:900;font-size:16px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,0.4);">✕</button>' +
                '<img id="educore-img-zoom-target" src="" onclick="event.stopPropagation()" style="display:block;max-width:96%;max-height:90vh;width:auto;height:auto;border-radius:12px;background:#ffffff;padding:6px;box-shadow:0 20px 45px rgba(0,0,0,0.5);">';
            document.body.appendChild(z);
        }
        var target = document.getElementById('educore-img-zoom-target');
        if (target) target.src = src;
        z.style.display = 'flex';
    },

    injectFeedbackStyles: function() {
        if (document.getElementById('educore-fb-style')) return;
        var st = document.createElement('style');
        st.id = 'educore-fb-style';
        st.innerHTML =
            '#educore-fb-overlay { position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(2,6,23,0.82);z-index:10000;display:none;align-items:center;justify-content:center;padding:12px;font-family:"Be Vietnam Pro",-apple-system,BlinkMacSystemFont,sans-serif; }' +
            '#educore-fb-overlay * { box-sizing:border-box; }' +
            '.ec-fb-card { background:#ffffff;color:#0f172a;width:100%;max-width:780px;max-height:90vh;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 25px 50px rgba(0,0,0,0.45);border:1px solid #cbd5e1; }' +
            '.ec-fb-head { background:#020617;color:#ffffff;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #1e293b;flex-shrink:0; }' +
            '.ec-fb-scores { background:#f8fafc;padding:12px 20px;border-bottom:1px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;flex-shrink:0; }' +
            '.ec-fb-pill { background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;padding:7px 12px;margin:3px 6px 3px 0;display:inline-block; }' +
            '.ec-fb-body { padding:18px 20px;overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1;background:#f1f5f9; }' +
            '.ec-fb-qbox { background:#ffffff;border:1px solid #cbd5e1;border-radius:16px;padding:16px;margin-bottom:14px;box-shadow:0 2px 6px rgba(15,23,42,0.04); }' +
            '.ec-fb-transcript { background:#faf5ff;border:1px solid #d8b4fe;border-radius:12px;padding:10px 12px;margin-top:10px;font-size:12px;color:#3b0764;white-space:pre-wrap;line-height:1.55; }' +
            '.ec-fb-analysis { background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:12px;color:#1e293b;white-space:pre-wrap;line-height:1.55; }' +
            '.ec-fb-teacher { background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:12px;color:#064e3b;font-weight:600;white-space:pre-wrap;line-height:1.5; }' +
            '.ec-fb-foot { background:#ffffff;padding:12px 20px;border-top:1px solid #e2e8f0;display:flex;justify-content:flex-end;flex-shrink:0; }';
        document.head.appendChild(st);
    },

    closeFeedbackModal: function() {
        var ov = document.getElementById('educore-fb-overlay');
        if (ov) ov.style.display = 'none';
    },

    // Tải đầy đủ bài chấm (kiểm tra khóa ẩn ĐA, gộp ảnh từ arena_submissions & lời phê từ history)
    openFeedbackById: function(subId, fallbackSub) {
        var self = this;
        var db = this.getDB();
        var user = this.getUser();
        var baseSub = fallbackSub || this._recentPublishedSubs[subId] || null;

        if (!subId && baseSub && baseSub.id) subId = baseSub.id;
        if (!db || !subId) {
            if (baseSub) this.openFeedbackModal(baseSub);
            else this.showToast('Không tìm thấy mã bài thi để xem chi tiết!', 'error');
            return;
        }

        var pDirect = db.ref('arena_submissions/' + subId).once('value').then(function(s) { return s.val(); }).catch(function() { return null; });
        var pHist = (user && user.uid)
            ? db.ref('users/' + user.uid + '/history').once('value').then(function(s) {
                var raw = s.val();
                var arr = Array.isArray(raw) ? raw : (raw ? Object.values(raw) : []);
                for (var i = 0; i < arr.length; i++) {
                    if (arr[i] && arr[i].id === subId) return arr[i];
                }
                return null;
            }).catch(function() { return null; })
            : Promise.resolve(null);

        Promise.all([pDirect, pHist]).then(function(results) {
            var directSub = results[0];
            var histSub = results[1];
            var merged = Object.assign({}, baseSub || {}, directSub || {}, histSub || {});
            if (directSub && directSub.answers) {
                merged.answers = Object.assign({}, directSub.answers, merged.answers || {});
            }
            if (directSub && directSub.aiReviews && !merged.aiReviews) {
                merged.aiReviews = directSub.aiReviews;
            }
            if (!merged.id) {
                try {
                    var loc = JSON.parse(localStorage.getItem('ARENA_SUBMISSIONS') || '[]');
                    for (var j = 0; j < loc.length; j++) {
                        if (loc[j] && loc[j].id === subId) { merged = loc[j]; break; }
                    }
                } catch (e) {}
            }
            if (!merged || !merged.id) {
                self.showToast('Chưa tìm thấy dữ liệu chi tiết của bài thi này.', 'info');
                return;
            }

            // Kiểm tra cấu hình ẩn đáp án của phòng thi trước khi hiển thị lời phê chi tiết
            if (merged.roomId) {
                var rKey = self.safeRoomKey(merged.roomId);
                db.ref('room_settings/' + rKey + '/hideAnswers').once('value').then(function(cfgSnap) {
                    if (cfgSnap.val() === true) {
                        var scTxt = (merged.finalScore !== undefined && merged.finalScore !== null) ? (merged.finalScore + '/10') : 'Đã ghi nhận';
                        self.showToast('🙈 Giáo viên đang tạm ẩn chi tiết đáp án phòng thi này (Điểm tổng kết: ' + scTxt + '). Vui lòng xem sau khi kết thúc ca thi!', 'info');
                    } else {
                        self.openFeedbackModal(merged);
                    }
                }).catch(function() {
                    self.openFeedbackModal(merged);
                });
            } else {
                self.openFeedbackModal(merged);
            }
        });
    },

    openFeedbackModal: function(sub) {
        if (!sub) return;
        this.injectFeedbackStyles();
        var self = this;

        var ov = document.getElementById('educore-fb-overlay');
        if (!ov) {
            ov = document.createElement('div');
            ov.id = 'educore-fb-overlay';
            ov.onclick = function(e) { if (e.target === ov) self.closeFeedbackModal(); };
            document.body.appendChild(ov);
        }

        var reviewsObj = (sub.aiReviews && typeof sub.aiReviews === 'object') ? sub.aiReviews : {};
        var reviewKeys = Object.keys(reviewsObj);
        reviewKeys.sort(function(a, b) {
            return (Number(reviewsObj[a].qNum) || 0) - (Number(reviewsObj[b].qNum) || 0);
        });

        var ansMap = (sub.answers && typeof sub.answers === 'object') ? sub.answers : {};
        var questions = Array.isArray(sub.examQuestions) ? sub.examQuestions : [];
        var qLookup = {};
        for (var i = 0; i < questions.length; i++) {
            if (questions[i] && questions[i].id !== undefined) {
                qLookup[String(questions[i].id)] = questions[i];
            }
        }

        var bodyHtml = '';
        if (reviewKeys.length === 0) {
            bodyHtml =
                '<div class="ec-fb-qbox" style="text-align:center;padding:28px 16px;color:#64748b;">' +
                    '<div style="font-size:28px;margin-bottom:8px;">📋</div>' +
                    '<div style="font-weight:800;font-size:13px;color:#1e293b;">Bài thi đã được ghi nhận điểm số</div>' +
                    '<div style="font-size:12px;margin-top:4px;">Bài này không có lời phê tự luận chi tiết hoặc chỉ gồm câu hỏi trắc nghiệm khách quan.</div>' +
                '</div>';
        } else {
            bodyHtml = reviewKeys.map(function(k) {
                var r = reviewsObj[k] || {};
                var qRef = qLookup[k] || {};
                var qTitle = r.qTitle || String(qRef.q || '').replace(/\[AUDIO:[^\]]+\]/gi, '').replace(/<[^>]+>/g, ' ').trim();
                var isShort = (r.type === 'short' || qRef.type === 'short');
                var maxPts = Number(r.maxPoints) || 0;
                var sc = (r.score !== undefined && r.score !== null && r.score !== '') ? Number(r.score) : null;

                var badgeBg = '#e0e7ff';
                var badgeCol = '#3730a3';
                var scoreLabel = '';
                if (!isShort && sc !== null && maxPts > 0) {
                    var ratio = sc / maxPts;
                    badgeBg = ratio >= 0.8 ? '#d1fae5' : (ratio >= 0.5 ? '#fef3c7' : '#ffe4e6');
                    badgeCol = ratio >= 0.8 ? '#065f46' : (ratio >= 0.5 ? '#92400e' : '#be123c');
                    scoreLabel = sc + ' / ' + maxPts + ' điểm';
                } else if (isShort && r.verdict) {
                    var isOk = String(r.verdict).indexOf('DUNG') !== -1;
                    badgeBg = isOk ? '#d1fae5' : '#ffe4e6';
                    badgeCol = isOk ? '#065f46' : '#be123c';
                    scoreLabel = isOk ? 'Phúc khảo: ĐÚNG' : 'Phúc khảo: CHƯA ĐẠT';
                }

                var stdText = ansMap[k] ? String(ansMap[k]).trim() : '';
                var stdImg = ansMap['__img_' + k] || ansMap['__img_' + String(k).trim()] || '';

                var workHtml = '';
                if (stdText) {
                    workHtml += '<div style="margin-top:8px;padding:9px 12px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;font-size:12px;color:#334155;"><b>✍️ Bài em đã gõ:</b> ' + self.escapeHTML(stdText) + '</div>';
                }
                if (stdImg) {
                    workHtml +=
                        '<div style="margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;text-align:center;display:block;">' +
                            '<div style="font-size:10px;font-weight:800;color:#047857;text-transform:uppercase;margin-bottom:6px;text-align:left;">📷 Ảnh bài viết tay em đã nộp (Chạm vào ảnh để phóng to):</div>' +
                            '<img src="' + stdImg + '" loading="lazy" decoding="async" onclick="EduCore.zoomImage(this.src)" style="display:block;margin:0 auto;max-height:240px;max-width:100%;width:auto;height:auto;border-radius:8px;cursor:pointer;border:1px solid #e2e8f0;" alt="Bài làm viết tay">' +
                        '</div>';
                }

                var trHtml = r.transcript
                    ? '<div class="ec-fb-transcript"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#7e22ce;margin-bottom:4px;">👁️ Bản hệ thống đọc từ bài viết tay của em:</div>' + self.formatRichText(r.transcript) + '</div>'
                    : '';

                var anHtml = r.analysis
                    ? '<div class="ec-fb-analysis"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#475569;margin-bottom:4px;">🔍 Phân tích chi tiết từng ý so với Barem:</div>' + self.formatRichText(r.analysis) + '</div>'
                    : '';

                var fbHtml = r.feedback
                    ? '<div class="ec-fb-teacher"><span style="font-size:10px;font-weight:900;text-transform:uppercase;color:#047857;display:block;margin-bottom:2px;">💬 Lời phê & Dặn dò của Giáo viên:</span>' + self.formatRichText(r.feedback) + '</div>'
                    : '';

                return (
                    '<div class="ec-fb-qbox">' +
                        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
                            '<span style="background:#0f172a;color:#ffffff;font-size:11px;font-weight:900;padding:3px 10px;border-radius:8px;text-transform:uppercase;">Câu ' + (r.qNum || '?') + (isShort ? ' • Trả lời ngắn' : ' • Tự luận') + '</span>' +
                            (scoreLabel ? '<span style="background:' + badgeBg + ';color:' + badgeCol + ';font-size:12px;font-weight:900;padding:4px 11px;border-radius:9px;">' + self.escapeHTML(scoreLabel) + '</span>' : '') +
                        '</div>' +
                        (qTitle ? '<div style="font-size:13px;font-weight:700;color:#0f172a;line-height:1.5;">' + self.formatRichText(qTitle) + '</div>' : '') +
                        workHtml +
                        trHtml +
                        anHtml +
                        fbHtml +
                    '</div>'
                );
            }).join('');
        }

        var finalSc = (sub.finalScore !== undefined && sub.finalScore !== null) ? sub.finalScore : (sub.objScore || 0);
        var objSc = (sub.objScore !== undefined && sub.objScore !== null) ? sub.objScore : '--';
        var essSc = (sub.essayScore !== undefined && sub.essayScore !== null && sub.essayScore !== '') ? sub.essayScore : null;

        ov.innerHTML =
            '<div class="ec-fb-card">' +
                '<div class="ec-fb-head">' +
                    '<div style="min-width:0;padding-right:12px;">' +
                        '<div style="font-size:10px;font-weight:800;color:#34d399;text-transform:uppercase;letter-spacing:0.08em;">✨ Phiếu Trả Bài & Nhận Xét Chi Tiết</div>' +
                        '<div style="font-size:15px;font-weight:900;color:#ffffff;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + this.escapeHTML(sub.roomName || sub.roomId || 'Bài thi Live Arena') + '</div>' +
                        '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">Học sinh: <b style="color:#e2e8f0;">' + this.escapeHTML(sub.studentName || '') + '</b>' + (sub.gradedAt ? (' • Duyệt lúc: ' + this.escapeHTML(sub.gradedAt)) : '') + '</div>' +
                    '</div>' +
                    '<button type="button" onclick="EduCore.closeFeedbackModal()" style="width:32px;height:32px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:none;font-weight:900;cursor:pointer;flex-shrink:0;">✕</button>' +
                '</div>' +
                '<div class="ec-fb-scores">' +
                    '<div>' +
                        '<div class="ec-fb-pill"><span style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;display:block;">Trắc nghiệm</span><b style="font-size:14px;color:#059669;">' + this.escapeHTML(objSc) + 'đ</b></div>' +
                        (essSc !== null ? '<div class="ec-fb-pill"><span style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;display:block;">Tự luận</span><b style="font-size:14px;color:#2563eb;">' + this.escapeHTML(essSc) + 'đ</b></div>' : '') +
                    '</div>' +
                    '<div style="background:#0f172a;color:#ffffff;padding:7px 16px;border-radius:12px;text-align:right;">' +
                        '<span style="font-size:9px;font-weight:800;color:#94a3b8;text-transform:uppercase;display:block;">Tổng kết công bố</span>' +
                        '<b style="font-size:17px;color:#34d399;">' + this.escapeHTML(finalSc) + ' / 10</b>' +
                    '</div>' +
                '</div>' +
                '<div class="ec-fb-body" id="educore-fb-math-body">' + bodyHtml + '</div>' +
                '<div class="ec-fb-foot">' +
                    '<button type="button" onclick="EduCore.closeFeedbackModal()" style="background:#0f172a;color:#ffffff;border:none;padding:9px 20px;border-radius:12px;font-size:12px;font-weight:900;cursor:pointer;text-transform:uppercase;">Đã xem & Ghi nhớ lỗi sai ✓</button>' +
                '</div>' +
            '</div>';

        ov.style.display = 'flex';
        setTimeout(function() {
            self.renderMathInBox(document.getElementById('educore-fb-math-body'));
        }, 60);
    },

    // Kiểm tra học sinh có đang thi thật trên Arena hay không (chống F5 giữa giờ thi)
    isInActiveExam: function() {
        var examScr = document.getElementById('exam-screen');
        if (!examScr) return false;
        var st = window.getComputedStyle ? window.getComputedStyle(examScr) : examScr.style;
        var isHidden = examScr.className.indexOf('hidden') !== -1 || (st && st.display === 'none');
        return !isHidden;
    },

    // Xóa sạch Cache PWA + Service Worker và tải lại trang vượt cache Safari iOS 12
    forceClearAndReload: function(targetVer) {
        try {
            if (targetVer) localStorage.setItem('eduMasterAppVersion', String(targetVer));
        } catch (e) {}

        var doReload = function() {
            var base = window.location.href.split('#')[0];
            var clean = base.replace(/([?&])_sync=\d+/g, '$1').replace(/[?&]$/, '');
            var sep = clean.indexOf('?') !== -1 ? '&' : '?';
            window.location.replace(clean + sep + '_sync=' + Date.now());
        };

        var tasks = [];
        try {
            if (window.caches && typeof window.caches.keys === 'function') {
                tasks.push(window.caches.keys().then(function(names) {
                    return Promise.all(names.map(function(n) { return window.caches.delete(n); }));
                }).catch(function() {}));
            }
            if (navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === 'function') {
                tasks.push(navigator.serviceWorker.getRegistrations().then(function(regs) {
                    return Promise.all(regs.map(function(r) { return r.update().catch(function() {}); }));
                }).catch(function() {}));
            }
        } catch (e) {}

        if (tasks.length > 0 && typeof Promise !== 'undefined') {
            Promise.all(tasks).then(doReload, doReload);
            setTimeout(doReload, 1800);
        } else {
            doReload();
        }
    },

    // Lắng nghe lệnh ép đồng bộ toàn hệ thống từ Admin (system_meta/appVersion)
    watchAppVersion: function() {
        var db = this.getDB();
        if (!db || this._watchingAppVersion) return;
        this._watchingAppVersion = true;
        var self = this;

        db.ref('system_meta/appVersion').on('value', function(snap) {
            var data = snap.val();
            if (!data || !data.version) return;
            var cloudVer = String(data.version);
            var localVer = '';
            var hasUser = false;
            try {
                localVer = localStorage.getItem('eduMasterAppVersion') || '';
                hasUser = !!localStorage.getItem('eduMasterLastUser');
            } catch (e) {}

            if (!localVer && !hasUser) {
                try { localStorage.setItem('eduMasterAppVersion', cloudVer); } catch (e) {}
                return;
            }
            if (localVer === cloudVer) return;

            try { localStorage.setItem('eduMasterAppVersion', cloudVer); } catch (e) {}

            var isAdminPage = window.location.pathname.toLowerCase().indexOf('admin.html') !== -1;
            if (isAdminPage) {
                self.showToast('✅ Đã phát lệnh đồng bộ phiên bản ' + cloudVer + ' tới toàn hệ thống!', 'success');
                return;
            }

            if (self.isInActiveExam()) {
                self.showToast('🚀 Hệ thống có bản cập nhật mới. Em cứ yên tâm thi xong rồi bấm cập nhật nhé!', 'info', '🔄 Cập nhật ngay', function() {
                    self.forceClearAndReload(cloudVer);
                });
                return;
            }

            var noteTxt = data.note ? (' (' + data.note + ')') : '';
            self.showToast('🚀 Đang đồng bộ bản cập nhật mới nhất' + noteTxt + ' trong 3 giây...', 'info');
            setTimeout(function() {
                self.forceClearAndReload(cloudVer);
            }, 2800);
        });
    },

    // Nút bấm 1 chạm dùng trong admin.html để ép toàn trường cập nhật
    pushForceSyncFromAdmin: function(customNote) {
        var db = this.getDB();
        if (!db) return this.showToast('Chưa kết nối Firebase!', 'error');
        var note = customNote;
        if (note === undefined) {
            note = prompt('Nhập ghi chú ngắn cho bản cập nhật (có thể để trống):', 'Cập nhật tính năng mới');
            if (note === null) return;
        }
        var newVer = 'v_' + Date.now();
        var self = this;
        db.ref('system_meta/appVersion').set({
            version: newVer,
            note: String(note || '').trim(),
            updatedAt: Date.now()
        }).then(function() {
            try { localStorage.setItem('eduMasterAppVersion', newVer); } catch (e) {}
            self.showToast('🚀 Đã gửi lệnh ép đồng bộ toàn trường thành công!', 'success');
        }).catch(function(err) {
            self.showToast('Lỗi gửi lệnh đồng bộ: ' + (err && err.message ? err.message : err), 'error');
        });
    }
};

// Tự động kích hoạt bộ lắng nghe đồng bộ phiên bản trên mọi trang
(function autoBootAppVersionSync() {
    var start = function() {
        setTimeout(function() {
            if (window.EduCore && typeof window.EduCore.watchAppVersion === 'function') {
                window.EduCore.watchAppVersion();
            }
        }, 1200);
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
