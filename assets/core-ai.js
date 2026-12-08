// ============================================================================
// EDUMASTER 2026 - CỔNG HYBRID AI & TAG-PARSING DÙNG CHUNG (iOS 12 SAFE)
// ============================================================================

window.EduAI = {
    WORKER_URL: "https://snote-ai.ducmp89.workers.dev/",
    GAS_URL: "https://script.google.com/macros/s/AKfycbyvK8PMNiIEq3cVz9luMIVHM94mD_N3Byon1O1ZCQv4ucHTOXyoZHUMHWMCvPJV8FAa/exec",
    TIMEOUT_MS: 45000,

    fetchWithTimeout: function(url, options, timeoutMs) {
        return Promise.race([
            fetch(url, options),
            new Promise(function(_, reject) {
                setTimeout(function() { reject(new Error('Quá thời gian chờ phản hồi AI')); }, timeoutMs || 45000);
            })
        ]);
    },

    call: async function(prompt, systemInstruction, opts) {
            var options = opts || {};
            var temperature = (typeof options.temperature === 'number') ? options.temperature : 0.5;
            var bodyObj = {
                prompt: String(prompt || ''),
                systemInstruction: String(systemInstruction || ''),
                temperature: temperature
            };
            if (typeof options.maxOutputTokens === 'number') {
                bodyObj.maxOutputTokens = options.maxOutputTokens;
            }
            if (Array.isArray(options.images) && options.images.length > 0) {
                bodyObj.images = options.images;
            }
            var payload = JSON.stringify(bodyObj);

        // Kênh 1: Cloudflare Worker V3
        try {
            var resW = await this.fetchWithTimeout(this.WORKER_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: payload
            }, this.TIMEOUT_MS);
            var dataW = await resW.json();
            if (dataW && dataW.status === "success" && dataW.text) {
                return { text: dataW.text, channel: "Cloudflare Worker" };
            }
        } catch (e1) {}

        // Kênh 2: Google Apps Script (Máy chủ Mỹ dự phòng)
        var resG = await this.fetchWithTimeout(this.GAS_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: payload
        }, this.TIMEOUT_MS);
        var dataG = await resG.json();
        if (dataG && dataG.status === "success" && dataG.text) {
            return { text: dataG.text, channel: "Google Apps Script" };
        }
        throw new Error((dataG && dataG.error) ? dataG.error : "AI đang bận, vui lòng thử lại sau vài giây!");
    },

    formatText: function(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.+?)\*/g, "<em>$1</em>");
    },

    // Bóc tách cặp thẻ [TAG]...[/TAG] an toàn với công thức LaTeX
    extractTagBlocks: function(rawText, tagName) {
        var blocks = [];
        var regex = new RegExp('\\[' + tagName + '\\]([\\s\\S]*?)\\[\\/' + tagName + '\\]', 'gi');
        var m;
        while ((m = regex.exec(String(rawText || ''))) !== null) {
            blocks.push((m[1] || '').trim());
        }
        return blocks;
    }
};
