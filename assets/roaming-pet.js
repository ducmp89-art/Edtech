/* ============================================================================
 * EDUMASTER 2026 - LIVE ROAMING PET 3D, PET AI & 4-TIER AVATAR CREST V4.0
 * File: assets/roaming-pet.js
 * - 6 Than Thu Chibi Doc Ban 6 Nguyen To (Giu net de thuong o ca Lv.1/2/3,
 *   khong nhuom vang dong loat) + Tu dong nap anh 3D Pixar PNG tach nen 3 cap
 * - Bo Nao AI 2 Tang (Ngu canh SRS/Vang/Gio 0ms + Tro chuyen AI EduAI V4.1)
 * - Phan cap 4 bac Hieu ung Avatar chuan theo rarity (Common/Rare/Epic/Legendary)
 * - 3 Bac Do Hoa Thich Ung: ULTRA / HIGH / LITE (100% ES5 Safe Safari iOS 12)
 * ============================================================================ */
(function (root) {
    'use strict';

    var isOldIOS = /iP(ad|hone|od).+(OS 1[0-2]_|Version\/1[0-2])/i.test(navigator.userAgent || '');

    var RARITY_RANK = { common: 0, rare: 1, epic: 2, legendary: 3 };

    /* 6 Bang mau Nguyen to Doc ban (Lv.3 KHONG trung mau vang dong loat) */
    var PET_PALETTES = {
        owl: {
            vfx: 'star',
            persona: 'Cú Đại Hiền Triết điềm đạm, uyên bác, hay dùng từ ngữ học viện và khuyên ôn tập thông minh',
            1: { c1: '#38bdf8', c2: '#bae6fd', acc: '#fde047', ring: 'rgba(56,189,248,0.65)',  title: 'Cú Nhỏ Học Giả' },
            2: { c1: '#818cf8', c2: '#e0e7ff', acc: '#38bdf8', ring: 'rgba(129,140,248,0.8)', title: 'Cú Pháp Sư Tinh Tú' },
            3: { c1: '#6366f1', c2: '#e0e7ff', acc: '#38bdf8', ring: 'rgba(99,102,241,0.92)',  title: 'Đại Hiền Triết Cú' }
        },
        cat: {
            vfx: 'ice',
            persona: 'Sói Băng Lang lạnh lùng bên ngoài nhưng cực kỳ quan tâm chủ nhân, nói ngắn gọn sắc bén',
            1: { c1: '#22d3ee', c2: '#e0f2fe', acc: '#f472b6', ring: 'rgba(34,211,238,0.65)',  title: 'Sói Tuyết Nhỏ' },
            2: { c1: '#38bdf8', c2: '#f0f9ff', acc: '#818cf8', ring: 'rgba(56,189,248,0.82)',  title: 'Sói Bạc Lãnh Huyết' },
            3: { c1: '#06b6d4', c2: '#ffffff', acc: '#bae6fd', ring: 'rgba(6,182,212,0.95)',   title: 'Băng Lang Thần Thú' }
        },
        fox: {
            vfx: 'spark',
            persona: 'Lôi Ưng tăng động, siêu nhanh nhẹn, luôn cổ vũ tốc độ phản xạ và né bẫy đề thi',
            1: { c1: '#facc15', c2: '#fef9c3', acc: '#c084fc', ring: 'rgba(250,204,21,0.68)',  title: 'Ưng Điện Nhỏ' },
            2: { c1: '#a855f7', c2: '#f3e8ff', acc: '#facc15', ring: 'rgba(168,85,247,0.84)',  title: 'Lôi Ưng Tốc Độ' },
            3: { c1: '#9333ea', c2: '#facc15', acc: '#e9d5ff', ring: 'rgba(168,85,247,0.95)',  title: 'Thiên Lôi Thần Ưng' }
        },
        robot: {
            vfx: 'cyber',
            persona: 'Chiến Giáp Cyber AI nói chuyện kiểu trợ lý tương lai logic, hay chèn thông số % chính xác',
            1: { c1: '#22d3ee', c2: '#cffafe', acc: '#34d399', ring: 'rgba(34,211,238,0.68)',  title: 'Drone AI Mini' },
            2: { c1: '#10b981', c2: '#a7f3d0', acc: '#22d3ee', ring: 'rgba(16,185,129,0.84)',  title: 'Chiến Giáp Cyber AI' },
            3: { c1: '#10b981', c2: '#22d3ee', acc: '#6ee7b7', ring: 'rgba(16,185,129,0.95)',  title: 'Siêu Trí Tuệ Mecha' }
        },
        dragon: {
            vfx: 'fire',
            persona: 'Hỏa Long nhiệt huyết, hào sảng phong cách kiếm hiệp cổ phong, thích khích lệ tinh thần chiến đấu',
            1: { c1: '#34d399', c2: '#a7f3d0', acc: '#fb7185', ring: 'rgba(52,211,153,0.68)',  title: 'Ấu Long Ngọc' },
            2: { c1: '#fb923c', c2: '#fed7aa', acc: '#ef4444', ring: 'rgba(251,146,60,0.85)',  title: 'Hỏa Long Chiến Thần' },
            3: { c1: '#ef4444', c2: '#fb923c', acc: '#fde047', ring: 'rgba(239,68,68,0.95)',   title: 'Xích Viêm Thần Long' }
        },
        unicorn: {
            vfx: 'phoenix',
            persona: 'Phượng Hoàng Bất Tử ấm áp, truyền cảm hứng vượt khó, tin rằng sai một câu là bước đệm tới điểm 10',
            1: { c1: '#f472b6', c2: '#fbcfe8', acc: '#fde047', ring: 'rgba(244,114,182,0.68)', title: 'Hỏa Điểu Tinh Vân' },
            2: { c1: '#fb923c', c2: '#fef08a', acc: '#f472b6', ring: 'rgba(251,146,60,0.85)',  title: 'Phượng Hoàng Bất Tử' },
            3: { c1: '#fbbf24', c2: '#fef08a', acc: '#ec4899', ring: 'rgba(251,191,36,0.98)',  title: 'Thái Dương Thần Phượng' }
        },
        z_ty: {
            vfx: 'spark',
            persona: 'Tý Chiêu Tài nhanh trí, lanh lợi, hay mách mẹo giải nhanh và săn Vàng thông minh',
            1: { c1: '#fbbf24', c2: '#fef08a', acc: '#ef4444', ring: 'rgba(251,191,36,0.72)', title: 'Bé Chuột Chiêu Tài' },
            2: { c1: '#f59e0b', c2: '#fde68a', acc: '#fb923c', ring: 'rgba(245,158,11,0.82)', title: 'Tý Thám Hiểm Đèn Lồng' },
            3: { c1: '#eab308', c2: '#fef08a', acc: '#22c55e', ring: 'rgba(234,179,8,0.95)',  title: 'Thiên Lôi Thử Vương' }
        },
        z_suu: {
            vfx: 'star',
            persona: 'Sửu Đại Lực điềm tĩnh, kiên trì, luôn nhắc chủ nhân bền bỉ tích lũy từng câu đúng',
            1: { c1: '#38bdf8', c2: '#bae6fd', acc: '#4ade80', ring: 'rgba(56,189,248,0.7)',  title: 'Bê Con Cỏ May Mắn' },
            2: { c1: '#10b981', c2: '#a7f3d0', acc: '#fbbf24', ring: 'rgba(16,185,129,0.82)', title: 'Sửu Chiến Binh Búa Gỗ' },
            3: { c1: '#059669', c2: '#6ee7b7', acc: '#fde047', ring: 'rgba(16,185,129,0.95)', title: 'Ngọc Ngưu Thần Tướng' }
        },
        z_dan: {
            vfx: 'fire',
            persona: 'Dần Hỏa Vương mạnh mẽ, quyết đoán, luôn tiếp lửa nhiệt huyết cho chủ nhân bứt phá',
            1: { c1: '#fb923c', c2: '#fed7aa', acc: '#ef4444', ring: 'rgba(251,146,60,0.72)', title: 'Hổ Con Nhai Trúc' },
            2: { c1: '#f97316', c2: '#fde68a', acc: '#dc2626', ring: 'rgba(249,115,22,0.85)', title: 'Dần Kiếm Sĩ Lửa' },
            3: { c1: '#ef4444', c2: '#fbbf24', acc: '#fef08a', ring: 'rgba(239,68,68,0.95)',  title: 'Hỏa Hổ Chiến Thần' }
        },
        z_mao: {
            vfx: 'ice',
            persona: 'Mão Linh Miêu dịu dàng, tinh tế, hay cổ vũ nhẹ nhàng và chúc may mắn kiểu mèo thần tài',
            1: { c1: '#fbbf24', c2: '#fef3c7', acc: '#f472b6', ring: 'rgba(251,191,36,0.7)',  title: 'Mèo Tam Thể Cầu May' },
            2: { c1: '#38bdf8', c2: '#bae6fd', acc: '#818cf8', ring: 'rgba(56,189,248,0.82)', title: 'Mão Ninja Cần Câu' },
            3: { c1: '#22d3ee', c2: '#e0f2fe', acc: '#f472b6', ring: 'rgba(34,211,238,0.95)', title: 'Thủy Ngọc Linh Miêu' }
        },
        z_thin: {
            vfx: 'phoenix',
            persona: 'Thìn Thanh Long uy nghi, hào sảng phong thái Chân Long, truyền cảm hứng chinh phục đỉnh cao',
            1: { c1: '#34d399', c2: '#a7f3d0', acc: '#38bdf8', ring: 'rgba(52,211,153,0.75)', title: 'Ấu Long Ngọc Bích' },
            2: { c1: '#10b981', c2: '#6ee7b7', acc: '#fbbf24', ring: 'rgba(16,185,129,0.88)', title: 'Thanh Long Pháp Sư' },
            3: { c1: '#fbbf24', c2: '#6ee7b7', acc: '#ef4444', ring: 'rgba(251,191,36,0.98)', title: 'Cửu Thiên Thanh Long' }
        },
        z_ran: {
            vfx: 'cyber',
            persona: 'Tỵ Ngọc Xà sắc sảo, thông thái, giỏi phân tích câu bẫy và đọc kỹ dữ kiện đề bài',
            1: { c1: '#4ade80', c2: '#bbf7d0', acc: '#f472b6', ring: 'rgba(74,222,128,0.7)',  title: 'Bé Rắn Mũ Trạng' },
            2: { c1: '#2dd4bf', c2: '#ccfbf1', acc: '#fbbf24', ring: 'rgba(45,212,191,0.84)', title: 'Tỵ Lữ Khách Đèn Ngọc' },
            3: { c1: '#14b8a6', c2: '#99f6e4', acc: '#fde047', ring: 'rgba(20,184,166,0.95)', title: 'Thanh Xà Tiên Tôn' }
        },
        z_ngo: {
            vfx: 'fire',
            persona: 'Ngọ Xích Thố năng động, tốc độ, luôn khích lệ chủ nhân về đích sớm và mã đáo thành công',
            1: { c1: '#fb923c', c2: '#ffedd5', acc: '#fbbf24', ring: 'rgba(251,146,60,0.72)', title: 'Ngựa Con Cà Rốt' },
            2: { c1: '#f97316', c2: '#fed7aa', acc: '#facc15', ring: 'rgba(249,115,22,0.85)', title: 'Ngọ Kỵ Sĩ Lửa' },
            3: { c1: '#f59e0b', c2: '#fef08a', acc: '#ef4444', ring: 'rgba(245,158,11,0.96)', title: 'Xích Thố Thần Mã' }
        },
        z_mui: {
            vfx: 'star',
            persona: 'Mùi Tiên Dương hiền hòa, điềm đạm, giỏi xoa dịu căng thẳng và giữ bình tĩnh phòng thi',
            1: { c1: '#a7f3d0', c2: '#ecfdf5', acc: '#fbbf24', ring: 'rgba(167,243,208,0.72)', title: 'Dê Trắng Chuông Vàng' },
            2: { c1: '#34d399', c2: '#d1fae5', acc: '#f59e0b', ring: 'rgba(52,211,153,0.84)',  title: 'Mùi Hiền Giả Đèn Rừng' },
            3: { c1: '#10b981', c2: '#a7f3d0', acc: '#fde047', ring: 'rgba(16,185,129,0.95)',  title: 'Thảo Mộc Tiên Dương' }
        },
        z_than: {
            vfx: 'phoenix',
            persona: 'Thân Tề Thiên lém lỉnh, tự tin kiểu Đại Thánh, thích đố vui sáng tạo và phá đảo đề khó',
            1: { c1: '#fbbf24', c2: '#fef3c7', acc: '#ef4444', ring: 'rgba(251,191,36,0.75)', title: 'Khỉ Con Đào Tiên' },
            2: { c1: '#f97316', c2: '#fde68a', acc: '#ef4444', ring: 'rgba(249,115,22,0.88)', title: 'Thân Hành Giả' },
            3: { c1: '#ef4444', c2: '#fde047', acc: '#f59e0b', ring: 'rgba(251,191,36,0.98)', title: 'Tề Thiên Đại Thánh' }
        },
        z_dau: {
            vfx: 'spark',
            persona: 'Dậu Kim Kê kỷ luật, sôi nổi, luôn nhắc giờ học chuẩn xác và cổ vũ năng lượng tích cực',
            1: { c1: '#fde047', c2: '#fef9c3', acc: '#f97316', ring: 'rgba(253,224,71,0.75)', title: 'Gà Con Hướng Dương' },
            2: { c1: '#f59e0b', c2: '#fde68a', acc: '#ef4444', ring: 'rgba(245,158,11,0.85)', title: 'Dậu Kèn Hiệu Bình Minh' },
            3: { c1: '#fbbf24', c2: '#fef08a', acc: '#dc2626', ring: 'rgba(251,191,36,0.96)', title: 'Thái Dương Kim Kê' }
        },
        z_tuat: {
            vfx: 'star',
            persona: 'Tuất Thần Khuyển ấm áp, trung thành, luôn đồng hành sát cánh và cổ vũ chủ nhân hết mình',
            1: { c1: '#fbbf24', c2: '#fef3c7', acc: '#ef4444', ring: 'rgba(251,191,36,0.72)', title: 'Cún Con Chuông Vàng' },
            2: { c1: '#f59e0b', c2: '#fed7aa', acc: '#dc2626', ring: 'rgba(245,158,11,0.84)', title: 'Tuất Vệ Binh Khiên Gỗ' },
            3: { c1: '#eab308', c2: '#fef08a', acc: '#10b981', ring: 'rgba(234,179,8,0.95)',  title: 'Kim Giáp Thần Khuyển' }
        },
        z_hoi: {
            vfx: 'phoenix',
            persona: 'Hợi Phúc Lộc vui tính, lạc quan, hay pha trò xả stress và chúc chủ nhân rinh nhiều Vàng',
            1: { c1: '#f472b6', c2: '#fbcfe8', acc: '#fbbf24', ring: 'rgba(244,114,182,0.72)', title: 'Heo Hồng Thỏi Vàng' },
            2: { c1: '#ec4899', c2: '#fbcfe8', acc: '#f59e0b', ring: 'rgba(236,72,153,0.85)',  title: 'Hợi Lữ Khách Túi Vàng' },
            3: { c1: '#fbbf24', c2: '#fbcfe8', acc: '#ef4444', ring: 'rgba(251,191,36,0.96)',  title: 'Thiên Bồng Phúc Lộc' }
        }
    };

    function esc(s) {
        if (!s) return '';
        return String(s).replace(/[&<>'"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
        });
    }

    function getPalette(petId, stage) {
        var st = Math.max(1, Math.min(3, Number(stage) || 1));
        var map = PET_PALETTES[petId] || PET_PALETTES.owl;
        return map[st] || map[1];
    }

    function getVfxKind(petId) {
        var map = PET_PALETTES[petId] || PET_PALETTES.owl;
        return map.vfx || 'star';
    }

    function isTransparentAsset(url) {
        if (!url || typeof url !== 'string') return false;
        var lower = url.toLowerCase();
        return lower.indexOf('.png') !== -1 || lower.indexOf('data:image/png') === 0 || lower.indexOf('.svg') !== -1 || lower.indexOf('.gif') !== -1;
    }

    /* ========================================================================
     * 6 THAN THU CHIBI DE THUONG & DOC BAN NGUYEN TO (FALLBACK KHI CHUA CO PNG 3D)
     * Giu khuon mat bau binh, mat to long lanh o ca 3 cap; lot xac bang phu kien
     * & nguyen to rieng (khong trung mau vang, khong goc nhon cung nhac).
     * ======================================================================== */
    function buildChibiElementalSVG(petId, stage) {
        var st = Math.max(1, Math.min(3, Number(stage) || 1));
        var pal = getPalette(petId, st);
        var uid = 'chb_' + String(petId || 'pet').replace(/[^a-z0-9]/gi, '') + '_l' + st + '_' + Math.floor(Math.random() * 99999);

        var defs = '<defs>' +
            '<radialGradient id="' + uid + '_b" cx="38%" cy="30%" r="70%">' +
                '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>' +
                '<stop offset="28%" stop-color="' + pal.c2 + '"/>' +
                '<stop offset="78%" stop-color="' + pal.c1 + '"/>' +
                '<stop offset="100%" stop-color="#0f172a" stop-opacity="0.72"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + uid + '_w" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '<stop offset="0%" stop-color="' + pal.c2 + '"/>' +
                '<stop offset="55%" stop-color="' + pal.c1 + '"/>' +
                '<stop offset="100%" stop-color="' + pal.acc + '"/>' +
            '</linearGradient>' +
            '<radialGradient id="' + uid + '_sp" cx="50%" cy="50%" r="50%">' +
                '<stop offset="0%" stop-color="' + pal.c1 + '" stop-opacity="0.45"/>' +
                '<stop offset="100%" stop-color="' + pal.c1 + '" stop-opacity="0"/>' +
            '</radialGradient>' +
        '</defs>';

        var bgGlow = '<circle cx="60" cy="60" r="' + (st === 1 ? '40' : (st === 2 ? '48' : '56')) + '" fill="url(#' + uid + '_sp)"/>';
        var cuteEyes =
            '<g class="ep3d-eyes">' +
                '<circle cx="49" cy="52" r="6.8" fill="#0f172a"/>' +
                '<circle cx="71" cy="52" r="6.8" fill="#0f172a"/>' +
                '<circle cx="49" cy="52" r="5" fill="' + pal.c1 + '" opacity="0.55"/>' +
                '<circle cx="71" cy="52" r="5" fill="' + pal.c1 + '" opacity="0.55"/>' +
                '<circle cx="49" cy="52" r="3.4" fill="#020617"/>' +
                '<circle cx="71" cy="52" r="3.4" fill="#020617"/>' +
                '<circle cx="51" cy="49.5" r="2.2" fill="#ffffff"/>' +
                '<circle cx="73" cy="49.5" r="2.2" fill="#ffffff"/>' +
                '<circle cx="47" cy="54" r="1" fill="#ffffff"/>' +
                '<circle cx="69" cy="54" r="1" fill="#ffffff"/>' +
                '<ellipse cx="42" cy="58" rx="3.8" ry="2" fill="#fb7185" opacity="0.45"/>' +
                '<ellipse cx="78" cy="58" rx="3.8" ry="2" fill="#fb7185" opacity="0.45"/>' +
            '</g>';

        var art = '';

        if (petId === 'owl') {
            // CU TINH TU: Lv.1 Cu tron -> Lv.2 Mu Phap Su + Kinh -> Lv.3 Sach Phep bay + Vong Tinh Tu bac
            var owlHalo = st >= 3 ? '<circle cx="60" cy="58" r="50" fill="none" stroke="#e0e7ff" stroke-width="1.6" stroke-dasharray="6 5" class="ep3d-mandala-cw"/>' : '';
            var owlWings =
                '<g class="ep3d-wing-l" style="transform-origin:38px 66px;-webkit-transform-origin:38px 66px;"><path d="M39,60 Q' + (st === 1 ? '22,56 20,70' : (st === 2 ? '12,48 14,72' : '4,38 10,74')) + ' Q26,82 40,74 Z" fill="url(#' + uid + '_w)" stroke="#ffffff" stroke-width="1.4"/></g>' +
                '<g class="ep3d-wing-r" style="transform-origin:82px 66px;-webkit-transform-origin:82px 66px;"><path d="M81,60 Q' + (st === 1 ? '98,56 100,70' : (st === 2 ? '108,48 106,72' : '116,38 110,74')) + ' Q94,82 80,74 Z" fill="url(#' + uid + '_w)" stroke="#ffffff" stroke-width="1.4"/></g>';
            var owlHat = st >= 2 ? '<path d="M38,34 Q60,26 82,34 L60,8 Z" fill="#4f46e5" stroke="#e0e7ff" stroke-width="1.5"/><ellipse cx="60" cy="34" rx="24" ry="5" fill="#6366f1" stroke="#e0e7ff" stroke-width="1.2"/><circle cx="60" cy="22" r="3" fill="#fde047"/>' : '';
            var owlBook = st >= 3 ? '<g class="ep3d-rig"><rect x="88" y="34" width="16" height="12" rx="2" fill="#e0e7ff" stroke="#6366f1" stroke-width="1.5"/><line x1="96" y1="34" x2="96" y2="46" stroke="#6366f1" stroke-width="1.2"/></g>' : '';
            art = owlHalo + owlWings +
                '<ellipse cx="60" cy="64" rx="23" ry="24" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.6"/>' +
                '<ellipse cx="60" cy="72" rx="14" ry="13" fill="#ffffff" opacity="0.88"/>' +
                cuteEyes +
                (st >= 2 ? '<circle cx="49" cy="52" r="8.2" fill="none" stroke="#fde047" stroke-width="1.3"/><circle cx="71" cy="52" r="8.2" fill="none" stroke="#fde047" stroke-width="1.3"/><line x1="57" y1="52" x2="63" y2="52" stroke="#fde047" stroke-width="1.3"/>' : '') +
                '<polygon points="56,58 64,58 60,64" fill="#fbbf24" stroke="#ffffff" stroke-width="0.9"/>' + owlHat + owlBook;
        } else if (petId === 'cat') {
            // SOI BANG LANG: Khong canh chim! 1 duoi -> 2 duoi -> 3 duoi bong xu xanh bang + vuong mien tinh the
            var wolfTails =
                '<g class="ep3d-wing-r" style="transform-origin:74px 74px;-webkit-transform-origin:74px 74px;">' +
                    '<path d="M74,74 Q102,60 98,42 Q86,48 76,68 Z" fill="url(#' + uid + '_w)" stroke="#ffffff" stroke-width="1.5"/>' +
                    (st >= 2 ? '<path d="M74,78 Q108,74 106,56 Q94,60 78,72 Z" fill="#e0f2fe" stroke="#06b6d4" stroke-width="1.3"/>' : '') +
                    (st >= 3 ? '<path d="M70,70 Q94,38 82,26 Q74,40 72,62 Z" fill="#bae6fd" stroke="#ffffff" stroke-width="1.4"/>' : '') +
                '</g>';
            var iceHalo = st >= 3 ? '<circle cx="60" cy="58" r="50" fill="none" stroke="#bae6fd" stroke-width="1.6" stroke-dasharray="4 6" class="ep3d-mandala-ccw"/>' : '';
            var iceCrown = st >= 2 ? '<polygon points="60,18 54,30 66,30" fill="#e0f2fe" stroke="#06b6d4" stroke-width="1.3"/>' + (st >= 3 ? '<polygon points="50,24 46,32 54,32" fill="#38bdf8"/><polygon points="70,24 66,32 74,32" fill="#38bdf8"/>' : '') : '';
            art = iceHalo + wolfTails +
                '<ellipse cx="58" cy="74" rx="18" ry="15" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.5"/>' +
                '<path d="M40,44 Q43,22 54,36" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.5"/>' +
                '<path d="M78,44 Q75,22 64,36" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.5"/>' +
                '<ellipse cx="59" cy="52" rx="22" ry="18" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.7"/>' +
                cuteEyes +
                '<path d="M55,60 Q59,64 63,60" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>' +
                '<ellipse cx="59" cy="57" rx="2.5" ry="1.8" fill="#0f172a"/>' + iceCrown;
        } else if (petId === 'fox') {
            // LOI UNG TOC DO: Tim dien quang + Vang set, canh tia chop bo cong mem
            var boltWings =
                '<g class="ep3d-wing-l" style="transform-origin:40px 62px;-webkit-transform-origin:40px 62px;"><path d="M40,56 Q16,42 10,28 Q18,52 10,64 Q24,74 41,68 Z" fill="url(#' + uid + '_w)" stroke="#fef08a" stroke-width="1.5"/></g>' +
                '<g class="ep3d-wing-r" style="transform-origin:80px 62px;-webkit-transform-origin:80px 62px;"><path d="M80,56 Q104,42 110,28 Q102,52 110,64 Q96,74 79,68 Z" fill="url(#' + uid + '_w)" stroke="#fef08a" stroke-width="1.5"/></g>';
            var boltCrest = st >= 2 ? '<polygon points="62,12 53,28 60,28 56,38 68,22 61,22" fill="#facc15" stroke="#ffffff" stroke-width="1"/>' : '';
            var boltRing = st >= 3 ? '<circle cx="60" cy="58" r="50" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-dasharray="10 5" class="ep3d-mandala-cw"/>' : '';
            art = boltRing + boltWings +
                '<ellipse cx="60" cy="68" rx="19" ry="18" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.5"/>' +
                '<circle cx="60" cy="50" r="19" fill="url(#' + uid + '_b)" stroke="#fef08a" stroke-width="1.6"/>' +
                cuteEyes +
                '<polygon points="56,57 64,57 60,63" fill="#facc15" stroke="#ffffff" stroke-width="0.9"/>' + boltCrest;
        } else if (petId === 'robot') {
            // CYBER MECHA CHIBI: Mat LED ^ ^ de thuong + Canh phan luc Neon Luc Bao + Vong Radar
            var radarRing = st >= 3 ? '<circle cx="60" cy="58" r="50" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="12 4 3 4" class="ep3d-mandala-cw"/>' : '';
            var jetWings =
                '<g class="ep3d-wing-l" style="transform-origin:38px 64px;-webkit-transform-origin:38px 64px;"><rect x="' + (st >= 2 ? '12' : '22') + '" y="48" width="14" height="' + (st >= 3 ? '34' : '22') + '" rx="6" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/><rect x="' + (st >= 2 ? '15' : '25') + '" y="54" width="8" height="10" rx="3" fill="#22d3ee"/></g>' +
                '<g class="ep3d-wing-r" style="transform-origin:82px 64px;-webkit-transform-origin:82px 64px;"><rect x="' + (st >= 2 ? '94' : '84') + '" y="48" width="14" height="' + (st >= 3 ? '34' : '22') + '" rx="6" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/><rect x="' + (st >= 2 ? '97' : '87') + '" y="54" width="8" height="10" rx="3" fill="#22d3ee"/></g>';
            art = radarRing + jetWings +
                '<rect x="42" y="64" width="36" height="24" rx="11" fill="url(#' + uid + '_b)" stroke="#a7f3d0" stroke-width="1.6"/>' +
                '<circle cx="60" cy="76" r="5.5" fill="#22d3ee" stroke="#ffffff" stroke-width="1.2"/>' +
                '<rect x="35" y="30" width="50" height="32" rx="14" fill="#0f172a" stroke="' + pal.c1 + '" stroke-width="2"/>' +
                '<line x1="60" y1="30" x2="60" y2="18" stroke="#34d399" stroke-width="2"/><circle cx="60" cy="16" r="4" fill="#22d3ee"/>' +
                '<g class="ep3d-eyes">' +
                    '<path d="M44,48 Q49,42 54,48" fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round"/>' +
                    '<path d="M66,48 Q71,42 76,48" fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round"/>' +
                    '<path d="M55,54 Q60,58 65,54" fill="none" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round"/>' +
                '</g>';
        } else if (petId === 'dragon') {
            // HOA LONG CHIBI (cam hung be rong Pixar): Lv.1 Rong Ngoc xanh cam tim -> Lv.2 Hoa Long -> Lv.3 Xich Viem Do Cam
            var dWings =
                '<g class="ep3d-wing-l" style="transform-origin:40px 64px;-webkit-transform-origin:40px 64px;"><path d="M41,58 Q' + (st === 1 ? '20,46 18,66' : (st === 2 ? '10,36 12,68' : '2,26 8,72')) + ' Q24,78 42,72 Z" fill="url(#' + uid + '_w)" stroke="#fde047" stroke-width="1.4"/></g>' +
                '<g class="ep3d-wing-r" style="transform-origin:80px 64px;-webkit-transform-origin:80px 64px;"><path d="M79,58 Q' + (st === 1 ? '100,46 102,66' : (st === 2 ? '110,36 108,68' : '118,26 112,72')) + ' Q96,78 78,72 Z" fill="url(#' + uid + '_w)" stroke="#fde047" stroke-width="1.4"/></g>';
            var dHorns =
                '<path d="M46,35 Q38,' + (st >= 3 ? '12' : '20') + ' 51,28" fill="#fde047" stroke="#7c2d12" stroke-width="1.2"/>' +
                '<path d="M74,35 Q82,' + (st >= 3 ? '12' : '20') + ' 69,28" fill="#fde047" stroke="#7c2d12" stroke-width="1.2"/>';
            var dHalo = st >= 3 ? '<circle cx="60" cy="58" r="50" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="8 4" class="ep3d-mandala-cw"/>' : '';
            var dHeart = st === 1 ? '<path d="M38,76 C35,72 29,73 29,78 C29,82 38,88 38,88 C38,88 47,82 47,78 C47,73 41,72 38,76 Z" fill="#ef4444" stroke="#ffffff" stroke-width="1"/>' : '';
            art = dHalo + dWings +
                '<ellipse cx="60" cy="72" rx="20" ry="18" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.5"/>' +
                '<ellipse cx="60" cy="76" rx="12" ry="12" fill="#fef3c7" opacity="0.9"/>' +
                dHorns +
                '<ellipse cx="60" cy="50" rx="21" ry="18" fill="url(#' + uid + '_b)" stroke="#ffffff" stroke-width="1.7"/>' +
                cuteEyes +
                '<path d="M52,60 Q60,66 68,60" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>' + dHeart;
        } else {
            // PHUONG HOANG BAT TU (Duy nhat giu Hoang Kim & Hong Ngoc): Duoi lua mem 5 long + Vuong mien mini
            var pHalo = st >= 3 ? '<circle cx="60" cy="56" r="51" fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="7 4" class="ep3d-mandala-cw"/><circle cx="60" cy="56" r="44" fill="none" stroke="#ec4899" stroke-width="1.3" stroke-dasharray="4 6" class="ep3d-mandala-ccw"/>' : '';
            var pWings =
                '<g class="ep3d-wing-l" style="transform-origin:40px 62px;-webkit-transform-origin:40px 62px;"><path d="M41,56 Q' + (st === 1 ? '18,44 16,66' : (st === 2 ? '8,32 10,68' : '0,20 8,74')) + ' Q24,80 42,72 Z" fill="url(#' + uid + '_w)" stroke="#fef08a" stroke-width="1.5"/></g>' +
                '<g class="ep3d-wing-r" style="transform-origin:80px 62px;-webkit-transform-origin:80px 62px;"><path d="M79,56 Q' + (st === 1 ? '102,44 104,66' : (st === 2 ? '112,32 110,68' : '120,20 112,74')) + ' Q96,80 78,72 Z" fill="url(#' + uid + '_w)" stroke="#fef08a" stroke-width="1.5"/></g>';
            var pTail = st >= 2 ? '<path d="M52,82 Q44,104 54,96 Q60,112 66,96 Q76,104 68,82 Z" fill="url(#' + uid + '_w)" stroke="#fef08a" stroke-width="1.2"/>' : '';
            var pCrown = st >= 3 ? '<polygon points="50,30 54,18 58,28 60,14 62,28 66,18 70,30" fill="#fde047" stroke="#ffffff" stroke-width="1"/>' : '<path d="M56,31 Q60,20 64,31" fill="#fde047"/>';
            art = pHalo + pTail + pWings +
                '<ellipse cx="60" cy="68" rx="18" ry="18" fill="url(#' + uid + '_b)" stroke="#fef08a" stroke-width="1.6"/>' +
                '<circle cx="60" cy="48" r="18" fill="url(#' + uid + '_b)" stroke="#fef08a" stroke-width="1.7"/>' +
                cuteEyes +
                '<polygon points="56,55 64,55 60,61" fill="#fde047" stroke="#ffffff" stroke-width="0.9"/>' + pCrown;
        }

        return '<svg viewBox="-8 -8 136 136" style="width:100%;height:100%;overflow:visible;display:block;">' +
            defs + bgGlow + '<g class="ep3d-rig">' + art + '</g>' +
        '</svg>';
    }

    var EduPet3D = {
        _tier: 'ultra',
        _roamTimer: null,
        _vfxRaf: null,
        _roamX: 28,
        _roamY: 0,
        _roamDir: 1,
        _isMinimized: false,
        _currentPetId: 'owl',
        _currentStage: 1,
        _modelViewerLoaded: false,
        _userContext: null,
        _chatHistory: [],

        syncUserContext: function (userObj, dueSrsCount) {
            this._userContext = {
                name: (userObj && userObj.name) || 'Chủ nhân',
                coins: Number((userObj && userObj.coins) || 0),
                totalCorrect: Number((userObj && userObj.totalCorrect) || 0),
                dueSrs: Number(dueSrsCount) || 0,
                mascot: (userObj && userObj.mascot) || 'owl',
                uid: (userObj && userObj.uid) || ''
            };
        },

        getGraphicsTier: function () {
            try {
                var saved = localStorage.getItem('eduGraphicsTier');
                if (saved === 'ultra' || saved === 'high' || saved === 'lite') {
                    this._tier = saved;
                    return saved;
                }
            } catch (e) {}
            this._tier = isOldIOS ? 'lite' : 'ultra';
            return this._tier;
        },

        setGraphicsTier: function (tier) {
            var next = (tier === 'lite' || tier === 'high' || tier === 'ultra') ? tier : 'ultra';
            this._tier = next;
            try { localStorage.setItem('eduGraphicsTier', next); } catch (e) {}
            document.documentElement.setAttribute('data-edu-gfx', next);
            if (next === 'lite') this.stopCanvasVFX();
            this.refreshRoamerDOM();
            this.bootActiveCanvases();
            if (root.EduNavbar && typeof root.EduNavbar.refreshGfxButton === 'function') root.EduNavbar.refreshGfxButton();
            if (root.MallApp && typeof root.MallApp.renderAll === 'function') root.MallApp.renderAll();
        },

        cycleGraphicsTier: function () {
            var cur = this.getGraphicsTier();
            var next = cur === 'ultra' ? 'high' : (cur === 'high' ? 'lite' : 'ultra');
            this.setGraphicsTier(next);
            return next;
        },

        getTierMeta: function (tier) {
            var t = tier || this.getGraphicsTier();
            if (t === 'lite') return { id: 'lite', icon: '⚡', shortLbl: 'LITE', fullLbl: '⚡ LITE (Siêu Mượt iOS 12)', color: '#94a3b8' };
            if (t === 'high') return { id: 'high', icon: '✨', shortLbl: 'HIGH', fullLbl: '✨ HIGH (2.5D Mượt)', color: '#38bdf8' };
            return { id: 'ultra', icon: '🔥', shortLbl: 'ULTRA', fullLbl: '🔥 ULTRA (3D & Hạt Shader)', color: '#fbbf24' };
        },

        injectStyles: function () {
            if (document.getElementById('edupet3d-v4-styles')) return;
            document.documentElement.setAttribute('data-edu-gfx', this.getGraphicsTier());
            var st = document.createElement('style');
            st.id = 'edupet3d-v4-styles';
            st.innerHTML =
                '@-webkit-keyframes ep3dFloat { 0%,100% { -webkit-transform: translate3d(0,0,0) scale(1); transform: translate3d(0,0,0) scale(1); } 50% { -webkit-transform: translate3d(0,-7px,0) scale(1.03); transform: translate3d(0,-7px,0) scale(1.03); } }' +
                '@keyframes ep3dFloat { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(0,-7px,0) scale(1.03); } }' +
                '@-webkit-keyframes ep3dFlapL { 0%,100% { -webkit-transform: rotate(0deg); transform: rotate(0deg); } 50% { -webkit-transform: rotate(-14deg); transform: rotate(-14deg); } }' +
                '@keyframes ep3dFlapL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-14deg); } }' +
                '@-webkit-keyframes ep3dFlapR { 0%,100% { -webkit-transform: rotate(0deg); transform: rotate(0deg); } 50% { -webkit-transform: rotate(14deg); transform: rotate(14deg); } }' +
                '@keyframes ep3dFlapR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(14deg); } }' +
                '@-webkit-keyframes ep3dBlink { 0%,92%,100% { -webkit-transform: scaleY(1); transform: scaleY(1); } 96% { -webkit-transform: scaleY(0.12); transform: scaleY(0.12); } }' +
                '@keyframes ep3dBlink { 0%,92%,100% { transform: scaleY(1); } 96% { transform: scaleY(0.12); } }' +
                '@-webkit-keyframes ep3dRotCW { from { -webkit-transform: rotate(0deg); transform: rotate(0deg); } to { -webkit-transform: rotate(360deg); transform: rotate(360deg); } }' +
                '@keyframes ep3dRotCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }' +
                '@-webkit-keyframes ep3dSpinRing { from { -webkit-transform: rotateX(70deg) rotateZ(0deg); transform: rotateX(70deg) rotateZ(0deg); } to { -webkit-transform: rotateX(70deg) rotateZ(360deg); transform: rotateX(70deg) rotateZ(360deg); } }' +
                '@keyframes ep3dSpinRing { from { transform: rotateX(70deg) rotateZ(0deg); } to { transform: rotateX(70deg) rotateZ(360deg); } }' +
                '@-webkit-keyframes ep3dShadowPulse { 0%,100% { -webkit-transform: scale(1); transform: scale(1); opacity: 0.55; } 50% { -webkit-transform: scale(0.75); transform: scale(0.75); opacity: 0.25; } }' +
                '@keyframes ep3dShadowPulse { 0%,100% { transform: scale(1); opacity: 0.55; } 50% { transform: scale(0.75); opacity: 0.25; } }' +
                '@-webkit-keyframes ep3dJump { 0% { -webkit-transform: translate3d(0,0,0) scale(1); transform: translate3d(0,0,0) scale(1); } 40% { -webkit-transform: translate3d(0,-22px,0) scale(1.14); transform: translate3d(0,-22px,0) scale(1.14); } 100% { -webkit-transform: translate3d(0,0,0) scale(1); transform: translate3d(0,0,0) scale(1); } }' +
                '@keyframes ep3dJump { 0% { transform: translate3d(0,0,0) scale(1); } 40% { transform: translate3d(0,-22px,0) scale(1.14); } 100% { transform: translate3d(0,0,0) scale(1); } }' +

                '.ep3d-rig { -webkit-animation: ep3dFloat 2.8s ease-in-out infinite; animation: ep3dFloat 2.8s ease-in-out infinite; }' +
                'html[data-edu-gfx="lite"] .ep3d-rig { -webkit-animation: none !important; animation: none !important; }' +
                '.ep3d-wing-l { -webkit-animation: ep3dFlapL 1.5s ease-in-out infinite; animation: ep3dFlapL 1.5s ease-in-out infinite; }' +
                '.ep3d-wing-r { -webkit-animation: ep3dFlapR 1.5s ease-in-out infinite; animation: ep3dFlapR 1.5s ease-in-out infinite; }' +
                '.ep3d-eyes { transform-origin: 60px 52px; -webkit-transform-origin: 60px 52px; -webkit-animation: ep3dBlink 4.2s infinite; animation: ep3dBlink 4.2s infinite; }' +
                '.ep3d-mandala-cw { transform-origin: 60px 56px; -webkit-transform-origin: 60px 56px; -webkit-animation: ep3dRotCW 10s linear infinite; animation: ep3dRotCW 10s linear infinite; }' +
                '.ep3d-mandala-ccw { transform-origin: 60px 56px; -webkit-transform-origin: 60px 56px; -webkit-animation: ep3dRotCW 14s linear infinite reverse; animation: ep3dRotCW 14s linear infinite reverse; }' +
                '.ep3d-crest-cw { transform-origin: 50px 50px; -webkit-transform-origin: 50px 50px; -webkit-animation: ep3dRotCW 10s linear infinite; animation: ep3dRotCW 10s linear infinite; }' +
                '.ep3d-crest-ccw { transform-origin: 50px 50px; -webkit-transform-origin: 50px 50px; -webkit-animation: ep3dRotCW 14s linear infinite reverse; animation: ep3dRotCW 14s linear infinite reverse; }' +

                '.ep3d-pedestal { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; -webkit-perspective: 750px; perspective: 750px; user-select: none; }' +
                '.ep3d-magic-ring { width: 84%; height: 32px; border-radius: 999px; border: 2px dashed rgba(56,189,248,0.85); margin-top: -12px; pointer-events: none; -webkit-animation: ep3dSpinRing 6.5s linear infinite; animation: ep3dSpinRing 6.5s linear infinite; }' +
                '.ep3d-ground-shadow { width: 56%; height: 10px; border-radius: 999px; background: radial-gradient(ellipse at center, rgba(0,0,0,0.75), transparent 72%); margin-top: -14px; pointer-events: none; -webkit-animation: ep3dShadowPulse 2.8s ease-in-out infinite; animation: ep3dShadowPulse 2.8s ease-in-out infinite; }' +
                '.ep3d-vfx-canvas { position: absolute; top: -18%; left: -18%; width: 136%; height: 136%; pointer-events: none; z-index: 6; }' +

                '#ep3d-roamer { position: fixed; left: 16px; bottom: 14px; z-index: 9992; width: 96px; height: 106px; pointer-events: auto; cursor: pointer; transition: transform 3.2s ease-in-out, opacity 0.3s ease; -webkit-transform: translate3d(0,0,0); transform: translate3d(0,0,0); }' +
                '#ep3d-roamer.ep3d-jumping .ep3d-body-shell { -webkit-animation: ep3dJump 0.65s ease-out; animation: ep3dJump 0.65s ease-out; }' +
                '#ep3d-roamer.ep3d-min { width: 42px !important; height: 42px !important; left: 12px !important; bottom: 12px !important; -webkit-transform: none !important; transform: none !important; border-radius: 999px; background: rgba(15,23,42,0.95); border: 1.5px solid #38bdf8; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px rgba(0,0,0,0.65); }' +
                '#ep3d-roam-speech { position: absolute; bottom: 106px; left: 50%; -webkit-transform: translateX(-50%); transform: translateX(-50%); width: 215px; padding: 9px 11px; border-radius: 16px; background: rgba(15,23,42,0.97); border: 1.5px solid rgba(56,189,248,0.65); color: #f8fafc; font-size: 11px; font-weight: 600; line-height: 1.38; text-align: center; box-shadow: 0 14px 30px rgba(0,0,0,0.85); pointer-events: auto; opacity: 0; visibility: hidden; transition: opacity 0.25s ease; z-index: 12; }' +
                '#ep3d-roam-speech.show { opacity: 1; visibility: visible; }' +
                '#ep3d-roam-hidebtn { position: absolute; top: -4px; right: -4px; z-index: 10; width: 20px; height: 20px; border-radius: 999px; background: rgba(15,23,42,0.92); color: #cbd5e1; border: 1px solid #475569; font-size: 9px; font-weight: 900; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s; }' +
                '#ep3d-roamer:hover #ep3d-roam-hidebtn { opacity: 1; }' +

                /* Live2D Avatar Motion & Vien Than Khi 4 Bac Hoanh Trang */
                '@-webkit-keyframes ep3dAvtBreath { 0%,100% { -webkit-transform: scale(1.02) translateY(0px); transform: scale(1.02) translateY(0px); } 50% { -webkit-transform: scale(1.08) translateY(-2.5px); transform: scale(1.08) translateY(-2.5px); } }' +
                '@keyframes ep3dAvtBreath { 0%,100% { transform: scale(1.02) translateY(0px); } 50% { transform: scale(1.08) translateY(-2.5px); } }' +
                '@-webkit-keyframes ep3dAvtHero { 0%,100% { -webkit-transform: scale(1.04) translate3d(0,0,0) rotate(0deg); transform: scale(1.04) translate3d(0,0,0) rotate(0deg); } 25% { -webkit-transform: scale(1.09) translate3d(1.5px,-3px,0) rotate(1.2deg); transform: scale(1.09) translate3d(1.5px,-3px,0) rotate(1.2deg); } 50% { -webkit-transform: scale(1.06) translate3d(0,-4px,0) rotate(0deg); transform: scale(1.06) translate3d(0,-4px,0) rotate(0deg); } 75% { -webkit-transform: scale(1.09) translate3d(-1.5px,-2px,0) rotate(-1.2deg); transform: scale(1.09) translate3d(-1.5px,-2px,0) rotate(-1.2deg); } }' +
                '@keyframes ep3dAvtHero { 0%,100% { transform: scale(1.04) translate3d(0,0,0) rotate(0deg); } 25% { transform: scale(1.09) translate3d(1.5px,-3px,0) rotate(1.2deg); } 50% { transform: scale(1.06) translate3d(0,-4px,0) rotate(0deg); } 75% { transform: scale(1.09) translate3d(-1.5px,-2px,0) rotate(-1.2deg); } }' +
                '@-webkit-keyframes ep3dGloss { 0% { -webkit-transform: translateX(-160%) skewX(-24deg); transform: translateX(-160%) skewX(-24deg); } 35%,100% { -webkit-transform: translateX(260%) skewX(-24deg); transform: translateX(260%) skewX(-24deg); } }' +
                '@keyframes ep3dGloss { 0% { transform: translateX(-160%) skewX(-24deg); } 35%,100% { transform: translateX(260%) skewX(-24deg); } }' +
                '@-webkit-keyframes ep3dCrownBob { 0%,100% { -webkit-transform: translateY(0px); transform: translateY(0px); } 50% { -webkit-transform: translateY(-2.8px); transform: translateY(-2.8px); } }' +
                '@keyframes ep3dCrownBob { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-2.8px); } }' +
                '.ep3d-crest-host { position: relative; display: inline-flex; align-items: center; justify-content: center; }' +
                '.ep3d-crest-svg { position: absolute; top: -26%; left: -26%; width: 152%; height: 152%; pointer-events: none; overflow: visible; z-index: 3; }' +
                '.ep3d-avt-live-rare { -webkit-animation: ep3dAvtBreath 3.6s ease-in-out infinite !important; animation: ep3dAvtBreath 3.6s ease-in-out infinite !important; }' +
                '.ep3d-avt-live-epic { -webkit-animation: ep3dAvtHero 4.4s ease-in-out infinite !important; animation: ep3dAvtHero 4.4s ease-in-out infinite !important; }' +
                '.ep3d-avt-live-legendary { -webkit-animation: ep3dAvtHero 3.5s ease-in-out infinite !important; animation: ep3dAvtHero 3.5s ease-in-out infinite !important; -webkit-filter: saturate(1.16) contrast(1.06); filter: saturate(1.16) contrast(1.06); }' +
                '.ep3d-avt-gloss { position: absolute; top: 0; left: 0; width: 45%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.42), rgba(253,224,71,0.22), transparent); pointer-events: none; z-index: 12; -webkit-animation: ep3dGloss 4.5s ease-in-out infinite; animation: ep3dGloss 4.5s ease-in-out infinite; }' +
                '.ep3d-crest-crown { -webkit-animation: ep3dCrownBob 2.2s ease-in-out infinite; animation: ep3dCrownBob 2.2s ease-in-out infinite; }' +
                '.ep3d-popout-host { overflow: visible !important; }' +
                '.ep3d-popout-img { -webkit-transform: scale(1.22) translateY(-6%); transform: scale(1.22) translateY(-6%); -webkit-filter: drop-shadow(0 6px 10px rgba(0,0,0,0.65)); filter: drop-shadow(0 6px 10px rgba(0,0,0,0.65)); }' +
                'html[data-edu-gfx="lite"] .ep3d-popout-img { -webkit-transform: none !important; transform: none !important; -webkit-filter: none !important; filter: none !important; }' +
                'html[data-edu-gfx="lite"] .ep3d-crest-svg, html[data-edu-gfx="lite"] .ep3d-avt-gloss { display: none !important; }' +
                'html[data-edu-gfx="lite"] .ep3d-avt-live-rare, html[data-edu-gfx="lite"] .ep3d-avt-live-epic, html[data-edu-gfx="lite"] .ep3d-avt-live-legendary { -webkit-animation: none !important; animation: none !important; -webkit-filter: none !important; filter: none !important; }' +
                '@media (max-width: 640px) { #ep3d-roamer { width: 78px; height: 88px; bottom: 12px; } #ep3d-roam-speech { left: 88%; width: 190px; font-size: 10px; } }';
            document.head.appendChild(st);
        },

        ensureModelViewer: function () {
            if (isOldIOS || this._modelViewerLoaded) return;
            this._modelViewerLoaded = true;
            var s = document.createElement('script');
            s.type = 'module';
            s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
            document.head.appendChild(s);
        },

        resolvePetObject: function (petId) {
            var pid = petId || 'owl';
            if (root.EDU_MALL && typeof root.EDU_MALL.getPet === 'function') {
                return root.EDU_MALL.getPet(pid);
            }
            return { id: pid, name: 'Linh Thú', emoji: '🐾', img: '' };
        },

        getStageFromCorrect: function (totalCorrect) {
            var tc = Number(totalCorrect) || 0;
            return tc >= 500 ? 3 : (tc >= 200 ? 2 : 1);
        },

        /* ====================================================================
         * PHAN CAP 4 BAC HIEU UNG AVATAR CHUAN THEO RARITY (KHONG NHAM ID)
         * common (0): sach se | rare (1): vien sang nhe
         * epic (2): Vong Co Ngu don xoay + 4 vien ngoc goc
         * legendary (3): FULL VIP PRO (Thai Duong Luan kep + Doi Canh + Vuong Mien + Hat Canvas ULTRA)
         * ==================================================================== */
        resolveAvatarTier: function (avatarRarity, borderId) {
            var rAvt = RARITY_RANK[String(avatarRarity || 'common').toLowerCase()] || 0;
            var rBdr = 0;
            if (borderId && root.EDU_MALL && typeof root.EDU_MALL.getFrame === 'function') {
                var fr = root.EDU_MALL.getFrame(borderId);
                if (fr && fr.rarity) rBdr = RARITY_RANK[String(fr.rarity).toLowerCase()] || 0;
            }
            var mx = Math.max(rAvt, rBdr);
            if (mx >= 3) return 'legendary';
            if (mx === 2) return 'epic';
            if (mx === 1) return 'rare';
            return 'common';
        },

        getBorderAccentColors: function (borderId) {
            var b = String(borderId || '').toLowerCase();
            if (b.indexOf('fire') !== -1) return { c1: '#fb923c', c2: '#f43f5e' };
            if (b.indexOf('ice') !== -1) return { c1: '#22d3ee', c2: '#bae6fd' };
            if (b.indexOf('thunder') !== -1) return { c1: '#c084fc', c2: '#facc15' };
            if (b.indexOf('legend-2') !== -1) return { c1: '#fb7185', c2: '#fde047' };
            if (b.indexOf('legend-3') !== -1) return { c1: '#c084fc', c2: '#38bdf8' };
            if (b.indexOf('legend') !== -1) return { c1: '#fbbf24', c2: '#fef08a' };
            if (b.indexOf('mythic') !== -1) return { c1: '#f472b6', c2: '#38bdf8' };
            return { c1: '#38bdf8', c2: '#818cf8' };
        },

        renderAvatarCrestSVG: function (avatarRarity, borderId, includeCanvas) {
            var tierName = this.resolveAvatarTier(avatarRarity, borderId);
            var gfx = this.getGraphicsTier();
            if (gfx === 'lite' || tierName === 'common') return '';

            var uid = 'acr_' + Math.floor(Math.random() * 99999);
            var ac = this.getBorderAccentColors(borderId);

            if (tierName === 'rare') {
                // BAC HIEM (RARE): 2 Vong Linh Khi nguyen to xoay nguoc chieu + 2 tia sang doi xung
                return '<svg viewBox="-12 -12 124 124" class="ep3d-crest-svg">' +
                    '<defs><linearGradient id="' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="' + ac.c1 + '"/><stop offset="100%" stop-color="' + ac.c2 + '"/></linearGradient></defs>' +
                    '<circle cx="50" cy="50" r="45" fill="none" stroke="url(#' + uid + ')" stroke-width="2" stroke-dasharray="11 5" opacity="0.95" class="ep3d-crest-cw"/>' +
                    '<circle cx="50" cy="50" r="51" fill="none" stroke="' + ac.c2 + '" stroke-width="1.2" stroke-dasharray="4 7" opacity="0.82" class="ep3d-crest-ccw"/>' +
                    '<polygon points="50,-3 53,4 50,8 47,4" fill="' + ac.c1 + '"/>' +
                    '<polygon points="50,103 53,96 50,92 47,96" fill="' + ac.c2 + '"/>' +
                '</svg>';
            }

            if (tierName === 'epic') {
                // BAC SU THI (EPIC): 2 Vong Co Ngu xoay nguoc chieu + Hat nang luong quay quanh + Doi canh vo nhip
                return '<svg viewBox="-14 -14 128 128" class="ep3d-crest-svg">' +
                    '<defs><linearGradient id="' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#c084fc"/><stop offset="50%" stop-color="' + ac.c1 + '"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>' +
                    '<circle cx="50" cy="50" r="45" fill="none" stroke="url(#' + uid + ')" stroke-width="2.4" stroke-dasharray="9 4" class="ep3d-crest-cw"/>' +
                    '<circle cx="50" cy="50" r="52" fill="none" stroke="' + ac.c2 + '" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.9" class="ep3d-crest-ccw"/>' +
                    '<g class="ep3d-crest-cw"><circle cx="50" cy="-2" r="3.2" fill="#e0e7ff"/><circle cx="50" cy="102" r="3.2" fill="#38bdf8"/></g>' +
                    '<polygon points="50,-6 55,4 50,9 45,4" fill="#c084fc" class="ep3d-crest-crown"/>' +
                    '<polygon points="50,106 55,96 50,91 45,96" fill="#38bdf8"/>' +
                    '<g class="ep3d-wing-l" style="transform-origin:5px 50px;-webkit-transform-origin:5px 50px;"><path d="M5,46 L-12,34 L-4,50 L-12,66 L5,54 Z" fill="url(#' + uid + ')" opacity="0.94"/></g>' +
                    '<g class="ep3d-wing-r" style="transform-origin:95px 50px;-webkit-transform-origin:95px 50px;"><path d="M95,46 L112,34 L104,50 L112,66 L95,54 Z" fill="url(#' + uid + ')" opacity="0.94"/></g>' +
                '</svg>';
            }

            // BAC HUYEN THOAI (LEGENDARY - FULL VIP PRO): 3 Vong Thai Duong Luan + Hat Quy Dao + Canh Vo Nhip + Vuong Mien + Hat Canvas ULTRA
            var legCanvas = (includeCanvas && gfx === 'ultra')
                ? '<canvas class="ep3d-vfx-canvas" width="180" height="180" data-vfx="phoenix" data-stage="3" data-color="#fde047" data-color2="#f472b6" style="top:-28%;left:-28%;width:156%;height:156%;"></canvas>'
                : '';
            if (legCanvas) {
                var self = this;
                setTimeout(function () { self.bootActiveCanvases(); }, 70);
            }
            return '<svg viewBox="-16 -16 132 132" class="ep3d-crest-svg">' +
                '<defs><linearGradient id="' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fde047"/><stop offset="50%" stop-color="#f472b6"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>' +
                '<circle cx="50" cy="50" r="44" fill="none" stroke="url(#' + uid + ')" stroke-width="2.6" stroke-dasharray="10 4" class="ep3d-crest-cw"/>' +
                '<circle cx="50" cy="50" r="51" fill="none" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 6" class="ep3d-crest-ccw"/>' +
                '<circle cx="50" cy="50" r="57" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="2 8" opacity="0.88" class="ep3d-crest-cw"/>' +
                '<g class="ep3d-crest-ccw"><circle cx="50" cy="-7" r="3.6" fill="#fde047"/><circle cx="50" cy="107" r="3.6" fill="#f472b6"/><circle cx="-7" cy="50" r="3" fill="#38bdf8"/><circle cx="107" cy="50" r="3" fill="#38bdf8"/></g>' +
                '<g class="ep3d-crest-crown"><polygon points="38,4 43,-8 48,2 50,-12 52,2 57,-8 62,4" fill="#fde047" stroke="#ffffff" stroke-width="1"/></g>' +
                '<g class="ep3d-wing-l" style="transform-origin:5px 50px;-webkit-transform-origin:5px 50px;"><path d="M5,44 Q-15,28 -18,50 Q-15,72 5,56 Z" fill="url(#' + uid + ')" stroke="#fef08a" stroke-width="0.8" opacity="0.96"/></g>' +
                '<g class="ep3d-wing-r" style="transform-origin:95px 50px;-webkit-transform-origin:95px 50px;"><path d="M95,44 Q115,28 118,50 Q115,72 95,56 Z" fill="url(#' + uid + ')" stroke="#fef08a" stroke-width="0.8" opacity="0.96"/></g>' +
            '</svg>' + legCanvas;
        },

        /* Ham dung chung cho Phong Cho Live Arena / Bang Vang hien thi Avatar 4 bac + Spotlight */
        renderArenaAvatarBadge: function (frameId, borderId, sizePx) {
            this.injectStyles();
            var sz = Number(sizePx) || 52;
            var avt = (root.EDU_MALL && typeof root.EDU_MALL.getAvatar === 'function')
                ? root.EDU_MALL.getAvatar(frameId || 'frame-default')
                : { icon: 'assets/mall/avatars/avt_default.jpg', rarity: 'common' };
            var bdr = borderId || frameId || 'frame-default';
            var tierName = this.resolveAvatarTier(avt.rarity || 'common', bdr);
            var crestHtml = this.renderAvatarCrestSVG(avt.rarity || 'common', bdr, tierName === 'legendary');
            var spotStyle = tierName === 'legendary' ? 'box-shadow:0 0 22px rgba(251,191,36,0.75);' : (tierName === 'epic' ? 'box-shadow:0 0 16px rgba(192,132,252,0.65);' : (tierName === 'rare' ? 'box-shadow:0 0 12px rgba(56,189,248,0.5);' : ''));
            return '<div class="ep3d-crest-host" style="width:' + sz + 'px;height:' + sz + 'px;border-radius:999px;padding:2px;background:#0f172a;' + spotStyle + '">' +
                crestHtml +
                '<img src="' + esc(avt.icon) + '" alt="" style="width:100%;height:100%;border-radius:999px;object-fit:cover;position:relative;z-index:2;display:block;">' +
            '</div>';
        },

        /* Render Linh Thu: Uu tien .glb -> Anh 3D PNG tach nen 3 cap -> Chibi 6 Nguyen To Doc Ban */
        renderFramelessHTML: function (petId, stage, opts) {
            this.injectStyles();
            var o = opts || {};
            var tier = this.getGraphicsTier();
            var st = Math.max(1, Math.min(3, Number(stage) || 1));
            var pet = this.resolvePetObject(petId);
            var pid = pet.id || petId || 'owl';
            var pal = getPalette(pid, st);
            var sizePx = Number(o.size) || 110;

            var cloudStageImg = (pet.isCloud && pet.stageImgs && pet.stageImgs[st - 1]) ? pet.stageImgs[st - 1] : '';
            var local3dPng = (!pet.isCloud) ? ('assets/mall/pets/pet_' + pid + '_' + st + '.png') : '';
            var fallbackSvg = buildChibiElementalSVG(pid, st);

            if (tier === 'lite') {
                var liteBox = Math.round(sizePx * 0.78);
                if (cloudStageImg) {
                    return '<div style="width:' + liteBox + 'px;height:' + liteBox + 'px;display:flex;align-items:center;justify-content:center;"><img src="' + esc(cloudStageImg) + '" alt="' + esc(pet.name) + '" style="max-width:100%;max-height:100%;object-fit:contain;"></div>';
                }
                return '<div style="width:' + liteBox + 'px;height:' + liteBox + 'px;display:flex;align-items:center;justify-content:center;">' + fallbackSvg + '</div>';
            }

            var scaleMult = st === 1 ? 0.9 : (st === 2 ? 1.02 : 1.14);
            var shellSize = Math.round(sizePx * scaleMult);

            var glbUrl = '';
            if (tier === 'ultra' && !isOldIOS && o.allowGlb !== false) {
                if (pet.stageModels && pet.stageModels[st - 1]) glbUrl = pet.stageModels[st - 1];
                else if (pet.modelGlb) glbUrl = pet.modelGlb;
            }

            var coreVisual = '';
            if (glbUrl) {
                this.ensureModelViewer();
                coreVisual = '<div style="position:relative;z-index:4;width:100%;height:100%;"><model-viewer src="' + esc(glbUrl) + '" autoplay camera-controls auto-rotate shadow-intensity="1" exposure="1.15" style="width:100%;height:100%;background:transparent;"></model-viewer></div>';
            } else if (cloudStageImg) {
                var isPng = isTransparentAsset(cloudStageImg);
                coreVisual = '<div class="ep3d-rig" style="position:relative;z-index:3;width:100%;height:100%;display:flex;align-items:center;justify-content:center;-webkit-filter:drop-shadow(0 0 12px ' + pal.ring + ');filter:drop-shadow(0 0 12px ' + pal.ring + ');">' +
                    '<img src="' + esc(cloudStageImg) + '" alt="' + esc(pet.name) + '" style="max-width:100%;max-height:100%;object-fit:' + (isPng ? 'contain' : 'cover') + ';border-radius:' + (isPng ? '0' : '20px') + ';">' +
                '</div>';
            } else {
                // Tu dong uu tien anh 3D Pixar PNG (pet_{id}_{stage}.png) neu GV da dat trong thu muc assets/mall/pets/; neu chua co thi hien thi Chibi Vector doc ban
                coreVisual = '<div style="position:relative;z-index:3;width:100%;height:100%;-webkit-filter:drop-shadow(0 0 10px ' + pal.ring + ');filter:drop-shadow(0 0 10px ' + pal.ring + ');">' +
                    '<img src="' + esc(local3dPng) + '" alt="' + esc(pet.name) + '" class="ep3d-rig" style="width:100%;height:100%;object-fit:contain;display:block;" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'block\';">' +
                    '<div style="display:none;width:100%;height:100%;">' + fallbackSvg + '</div>' +
                '</div>';
            }

            var wantCanvas = (tier === 'ultra' && sizePx >= 72 && o.vfx !== false);
            var canvasHtml = wantCanvas
                ? '<canvas class="ep3d-vfx-canvas" width="180" height="180" data-vfx="' + esc(getVfxKind(pid)) + '" data-stage="' + st + '" data-color="' + esc(pal.c1) + '" data-color2="' + esc(pal.c2) + '"></canvas>'
                : '';

            var showPedestal = o.pedestal !== false;
            if (wantCanvas) {
                var self = this;
                setTimeout(function () { self.bootActiveCanvases(); }, 60);
            }

            return '<div class="ep3d-pedestal" style="width:' + sizePx + 'px;height:' + (sizePx + (showPedestal ? 16 : 0)) + 'px;">' +
                '<div class="ep3d-body-shell" style="width:' + shellSize + 'px;height:' + shellSize + 'px;position:relative;z-index:3;">' +
                    coreVisual +
                    canvasHtml +
                '</div>' +
                (showPedestal
                    ? '<div class="ep3d-magic-ring" style="border-color:' + pal.c1 + ';box-shadow:0 0 ' + (st >= 3 ? '24' : '14') + 'px ' + pal.ring + ';"></div>' +
                      '<div class="ep3d-ground-shadow"></div>'
                    : '') +
            '</div>';
        },

        bootActiveCanvases: function () {
            if (this.getGraphicsTier() !== 'ultra') { this.stopCanvasVFX(); return; }
            var list = document.querySelectorAll('canvas.ep3d-vfx-canvas');
            if (!list || list.length === 0) { this.stopCanvasVFX(); return; }
            for (var i = 0; i < list.length; i++) {
                var cv = list[i];
                if (!cv._epParticles) {
                    var st = Number(cv.getAttribute('data-stage')) || 1;
                    var count = st === 1 ? 10 : (st === 2 ? 18 : 26);
                    var pts = [];
                    for (var k = 0; k < count; k++) pts.push(this.createParticle(cv));
                    cv._epParticles = pts;
                }
            }
            if (!this._vfxRaf) this.loopCanvasVFX();
        },

        createParticle: function (cv) {
            var kind = cv.getAttribute('data-vfx') || 'star';
            var angle = Math.random() * Math.PI * 2;
            var radius = 32 + Math.random() * 40;
            return {
                x: 90 + Math.cos(angle) * radius,
                y: 94 + Math.sin(angle) * radius * 0.85,
                vx: (Math.random() - 0.5) * (kind === 'spark' ? 1.8 : 0.75),
                vy: kind === 'ice' ? (0.35 + Math.random() * 0.65) : -(0.45 + Math.random() * 1.15),
                size: 1.5 + Math.random() * 2.5,
                alpha: 0.3 + Math.random() * 0.7,
                life: Math.random() * 100
            };
        },

        loopCanvasVFX: function () {
            var self = this;
            var step = function () {
                if (self.getGraphicsTier() !== 'ultra') { self._vfxRaf = null; return; }
                var canvases = document.querySelectorAll('canvas.ep3d-vfx-canvas');
                if (!canvases || canvases.length === 0) { self._vfxRaf = null; return; }
                for (var i = 0; i < canvases.length; i++) {
                    var cv = canvases[i];
                    var ctx = cv.getContext('2d');
                    if (!ctx || !cv._epParticles) continue;
                    ctx.clearRect(0, 0, cv.width, cv.height);
                    var c1 = cv.getAttribute('data-color') || '#fbbf24';
                    var c2 = cv.getAttribute('data-color2') || '#ffffff';
                    var kind = cv.getAttribute('data-vfx') || 'star';
                    var pts = cv._epParticles;
                    for (var p = 0; p < pts.length; p++) {
                        var pt = pts[p];
                        pt.x += pt.vx;
                        pt.y += pt.vy;
                        pt.life += 1.6;
                        if (pt.life > 100 || pt.y < 10 || pt.y > 170 || pt.x < 10 || pt.x > 170) {
                            pts[p] = self.createParticle(cv);
                            pts[p].life = 0;
                            continue;
                        }
                        var fade = Math.sin((pt.life / 100) * Math.PI);
                        ctx.save();
                        ctx.globalAlpha = Math.max(0, Math.min(1, pt.alpha * fade));
                        ctx.fillStyle = (p % 2 === 0) ? c1 : c2;
                        ctx.shadowBlur = 8;
                        ctx.shadowColor = c1;
                        if (kind === 'cyber') ctx.fillRect(pt.x, pt.y, pt.size * 1.5, pt.size * 1.5);
                        else { ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); }
                        ctx.restore();
                    }
                }
                self._vfxRaf = (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 33); })(step);
            };
            this._vfxRaf = (root.requestAnimationFrame || function (fn) { return setTimeout(fn, 33); })(step);
        },

        stopCanvasVFX: function () {
            if (this._vfxRaf) {
                if (root.cancelAnimationFrame) root.cancelAnimationFrame(this._vfxRaf);
                clearTimeout(this._vfxRaf);
                this._vfxRaf = null;
            }
        },

        isExamInProgress: function () {
            var arenaExam = document.getElementById('exam-screen');
            if (arenaExam && !arenaExam.classList.contains('hidden') && arenaExam.style.display !== 'none') return true;
            var quizScreen = document.getElementById('quiz-screen');
            if (quizScreen && !quizScreen.classList.contains('hidden') && quizScreen.style.display !== 'none') return true;
            return false;
        },

        /* ====================================================================
         * BO NAO AI 2 TANG CHO THAN THU (TANG 1: NGU CANH 0ms | TANG 2: CHAT AI)
         * ==================================================================== */
        getSmartContextMessage: function () {
            var ctx = this._userContext || {};
            var hr = new Date().getHours();
            var pool = [];

            if (ctx.dueSrs > 0) {
                pool.push('Chủ nhân ơi, còn ' + ctx.dueSrs + ' câu sai trong Sổ SRS kìa! Ôn nhanh kiếm thêm Vàng nào! ⚡');
            }
            if (ctx.totalCorrect < 200) {
                pool.push('Còn ' + (200 - ctx.totalCorrect) + ' câu đúng nữa là mình tiến hóa lên Cấp 2 rồi đó! 🔥');
            } else if (ctx.totalCorrect < 500) {
                pool.push('Cố thêm ' + (500 - ctx.totalCorrect) + ' câu đúng để mình thức tỉnh Thần Thú Cấp 3 nhé! 👑');
            }
            if (ctx.coins >= 300) {
                pool.push('Túi đang rủng rỉnh ' + ctx.coins + ' 💰 rồi! Mua bánh cho mình hoặc săn Flash Sale đi chủ nhân! 🍪');
            } else {
                pool.push('Đang có ' + ctx.coins + ' 💰 — sang Khu Giải Trí 60s làm 1 ván kiếm thêm Vàng nhé! 🎮');
            }

            if (hr >= 22 || hr < 5) {
                pool.push('Khuya rồi chủ nhân ơi, nhớ bật chế độ bảo vệ mắt 👁️ và ngủ sớm giữ sức khỏe nhé! 🌙');
            } else if (hr >= 5 && hr < 11) {
                pool.push('Chào buổi sáng năng lượng! Hôm nay chúng ta cùng chinh phục điểm 10 nào! ☀️');
            } else if (hr >= 18) {
                pool.push('Buổi tối ôn nhẹ 10 câu trên S-Note hoặc PvP cho nhớ bài lâu nhé! 📚');
            }

            return pool[Math.floor(Math.random() * pool.length)];
        },

        petCompanion: function () {
            var today = new Date().toISOString().slice(0, 10);
            var key = 'eduPetHug_' + this._currentPetId + '_' + today;
            var cnt = 0;
            try { cnt = Number(localStorage.getItem(key)) || 0; } catch (e) {}
            if (cnt >= 5) {
                this.interactRoamer('Hihi, hôm nay được chủ nhân vuốt ve đủ 5 lần rồi, ấm áp quá! 💖');
                return;
            }
            try { localStorage.setItem(key, String(cnt + 1)); } catch (e) {}
            if (root.MallApp && root.MallApp.user && typeof root.MallApp.savePatch === 'function') {
                var aff = Object.assign({}, root.MallApp.user.petAffection || {});
                aff[this._currentPetId] = (Number(aff[this._currentPetId]) || 0) + 5;
                root.MallApp.savePatch({ petAffection: aff });
            }
            this.interactRoamer('Thích quá đi mất! (+5 Thân mật miễn phí • ' + (cnt + 1) + '/5 hôm nay) 💖');
        },

        openPetAIChat: function () {
            this.injectStyles();
            var modal = document.getElementById('ep3d-ai-chat-modal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'ep3d-ai-chat-modal';
                modal.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:9998;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Be Vietnam Pro",sans-serif;';
                modal.onclick = function (e) { if (e.target === modal) modal.style.display = 'none'; };
                document.body.appendChild(modal);
            }
            var pet = this.resolvePetObject(this._currentPetId);
            var pal = getPalette(this._currentPetId, this._currentStage);
            var stageName = (pet.stageNames && pet.stageNames[this._currentStage - 1]) ? pet.stageNames[this._currentStage - 1] : pet.name;

            if (this._chatHistory.length === 0) {
                this._chatHistory.push({ role: 'pet', text: this.getSmartContextMessage() });
            }

            modal.innerHTML =
                '<div onclick="event.stopPropagation()" style="width:100%;max-width:410px;max-height:82vh;background:#0f172a;border:1.5px solid ' + pal.c1 + ';border-radius:24px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 25px 60px rgba(0,0,0,0.85);color:#f8fafc;">' +
                    '<div style="padding:12px 16px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border-bottom:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;">' +
                        '<div style="display:flex;align-items:center;">' +
                            '<div style="width:44px;height:44px;margin-right:10px;display:flex;align-items:center;justify-content:center;">' + this.renderFramelessHTML(this._currentPetId, this._currentStage, { size: 42, pedestal: false, vfx: false, allowGlb: false }) + '</div>' +
                            '<div><p style="margin:0;font-size:13px;font-weight:900;color:#fff;">' + esc(stageName) + ' <span style="font-size:10px;color:' + pal.c1 + ';">(AI Companion)</span></p>' +
                            '<p style="margin:2px 0 0;font-size:10px;color:#94a3b8;">Hỏi nhanh công thức, mẹo thi hoặc tâm sự xả stress</p></div>' +
                        '</div>' +
                        '<button type="button" onclick="document.getElementById(\'ep3d-ai-chat-modal\').style.display=\'none\'" style="width:28px;height:28px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:none;font-weight:900;cursor:pointer;">✕</button>' +
                    '</div>' +
                    '<div id="ep3d-ai-log" style="flex:1;min-height:220px;max-height:360px;overflow-y:auto;padding:12px;background:#020617;"></div>' +
                    '<div style="padding:6px 10px;border-top:1px solid #1e293b;background:#0f172a;display:flex;overflow-x:auto;gap:6px;">' +
                        '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Cho mình 1 mẹo làm bài thi đạt điểm cao!\')" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:10px;font-weight:700;cursor:pointer;">💡 Mẹo thi điểm cao</button>' +
                        '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Đố vui mình 1 câu kiến thức nhanh đi!\')" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:10px;font-weight:700;cursor:pointer;">🎲 Đố vui nhanh</button>' +
                        '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Mình đang hơi mệt, cổ vũ mình đi!\')" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:10px;font-weight:700;cursor:pointer;">💖 Cổ vũ mình</button>' +
                    '</div>' +
                    '<form onsubmit="event.preventDefault();EduPet3D.submitPetAIForm();" style="padding:10px;border-top:1px solid #1e293b;background:#0f172a;display:flex;gap:8px;">' +
                        '<input type="text" id="ep3d-ai-input" maxlength="180" autocomplete="off" placeholder="Hỏi Thần Thú điều gì đó..." style="flex:1;padding:8px 12px;border-radius:12px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:12px;outline:none;">' +
                        '<button type="submit" id="ep3d-ai-sendbtn" style="padding:8px 14px;border-radius:12px;background:#4f46e5;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">Gửi</button>' +
                    '</form>' +
                '</div>';
            modal.style.display = 'flex';
            this.renderPetAIChatLog();
        },

        getCurrentPageName: function () {
            var p = String(window.location.pathname || window.location.href || '').toLowerCase();
            if (p.indexOf('mall.html') !== -1) return 'mall';
            if (p.indexOf('exam.html') !== -1) return 'exam';
            if (p.indexOf('arena.html') !== -1) return 'arena';
            if (p.indexOf('snote.html') !== -1) return 'snote';
            if (p.indexOf('roadmap.html') !== -1) return 'roadmap';
            return 'index';
        },

        executeAgentCommand: function (cmdStr, autoRun) {
            if (!cmdStr) return null;
            var parts = String(cmdStr).split(':');
            var act = parts[0];
            var arg = parts.slice(1).join(':');
            var curPage = this.getCurrentPageName();

            if (act === 'NAV' && arg) {
                var navLabels = {
                    'mall.html': '🛍️ Mở EduMaster Mall',
                    'exam.html': '🎮 Mở PvP & SRS',
                    'arena.html': '🏛️ Vào Live Arena',
                    'snote.html': '📚 Mở S-Note AI',
                    'roadmap.html': '🧭 Mở Lộ trình',
                    'index.html': '🏠 Về Trang chủ'
                };
                if (autoRun) {
                    setTimeout(function () { window.location.href = arg; }, 850);
                }
                return { actionUrl: arg, actionLabel: (navLabels[arg] || ('🚀 Đi tới ' + arg)) + ' →' };
            }

            if (act === 'OPEN_SRS') {
                try { localStorage.setItem('eduMaster_autoStartMistakes', '1'); } catch (e) {}
                if (autoRun) {
                    setTimeout(function () { window.location.href = 'exam.html'; }, 850);
                }
                return { actionUrl: 'exam.html', actionLabel: '⚡ Mở ngay Sổ tay SRS →' };
            }

            if (act === 'MALL_TAB' && arg) {
                if (curPage === 'mall' && root.MallApp && typeof root.MallApp.switchTab === 'function') {
                    if (autoRun) {
                        setTimeout(function () {
                            root.MallApp.switchTab(arg);
                            var m = document.getElementById('ep3d-ai-chat-modal');
                            if (m) m.style.display = 'none';
                        }, 700);
                    }
                    return { actionJs: "MallApp.switchTab('" + esc(arg) + "');document.getElementById('ep3d-ai-chat-modal').style.display='none';", actionLabel: '✨ Mở ngay mục này →' };
                } else {
                    if (autoRun) {
                        setTimeout(function () { window.location.href = 'mall.html'; }, 850);
                    }
                    return { actionUrl: 'mall.html', actionLabel: '🛍️ Sang EduMaster Mall →' };
                }
            }

            if (act === 'OPEN_CARD') {
                if (autoRun && root.EduNavbar && typeof root.EduNavbar.openMyCard === 'function') {
                    setTimeout(function () {
                        var m = document.getElementById('ep3d-ai-chat-modal');
                        if (m) m.style.display = 'none';
                        root.EduNavbar.openMyCard();
                    }, 600);
                }
                return { actionJs: "document.getElementById('ep3d-ai-chat-modal').style.display='none';if(window.EduNavbar)EduNavbar.openMyCard();", actionLabel: '🪪 Mở Thẻ Căn Cước 3D' };
            }

            if (act === 'GFX' && (arg === 'ultra' || arg === 'high' || arg === 'lite')) {
                this.setGraphicsTier(arg);
                return { actionJs: '', actionLabel: '' };
            }

            if (act === 'EYE_CARE') {
                if (root.EduNavbar && typeof root.EduNavbar.toggleEyeCare === 'function') {
                    root.EduNavbar.toggleEyeCare();
                }
                return { actionJs: '', actionLabel: '' };
            }

            return null;
        },

        renderPetAIChatLog: function () {
            var log = document.getElementById('ep3d-ai-log');
            if (!log) return;
            log.innerHTML = this._chatHistory.map(function (m) {
                var isMe = m.role === 'user';
                var actionBtn = '';
                if (!isMe && m.actionLabel) {
                    if (m.actionJs) {
                        actionBtn = '<div style="margin-top:6px;"><button type="button" onclick="' + m.actionJs + '" style="display:inline-block;padding:5px 11px;border-radius:8px;background:#f59e0b;color:#0f172a;border:none;font-size:10.5px;font-weight:900;cursor:pointer;">' + esc(m.actionLabel) + '</button></div>';
                    } else if (m.actionUrl) {
                        actionBtn = '<div style="margin-top:6px;"><a href="' + esc(m.actionUrl) + '" style="display:inline-block;padding:5px 11px;border-radius:8px;background:#f59e0b;color:#0f172a;font-size:10.5px;font-weight:900;text-decoration:none;">' + esc(m.actionLabel) + '</a></div>';
                    }
                }
                return '<div style="display:flex;justify-content:' + (isMe ? 'flex-end' : 'flex-start') + ';margin-bottom:8px;">' +
                    '<div style="max-width:86%;padding:8px 11px;border-radius:14px;font-size:12px;line-height:1.45;' + (isMe ? 'background:#4f46e5;color:#fff;' : 'background:#1e293b;color:#e2e8f0;border:1px solid #334155;') + '">' +
                        esc(m.text).replace(/\n/g, '<br>') + actionBtn +
                    '</div>' +
                '</div>';
            }).join('');
            log.scrollTop = log.scrollHeight;
        },

        submitPetAIForm: function () {
            var inp = document.getElementById('ep3d-ai-input');
            if (!inp) return;
            var txt = (inp.value || '').trim();
            if (!txt) return;
            inp.value = '';
            this.sendPetAIMessage(txt);
        },

        /* Bo nao Agent 0ms: Hieu lenh dieu huong, mo tinh nang & tu thuc thi */
        resolveLocalSmartIntent: function (q) {
            var low = String(q || '').toLowerCase().trim();
            var ctx = this._userContext || {};
            var curPage = this.getCurrentPageName();
            var lastPetMsg = '';
            for (var i = this._chatHistory.length - 1; i >= 0; i--) {
                if (this._chatHistory[i].role === 'pet' && this._chatHistory[i].text.indexOf('⏳') !== 0) {
                    lastPetMsg = String(this._chatHistory[i].text || '').toLowerCase();
                    break;
                }
            }

            var isCmd = (low.indexOf('về ') !== -1 || low.indexOf('ve ') !== -1 || low.indexOf('mở ') !== -1 || low.indexOf('mo ') !== -1 || low.indexOf('vào ') !== -1 || low.indexOf('vao ') !== -1 || low.indexOf('sang ') !== -1 || low.indexOf('đi tới') !== -1 || low.indexOf('chuyển') !== -1 || low.indexOf('bật ') !== -1 || low.indexOf('hạ ') !== -1 || low.length <= 16);
            var isAskingWhere = (low.indexOf('ở đâu') !== -1 || low.indexOf('o dau') !== -1 || low.indexOf('vào đâu') !== -1 || low.indexOf('chỗ nào') !== -1);

            // 1. Lenh ve Shop / Mall
            if (low.indexOf('mall') !== -1 || low.indexOf('shop') !== -1 || low.indexOf('siêu thị') !== -1 || low.indexOf('cửa hàng') !== -1) {
                if (curPage === 'mall') {
                    return { text: 'Chủ nhân đang ở ngay trong EduMaster Mall rồi nè! Muốn mở tab Avatar, Linh Thú hay Giải Trí 60s cứ bảo mình nhé! 🛍️' };
                }
                return { text: 'Tuân lệnh! Đang đưa chủ nhân bay thẳng về EduMaster Mall ngay đây... 🚀', cmd: 'NAV:mall.html', autoRun: isCmd };
            }

            // 2. Lenh mo cac Tab trong Mall (Giai tri, Dau gia, Ruong, Linh thu, Avatar)
            if (low.indexOf('giải trí') !== -1 || low.indexOf('giai tri') !== -1 || low.indexOf('chơi game') !== -1 || (isAskingWhere && lastPetMsg.indexOf('giải trí') !== -1)) {
                return { text: 'Okela! Mở ngay Khu Giải Trí 60s để xả stress & rinh Vàng nhé! 🎮', cmd: 'MALL_TAB:arcade', autoRun: isCmd };
            }
            if (low.indexOf('đấu giá') !== -1 || low.indexOf('dau gia') !== -1) {
                return { text: 'Đưa chủ nhân tới Sàn Đấu Giá ngay lập tức! 🔨', cmd: 'MALL_TAB:auction', autoRun: isCmd };
            }
            if (low.indexOf('rương') !== -1 || low.indexOf('gacha') !== -1) {
                return { text: 'Mở gian hàng Rương Gacha thử vận may nào! 🎁', cmd: 'MALL_TAB:chest', autoRun: isCmd };
            }

            // 3. Lenh mo SRS / On cau sai
            if (low.indexOf('srs') !== -1 || low.indexOf('câu sai') !== -1 || low.indexOf('cau sai') !== -1 || (isAskingWhere && (lastPetMsg.indexOf('srs') !== -1 || lastPetMsg.indexOf('câu sai') !== -1))) {
                return {
                    text: 'Chủ nhân có ' + (ctx.dueSrs || 0) + ' câu sai cần ôn. Mình mở thẳng Sổ tay SRS bên PvP & SRS cho chủ nhân nhé! ⚡',
                    cmd: 'OPEN_SRS',
                    autoRun: isCmd && !isAskingWhere
                };
            }

            // 4. Lenh chuyen sang S-Note / Arena / Lo trinh / Trang chu / The 3D
            if (low.indexOf('s-note') !== -1 || low.indexOf('snote') !== -1 || low.indexOf('lý thuyết') !== -1) {
                return { text: 'Đang mở Sổ tay S-Note AI chuẩn SGK cho chủ nhân! 📚', cmd: 'NAV:snote.html', autoRun: isCmd };
            }
            if (low.indexOf('arena') !== -1 || low.indexOf('phòng thi') !== -1) {
                return { text: 'Đưa chủ nhân vào Phòng thi Live Arena ngay đây! 🏛️', cmd: 'NAV:arena.html', autoRun: isCmd };
            }
            if (low.indexOf('lộ trình') !== -1 || low.indexOf('lo trinh') !== -1) {
                return { text: 'Mở trang Lộ trình cá nhân cho chủ nhân xem tiến độ nhé! 🧭', cmd: 'NAV:roadmap.html', autoRun: isCmd };
            }
            if (low.indexOf('thẻ căn cước') !== -1 || low.indexOf('thẻ 3d') !== -1 || low.indexOf('hồ sơ') !== -1) {
                return { text: 'Mở ngay Thẻ Căn Cước 3D VIP của chủ nhân đây! 🪪', cmd: 'OPEN_CARD', autoRun: true };
            }

            // 5. Lenh dieu khien he thong (Do hoa ULTRA/HIGH/LITE, Bao ve mat)
            if (low.indexOf('lite') !== -1 || low.indexOf('hạ đồ họa') !== -1 || low.indexOf('siêu mượt') !== -1) {
                return { text: 'Đã chuyển sang chế độ ⚡ LITE siêu mượt tiết kiệm pin cho chủ nhân!', cmd: 'GFX:lite', autoRun: true };
            }
            if (low.indexOf('ultra') !== -1 || low.indexOf('đồ họa cao') !== -1) {
                return { text: 'Đã bật chế độ 🔥 ULTRA bung hết hiệu ứng 3D & Hạt Shader!', cmd: 'GFX:ultra', autoRun: true };
            }
            if (low.indexOf('bảo vệ mắt') !== -1 || low.indexOf('đau mắt') !== -1) {
                return { text: 'Đã bật/tắt chế độ 👁️ Bảo vệ mắt dịu nhẹ rồi nhé!', cmd: 'EYE_CARE', autoRun: true };
            }

            return null;
        },

        sendPetAIMessage: function (txt) {
            if (!txt) return;
            var localAns = this.resolveLocalSmartIntent(txt);
            this._chatHistory.push({ role: 'user', text: txt });
            if (localAns) {
                var actInfo = localAns.cmd ? this.executeAgentCommand(localAns.cmd, localAns.autoRun) : null;
                this._chatHistory.push({
                    role: 'pet',
                    text: localAns.text,
                    actionUrl: (actInfo && actInfo.actionUrl) || '',
                    actionJs: (actInfo && actInfo.actionJs) || '',
                    actionLabel: (actInfo && actInfo.actionLabel) || ''
                });
                this.renderPetAIChatLog();
                return;
            }

            var pendingMsg = { role: 'pet', text: '⏳ Thần Thú đang suy nghĩ...' };
            this._chatHistory.push(pendingMsg);
            this.renderPetAIChatLog();

            var self = this;
            var pid = this._currentPetId || 'owl';
            var persona = (PET_PALETTES[pid] && PET_PALETTES[pid].persona) ? PET_PALETTES[pid].persona : 'Linh thú đồng hành thông minh, thân thiện';
            var ctx = this._userContext || {};
            var curPage = this.getCurrentPageName();

            var recentHist = '';
            var startIdx = Math.max(0, this._chatHistory.length - 6);
            for (var h = startIdx; h < this._chatHistory.length - 1; h++) {
                var item = this._chatHistory[h];
                if (!item || item.text.indexOf('⏳') === 0) continue;
                recentHist += (item.role === 'user' ? 'Học sinh: ' : 'Thần Thú: ') + item.text + '\n';
            }

            var sysPrompt = 'Bạn là Trợ lý AI Linh Thú thông minh trong EduMaster. Trang hiện tại: ' + curPage + '. Tính cách: ' + persona + '. Dữ liệu học sinh: ' + (ctx.coins || 0) + ' Vàng, ' + (ctx.totalCorrect || 0) + ' câu đúng, ' + (ctx.dueSrs || 0) + ' câu sai SRS. QUY TẮC BẮT BUỘC: 1) Không chào lại tên đầy đủ ở mỗi câu, trả lời thẳng vào ý học sinh (1-3 câu tự nhiên, thông minh). 2) Nếu học sinh muốn chuyển trang hoặc mở tính năng, gắn ĐÚNG 1 thẻ lệnh vào cuối câu trả lời: [CMD:NAV:mall.html], [CMD:NAV:exam.html], [CMD:NAV:arena.html], [CMD:NAV:snote.html], [CMD:NAV:roadmap.html], [CMD:OPEN_SRS], [CMD:MALL_TAB:arcade], [CMD:OPEN_CARD].';
            var combinedPrompt = sysPrompt + '\n\n' + (recentHist ? ('Hội thoại gần nhất:\n' + recentHist + '\n') : '') + 'Học sinh vừa nói: ' + txt + '\nTrả lời ngắn gọn bằng tiếng Việt:';

            var finishReply = function (rawReply) {
                var cleanText = String(rawReply || '').trim();
                var cmdMatch = cleanText.match(/\[CMD:([A-Z0-9_.:-]+)\]/i);
                var actInfo = null;
                if (cmdMatch && cmdMatch[1]) {
                    cleanText = cleanText.replace(cmdMatch[0], '').trim();
                    actInfo = self.executeAgentCommand(cmdMatch[1], false);
                }
                pendingMsg.text = cleanText || self.buildOfflinePetReply(txt);
                if (actInfo) {
                    pendingMsg.actionUrl = actInfo.actionUrl || '';
                    pendingMsg.actionJs = actInfo.actionJs || '';
                    pendingMsg.actionLabel = actInfo.actionLabel || '';
                }
                self.renderPetAIChatLog();
            };

            var aiOpts = { systemInstruction: sysPrompt, taskType: 'fast_json', temperature: 0.35 };
            var aiPromise = null;
            if (root.EduAI) {
                if (typeof root.EduAI.ask === 'function') aiPromise = root.EduAI.ask(combinedPrompt, aiOpts);
                else if (typeof root.EduAI.call === 'function') aiPromise = root.EduAI.call(combinedPrompt, aiOpts);
                else if (typeof root.EduAI.generate === 'function') aiPromise = root.EduAI.generate(combinedPrompt, aiOpts);
            }

            if (aiPromise && typeof aiPromise.then === 'function') {
                aiPromise.then(function (res) {
                    var ans = '';
                    if (typeof res === 'string') ans = res.trim();
                    else if (res && (res.text || res.answer || res.reply)) ans = String(res.text || res.answer || res.reply).trim();
                    finishReply(ans || self.buildOfflinePetReply(txt));
                }).catch(function () {
                    finishReply(self.buildOfflinePetReply(txt));
                });
            } else {
                setTimeout(function () { finishReply(self.buildOfflinePetReply(txt)); }, 300);
            }
        },

        buildOfflinePetReply: function (q) {
            var low = String(q || '').toLowerCase();
            if (low.indexOf('đố') !== -1 || low.indexOf('do vui') !== -1) {
                var riddles = [
                    'Đố nhanh Toán: Tam giác vuông có 2 cạnh góc vuông là 3 và 4 thì cạnh huyền bằng mấy? (Đáp án: 5 theo Pytago nhé!)',
                    'Đố nhanh Tiếng Anh: Quá khứ phân từ (V3) của "write" là gì? (Chính là "written" đó!)',
                    'Đố nhanh Vật Lý: Đơn vị đo công suất trong hệ SI là gì? (Là Oát - W, đừng nhầm với Jun - J nhé!)'
                ];
                return riddles[Math.floor(Math.random() * riddles.length)];
            }
            if (low.indexOf('mệt') !== -1 || low.indexOf('cổ vũ') !== -1 || low.indexOf('chán') !== -1) {
                return 'Thở sâu 3 giây nào! Nghỉ mắt làm 1 ván Lật Thẻ hoặc 2048 rồi chiến tiếp, mình luôn ở cạnh chủ nhân! 💖';
            }
            if (low.indexOf('mẹo') !== -1 || low.indexOf('điểm') !== -1) {
                return 'Mẹo VIP: Gặp câu trắc nghiệm dài hãy gạch chân từ phủ định (KHÔNG, NGOẠI TRỪ) trước, dùng nút gạch bỏ đáp án sai để tăng tỷ lệ trúng lên 99%! ⚡';
            }
            return 'Mình đang nghe đây! Chủ nhân có thể bảo mình "về shop mall", "mở SRS", "mở giải trí", "bật bảo vệ mắt" hoặc hỏi bài trực tiếp nhé! ✨';
        },

        mountRoamingCompanion: function (petId, totalCorrect, displayStageOverride) {
            this.injectStyles();
            var tier = this.getGraphicsTier();
            var realStage = this.getStageFromCorrect(totalCorrect);
            var ov = Number(displayStageOverride) || 0;
            var stage = (ov >= 1 && ov <= 3) ? ov : realStage;

            this._currentPetId = petId || 'owl';
            this._currentStage = stage;

            try {
                var minPref = localStorage.getItem('eduPetRoamMin');
                this._isMinimized = (minPref === null) ? (tier === 'lite') : (minPref === '1');
            } catch (e) {}

            var el = document.getElementById('ep3d-roamer');
            if (!el) {
                el = document.createElement('div');
                el.id = 'ep3d-roamer';
                document.body.appendChild(el);
            }

            this.refreshRoamerDOM();
            this.startRoamLoop();
        },

        refreshRoamerDOM: function () {
            var el = document.getElementById('ep3d-roamer');
            if (!el) return;
            var pet = this.resolvePetObject(this._currentPetId);
            var tier = this.getGraphicsTier();
            var pal = getPalette(this._currentPetId, this._currentStage);

            if (this._isMinimized || tier === 'lite') {
                el.className = 'ep3d-min';
                el.title = 'Gọi Linh thú ra đi dạo (' + (pet.name || '') + ')';
                el.onclick = function () {
                    if (EduPet3D.getGraphicsTier() === 'lite') EduPet3D.setGraphicsTier('high');
                    EduPet3D.toggleMinimize(false);
                };
                el.innerHTML = '<div style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;">' + buildChibiElementalSVG(this._currentPetId, this._currentStage) + '</div>';
                return;
            }

            el.className = '';
            el.onclick = function (e) {
                if (e.target && (e.target.id === 'ep3d-roam-hidebtn' || (e.target.closest && e.target.closest('#ep3d-roam-speech')))) return;
                EduPet3D.interactRoamer();
            };

            var size = window.innerWidth < 640 ? 76 : 92;
            var spotBg = 'radial-gradient(circle, ' + pal.ring + ' 0%, transparent 70%)';

            el.innerHTML =
                '<div id="ep3d-roam-speech"></div>' +
                '<button type="button" id="ep3d-roam-hidebtn" title="Thu gọn Linh thú" onclick="event.stopPropagation();EduPet3D.toggleMinimize(true);">–</button>' +
                '<div style="position:absolute;left:50%;top:50%;width:' + (size + 36) + 'px;height:' + (size + 36) + 'px;margin-left:-' + ((size + 36) / 2) + 'px;margin-top:-' + ((size + 36) / 2) + 'px;border-radius:999px;background:' + spotBg + ';pointer-events:none;z-index:1;"></div>' +
                '<div id="ep3d-roam-flip" style="position:relative;z-index:2;transition:transform 0.35s ease;">' +
                    this.renderFramelessHTML(this._currentPetId, this._currentStage, { size: size, pedestal: true, allowGlb: false }) +
                '</div>';
        },

        toggleMinimize: function (minFlag) {
            this._isMinimized = Boolean(minFlag);
            try { localStorage.setItem('eduPetRoamMin', this._isMinimized ? '1' : '0'); } catch (e) {}
            this.refreshRoamerDOM();
        },

        interactRoamer: function (customMsg) {
            var el = document.getElementById('ep3d-roamer');
            if (!el || this._isMinimized || this.getGraphicsTier() === 'lite') return;
            el.classList.remove('ep3d-jumping');
            void el.offsetWidth;
            el.classList.add('ep3d-jumping');

            var pet = this.resolvePetObject(this._currentPetId);
            var stageName = (pet.stageNames && pet.stageNames[this._currentStage - 1]) ? pet.stageNames[this._currentStage - 1] : pet.name;
            var msg = customMsg || this.getSmartContextMessage();

            var sp = document.getElementById('ep3d-roam-speech');
            if (sp) {
                sp.innerHTML =
                    '<div style="color:#fde047;font-weight:900;margin-bottom:3px;">' + esc(stageName) + ' (Lv.' + this._currentStage + ')</div>' +
                    '<div style="margin-bottom:7px;">' + esc(msg) + '</div>' +
                    '<div style="display:flex;justify-content:center;gap:5px;">' +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.petCompanion();" style="padding:3px 7px;border-radius:8px;background:#ec4899;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;">👋 Vuốt ve</button>' +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.openPetAIChat();" style="padding:3px 7px;border-radius:8px;background:#4f46e5;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;">💬 Trò chuyện AI</button>' +
                    '</div>';
                sp.classList.add('show');
                clearTimeout(this._speechTimer);
                this._speechTimer = setTimeout(function () {
                    if (sp) sp.classList.remove('show');
                }, 6200);
            }
        },

        triggerFeedEffect: function (foodEmoji) {
            if (this.getGraphicsTier() === 'lite') return;
            if (this._isMinimized) this.toggleMinimize(false);
            var el = document.getElementById('ep3d-roamer');
            if (el) {
                var fly = document.createElement('div');
                fly.innerText = foodEmoji || '🍪';
                fly.style.cssText = 'position:fixed;left:50%;top:55%;font-size:32px;z-index:9999;pointer-events:none;transition:all 0.55s ease-in;';
                document.body.appendChild(fly);
                var rect = el.getBoundingClientRect();
                setTimeout(function () {
                    fly.style.left = (rect.left + 25) + 'px';
                    fly.style.top = (rect.top + 20) + 'px';
                    fly.style.transform = 'scale(0.4)';
                }, 30);
                setTimeout(function () {
                    if (fly.parentNode) fly.parentNode.removeChild(fly);
                    EduPet3D.interactRoamer('Măm măm! Ngon tuyệt cú mèo! Năng lượng +100%! 💖');
                }, 600);
            }
        },

        playEvolutionCutscene: function (petId, newStage) {
            var pet = this.resolvePetObject(petId);
            var stName = (pet.stageNames && pet.stageNames[newStage - 1]) ? pet.stageNames[newStage - 1] : pet.name;
            var ov = document.createElement('div');
            ov.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:9999;background:rgba(2,6,23,0.92);display:flex;align-items:center;justify-content:center;padding:16px;';
            ov.innerHTML =
                '<div style="max-width:390px;width:100%;background:linear-gradient(180deg,#1e1b4b,#0f172a);border:2px solid #fbbf24;border-radius:28px;padding:24px;text-align:center;color:#fff;box-shadow:0 0 55px rgba(251,191,36,0.5);">' +
                    '<p style="font-size:11px;font-weight:900;color:#fbbf24;letter-spacing:0.12em;text-transform:uppercase;">⚡ ĐỘT PHÁ TIẾN HÓA THẦN THÚ ⚡</p>' +
                    '<div style="display:flex;justify-content:center;margin:20px 0;">' +
                        this.renderFramelessHTML(petId, newStage, { size: 164, pedestal: true }) +
                    '</div>' +
                    '<h3 style="font-size:20px;font-weight:900;color:#fde047;margin:0;">' + esc(stName) + '</h3>' +
                    '<p style="font-size:12px;color:#cbd5e1;font-weight:600;margin-top:6px;">Thần Thú đã lột xác lên <b>Cấp ' + newStage + '</b> và mở rộng bản đồ di chuyển mới!</p>' +
                    '<button type="button" style="margin-top:18px;width:100%;padding:11px;border-radius:14px;background:#fbbf24;color:#0f172a;font-weight:900;font-size:12px;border:none;cursor:pointer;" onclick="this.parentNode.parentNode.remove()">👑 Tuyệt vời!</button>' +
                '</div>';
            document.body.appendChild(ov);
            if (root.confetti) {
                try { root.confetti({ particleCount: 150, spread: 90, origin: { y: 0.55 } }); } catch (e) {}
            }
        },

        spawnTrailSpark: function (xPos, yOffset) {
            if (this.getGraphicsTier() !== 'ultra') return;
            var pal = getPalette(this._currentPetId, this._currentStage);
            var sp = document.createElement('div');
            var botPx = 26 + Math.max(0, -(Number(yOffset) || 0));
            sp.style.cssText = 'position:fixed;left:' + (xPos + 42) + 'px;bottom:' + botPx + 'px;width:7px;height:7px;border-radius:999px;background:' + pal.c1 + ';box-shadow:0 0 12px ' + pal.c1 + ';z-index:9991;pointer-events:none;opacity:0.9;transition:all 0.9s ease-out;';
            document.body.appendChild(sp);
            setTimeout(function () { sp.style.transform = 'translateY(-18px) scale(0.2)'; sp.style.opacity = '0'; }, 30);
            setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 950);
        },

        startRoamLoop: function () {
            if (this._roamTimer) clearInterval(this._roamTimer);
            var self = this;
            this._roamTimer = setInterval(function () {
                var el = document.getElementById('ep3d-roamer');
                if (!el) return;
                if (self.isExamInProgress()) { el.style.display = 'none'; return; }
                else { el.style.display = (self._isMinimized || self.getGraphicsTier() === 'lite') ? 'flex' : 'block'; }
                if (self._isMinimized || self.getGraphicsTier() === 'lite') return;

                var st = self._currentStage;
                var vw = window.innerWidth || 1024;
                var vh = window.innerHeight || 700;
                var maxX = st === 1 ? Math.max(120, Math.min(vw * 0.35, 360)) : Math.max(220, vw - 140);
                var stepX = (Math.floor(Math.random() * (st >= 2 ? 120 : 65)) + 55) * self._roamDir;
                var nextX = self._roamX + stepX;
                if (nextX > maxX) { nextX = maxX; self._roamDir = -1; }
                else if (nextX < 10) { nextX = 10; self._roamDir = 1; }

                var nextY = 0;
                if (st === 2) nextY = -(Math.floor(Math.random() * 55) + 12);
                else if (st >= 3) nextY = -(Math.floor(Math.random() * Math.max(140, vh - 220)) + 20);

                self.spawnTrailSpark(self._roamX, self._roamY);
                self._roamX = nextX;
                self._roamY = nextY;

                var flip = document.getElementById('ep3d-roam-flip');
                if (flip) {
                    var sc = self._roamDir < 0 ? 'scaleX(-1)' : 'scaleX(1)';
                    flip.style.webkitTransform = sc;
                    flip.style.transform = sc;
                }
                var tf = 'translate3d(' + nextX + 'px, ' + nextY + 'px, 0)';
                el.style.webkitTransform = tf;
                el.style.transform = tf;
            }, 3400);
        }
    };

    root.EduPet3D = EduPet3D;
})(typeof window !== 'undefined' ? window : this);
