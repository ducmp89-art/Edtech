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
    GAS_URL: "https://script.google.com/macros/s/AKfycbyvK8PMNiIEq3cVz9luMIVHM94mD_N3Byon1O1ZCQv4ucHTOXyoZHUMHWMCvPJV8FAa/exec",
    TIMEOUT_MS: 36000,

    fetchWithTimeout: function(url, options, timeoutMs) {
        var limit = timeoutMs || 36000;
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
        var workerTimeout = (typeof options.timeoutMs === 'number' && options.timeoutMs > 5000)
            ? options.timeoutMs
            : ((hasImages || promptStr.length > 6000) ? 36000 : 28000);
        var gasTimeout = Math.max(workerTimeout, 38000);
        var errNotes = [];

        // Kênh 1: Cloudflare Worker V3
        if (this.WORKER_URL) {
            try {
                var resW = await this.fetchWithTimeout(this.WORKER_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: payload
                }, workerTimeout);
                var dataW = await resW.json();
                if (dataW && dataW.status === "success" && dataW.text) {
                    return {
                        text: dataW.text,
                        channel: "Cloudflare Worker",
                        model: dataW.model || "",
                        truncated: Boolean(dataW.truncated)
                    };
                }
                errNotes.push("Worker: " + ((dataW && dataW.error) ? dataW.error : ("HTTP " + resW.status)));
            } catch (e1) {
                errNotes.push("Worker: " + ((e1 && e1.message) ? e1.message : "Lỗi kết nối"));
            }
        }

        // Kênh 2: Google Apps Script (Máy chủ Mỹ dự phòng)
        if (this.GAS_URL) {
            try {
                var resG = await this.fetchWithTimeout(this.GAS_URL, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: payload
                }, gasTimeout);
                var dataG = await resG.json();
                if (dataG && dataG.status === "success" && dataG.text) {
                    return {
                        text: dataG.text,
                        channel: "Google Apps Script",
                        model: dataG.model || "",
                        truncated: Boolean(dataG.truncated)
                    };
                }
                errNotes.push("GAS: " + ((dataG && dataG.error) ? dataG.error : ("HTTP " + resG.status)));
            } catch (e2) {
                errNotes.push("GAS: " + ((e2 && e2.message) ? e2.message : "Lỗi kết nối"));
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
