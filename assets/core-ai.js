// ============================================================================
// EDUMASTER 2026 - KHIÊN POLYFILL IOS 12 & CỔNG HYBRID AI DÙNG CHUNG (ES5 SAFE)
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
    WORKER_URL: "https://snote-ai.ducmp89.workers.dev/",
    VERCEL_URL: "https://edumaster-ai-sin1.vercel.app/api/ai",
    GAS_URL: "https://script.google.com/macros/s/AKfycbyvK8PMNiIEq3cVz9luMIVHM94mD_N3Byon1O1ZCQv4ucHTOXyoZHUMHWMCvPJV8FAa/exec",
    TIMEOUT_MS: 38000,
    KEY_PREF: "edumaster_best_ai_node_v2",
    KEY_DEAD: "edumaster_dead_ai_nodes_v2",
    TTL_MS: 30 * 60 * 1000,

    getOrderedNodes: function() {
        var all = [];
        if (this.WORKER_URL) all.push({ id: "worker", label: "Cloudflare Worker", url: this.WORKER_URL, isGas: false });
        if (this.VERCEL_URL) all.push({ id: "vercel", label: "Vercel Singapore", url: this.VERCEL_URL, isGas: false });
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

        // Chỉ ưu tiên nhảy lên đầu cho Worker hoặc Vercel; GAS luôn giữ làm trạm dự phòng cuối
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

    markNodeDead: function(nodeId) {
        try {
            var deadMap = JSON.parse(sessionStorage.getItem(this.KEY_DEAD) || "{}") || {};
            deadMap[nodeId] = Date.now() + this.TTL_MS;
            sessionStorage.setItem(this.KEY_DEAD, JSON.stringify(deadMap));
        } catch (e) {}
    },

    fetchWithTimeout: function(url, options, timeoutMs) {
        var limit = timeoutMs || 38000;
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

    stripHiddenDraft: function(rawText) {
        return String(rawText || '')
            .replace(/\[NHAP\][\s\S]*?\[\/NHAP\]/gi, '')
            .trim();
    },

    call: async function(prompt, systemInstruction, opts) {
        var options = opts || {};
        var promptStr = String(prompt || '');
        var temperature = (typeof options.temperature === 'number' && !isNaN(options.temperature))
            ? options.temperature
            : 0.35;
        var hasImages = Boolean(Array.isArray(options.images) && options.images.length > 0);

        var bodyObj = {
            action: "askAI",
            prompt: promptStr,
            systemInstruction: String(systemInstruction || ''),
            temperature: temperature
        };
        if (typeof options.maxOutputTokens === 'number' && !isNaN(options.maxOutputTokens)) {
            bodyObj.maxOutputTokens = options.maxOutputTokens;
        }
        if (hasImages) {
            bodyObj.images = options.images;
        }

        var payload = JSON.stringify(bodyObj);
        var fastTimeout = (typeof options.timeoutMs === 'number' && options.timeoutMs > 5000)
            ? options.timeoutMs
            : ((hasImages || promptStr.length > 6000) ? 42000 : 32000);
        var gasTimeout = Math.max(fastTimeout, 42000);
        var nodes = this.getOrderedNodes();
        var errNotes = [];

        for (var i = 0; i < nodes.length; i++) {
            var node = nodes[i];
            var curTimeout = node.isGas ? gasTimeout : fastTimeout;
            var headers = node.isGas
                ? { "Content-Type": "text/plain;charset=utf-8" }
                : { "Content-Type": "application/json" };

            try {
                var res = await this.fetchWithTimeout(node.url, {
                    method: "POST",
                    headers: headers,
                    body: payload
                }, curTimeout);

                var data = await res.json();
                if (res.status === 451 || (data && (data.code === "REGION_BLOCKED" || /location is not supported/i.test(String(data.error || ""))))) {
                    this.markNodeDead(node.id);
                    errNotes.push(node.label + ": Bị chặn vùng (451)");
                    continue;
                }

                if (data && data.status === "success" && data.text) {
                    this.markNodeSuccess(node.id);
                    return {
                        text: data.text,
                        channel: node.label,
                        model: data.model || "",
                        truncated: Boolean(data.truncated)
                    };
                }
                errNotes.push(node.label + ": " + ((data && data.error) ? data.error : ("HTTP " + res.status)));
            } catch (e) {
                errNotes.push(node.label + ": " + ((e && e.message) ? e.message : "Lỗi kết nối"));
            }
        }

        var detail = errNotes.length > 0 ? (" (" + errNotes.join(" | ") + ")") : "";
        throw new Error("AI đang bận hoặc kết nối gián đoạn, vui lòng thử lại sau vài giây!" + detail);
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
