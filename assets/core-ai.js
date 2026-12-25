// ============================================================================
// EDUMASTER 2026 - KHIÊN POLYFILL IOS 12 & CỔNG HYBRID AI V4.2 (ES5 SAFE)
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

window.EduAI = {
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

    // Băm FNV-1a 32-bit chuẩn ES5 để chống đụng độ dedupKey khi chung tiền tố dài
    _hashStr: function(str) {
        var h = 2166136261;
        var s = String(str || '');
        for (var i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
        }
        return (h >>> 0).toString(36);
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
        // Ưu tiên V4.3: Vercel Edge SIN1 -> Cloudflare Worker V4 -> GAS USA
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
        // mở hé 1 trạm nhanh hết hạn sớm nhất để thăm dò trước khi phải rơi sang GAS 42s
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

        // Ghim ưu tiên trạm nhanh vừa thành công (Vercel hoặc Worker); GAS luôn là phao cuối
        if (prefId && prefId !== "gas") {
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
            if (nodeId !== "gas") {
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

    // Gọi 1 trạm hỗ trợ cả Streaming SSE (V4.2) lẫn JSON trọn gói (GAS & Safari iOS 12)
    fetchSingleNodeV4: function(node, bodyObj, timeoutMs, onChunk, onFirstToken, allowStream, onConnected) {
        var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        var timer = null;
        var limit = timeoutMs || this.TIMEOUT_MS;

        var payloadObj = {};
        for (var k in bodyObj) {
            if (Object.prototype.hasOwnProperty.call(bodyObj, k)) payloadObj[k] = bodyObj[k];
        }
        if (allowStream !== false && !node.isGas && typeof ReadableStream !== 'undefined' && typeof TextDecoder !== 'undefined') {
            payloadObj.stream = true;
        }

        var fetchPromise = new Promise(function(resolve, reject) {
            timer = setTimeout(function() {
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

                // Nhánh 1: Streaming SSE (Vercel Edge SIN1 & Cloudflare Worker)
                if (httpStatus === 200 && ctype.indexOf('text/event-stream') !== -1 && res.body && res.body.getReader) {
                    var reader = res.body.getReader();
                    var decoder = new TextDecoder('utf-8');
                    var fullText = '';
                    var streamModel = '';
                    var streamTrace = null;
                    var firedFirstToken = false;
                    var buf = '';
                    var isTrunc = false;

                    function handleSseLine(rawLine) {
                        var line = String(rawLine || '').trim();
                        if (line.indexOf('data:') !== 0) return '';
                        var dataStr = line.slice(5).trim();
                        if (!dataStr || dataStr === '[DONE]') return '';
                        try {
                            var ev = JSON.parse(dataStr);
                            if (ev.model) streamModel = String(ev.model);
                            if (ev.trace) streamTrace = ev.trace;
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
                            if (ev.truncated) isTrunc = true;
                            if (ev.error) return String(ev.error);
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
                                        clearTimeout(timer);
                                        reject(new Error(tailErr));
                                        return;
                                    }
                                }
                                clearTimeout(timer);
                                if (fullText) {
                                    resolve({
                                        httpStatus: 200,
                                        data: { status: 'success', text: fullText, model: streamModel, truncated: isTrunc, trace: streamTrace }
                                    });
                                } else {
                                    reject(new Error('Luồng SSE trống từ ' + node.label));
                                }
                                return;
                            }
                            buf += decoder.decode(chunk.value, { stream: true });
                            var lines = buf.split('\n');
                            buf = lines.pop() || '';
                            for (var i = 0; i < lines.length; i++) {
                                var sseErr = handleSseLine(lines[i]);
                                if (sseErr) {
                                    clearTimeout(timer);
                                    reject(new Error(sseErr));
                                    return;
                                }
                            }
                            return readLoop();
                        });
                    }
                    return readLoop();
                }

                // Nhánh 2: JSON trọn gói (GAS USA & Safari iOS 12)
                return res.text().then(function(rawText) {
                    clearTimeout(timer);
                    var parsed = {};
                    try { parsed = JSON.parse(rawText); } catch (e) { parsed = { status: 'error', error: rawText.slice(0, 120) }; }
                    resolve({ httpStatus: httpStatus, data: parsed });
                });
            }).catch(function(err) {
                clearTimeout(timer);
                reject(err);
            });
        });

        return {
            promise: fetchPromise,
            abort: function() {
                if (timer) clearTimeout(timer);
                if (controller) { try { controller.abort(); } catch (e) {} }
            }
        };
    },

    stripHiddenDraft: function(rawText) {
        return String(rawText || '')
            .replace(/\[NHAP\][\s\S]*?\[\/NHAP\]/gi, '')
            .trim();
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
        if (options.preferredModel) {
            bodyObj.preferredModel = String(options.preferredModel);
        }
        if (hasImages) {
            bodyObj.images = options.images;
        }

        // Khóa chống bấm đúp theo hash toàn bộ nội dung + tham số (không đụng độ tiền tố dài)
        var dedupRaw = promptStr + '\x00' + sysStr + '\x00' + temperature + '\x00' +
            (hasExplicitMaxTokens ? options.maxOutputTokens : '') + '\x00' +
            bodyObj.taskType + '\x00' + (bodyObj.preferredModel || '');
        var dedupKey = (hasImages || options.noDedup) ? '' : (this._hashStr(dedupRaw) + '_' + dedupRaw.length + '|' + bodyObj.taskType);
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

            var allowStream = (options.stream !== false);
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
                                if (data && data.status === "success" && data.text) {
                                    settled = true;
                                    if (hedgeTimer) clearTimeout(hedgeTimer);
                                    for (var j = 0; j < handles.length; j++) {
                                        if (handles[j] !== h) handles[j].abort();
                                    }
                                    if (typeof options.onChunk === 'function' && streamOwnerIdx !== idx) {
                                        try { options.onChunk(data.text); } catch (e) {}
                                    }
                                    self.markNodeSuccess(node.id);
                                    resolve({
                                        text: data.text,
                                        channel: node.label,
                                        model: data.model || "",
                                        truncated: Boolean(data.truncated),
                                        trace: data.trace || null
                                    });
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
                    if (fData && fData.status === "success" && fData.text) {
                        self.markNodeSuccess(fNode.id);
                        return {
                            text: fData.text,
                            channel: fNode.label,
                            model: fData.model || "",
                            truncated: Boolean(fData.truncated),
                            trace: fData.trace || null
                        };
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
