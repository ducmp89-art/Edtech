// ============================================================================
// EDUMASTER 2026 - KHIÊN POLYFILL IOS 12 & CỔNG HYBRID AI V4.1 (ES5 SAFE)
// Dùng chung cho: admin.html, arena.html, roadmap.html, exam.html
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
    TIMEOUT_MS: 55000,
    KEY_PREF: "edumaster_best_ai_node_v4",
    KEY_DEAD: "edumaster_dead_ai_nodes_v4",
    TTL_MS: 30 * 60 * 1000,
    _warmedUp: false,
    _inFlightRequests: {},

    warmUpNodes: function() {
        if (this._warmedUp) return;
        this._warmedUp = true;
        var urls = [];
        if (this.VERCEL_URL) urls.push(this.VERCEL_URL);
        if (this.WORKER_URL) urls.push(this.WORKER_URL);
        for (var i = 0; i < urls.length; i++) {
            try {
                fetch(urls[i] + "?ping=1", { method: "GET", mode: "no-cors" }).catch(function() {});
            } catch (e) {}
        }
    },

    getOrderedNodes: function() {
        var all = [];
        // Ưu tiên V4.1: Vercel Edge SIN1 -> Cloudflare Worker V4 -> GAS USA
        if (this.VERCEL_URL) all.push({ id: "vercel", label: "Vercel Edge SIN1", url: this.VERCEL_URL, isGas: false });
        if (this.WORKER_URL) all.push({ id: "worker", label: "Cloudflare Worker", url: this.WORKER_URL, isGas: false });
        if (this.GAS_URL) all.push({ id: "gas", label: "Google Apps Script", url: this.GAS_URL, isGas: true });

        var now = Date.now();
        var prefId = "";
        var deadMap = {};
        try {
            var pObj = JSON.parse(sessionStorage.getItem(this.KEY_PREF) || "{}");
            if (pObj && pObj.id && pObj.exp > now) prefId = pObj.id;
            deadMap = JSON.parse(sessionStorage.getItem(this.KEY_DEAD) || "{}") || {};
        } catch (e) {}

        var alive = all.filter(function(n) { return !(deadMap[n.id] && deadMap[n.id] > now); });
        if (alive.length === 0) alive = all;

        // Chỉ ghim ưu tiên Vercel hoặc Worker; GAS luôn giữ làm trạm dự phòng cuối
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
                sessionStorage.setItem(this.KEY_PREF, JSON.stringify({ id: nodeId, exp: Date.now() + this.TTL_MS }));
            }
            var deadMap = JSON.parse(sessionStorage.getItem(this.KEY_DEAD) || "{}") || {};
            delete deadMap[nodeId];
            sessionStorage.setItem(this.KEY_DEAD, JSON.stringify(deadMap));
        } catch (e) {}
    },

    markNodeDead: function(nodeId, customMs) {
        try {
            var deadMap = JSON.parse(sessionStorage.getItem(this.KEY_DEAD) || "{}") || {};
            deadMap[nodeId] = Date.now() + (customMs || this.TTL_MS);
            sessionStorage.setItem(this.KEY_DEAD, JSON.stringify(deadMap));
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

    // Gọi 1 trạm hỗ trợ cả Streaming SSE (V4.1) lẫn JSON trọn gói (GAS & Safari iOS 12)
    fetchSingleNodeV4: function(node, bodyObj, timeoutMs, onChunk) {
        var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        var timer = null;

        var payloadObj = {};
        for (var k in bodyObj) {
            if (Object.prototype.hasOwnProperty.call(bodyObj, k)) payloadObj[k] = bodyObj[k];
        }
        if (!node.isGas && typeof ReadableStream !== 'undefined' && typeof TextDecoder !== 'undefined') {
            payloadObj.stream = true;
        }

        var fetchPromise = new Promise(function(resolve, reject) {
            timer = setTimeout(function() {
                if (controller) { try { controller.abort(); } catch (e) {} }
                reject(new Error('Quá thời gian chờ trạm ' + node.label + ' (' + Math.round(timeoutMs / 1000) + 's)'));
            }, timeoutMs);

            var fetchOpts = {
                method: "POST",
                headers: node.isGas
                    ? { "Content-Type": "text/plain;charset=utf-8" }
                    : { "Content-Type": "application/json" },
                body: JSON.stringify(payloadObj)
            };
            if (controller) fetchOpts.signal = controller.signal;

            fetch(node.url, fetchOpts).then(function(res) {
                var httpStatus = res.status;
                var ctype = (res.headers && res.headers.get) ? String(res.headers.get('content-type') || '').toLowerCase() : '';

                // Nhánh 1: Streaming SSE (Vercel Edge SIN1 V4.1 & Cloudflare Worker V4)
                if (httpStatus === 200 && ctype.indexOf('text/event-stream') !== -1 && res.body && res.body.getReader) {
                    var reader = res.body.getReader();
                    var decoder = new TextDecoder('utf-8');
                    var fullText = '';
                    var buf = '';
                    var isTrunc = false;

                    function readLoop() {
                        return reader.read().then(function(chunk) {
                            if (chunk.done) {
                                clearTimeout(timer);
                                if (fullText) {
                                    resolve({ httpStatus: 200, data: { status: 'success', text: fullText, truncated: isTrunc } });
                                } else {
                                    reject(new Error('Luồng SSE trống từ ' + node.label));
                                }
                                return;
                            }
                            buf += decoder.decode(chunk.value, { stream: true });
                            var lines = buf.split('\n');
                            buf = lines.pop() || '';
                            for (var i = 0; i < lines.length; i++) {
                                var line = lines[i].trim();
                                if (line.indexOf('data:') !== 0) continue;
                                var dataStr = line.slice(5).trim();
                                if (!dataStr || dataStr === '[DONE]') continue;
                                try {
                                    var ev = JSON.parse(dataStr);
                                    if (ev.text) {
                                        fullText += ev.text;
                                        if (typeof onChunk === 'function') onChunk(fullText);
                                    }
                                    if (ev.truncated) isTrunc = true;
                                    if (ev.error) {
                                        clearTimeout(timer);
                                        reject(new Error(ev.error));
                                        return;
                                    }
                                } catch (e) {}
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
        var temperature = (typeof options.temperature === 'number' && !isNaN(options.temperature))
            ? options.temperature
            : 0.35;
        var hasImages = Boolean(Array.isArray(options.images) && options.images.length > 0);
        var isFastTask = !hasImages && (
            options.taskType === 'fast_json' ||
            (typeof options.maxOutputTokens === 'number' && options.maxOutputTokens <= 2500)
        );

        var bodyObj = {
            action: "askAI",
            prompt: promptStr,
            systemInstruction: String(systemInstruction || ''),
            temperature: temperature,
            taskType: options.taskType || (hasImages ? 'vision_ocr' : (isFastTask ? 'fast_json' : 'heavy_author'))
        };
        if (typeof options.maxOutputTokens === 'number' && !isNaN(options.maxOutputTokens)) {
            bodyObj.maxOutputTokens = options.maxOutputTokens;
        }
        if (hasImages) {
            bodyObj.images = options.images;
        }

        // Chống gọi trùng khi người dùng bấm đúp nút AI
        var dedupKey = hasImages ? '' : (promptStr.slice(0, 160) + '|' + bodyObj.taskType);
        if (dedupKey && this._inFlightRequests[dedupKey]) {
            return this._inFlightRequests[dedupKey];
        }

        var self = this;
        var runPromise = (async function() {
            var timeoutMs = (typeof options.timeoutMs === 'number' && options.timeoutMs > 5000)
                ? options.timeoutMs
                : (self.TIMEOUT_MS || 55000);
            var hedgeDelayMs = isFastTask ? 4500 : 6500;
            var nodes = self.getOrderedNodes();
            var errNotes = [];

            var fastNodes = [];
            var backupNodes = [];
            for (var i = 0; i < nodes.length; i++) {
                if (nodes[i].isGas) backupNodes.push(nodes[i]);
                else fastNodes.push(nodes[i]);
            }

            // Đua song song có trễ (Hedged Racing) giữa Vercel Edge SIN1 & Cloudflare Worker
            if (fastNodes.length >= 2) {
                try {
                    var winner = await new Promise(function(resolve, reject) {
                        var settled = false;
                        var failedCount = 0;
                        var handles = [];
                        var hedgeTimer = null;

                        function launchNode(idx) {
                            if (settled || !fastNodes[idx]) return;
                            var node = fastNodes[idx];
                            var h = self.fetchSingleNodeV4(node, bodyObj, timeoutMs, options.onChunk);
                            handles.push(h);

                            h.promise.then(function(resp) {
                                var data = resp && resp.data ? resp.data : {};
                                if (resp.httpStatus === 451 || (data && (data.code === "REGION_BLOCKED" || /location is not supported/i.test(String(data.error || ""))))) {
                                    self.markNodeDead(node.id, 30 * 60 * 1000);
                                    errNotes.push(node.label + ": Bị chặn vùng (451)");
                                    onNodeFail(idx);
                                    return;
                                }
                                if (!settled && data && data.status === "success" && data.text) {
                                    settled = true;
                                    if (hedgeTimer) clearTimeout(hedgeTimer);
                                    for (var j = 0; j < handles.length; j++) {
                                        if (handles[j] !== h) handles[j].abort();
                                    }
                                    self.markNodeSuccess(node.id);
                                    resolve({
                                        text: data.text,
                                        channel: node.label,
                                        model: data.model || "",
                                        truncated: Boolean(data.truncated)
                                    });
                                    return;
                                }
                                self.markNodeDead(node.id, 5 * 60 * 1000);
                                errNotes.push(node.label + ": " + ((data && data.error) ? data.error : ("HTTP " + resp.httpStatus)));
                                onNodeFail(idx);
                            }).catch(function(err) {
                                if (settled) return;
                                self.markNodeDead(node.id, 5 * 60 * 1000);
                                errNotes.push(node.label + ": " + ((err && err.message) ? err.message : "Lỗi kết nối"));
                                onNodeFail(idx);
                            });
                        }

                        function onNodeFail(idx) {
                            failedCount++;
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
                try {
                    var fResp = await self.fetchSingleNodeV4(fNode, bodyObj, timeoutMs, options.onChunk).promise;
                    var fData = fResp && fResp.data ? fResp.data : {};
                    if (fResp.httpStatus === 451 || (fData && fData.code === "REGION_BLOCKED")) {
                        self.markNodeDead(fNode.id, 30 * 60 * 1000);
                        errNotes.push(fNode.label + ": Bị chặn vùng (451)");
                        continue;
                    }
                    if (fData && fData.status === "success" && fData.text) {
                        self.markNodeSuccess(fNode.id);
                        return {
                            text: fData.text,
                            channel: fNode.label,
                            model: fData.model || "",
                            truncated: Boolean(fData.truncated)
                        };
                    }
                    errNotes.push(fNode.label + ": " + ((fData && fData.error) ? fData.error : ("HTTP " + fResp.httpStatus)));
                } catch (fErr) {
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

// Tự động làm ấm kết nối Vercel Edge SIN1 & Worker ngay khi nạp trang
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

    // Đẩy ảnh lên Drive; nếu lỗi/rớt mạng tự trả về dataUrl gốc để không mất bài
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

    // Đổi link Drive về Base64 cho AI Vision OCR trên admin.html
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
