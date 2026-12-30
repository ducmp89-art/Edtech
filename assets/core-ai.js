// ============================================================================
// EDUMASTER 2026 - KHIÊN POLYFILL IOS 12 & CỔNG HYBRID AI V5.0 (ES5 SAFE)
// Tầng 0 (L1 IndexedDB Cache) + Hedged Racing + Gateway V5.0 Multi-Provider
// Dùng chung cho: snote.html, admin.html, arena.html, roadmap.html, exam.html
// ============================================================================

(function() {
    // 1. Vá String.prototype.replaceAll (Safari < 13.1 chưa có)
    if (!String.prototype.replaceAll) {
        String.prototype.replaceAll = function(search, replacement) {
            var target = String(this);
            if (Object.prototype.toString.call(search) === '[object RegExp]') {
                if (!search.global) {
                    throw new TypeError('replaceAll must be called with a global RegExp');
                }
                return target.replace(search, replacement);
            }
            return target.split(String(search)).join(String(replacement));
        };
    }

    // 2. Vá Object.fromEntries (Safari < 12.1 / iOS 12.0-12.1 chưa có)
    if (!Object.fromEntries) {
        Object.fromEntries = function(entries) {
            var obj = {};
            if (!entries) return obj;
            var arr = Array.from ? Array.from(entries) : entries;
            for (var i = 0; i < arr.length; i++) {
                var pair = arr[i];
                if (pair && pair.length >= 2) obj[pair[0]] = pair[1];
            }
            return obj;
        };
    }

    // 3. Vá Promise.allSettled (Safari < 13 chưa có)
    if (typeof Promise !== 'undefined' && !Promise.allSettled) {
        Promise.allSettled = function(promises) {
            var wrapped = [];
            for (var i = 0; i < promises.length; i++) {
                wrapped.push(
                    Promise.resolve(promises[i]).then(
                        function(val) { return { status: 'fulfilled', value: val }; },
                        function(err) { return { status: 'rejected', reason: err }; }
                    )
                );
            }
            return Promise.all(wrapped);
        };
    }

    // 4. Vá DOMTokenList.prototype.replace (Bảo vệ classList.replace trên WebView cũ)
    if (typeof DOMTokenList !== 'undefined' && !DOMTokenList.prototype.replace) {
        DOMTokenList.prototype.replace = function(oldToken, newToken) {
            if (!this.contains(oldToken)) return false;
            this.remove(oldToken);
            this.add(newToken);
            return true;
        };
    }
})();

// ============================================================================
// TẦNG 0: L1 DEVICE CACHE TRÊN INDEXEDDB (ES5 & SAFARI IOS 12 SAFE, TTL 7 NGÀY)
// ============================================================================
var _EduAICacheIDB = {
    DB_NAME: 'edumaster_ai_cache_v5',
    STORE_NAME: 'responses',
    DEFAULT_TTL_MS: 7 * 24 * 60 * 60 * 1000,
    MAX_ITEMS: 150,
    _dbPromise: null,

    _open: function() {
        if (this._dbPromise) return this._dbPromise;
        if (typeof window === 'undefined' || !window.indexedDB) {
            return Promise.resolve(null);
        }
        var self = this;
        this._dbPromise = new Promise(function(resolve) {
            try {
                var req = window.indexedDB.open(self.DB_NAME, 1);
                req.onupgradeneeded = function(e) {
                    try {
                        var db = e.target.result;
                        if (!db.objectStoreNames.contains(self.STORE_NAME)) {
                            db.createObjectStore(self.STORE_NAME, { keyPath: 'k' });
                        }
                    } catch (ue) {}
                };
                req.onsuccess = function(e) { resolve(e.target.result); };
                req.onerror = function() { resolve(null); };
            } catch (err) {
                resolve(null);
            }
        });
        return this._dbPromise;
    },

    get: function(key) {
        var self = this;
        return this._open().then(function(db) {
            if (!db) return null;
            return new Promise(function(resolve) {
                try {
                    var tx = db.transaction(self.STORE_NAME, 'readonly');
                    var store = tx.objectStore(self.STORE_NAME);
                    var req = store.get(key);
                    req.onsuccess = function() {
                        var rec = req.result;
                        if (!rec || !rec.text || (rec.exp && Date.now() > rec.exp)) {
                            resolve(null);
                            return;
                        }
                        resolve(rec);
                    };
                    req.onerror = function() { resolve(null); };
                } catch (e) {
                    resolve(null);
                }
            });
        });
    },

    set: function(key, valObj, ttlMs) {
        var self = this;
        var life = (typeof ttlMs === 'number' && ttlMs > 0) ? ttlMs : this.DEFAULT_TTL_MS;
        return this._open().then(function(db) {
            if (!db) return;
            try {
                var tx = db.transaction(self.STORE_NAME, 'readwrite');
                var store = tx.objectStore(self.STORE_NAME);
                store.put({
                    k: key,
                    text: valObj.text,
                    model: valObj.model || '',
                    provider: valObj.provider || '',
                    lane: valObj.lane || '',
                    savedAt: Date.now(),
                    exp: Date.now() + life
                });
                // Dọn nhẹ khi kho vượt quá MAX_ITEMS để bảo vệ dung lượng iPad cũ
                var countReq = store.count();
                countReq.onsuccess = function() {
                    if (countReq.result > self.MAX_ITEMS) {
                        var cursorReq = store.openCursor();
                        var removed = 0;
                        var limitRemove = 30;
                        cursorReq.onsuccess = function(ev) {
                            var cursor = ev.target.result;
                            if (cursor && removed < limitRemove) {
                                cursor.delete();
                                removed++;
                                cursor.continue();
                            }
                        };
                    }
                };
            } catch (e) {}
        });
    },

    clear: function() {
        var self = this;
        return this._open().then(function(db) {
            if (!db) return;
            try {
                var tx = db.transaction(self.STORE_NAME, 'readwrite');
                tx.objectStore(self.STORE_NAME).clear();
            } catch (e) {}
        });
    }
};

window.EduAI = {
    VERSION: "V5.0",
    VERCEL_URL: "https://edumaster-ai-sin1.vercel.app/api/ai",
    WORKER_URL: "https://snote-ai.ducmp89.workers.dev/",
    GAS_URL: "https://script.google.com/macros/s/AKfycbyvK8PMNiIEq3cVz9luMIVHM94mD_N3Byon1O1ZCQv4ucHTOXyoZHUMHWMCvPJV8FAa/exec",
    GAS_BACKUP_URL: "",
    TIMEOUT_MS: 55000,
    KEY_PREF: "edumaster_best_ai_node_v4",
    KEY_DEAD: "edumaster_dead_ai_nodes_v4",
    TTL_MS: 30 * 60 * 1000,
    _warmedUp: false,
    _inFlightRequests: {},

    clearDeviceCache: function() {
        return _EduAICacheIDB.clear();
    },

    // Lưu xuyên tab bằng localStorage, fallback về sessionStorage nếu trình duyệt chặn
    _readStore: function(key) {
        try {
            if (window.localStorage) return window.localStorage.getItem(key);
        } catch (e) {}
        try {
            if (window.sessionStorage) return window.sessionStorage.getItem(key);
        } catch (e) {}
        return null;
    },

    _writeStore: function(key, val) {
        try {
            if (window.localStorage) {
                window.localStorage.setItem(key, val);
                return;
            }
        } catch (e) {}
        try {
            if (window.sessionStorage) window.sessionStorage.setItem(key, val);
        } catch (e) {}
    },

    // Băm FNV-1a 32-bit chuẩn ES5 để chống đụng độ dedupKey / cacheKey khi chung tiền tố dài
    _hashStr: function(str) {
        var h = 2166136261;
        var s = String(str || '');
        for (var i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
        }
        return (h >>> 0).toString(36);
    },

    _isSuccessPayload: function(data) {
        return Boolean(data && (data.status === "success" || data.ok === true) && data.text);
    },

    warmUpNodes: function() {
        if (this._warmedUp) return;
        this._warmedUp = true;
        var nodes = this.getOrderedNodes();
        for (var i = 0; i < nodes.length; i++) {
            if (nodes[i].isGas) continue;
            try {
                fetch(nodes[i].url + "?ping=1", { method: "GET", mode: "no-cors" }).catch(function() {});
            } catch (e) {}
        }
    },

    _getDeadEntry: function(deadMap, nodeId) {
        var raw = deadMap ? deadMap[nodeId] : null;
        if (!raw) return { exp: 0, fails: 0, lastFail: 0, reason: '' };
        if (typeof raw === 'number') {
            return { exp: raw, fails: 2, lastFail: 0, reason: 'legacy' };
        }
        return {
            exp: Number(raw.exp || 0),
            fails: Number(raw.fails || 0),
            lastFail: Number(raw.lastFail || 0),
            reason: String(raw.reason || '')
        };
    },

    getOrderedNodes: function() {
        var all = [];
        // Ưu tiên V5.0: Vercel Edge SIN1 -> Cloudflare Worker V4 -> GAS USA
        if (this.VERCEL_URL) all.push({ id: "vercel", label: "Vercel Edge SIN1", url: this.VERCEL_URL, isGas: false });
        if (this.WORKER_URL) all.push({ id: "worker", label: "Cloudflare Worker", url: this.WORKER_URL, isGas: false });
        var gasUrl = this.GAS_URL || this.GAS_BACKUP_URL;
        if (gasUrl) all.push({ id: "gas", label: "Google Apps Script", url: gasUrl, isGas: true });

        var now = Date.now();
        var prefId = "";
        var deadMap = {};
        try {
            var pObj = JSON.parse(this._readStore(this.KEY_PREF) || "{}");
            if (pObj && pObj.id && pObj.exp > now) prefId = pObj.id;
            deadMap = JSON.parse(this._readStore(this.KEY_DEAD) || "{}") || {};
        } catch (e) {}

        var self = this;
        var alive = all.filter(function(n) {
            var entry = self._getDeadEntry(deadMap, n.id);
            return !(entry.exp && entry.exp > now);
        });

        // Cơ chế Half-Open: nếu cả Vercel và Worker đều đang cooldown (không phải 451),
        // mở hé 1 trạm nhanh hết hạn sớm nhất để thăm dò trước khi phải rơi sang GAS
        var hasAliveFast = false;
        for (var ai = 0; ai < alive.length; ai++) {
            if (!alive[ai].isGas) { hasAliveFast = true; break; }
        }
        if (!hasAliveFast) {
            var probeNode = null;
            var bestExp = Infinity;
            for (var hi = 0; hi < all.length; hi++) {
                if (all[hi].isGas) continue;
                var hEntry = self._getDeadEntry(deadMap, all[hi].id);
                if (hEntry.reason === '451') continue;
                if (hEntry.exp < bestExp) {
                    bestExp = hEntry.exp;
                    probeNode = all[hi];
                }
            }
            if (probeNode) alive.unshift(probeNode);
        }
        if (alive.length === 0) alive = all;

        // Luôn giữ Vercel Edge SIN1 ở vị trí số 1 khi còn khỏe (tránh Worker ghim đè mất 11 key + Redis 30 phút)
        var hasAliveVercel = false;
        for (var vi = 0; vi < alive.length; vi++) {
            if (alive[vi].id === "vercel") { hasAliveVercel = true; break; }
        }
        if (prefId && prefId !== "gas" && (!hasAliveVercel || prefId === "vercel")) {
            alive.sort(function(a, b) {
                if (a.id === prefId) return -1;
                if (b.id === prefId) return 1;
                return 0;
            });
        }
        return alive;
    },

    markNodeSuccess: function(nodeId) {
        try {
            if (nodeId === "vercel") {
                this._writeStore(this.KEY_PREF, JSON.stringify({ id: nodeId, exp: Date.now() + this.TTL_MS }));
            }
            var deadMap = JSON.parse(this._readStore(this.KEY_DEAD) || "{}") || {};
            delete deadMap[nodeId];
            this._writeStore(this.KEY_DEAD, JSON.stringify(deadMap));
        } catch (e) {}
    },

    markNodeDead: function(nodeId, customMs, opts) {
        try {
            var options = opts || {};
            var now = Date.now();
            var deadMap = JSON.parse(this._readStore(this.KEY_DEAD) || "{}") || {};
            var prev = this._getDeadEntry(deadMap, nodeId);

            if (options.force) {
                deadMap[nodeId] = {
                    exp: now + (customMs || 5 * 60 * 1000),
                    fails: 99,
                    lastFail: now,
                    reason: String(options.reason || '451')
                };
            } else {
                // Chỉ kích hoạt cooldown 25s khi lỗi tạm thời >= 2 lần liên tiếp trong 60 giây
                var fails = (prev.lastFail && (now - prev.lastFail) <= 60000) ? (prev.fails + 1) : 1;
                var cooldown = (fails >= 2) ? (customMs || 25 * 1000) : 0;
                deadMap[nodeId] = {
                    exp: cooldown > 0 ? (now + cooldown) : 0,
                    fails: fails,
                    lastFail: now,
                    reason: String(options.reason || 'temp')
                };
                // Gỡ ghim ưu tiên nếu trạm vừa vấp lỗi để lượt sau ưu tiên trạm đang khỏe
                try {
                    var pObj = JSON.parse(this._readStore(this.KEY_PREF) || "{}");
                    if (pObj && pObj.id === nodeId) this._writeStore(this.KEY_PREF, "{}");
                } catch (pe) {}
            }
            this._writeStore(this.KEY_DEAD, JSON.stringify(deadMap));
        } catch (e) {}
    },

    fetchWithTimeout: function(url, options, timeoutMs) {
        var limit = timeoutMs || this.TIMEOUT_MS;
        var timer = null;
        var timeoutPromise = new Promise(function(_, reject) {
            timer = setTimeout(function() {
                reject(new Error('Quá thời gian chờ phản hồi AI (' + Math.round(limit / 1000) + 's)'));
            }, limit);
        });

        return Promise.race([fetch(url, options), timeoutPromise]).then(
            function(res) {
                if (timer) clearTimeout(timer);
                return res;
            },
            function(err) {
                if (timer) clearTimeout(timer);
                throw err;
            }
        );
    },

    // Gọi 1 trạm hỗ trợ cả Streaming SSE (V5.0/V4.2) lẫn JSON trọn gói (GAS & Safari iOS 12)
    fetchSingleNodeV4: function(node, bodyObj, timeoutMs, onChunk, onFirstToken, allowStream, onConnected) {
    var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        var timer = null;
        var idleTimer = null;
        var hardTimer = null;
        var limit = timeoutMs || this.TIMEOUT_MS;
        var clearAllTimers = function() {
            if (timer) { clearTimeout(timer); timer = null; }
            if (idleTimer) { clearTimeout(idleTimer); idleTimer = null; }
            if (hardTimer) { clearTimeout(hardTimer); hardTimer = null; }
        };

        var payloadObj = {};
        for (var k in bodyObj) {
            if (Object.prototype.hasOwnProperty.call(bodyObj, k)) payloadObj[k] = bodyObj[k];
        }
        // Chế độ council bắt buộc chạy JSON trọn gói để lấy đủ đối chứng 2 bộ não
        if (allowStream !== false && !payloadObj.council && !node.isGas && typeof ReadableStream !== 'undefined' && typeof TextDecoder !== 'undefined') {
            payloadObj.stream = true;
        }

        var fetchPromise = new Promise(function(resolve, reject) {
            timer = setTimeout(function() {
                clearAllTimers();
                if (controller) { try { controller.abort(); } catch (e) {} }
                reject(new Error('Quá thời gian chờ trạm ' + node.label + ' (' + Math.round(limit / 1000) + 's)'));
            }, limit);

            var fetchOpts = {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payloadObj)
            };
            if (controller) fetchOpts.signal = controller.signal;

            fetch(node.url, fetchOpts).then(function(res) {
                var httpStatus = res.status;
                var ctype = (res.headers && res.headers.get) ? String(res.headers.get('content-type') || '').toLowerCase() : '';
                if (httpStatus >= 200 && httpStatus < 300 && typeof onConnected === 'function') {
                    try { onConnected(); } catch (connErr) {}
                }

                // Nhánh 1: Streaming SSE (Vercel Edge SIN1 & Cloudflare Worker) dùng Idle Timeout + Trần cứng
                if (httpStatus === 200 && ctype.indexOf('text/event-stream') !== -1 && res.body && res.body.getReader) {
                    if (timer) { clearTimeout(timer); timer = null; }
                    var sseIdleMs = 40000;
                    var sseHardMs = Math.max(limit, 150000);
                    var resetSseIdle = function() {
                        if (idleTimer) clearTimeout(idleTimer);
                        idleTimer = setTimeout(function() {
                            clearAllTimers();
                            if (controller) { try { controller.abort(); } catch (e) {} }
                            reject(new Error('Luồng SSE ngưng phản hồi từ ' + node.label + ' (' + Math.round(sseIdleMs / 1000) + 's)'));
                        }, sseIdleMs);
                    };
                    hardTimer = setTimeout(function() {
                        clearAllTimers();
                        if (controller) { try { controller.abort(); } catch (e) {} }
                        reject(new Error('Quá tổng thời gian phiên SSE ' + node.label + ' (' + Math.round(sseHardMs / 1000) + 's)'));
                    }, sseHardMs);
                    resetSseIdle();

                    var reader = res.body.getReader();
                    var decoder = new TextDecoder('utf-8');
                    var fullText = '';
                    var streamModel = '';
                    var streamProvider = '';
                    var streamLane = '';
                    var streamCached = false;
                    var streamLatencyMs = 0;
                    var streamTrace = null;
                    var firedFirstToken = false;
                    var buf = '';
                    var isTrunc = false;
                    var streamFinishReason = '';
                    var receivedDone = false;

                    function handleSseLine(rawLine) {
                        var line = String(rawLine || '').trim();
                        if (line.indexOf('data:') !== 0) return '';
                        var dataStr = line.slice(5).trim();
                        if (!dataStr) return '';
                        if (dataStr === '[DONE]') {
                            receivedDone = true;
                            return '';
                        }
                        try {
                            var ev = JSON.parse(dataStr);
                            if (ev.done === true) receivedDone = true;
                            if (ev.model) streamModel = String(ev.model);
                            if (ev.provider) streamProvider = String(ev.provider);
                            if (ev.lane) streamLane = String(ev.lane);
                            if (ev.cached) streamCached = true;
                            if (ev.latencyMs) streamLatencyMs = Number(ev.latencyMs);
                            if (ev.trace) streamTrace = ev.trace;
                            if (ev.finishReason) streamFinishReason = String(ev.finishReason);
                            if (ev.text) {
                                if (!firedFirstToken) {
                                    firedFirstToken = true;
                                    if (typeof onFirstToken === 'function') {
                                        try { onFirstToken(); } catch (ftErr) {}
                                    }
                                }
                                fullText += ev.text;
                                if (typeof onChunk === 'function') {
                                    try { onChunk(fullText); } catch (cbErr) {}
                                }
                            }
                            if (ev.truncated || /^(length|max_tokens|recitation|safety|content_filter|other|timeout)$/i.test(streamFinishReason)) {
                                isTrunc = true;
                            }
                            if (ev.error) {
                                if (fullText && (ev.done === true || isTrunc)) {
                                    isTrunc = true;
                                    receivedDone = true;
                                    return '';
                                }
                                return String(ev.error);
                            }
                        } catch (e) {}
                        return '';
                    }

                    function readLoop() {
                        return reader.read().then(function(chunk) {
                            if (chunk.done) {
                                try { buf += decoder.decode(); } catch (e) {}
                                if (buf) {
                                    var tailErr = handleSseLine(buf);
                                    buf = '';
                                    if (tailErr) {
                                        clearAllTimers();
                                        reject(new Error(tailErr));
                                        return;
                                    }
                                }
                                clearAllTimers();
                                if (!receivedDone) {
                                    isTrunc = true;
                                    if (!streamFinishReason) streamFinishReason = 'SSE_PREMATURE_EOF';
                                }
                                if (fullText) {
                                    resolve({
                                        httpStatus: 200,
                                        data: {
                                            status: 'success',
                                            ok: true,
                                            text: fullText,
                                            model: streamModel,
                                            provider: streamProvider,
                                            lane: streamLane,
                                            cached: streamCached,
                                            latencyMs: streamLatencyMs,
                                            truncated: isTrunc,
                                            finishReason: streamFinishReason,
                                            trace: streamTrace
                                        }
                                    });
                                } else {
                                    reject(new Error('Luồng SSE trống từ ' + node.label));
                                }
                                return;
                            }
                            resetSseIdle();
                            buf += decoder.decode(chunk.value, { stream: true });
                            var lines = buf.split('\n');
                            buf = lines.pop() || '';
                            for (var i = 0; i < lines.length; i++) {
                                var sseErr = handleSseLine(lines[i]);
                                if (sseErr) {
                                    clearAllTimers();
                                    reject(new Error(sseErr));
                                    return;
                                }
                            }
                            return readLoop();
                        });
                    }
                    return readLoop();
                }

                // Nhánh 2: JSON trọn gói (Vercel V5.0 Chunked Heartbeat, GAS USA & Safari iOS 12)
                return res.text().then(function(rawText) {
                    clearAllTimers();
                    var parsed = {};
                    try { parsed = JSON.parse(rawText); } catch (e) { parsed = { status: 'error', error: rawText.slice(0, 120) }; }
                    resolve({ httpStatus: httpStatus, data: parsed });
                });
            }).catch(function(err) {
                clearAllTimers();
                reject(err);
            });
        });

        return {
            promise: fetchPromise,
            abort: function() {
                clearAllTimers();
                if (controller) { try { controller.abort(); } catch (e) {} }
            }
        };
    },

    stripHiddenDraft: function(rawText) {
        return String(rawText || '')
            .replace(/\[NHAP\][\s\S]*?\[\/NHAP\]/gi, '')
            .trim();
    },

    // Wrapper tương thích cho các module gọi EduAI.ask(promptString, opts)
    ask: function(promptString, opts) {
        var o = opts || {};
        return this.call(String(promptString || ''), o.systemInstruction || o.systemPrompt || '', o);
    },

    call: async function(prompt, systemInstruction, opts) {
        this.warmUpNodes();

        var options = (typeof opts === 'number') ? { temperature: opts } : (opts || {});
        var promptStr = String(prompt || '');
        var sysStr = String(systemInstruction || '');
        var temperature = (typeof options.temperature === 'number' && !isNaN(options.temperature))
            ? options.temperature
            : 0.35;
        var hasImages = Boolean(Array.isArray(options.images) && options.images.length > 0);
        var explicitTask = options.taskType ? String(options.taskType) : '';
        var hasExplicitMaxTokens = (typeof options.maxOutputTokens === 'number' && !isNaN(options.maxOutputTokens));

        // Không để regex <svg hạ nhầm tác vụ nặng khi caller đã truyền taskType hoặc maxOutputTokens > 2500
        var isFastTask = !hasImages && (
            explicitTask === 'fast_json' ||
            (!explicitTask && (
                (hasExplicitMaxTokens && options.maxOutputTokens <= 2500) ||
                (!hasExplicitMaxTokens && /trả về duy nhất 1 (đối tượng|mảng) json|<svg/i.test(promptStr))
            ))
        );

        var bodyObj = {
            action: "askAI",
            prompt: promptStr,
            systemInstruction: sysStr,
            temperature: temperature,
            taskType: explicitTask || (hasImages ? 'vision_ocr' : (isFastTask ? 'fast_json' : 'heavy_author'))
        };
        if (hasExplicitMaxTokens) {
            bodyObj.maxOutputTokens = options.maxOutputTokens;
        }
        if (options.preferredProvider) {
            bodyObj.preferredProvider = String(options.preferredProvider).trim().toLowerCase();
        }
        if (options.preferredModel) {
            bodyObj.preferredModel = String(options.preferredModel).trim();
        }
        if (options.jsonMode === true) {
            bodyObj.jsonMode = true;
        }
        if (options.council === true) {
            bodyObj.council = true;
        }
        if (options.noCache === true) {
            bodyObj.noCache = true;
        }
        if (hasImages) {
            bodyObj.images = options.images;
        }

        // Khóa chống bấm đúp & khóa L1 IndexedDB Cache theo hash toàn bộ nội dung + tham số
        var dedupRaw = promptStr + '\x00' + sysStr + '\x00' + temperature + '\x00' +
            (hasExplicitMaxTokens ? options.maxOutputTokens : '') + '\x00' +
            bodyObj.taskType + '\x00' + (bodyObj.preferredProvider || '') + '\x00' +
            (bodyObj.preferredModel || '') + '\x00' +
            (bodyObj.jsonMode ? '1' : '0') + '\x00' + (bodyObj.council ? '1' : '0');
        var hashKey = this._hashStr(dedupRaw) + '_' + dedupRaw.length + '|' + bodyObj.taskType;
        var dedupKey = (hasImages || options.noDedup) ? '' : hashKey;

        // TẦNG 0: Kiểm tra L1 Device Cache trên IndexedDB (0ms - 0 API Call)
        var canUseDeviceCache = !hasImages && !options.noCache && !options.council &&
            !bodyObj.preferredProvider && !bodyObj.preferredModel &&
            temperature <= 0.45 && promptStr.length >= 12;
        if (canUseDeviceCache) {
            try {
                var cachedRec = await _EduAICacheIDB.get(hashKey);
                if (cachedRec && cachedRec.text) {
                    if (typeof options.onChunk === 'function') {
                        try { options.onChunk(cachedRec.text); } catch (ccErr) {}
                    }
                    return {
                        text: cachedRec.text,
                        channel: 'L1 IndexedDB Cache',
                        model: cachedRec.model || 'device-cache',
                        provider: 'device-cache',
                        lane: 'l1-cache',
                        cached: true,
                        truncated: false,
                        latencyMs: 5,
                        trace: ['HIT:L1_INDEXEDDB']
                    };
                }
            } catch (idbErr) {}
        }

        if (dedupKey && this._inFlightRequests[dedupKey]) {
            return this._inFlightRequests[dedupKey];
        }

        var emitStatus = function(msg) {
            if (typeof options.onStatus === 'function') {
                try { options.onStatus(msg); } catch (e) {}
            }
        };

        var self = this;
        var runPromise = (async function() {
            var timeoutMs = (typeof options.timeoutMs === 'number' && options.timeoutMs > 5000)
                ? options.timeoutMs
                : (self.TIMEOUT_MS || 55000);
            var hedgeDelayMs = 4000;
            var nodes = self.getOrderedNodes();
            var errNotes = [];

            var allowStream = (options.stream !== false && !bodyObj.council);
            var fastNodes = [];
            var backupNodes = [];
            var fastIds = {};
            for (var i = 0; i < nodes.length; i++) {
                if (nodes[i].isGas) backupNodes.push(nodes[i]);
                else {
                    fastNodes.push(nodes[i]);
                    fastIds[nodes[i].id] = true;
                }
            }
            if (self.VERCEL_URL && !fastIds.vercel) errNotes.push("Vercel Edge SIN1: đang tạm nghỉ cooldown");
            if (self.WORKER_URL && !fastIds.worker) errNotes.push("Cloudflare Worker: đang tạm nghỉ cooldown");

            function buildResultObj(node, data) {
                var out = {
                    text: data.text,
                    channel: data.channel || node.label,
                    model: data.model || "",
                    provider: data.provider || "",
                    lane: data.lane || "",
                    cached: Boolean(data.cached),
                    truncated: Boolean(data.truncated),
                    finishReason: data.finishReason || "",
                    latencyMs: data.latencyMs || 0,
                    council: data.council || null,
                    trace: data.trace || null
                };
                var isPriorityTask = (
                    bodyObj.taskType === 'deep_reasoning' ||
                    out.lane === 'priority' ||
                    out.lane === 'council'
                );
                var isTopReasoningModel = (
                    out.provider === 'gemini' &&
                    (out.model === 'gemini-3-flash-preview' || out.model === 'gemini-helium')
                );
                var isTrustedForDeviceCache = isPriorityTask
                    ? (out.provider === 'cache' || isTopReasoningModel)
                    : (
                        bodyObj.taskType === 'reflex' ||
                        out.lane === 'reflex' ||
                        !out.provider ||
                        out.provider === 'gemini' ||
                        out.provider === 'cache' ||
                        (out.provider === 'cloudflare' && out.model === '@cf/google/gemma-4-26b-a4b-it')
                    );
                if (canUseDeviceCache && !out.truncated && isTrustedForDeviceCache) {
                    _EduAICacheIDB.set(hashKey, out, options.cacheTtlMs);
                }
                return out;
            }

            // Đua song song có trễ (Hedged Racing) giữa Vercel Edge SIN1 & Cloudflare Worker
            if (fastNodes.length >= 2) {
                try {
                    var winner = await new Promise(function(resolve, reject) {
                        var settled = false;
                        var failedCount = 0;
                        var handles = [];
                        var hedgeTimer = null;
                        var streamOwnerIdx = -1;
                        var latestTexts = ['', ''];

                        function makeSafeOnChunk(idx) {
                            if (typeof options.onChunk !== 'function') return null;
                            return function(textSoFar) {
                                latestTexts[idx] = textSoFar;
                                if (settled) return;
                                if (streamOwnerIdx === -1) streamOwnerIdx = idx;
                                if (streamOwnerIdx === idx) {
                                    try { options.onChunk(textSoFar); } catch (e) {}
                                }
                            };
                        }

                        function launchNode(idx) {
                            if (settled || !fastNodes[idx]) return;
                            var node = fastNodes[idx];
                            if (idx === 1) emitStatus('Đang gọi song song trạm ' + node.label + '...');
                            var clearHedge = function() {
                                if (hedgeTimer) {
                                    clearTimeout(hedgeTimer);
                                    hedgeTimer = null;
                                }
                            };
                            var onConnectedCb = (idx === 0) ? clearHedge : null;
                            var onFirstTok = (idx === 0) ? clearHedge : null;
                            var h = self.fetchSingleNodeV4(node, bodyObj, timeoutMs, makeSafeOnChunk(idx), onFirstTok, allowStream, onConnectedCb);
                            handles.push(h);

                            h.promise.then(function(resp) {
                                if (settled) return;
                                var data = resp && resp.data ? resp.data : {};
                                if (resp.httpStatus === 451 || (data && (data.code === "REGION_BLOCKED" || /location is not supported/i.test(String(data.error || ""))))) {
                                    self.markNodeDead(node.id, 5 * 60 * 1000, { force: true, reason: '451' });
                                    errNotes.push(node.label + ": Bị chặn vùng (451)");
                                    onNodeFail(idx);
                                    return;
                                }
                                if (self._isSuccessPayload(data)) {
                                    settled = true;
                                    if (hedgeTimer) clearTimeout(hedgeTimer);
                                    for (var j = 0; j < handles.length; j++) {
                                        if (handles[j] !== h) handles[j].abort();
                                    }
                                    if (typeof options.onChunk === 'function' && streamOwnerIdx !== idx) {
                                        try { options.onChunk(data.text); } catch (e) {}
                                    }
                                    self.markNodeSuccess(node.id);
                                    resolve(buildResultObj(node, data));
                                    return;
                                }
                                self.markNodeDead(node.id, 25 * 1000, { reason: 'temp' });
                                errNotes.push(node.label + ": " + ((data && data.error) ? data.error : ("HTTP " + resp.httpStatus)));
                                onNodeFail(idx);
                            }).catch(function(err) {
                                if (settled) return;
                                if (!err || err.name !== 'AbortError') {
                                    self.markNodeDead(node.id, 25 * 1000, { reason: 'temp' });
                                }
                                errNotes.push(node.label + ": " + ((err && err.message) ? err.message : "Lỗi kết nối"));
                                onNodeFail(idx);
                            });
                        }

                        function onNodeFail(idx) {
                            failedCount++;
                            if (streamOwnerIdx === idx) {
                                streamOwnerIdx = -1;
                                var otherIdx = (idx === 0) ? 1 : 0;
                                if (!settled && latestTexts[otherIdx] && typeof options.onChunk === 'function') {
                                    streamOwnerIdx = otherIdx;
                                    try { options.onChunk(latestTexts[otherIdx]); } catch (e) {}
                                }
                            }
                            if (idx === 0 && handles.length === 1 && !settled) {
                                if (hedgeTimer) clearTimeout(hedgeTimer);
                                launchNode(1);
                                return;
                            }
                            if (failedCount >= 2 && !settled) {
                                settled = true;
                                if (hedgeTimer) clearTimeout(hedgeTimer);
                                reject(new Error(errNotes.join(" | ")));
                            }
                        }

                        launchNode(0);
                        hedgeTimer = setTimeout(function() {
                            if (!settled && handles.length === 1) launchNode(1);
                        }, hedgeDelayMs);
                    });
                    return winner;
                } catch (raceErr) {}
            }

            // Fallback tuần tự cho trạm nhanh còn lại (nếu chỉ có 1) và GAS USA
            var fallbackList = (fastNodes.length === 1) ? fastNodes.concat(backupNodes) : backupNodes;
            for (var fi = 0; fi < fallbackList.length; fi++) {
                var fNode = fallbackList[fi];
                emitStatus('Đang chuyển sang trạm ' + fNode.label + '...');
                try {
                    var fResp = await self.fetchSingleNodeV4(fNode, bodyObj, timeoutMs, options.onChunk, null, allowStream).promise;
                    var fData = fResp && fResp.data ? fResp.data : {};
                    if (fResp.httpStatus === 451 || (fData && (fData.code === "REGION_BLOCKED" || /location is not supported/i.test(String(fData.error || ""))))) {
                        self.markNodeDead(fNode.id, 5 * 60 * 1000, { force: true, reason: '451' });
                        errNotes.push(fNode.label + ": Bị chặn vùng (451)");
                        continue;
                    }
                    if (self._isSuccessPayload(fData)) {
                        self.markNodeSuccess(fNode.id);
                        return buildResultObj(fNode, fData);
                    }
                    if (!fNode.isGas) self.markNodeDead(fNode.id, 25 * 1000, { reason: 'temp' });
                    errNotes.push(fNode.label + ": " + ((fData && fData.error) ? fData.error : ("HTTP " + fResp.httpStatus)));
                } catch (fErr) {
                    if (!fNode.isGas && (!fErr || fErr.name !== 'AbortError')) {
                        self.markNodeDead(fNode.id, 25 * 1000, { reason: 'temp' });
                    }
                    errNotes.push(fNode.label + ": " + ((fErr && fErr.message) ? fErr.message : "Lỗi kết nối"));
                }
            }

            var detail = errNotes.length > 0 ? (" (" + errNotes.join(" | ") + ")") : "";
            throw new Error("AI đang bận hoặc kết nối gián đoạn, vui lòng thử lại sau vài giây!" + detail);
        })();

        if (dedupKey) {
            this._inFlightRequests[dedupKey] = runPromise;
            runPromise.then(function() { delete self._inFlightRequests[dedupKey]; }, function() { delete self._inFlightRequests[dedupKey]; });
        }
        return runPromise;
    },

    // Định dạng an toàn 100% cho Safari iOS 12 (Không dùng Lookbehind, bảo vệ công thức LaTeX)
    formatText: function(str) {
        var escaped = String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

        var mathTokens = [];
        var protectedStr = escaped.replace(/(\$\$[\s\S]*?\$\$|\$[^\n$]+?\$)/g, function(match) {
            mathTokens.push(match);
            return "@@EDU_MATH_" + (mathTokens.length - 1) + "@@";
        });

        var formatted = protectedStr
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/(^|[^\*])\*([^\s\*][^\*\n]{0,160}?)\*(?!\*)/g, "$1<em>$2</em>");

        return formatted.replace(/@@EDU_MATH_(\d+)@@/g, function(_, idx) {
            return mathTokens[Number(idx)] || "";
        });
    },

    // Bóc tách cặp thẻ [TAG]...[/TAG] an toàn với LaTeX & cứu khối cuối nếu bị cắt cụt token
    extractTagBlocks: function(rawText, tagName, allowUnclosedLast) {
        var cleanSrc = this.stripHiddenDraft(rawText);
        var blocks = [];
        var safeTag = String(tagName || '').replace(/[^a-zA-Z0-9_-]/g, '');
        if (!safeTag) return blocks;

        var regex = new RegExp('\\[' + safeTag + '\\]([\\s\\S]*?)\\[\\/' + safeTag + '\\]', 'gi');
        var m;
        while ((m = regex.exec(cleanSrc)) !== null) {
            blocks.push((m[1] || '').trim());
        }

        if (blocks.length === 0 && allowUnclosedLast !== false) {
            var openRegex = new RegExp('\\[' + safeTag + '\\]([\\s\\S]+)$', 'i');
            var fallbackMatch = cleanSrc.match(openRegex);
            if (fallbackMatch && fallbackMatch[1]) {
                blocks.push(fallbackMatch[1].trim());
            }
        }
        return blocks;
    }
};

// Tự động làm ấm kết nối các trạm nhanh đang khỏe ngay khi nạp trang
setTimeout(function() {
    if (window.EduAI && window.EduAI.warmUpNodes) window.EduAI.warmUpNodes();
}, 300);

// ====================================================================
// CỔNG LƯU ẢNH TỰ LUẬN GOOGLE DRIVE (DÙNG CHUNG ARENA + S-NOTE + ADMIN)
// ====================================================================
window.EduMediaDrive = {
    GAS_URL: 'https://script.google.com/macros/s/AKfycbxHrbaY7gw6rGN2EJfvHNaMY0M29gl5KwiR8AWySKvHGyzCtztFrxCrID8c_a1uNn8kfA/exec',
    TIMEOUT_MS: 20000,

    _postWithTimeout: function(payloadObj) {
        var url = this.GAS_URL;
        var ms = this.TIMEOUT_MS;
        var timerId = null;
        var fetchPromise = fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payloadObj)
        }).then(function(res) { return res.json(); });

        var timeoutPromise = new Promise(function(_, reject) {
            timerId = setTimeout(function() { reject(new Error('Drive upload timeout')); }, ms);
        });

        return Promise.race([fetchPromise, timeoutPromise]).then(function(data) {
            if (timerId) clearTimeout(timerId);
            return data;
        }, function(err) {
            if (timerId) clearTimeout(timerId);
            throw err;
        });
    },

    upload: function(dataUrl, folderName) {
        if (!dataUrl || String(dataUrl).indexOf('data:image/') !== 0) {
            return Promise.resolve(dataUrl);
        }
        if (!this.GAS_URL || this.GAS_URL.indexOf('http') !== 0) {
            return Promise.resolve(dataUrl);
        }
        return this._postWithTimeout({
            action: 'upload',
            image: dataUrl,
            folder: folderName || 'arena'
        }).then(function(res) {
            if (res && res.ok && res.url) return res.url;
            return dataUrl;
        }).catch(function() {
            return dataUrl;
        });
    },

    toBase64ForAI: function(imgSrc) {
        if (!imgSrc) return Promise.resolve('');
        if (String(imgSrc).indexOf('data:image/') === 0) return Promise.resolve(imgSrc);
        if (String(imgSrc).indexOf('drive.google.com') === -1 || !this.GAS_URL || this.GAS_URL.indexOf('http') !== 0) {
            return Promise.resolve(imgSrc);
        }
        return this._postWithTimeout({
            action: 'get_base64',
            url: imgSrc
        }).then(function(res) {
            if (res && res.ok && res.dataUrl) return res.dataUrl;
            return imgSrc;
        }).catch(function() {
            return imgSrc;
        });
    }
};
