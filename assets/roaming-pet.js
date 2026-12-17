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
                '#ep3d-roam-speech { position: absolute; bottom: 106px; left: 50%; -webkit-transform: translateX(-50%); transform: translateX(-50%); width: 225px; padding: 9px 11px; border-radius: 16px; background: rgba(15,23,42,0.97); border: 1.5px solid rgba(56,189,248,0.65); color: #f8fafc; font-size: 11px; font-weight: 600; line-height: 1.38; text-align: center; box-shadow: 0 14px 30px rgba(0,0,0,0.85); pointer-events: auto; opacity: 0; visibility: hidden; transition: opacity 0.25s ease; z-index: 12; }' +
                '#ep3d-roam-speech.show { opacity: 1; visibility: visible; }' +
                '#ep3d-roam-hidebtn { position: absolute; top: -4px; right: -4px; z-index: 10; width: 20px; height: 20px; border-radius: 999px; background: rgba(15,23,42,0.92); color: #cbd5e1; border: 1px solid #475569; font-size: 9px; font-weight: 900; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s; }' +
                '#ep3d-roamer:hover #ep3d-roam-hidebtn { opacity: 1; }' +
                '@-webkit-keyframes ep3dPulseBadge { 0%,100% { -webkit-transform: scale(1); transform: scale(1); } 50% { -webkit-transform: scale(1.16); transform: scale(1.16); } }' +
                '@keyframes ep3dPulseBadge { 0%,100% { transform: scale(1); } 50% { transform: scale(1.16); } }' +
                '#ep3d-roam-badge { position: absolute; top: -4px; left: -4px; z-index: 11; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 999px; background: #e11d48; color: #ffffff; border: 1.5px solid #ffffff; font-size: 10px; font-weight: 900; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(225,29,72,0.75); -webkit-animation: ep3dPulseBadge 1.8s ease-in-out infinite; animation: ep3dPulseBadge 1.8s ease-in-out infinite; }' +
                '#ep3d-roamer.ep3d-min #ep3d-roam-badge { top: -6px; right: -6px; left: auto; }' +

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
                '.ep3d-popout-img { -webkit-transform: scale(1.36) translateY(-7%); transform: scale(1.36) translateY(-7%); -webkit-filter: drop-shadow(0 8px 14px rgba(0,0,0,0.72)); filter: drop-shadow(0 8px 14px rgba(0,0,0,0.72)); }' +
                'html[data-edu-gfx="lite"] .ep3d-popout-img { -webkit-transform: none !important; transform: none !important; -webkit-filter: none !important; filter: none !important; }' +
                'html[data-edu-gfx="lite"] .ep3d-crest-svg, html[data-edu-gfx="lite"] .ep3d-avt-gloss { display: none !important; }' +
                'html[data-edu-gfx="lite"] .ep3d-avt-live-rare, html[data-edu-gfx="lite"] .ep3d-avt-live-epic, html[data-edu-gfx="lite"] .ep3d-avt-live-legendary { -webkit-animation: none !important; animation: none !important; -webkit-filter: none !important; filter: none !important; }' +
                '@-webkit-keyframes ep3dVoicePulse { 0%,100% { box-shadow: 0 0 0 0 rgba(244,63,94,0.75); } 50% { box-shadow: 0 0 0 12px rgba(244,63,94,0); } }' +
                '@keyframes ep3dVoicePulse { 0%,100% { box-shadow: 0 0 0 0 rgba(244,63,94,0.75); } 50% { box-shadow: 0 0 0 12px rgba(244,63,94,0); } }' +
                '@-webkit-keyframes ep3dTalkBob { 0%,100% { -webkit-transform: translateY(0) scale(1); transform: translateY(0) scale(1); } 50% { -webkit-transform: translateY(-4px) scale(1.05); transform: translateY(-4px) scale(1.05); } }' +
                '@keyframes ep3dTalkBob { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-4px) scale(1.05); } }' +
                '#ep3d-roamer.ep3d-voice-listening { border-radius: 999px; -webkit-animation: ep3dVoicePulse 1.1s ease-in-out infinite; animation: ep3dVoicePulse 1.1s ease-in-out infinite; }' +
                '#ep3d-roamer.ep3d-voice-speaking .ep3d-body-shell { -webkit-animation: ep3dTalkBob 0.36s ease-in-out infinite; animation: ep3dTalkBob 0.36s ease-in-out infinite; }' +
                '.ep3d-mic-active { background: #e11d48 !important; color: #ffffff !important; border-color: #fda4af !important; -webkit-animation: ep3dVoicePulse 1.1s ease-in-out infinite; animation: ep3dVoicePulse 1.1s ease-in-out infinite; }' +
                '@-webkit-keyframes ep3dCursorBlink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }' +
                '@keyframes ep3dCursorBlink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }' +
                '.ep3d-stream-cursor { display: inline-block; width: 6px; height: 12px; background: #38bdf8; margin-left: 3px; vertical-align: -2px; border-radius: 1px; -webkit-animation: ep3dCursorBlink 0.9s steps(1) infinite; animation: ep3dCursorBlink 0.9s steps(1) infinite; }' +
                '@media (max-width: 640px) { #ep3d-roamer { width: 78px; height: 88px; bottom: 12px; } #ep3d-roam-speech { left: 96%; width: 215px; font-size: 10px; } }';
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
                return '<svg viewBox="-12 -12 124 124" class="ep3d-crest-svg">' +
                    '<defs><linearGradient id="' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="' + ac.c1 + '"/><stop offset="100%" stop-color="' + ac.c2 + '"/></linearGradient></defs>' +
                    '<circle cx="50" cy="50" r="45" fill="none" stroke="url(#' + uid + ')" stroke-width="2" stroke-dasharray="11 5" opacity="0.95" class="ep3d-crest-cw"/>' +
                    '<circle cx="50" cy="50" r="51" fill="none" stroke="' + ac.c2 + '" stroke-width="1.2" stroke-dasharray="4 7" opacity="0.82" class="ep3d-crest-ccw"/>' +
                    '<polygon points="50,-3 53,4 50,8 47,4" fill="' + ac.c1 + '"/>' +
                    '<polygon points="50,103 53,96 50,92 47,96" fill="' + ac.c2 + '"/>' +
                '</svg>';
            }

            if (tierName === 'epic') {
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

        renderArenaAvatarBadge: function (frameId, borderId, sizePx) {
            this.injectStyles();
            var sz = Number(sizePx) || 52;
            var avt = (root.EDU_MALL && typeof root.EDU_MALL.getAvatar === 'function')
                ? root.EDU_MALL.getAvatar(frameId || 'frame-default')
                : { icon: 'assets/mall/avatars/avt_ac_c1.png', rarity: 'common' };
            var bdr = borderId || frameId || 'frame-default';
            var tierName = this.resolveAvatarTier(avt.rarity || 'common', bdr);
            var crestHtml = this.renderAvatarCrestSVG(avt.rarity || 'common', bdr, tierName === 'legendary');
            var spotStyle = tierName === 'legendary' ? 'box-shadow:0 0 22px rgba(251,191,36,0.75);' : (tierName === 'epic' ? 'box-shadow:0 0 16px rgba(192,132,252,0.65);' : (tierName === 'rare' ? 'box-shadow:0 0 12px rgba(56,189,248,0.5);' : ''));
            return '<div class="ep3d-crest-host" style="width:' + sz + 'px;height:' + sz + 'px;border-radius:999px;padding:2px;background:#0f172a;' + spotStyle + '">' +
                crestHtml +
                '<img src="' + esc(avt.icon) + '" alt="" style="width:100%;height:100%;border-radius:999px;object-fit:cover;position:relative;z-index:2;display:block;">' +
            '</div>';
        },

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


        _radarBooted: false,
        _activeModalTab: 'chat',
        _scheduleDayFilter: 'today',
        _pendingPetImage: null,
        _nudgeTimer: null,

        SUBJECT_META: {
            MATH: { name: 'Toán học', icon: '📐', snote: true },
            LIT:  { name: 'Ngữ văn', icon: '📖', snote: true },
            ENG:  { name: 'Tiếng Anh', icon: '🔤', snote: true },
            SCI:  { name: 'Khoa học tự nhiên', icon: '🔬', snote: true },
            PHY:  { name: 'Vật lí', icon: '⚡', snote: true },
            CHEM: { name: 'Hóa học', icon: '🧪', snote: true },
            BIO:  { name: 'Sinh học', icon: '🧬', snote: true },
            HIST: { name: 'Lịch sử', icon: '🏛️', snote: true },
            GEO:  { name: 'Địa lí', icon: '🌍', snote: true },
            IT:   { name: 'Tin học', icon: '💻', snote: true },
            CIV:  { name: 'GDCD', icon: '⚖️', snote: true },
            ECO:  { name: 'GDKT & Pháp luật', icon: '📊', snote: true },
            TECH: { name: 'Công nghệ', icon: '⚙️', snote: false },
            PE:   { name: 'GD Thể chất', icon: '🏃', snote: false },
            DEF:  { name: 'GDQP & An ninh', icon: '🛡️', snote: false },
            EXP:  { name: 'HĐ Trải nghiệm', icon: '🌱', snote: false },
            LOCAL:{ name: 'GD Địa phương', icon: '🏞️', snote: false },
            ART:  { name: 'Nghệ thuật', icon: '🎨', snote: false },
            FLAG: { name: 'Chào cờ / SHL', icon: '🇻🇳', snote: false },
            OTHER:{ name: 'Môn khác', icon: '📘', snote: false }
        },

        SCHOOL_PERIOD_TIMES: {
            morning: [
                { p: 1, start: '07:00', end: '07:45' },
                { p: 2, start: '07:50', end: '08:35' },
                { p: 3, start: '08:50', end: '09:35' },
                { p: 4, start: '09:40', end: '10:25' },
                { p: 5, start: '10:30', end: '11:15' }
            ],
            afternoon: [
                { p: 1, start: '13:30', end: '14:15' },
                { p: 2, start: '14:20', end: '15:05' },
                { p: 3, start: '15:20', end: '16:05' },
                { p: 4, start: '16:10', end: '16:55' },
                { p: 5, start: '17:00', end: '17:45' }
            ]
        },

        _classTimetableMeta: null,

        extendObj: function (target, src) {
            var out = target || {};
            if (!src || typeof src !== 'object') return out;
            var keys = Object.keys(src);
            for (var i = 0; i < keys.length; i++) {
                out[keys[i]] = src[keys[i]];
            }
            return out;
        },

        resolveSubjectCode: function (rawSubj) {
            var s = String(rawSubj || '').trim();
            if (!s) return 'OTHER';
            var up = s.toUpperCase();
            if (this.SUBJECT_META[up]) return up;
            var low = s.toLowerCase();
            if (low.indexOf('chào cờ') !== -1 || low.indexOf('chao co') !== -1 || low.indexOf('sinh hoạt') !== -1 || low.indexOf('sinh hoat') !== -1 || low === 'shl' || low === 'shcn' || low === 'cc') return 'FLAG';
            if (low.indexOf('trải nghiệm') !== -1 || low.indexOf('trai nghiem') !== -1 || low.indexOf('tn_hn') !== -1 || low.indexOf('tnhn') !== -1 || low.indexOf('tn-hn') !== -1 || low.indexOf('hđtn') !== -1 || low.indexOf('hdtn') !== -1 || low.indexOf('hướng nghiệp') !== -1) return 'EXP';
            if (low.indexOf('địa phương') !== -1 || low.indexOf('dia phuong') !== -1 || low.indexOf('gdđp') !== -1 || low.indexOf('gddp') !== -1) return 'LOCAL';
            if (low.indexOf('ktpl') !== -1 || low.indexOf('kt&pl') !== -1 || low.indexOf('gdkt') !== -1 || low.indexOf('kinh tế') !== -1 || low.indexOf('pháp luật') !== -1) return 'ECO';
            if (low.indexOf('công nghệ') !== -1 || low.indexOf('cong nghe') !== -1 || low === 'cn') return 'TECH';
            if (low.indexOf('thể dục') !== -1 || low.indexOf('the duc') !== -1 || low.indexOf('thể chất') !== -1 || low.indexOf('gdtc') !== -1 || low === 'td') return 'PE';
            if (low.indexOf('quốc phòng') !== -1 || low.indexOf('quoc phong') !== -1 || low.indexOf('gdqp') !== -1 || low.indexOf('qpan') !== -1 || low === 'qp') return 'DEF';
            if (low.indexOf('toán') !== -1 || low.indexOf('toan') !== -1 || low.indexOf('đại') !== -1 || low.indexOf('hình') !== -1 || low.indexOf('math') !== -1) return 'MATH';
            if (low.indexOf('tiếng anh') !== -1 || low.indexOf('tieng anh') !== -1 || low.indexOf('ngoại ngữ') !== -1 || low === 'anh' || low.indexOf('eng') !== -1) return 'ENG';
            if (low.indexOf('văn') !== -1 || low.indexOf('van') !== -1 || low.indexOf('lit') !== -1) return 'LIT';
            if (low.indexOf('khtn') !== -1 || low.indexOf('khoa học') !== -1) return 'SCI';
            if (low.indexOf('vật lí') !== -1 || low.indexOf('vật lý') !== -1 || low.indexOf('vat li') !== -1 || low.indexOf('vat ly') !== -1 || low === 'lí' || low === 'lý' || low === 'vl' || low.indexOf('phy') !== -1) return 'PHY';
            if (low.indexOf('hóa') !== -1 || low.indexOf('hoa') !== -1 || low === 'hh' || low.indexOf('chem') !== -1) return 'CHEM';
            if (low.indexOf('sinh') !== -1 || low === 'sh' || low.indexOf('bio') !== -1) return 'BIO';
            if (low.indexOf('lịch sử') !== -1 || low.indexOf('lich su') !== -1 || low === 'sử' || low === 'su' || low === 'ls' || low.indexOf('hist') !== -1) return 'HIST';
            if (low.indexOf('địa') !== -1 || low.indexOf('dia') !== -1 || low === 'đl' || low.indexOf('geo') !== -1) return 'GEO';
            if (low.indexOf('tin') !== -1 || low.indexOf('it') !== -1) return 'IT';
            if (low.indexOf('gdcd') !== -1 || low.indexOf('công dân') !== -1) return 'CIV';
            if (low.indexOf('nhạc') !== -1 || low.indexOf('mĩ thuật') !== -1 || low.indexOf('mỹ thuật') !== -1 || low.indexOf('nghệ thuật') !== -1) return 'ART';
            return 'OTHER';
        },

        isSnoteSupportedSubject: function (codeOrName) {
            var code = this.resolveSubjectCode(codeOrName);
            return Boolean(this.SUBJECT_META[code] && this.SUBJECT_META[code].snote);
        },

        inferSessionFromTime: function (startTime, rawSession) {
            var rs = String(rawSession || '').toLowerCase();
            if (rs === 'morning' || rs.indexOf('sáng') !== -1 || rs.indexOf('sang') !== -1) return 'morning';
            if (rs === 'afternoon' || rs.indexOf('chiều') !== -1 || rs.indexOf('chieu') !== -1) return 'afternoon';
            if (rs === 'evening' || rs.indexOf('tối') !== -1 || rs.indexOf('toi') !== -1) return 'evening';
            var hr = Number(String(startTime || '19:30').split(':')[0]) || 0;
            if (hr < 12) return 'morning';
            if (hr < 18) return 'afternoon';
            return 'evening';
        },

        getSessionMeta: function (sessionKey) {
            if (sessionKey === 'morning') return { id: 'morning', label: 'Buổi Sáng', shortLbl: '☀️ Sáng', color: '#38bdf8', bg: 'rgba(56,189,248,0.14)' };
            if (sessionKey === 'afternoon') return { id: 'afternoon', label: 'Buổi Chiều', shortLbl: '🌤️ Chiều', color: '#fb923c', bg: 'rgba(251,146,60,0.14)' };
            return { id: 'evening', label: 'Buổi Tối', shortLbl: '🌙 Tối', color: '#a855f7', bg: 'rgba(168,85,247,0.14)' };
        },

        getPeriodTimeRange: function (sessionKey, startPeriod, endPeriod) {
            var sess = (sessionKey === 'afternoon') ? 'afternoon' : 'morning';
            var table = this.SCHOOL_PERIOD_TIMES[sess];
            var p1 = Math.max(1, Math.min(5, Number(startPeriod) || 1));
            var p2 = Math.max(p1, Math.min(5, Number(endPeriod) || p1));
            return { startTime: table[p1 - 1].start, endTime: table[p2 - 1].end };
        },

        getSubjectLabel: function (codeOrName) {
            var code = this.resolveSubjectCode(codeOrName);
            var meta = this.SUBJECT_META[code];
            if (meta && String(codeOrName || '').toUpperCase() === code) return meta.icon + ' ' + meta.name;
            return (meta ? (meta.icon + ' ') : '📘 ') + String(codeOrName || (meta ? meta.name : 'Môn học'));
        },

        getDayLabel: function (dayNum) {
            var d = Number(dayNum);
            var map = { 2: 'Thứ 2', 3: 'Thứ 3', 4: 'Thứ 4', 5: 'Thứ 5', 6: 'Thứ 6', 7: 'Thứ 7', 8: 'Chủ Nhật', 0: 'Chủ Nhật', 1: 'Chủ Nhật' };
            return map[d] || ('Thứ ' + d);
        },

        getTodayEduDay: function () {
            var jsDay = new Date().getDay();
            return jsDay === 0 ? 8 : (jsDay + 1);
        },

        getTomorrowEduDay: function () {
            var td = this.getTodayEduDay();
            return td >= 8 ? 2 : (td + 1);
        },

        getLocalDateKey: function (offsetDays) {
            var d = new Date(Date.now() + (Number(offsetDays) || 0) * 86400000);
            var pad = function (n) { return (n < 10 ? '0' : '') + n; };
            return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
        },

        sanitizeClassKey: function (cls) {
            return String(cls || '').trim().toUpperCase().replace(/[.#$\[\]\/\s]+/g, '_');
        },

        getRealtimeDB: function () {
            if (root.EduCore && typeof root.EduCore.getDB === 'function') return root.EduCore.getDB();
            if (root.firebase && root.firebase.apps && root.firebase.apps.length) return root.firebase.database();
            return null;
        },

        parseScheduleTimestamp: function (dateStr, timeStr, rawTs) {
            if (rawTs && !isNaN(Number(rawTs)) && Number(rawTs) > 100000000000) return Number(rawTs);
            if (!dateStr) return 0;
            var dParts = String(dateStr).trim().split(/[-/]/);
            if (dParts.length < 3) return 0;
            var y = Number(dParts[0]), m = Number(dParts[1]) - 1, day = Number(dParts[2]);
            if (dParts[0].length <= 2) {
                day = Number(dParts[0]);
                m = Number(dParts[1]) - 1;
                y = Number(dParts[2]);
            }
            var hh = 0, mm = 0;
            if (timeStr) {
                var tParts = String(timeStr).trim().split(':');
                hh = Number(tParts[0]) || 0;
                mm = Number(tParts[1]) || 0;
            }
            var dt = new Date(y, m, day, hh, mm, 0, 0);
            return isNaN(dt.getTime()) ? 0 : dt.getTime();
        },

        extractMatchingRoomSchedules: function (allRoomsObj, userClass, userGrade) {
            var out = [];
            if (!allRoomsObj || typeof allRoomsObj !== 'object') return out;
            var uCls = String(userClass || '').trim().toUpperCase();
            var uGrd = String(userGrade || '').replace(/\D/g, '');
            var now = Date.now();
            var rKeys = Object.keys(allRoomsObj);

            for (var i = 0; i < rKeys.length; i++) {
                var rKey = rKeys[i];
                var room = allRoomsObj[rKey];
                if (!room || !room.schedules || typeof room.schedules !== 'object') continue;
                var roomId = room.roomId || rKey;
                var roomTitle = room.title || room.examTitle || ('Phòng thi ' + roomId);
                var roomSubj = room.subject || '';
                var sKeys = Object.keys(room.schedules);

                for (var j = 0; j < sKeys.length; j++) {
                    var sk = sKeys[j];
                    var sc = room.schedules[sk];
                    if (!sc || typeof sc !== 'object') continue;
                    var target = String(sc.target || sc.className || sk || '').trim().toUpperCase();
                    var targetDigits = target.replace(/\D/g, '');
                    var isMatch = (target === 'ALL') ||
                        (uCls && target === uCls) ||
                        (uGrd && (target === ('KHOI_' + uGrd) || target === ('KHỐI ' + uGrd) || target === ('LỚP ' + uGrd) || targetDigits === uGrd));
                    if (!isMatch) continue;

                    var startMs = this.parseScheduleTimestamp(sc.date || sc.examDate, sc.startTime || sc.openTime, sc.startAt || sc.openAt);
                    var endMs = this.parseScheduleTimestamp(sc.date || sc.examDate, sc.endTime || sc.closeTime, sc.endAt || sc.closeAt);
                    if (endMs && endMs < now - 3600000) continue;
                    if (!endMs && startMs && startMs < now - 4 * 3600000) continue;

                    out.push({
                        roomId: roomId,
                        title: sc.title || roomTitle,
                        subject: sc.subject || roomSubj,
                        target: target,
                        date: sc.date || sc.examDate || '',
                        startTime: sc.startTime || sc.openTime || '',
                        endTime: sc.endTime || sc.closeTime || '',
                        startAt: startMs,
                        endAt: endMs,
                        note: sc.note || ''
                    });
                }
            }
            out.sort(function (a, b) {
                return (a.startAt || 9999999999999) - (b.startAt || 9999999999999);
            });
            return out;
        },

        extractRedLessonsFromSA: function (saObj) {
            var reds = [];
            if (!saObj || typeof saObj !== 'object') return reds;
            var keys = Object.keys(saObj);
            for (var i = 0; i < keys.length; i++) {
                var rec = saObj[keys[i]];
                if (rec && (rec.status === 'red' || rec.mustReview)) {
                    reds.push({
                        lessonId: rec.lessonId || keys[i],
                        title: rec.title || rec.lessonId || 'Bài học cần ôn lại',
                        subject: rec.subject || '',
                        grade: rec.grade || ''
                    });
                }
            }
            return reds;
        },

        normalizeScheduleList: function (rawSched) {
            var arr = [];
            if (Array.isArray(rawSched)) {
                arr = rawSched.slice();
            } else if (rawSched && typeof rawSched === 'object') {
                var keys = Object.keys(rawSched);
                for (var i = 0; i < keys.length; i++) {
                    var item = rawSched[keys[i]];
                    if (item && typeof item === 'object') {
                        var copy = this.extendObj({}, item);
                        if (!copy.id) copy.id = keys[i];
                        arr.push(copy);
                    }
                }
            }
            var clean = [];
            for (var j = 0; j < arr.length; j++) {
                var it = arr[j];
                if (!it || (!it.subject && !it.title)) continue;
                var d = Number(it.dayOfWeek || it.day || 2);
                if (d === 0 || d === 1) d = 8;
                if (d < 2 || d > 8) d = 2;

                var sess = this.inferSessionFromTime(it.startTime || it.start || '07:00', it.session);
                var pStart = Number(it.periodStart || it.period || 0);
                var pEnd = Number(it.periodEnd || pStart || 0);
                var sTime = String(it.startTime || it.start || '').slice(0, 5);
                var eTime = String(it.endTime || it.end || '').slice(0, 5);

                if ((!sTime || sTime.indexOf(':') === -1) && pStart >= 1 && pStart <= 5) {
                    var pr = this.getPeriodTimeRange(sess, pStart, pEnd);
                    sTime = pr.startTime;
                    eTime = pr.endTime;
                }
                if (!sTime || sTime.indexOf(':') === -1) {
                    sTime = (sess === 'morning') ? '07:00' : (sess === 'afternoon' ? '13:30' : '19:30');
                }
                if (!eTime || eTime.indexOf(':') === -1) {
                    eTime = (sess === 'morning') ? '11:15' : (sess === 'afternoon' ? '17:00' : '20:30');
                }
                sess = this.inferSessionFromTime(sTime, it.session);

                var noteStr = String(it.note || it.title || '').slice(0, 80);
                if (!noteStr && pStart >= 1) {
                    noteStr = (pEnd && pEnd > pStart) ? ('Tiết ' + pStart + '–' + pEnd + ' trên trường') : ('Tiết ' + pStart + ' trên trường');
                }

                var rawKind = String(it.kind || '').toLowerCase();
                var isSchool = (rawKind === 'school') ||
                    (it.source === 'school' || it.source === 'class_shared') ||
                    (pStart >= 1) ||
                    (noteStr.toLowerCase().indexOf('tiết ') !== -1) ||
                    (sess === 'morning' && rawKind !== 'study');

                var subCode = this.resolveSubjectCode(it.subjectCode || it.subject);
                var subName = String(it.subject || '');
                if (!subName || this.SUBJECT_META[subName.toUpperCase()]) {
                    subName = (this.SUBJECT_META[subCode] && this.SUBJECT_META[subCode].name) ? this.SUBJECT_META[subCode].name : 'Môn học';
                }

                clean.push({
                    id: it.id || ('sch_' + j + '_' + Date.now()),
                    dayOfWeek: d,
                    session: sess,
                    kind: isSchool ? 'school' : 'study',
                    periodStart: pStart || 0,
                    periodEnd: pEnd || 0,
                    startTime: sTime,
                    endTime: eTime,
                    subject: subName,
                    subjectCode: subCode,
                    note: noteStr,
                    source: it.source || (isSchool ? 'school' : 'student')
                });
            }
            clean.sort(function (a, b) {
                if (a.dayOfWeek !== b.dayOfWeek) return a.dayOfWeek - b.dayOfWeek;
                return a.startTime.localeCompare(b.startTime);
            });
            return clean;
        },

        syncUserContext: function (userObj, dueSrsCount, extraCtx) {
            var prev = this._userContext || {};
            var ex = extraCtx || {};
            var uid = (userObj && userObj.uid) || prev.uid || '';
            var redList = (userObj && userObj.self_assessment)
                ? this.extractRedLessonsFromSA(userObj.self_assessment)
                : (ex.redLessons || prev.redLessons || []);

            var schedList = prev.petSchedule || [];
            if (userObj && userObj.pet_schedule !== undefined) {
                schedList = this.normalizeScheduleList(userObj.pet_schedule);
                if (uid) {
                    try { localStorage.setItem('eduPetSchedule_' + uid, JSON.stringify(schedList)); } catch (e) {}
                }
            } else if (ex.petSchedule) {
                schedList = this.normalizeScheduleList(ex.petSchedule);
            }

            this._userContext = {
                uid: uid,
                name: (userObj && userObj.name) || prev.name || 'Chủ nhân',
                className: (userObj && (userObj.class || userObj.className)) || prev.className || '',
                grade: (userObj && userObj.grade) || prev.grade || '',
                coins: (userObj && typeof userObj.coins === 'number') ? Number(userObj.coins) : (prev.coins || 0),
                totalCorrect: (userObj && typeof userObj.totalCorrect === 'number') ? Number(userObj.totalCorrect) : (prev.totalCorrect || 0),
                dueSrs: (typeof dueSrsCount === 'number') ? dueSrsCount : (prev.dueSrs || 0),
                mascot: (userObj && userObj.mascot) || prev.mascot || 'owl',
                remedialTasks: ex.remedialTasks || prev.remedialTasks || [],
                mistakesBySubj: ex.mistakesBySubj || prev.mistakesBySubj || {},
                teacherSchedules: ex.teacherSchedules || prev.teacherSchedules || [],
                redLessons: redList,
                petSchedule: schedList
            };

            this.refreshRoamerBadge();
            var modal = document.getElementById('ep3d-ai-chat-modal');
            if (modal && modal.style.display === 'flex' && this._activeModalTab === 'schedule') {
                this.renderScheduleTabBody();
            }
            this.checkIncomingTasksAndNudge();
        },

        bootstrapRadar: function () {
            if (this._radarBooted) return;
            this._radarBooted = true;
            var u = {};
            try { u = JSON.parse(localStorage.getItem('eduMasterLastUser') || '{}'); } catch (e) {}
            var uid = u.uid || '';
            var prof = {};
            try {
                var allP = JSON.parse(localStorage.getItem('eduMasterProfiles') || '{}');
                prof = allP[uid] || {};
            } catch (e2) {}

            var localMistakes = [];
            try {
                localMistakes = JSON.parse(localStorage.getItem('eduMasterMistakes_' + (uid || 'guest')) || '[]');
            } catch (e3) {}
            var nowMs = Date.now(), due = 0, bySubj = {};
            if (Array.isArray(localMistakes)) {
                for (var i = 0; i < localMistakes.length; i++) {
                    var m = localMistakes[i];
                    if (m && m.q && (!m.nextReviewAt || Number(m.nextReviewAt) <= nowMs)) {
                        due++;
                        var sb = String(m.subject || 'KHAC').toUpperCase();
                        bySubj[sb] = (bySubj[sb] || 0) + 1;
                    }
                }
            }

            var localSA = {};
            try { localSA = JSON.parse(localStorage.getItem('snoteSelfAssessment_' + (uid || 'guest')) || '{}'); } catch (e4) {}
            var localSched = [];
            try { localSched = JSON.parse(localStorage.getItem('eduPetSchedule_' + (uid || 'guest')) || '[]'); } catch (e5) {}

            var baseUser = this.extendObj({
                uid: uid,
                name: u.name || 'Chủ nhân',
                class: u.class || '',
                grade: u.grade || '',
                self_assessment: localSA,
                pet_schedule: localSched
            }, prof);

            this.syncUserContext(baseUser, due, { mistakesBySubj: bySubj });

            var db = this.getRealtimeDB();
            var self = this;
            if (db && u.class) {
                this.checkSharedClassTimetable(u.class);
            }
            if (db && uid && !root.EduNavbar) {
                db.ref('users/' + uid).once('value').then(function (snap) {
                    if (snap.exists()) {
                        var uVal = snap.val();
                        self.syncUserContext(self.extendObj({ uid: uid }, uVal), self._userContext.dueSrs);
                        if (uVal && (uVal.class || uVal.className)) self.checkSharedClassTimetable(uVal.class || uVal.className);
                    }
                }).catch(function () {});
                db.ref('remedial_tasks/' + uid).once('value').then(function (snap) {
                    var val = snap.val() || {};
                    var list = [];
                    Object.keys(val).forEach(function (k) {
                        var t = val[k];
                        if (t && t.status !== 'done' && t.status !== 'completed') {
                            list.push({ id: k, title: t.title || t.lessonTitle || 'Bài tập phụ đạo', subject: t.subject || '', grade: t.grade || '', lessonId: t.lessonId || '', roomId: t.roomId || '', deadline: t.deadline || '' });
                        }
                    });
                    self.syncUserContext(null, null, { remedialTasks: list });
                }).catch(function () {});
                db.ref('room_settings').once('value').then(function (snap) {
                    var matched = self.extractMatchingRoomSchedules(snap.val() || {}, u.class || '', u.grade || '');
                    self.syncUserContext(null, null, { teacherSchedules: matched });
                }).catch(function () {});
            }
        },

        checkSharedClassTimetable: function (className) {
            var clsKey = this.sanitizeClassKey(className);
            var db = this.getRealtimeDB();
            if (!db || !clsKey) return;
            var self = this;
            db.ref('class_timetables/' + clsKey).once('value').then(function (snap) {
                if (!snap.exists()) return;
                var val = snap.val() || {};
                var slots = self.normalizeScheduleList(val.slots || []);
                if (slots.length > 0) {
                    self._classTimetableMeta = {
                        className: val.className || className,
                        updatedBy: val.updatedBy || 'Lớp học',
                        updatedAt: val.updatedAt || 0,
                        slots: slots
                    };
                    var modal = document.getElementById('ep3d-ai-chat-modal');
                    if (modal && modal.style.display === 'flex' && self._activeModalTab === 'schedule') {
                        self.renderScheduleTabBody();
                    }
                }
            }).catch(function () {});
        },

        getCurrentSessionBriefing: function () {
            var ctx = this._userContext || {};
            var allSlots = ctx.petSchedule || [];
            if (allSlots.length === 0) return null;

            var now = new Date();
            var mins = now.getHours() * 60 + now.getMinutes();
            var todayDay = this.getTodayEduDay();
            var tomorrowDay = this.getTomorrowEduDay();
            var todayDateKey = this.getLocalDateKey(0);

            var targetDay = todayDay;
            var targetSession = '';
            var briefKey = '';
            var headerLabel = '';

            if (mins >= 315 && mins <= 540) {
                targetDay = todayDay;
                targetSession = 'morning';
                briefKey = todayDateKey + '_morning';
                headerLabel = '☀️ Lịch học Sáng nay (' + this.getDayLabel(todayDay) + ')';
            } else if (mins >= 690 && mins <= 885) {
                targetDay = todayDay;
                targetSession = 'afternoon';
                briefKey = todayDateKey + '_afternoon';
                headerLabel = '🌤️ Lịch học Chiều nay (' + this.getDayLabel(todayDay) + ')';
            } else if (mins >= 1170 && mins <= 1395) {
                var eveSlots = [];
                for (var e = 0; e < allSlots.length; e++) {
                    if (Number(allSlots[e].dayOfWeek) === todayDay && allSlots[e].session === 'evening') eveSlots.push(allSlots[e]);
                }
                var tmrMorning = [];
                for (var m = 0; m < allSlots.length; m++) {
                    if (Number(allSlots[m].dayOfWeek) === tomorrowDay && allSlots[m].session === 'morning') tmrMorning.push(allSlots[m]);
                }
                if (tmrMorning.length > 0) {
                    var uniqTmr = [];
                    var seenTmr = {};
                    for (var u = 0; u < tmrMorning.length; u++) {
                        var sName = tmrMorning[u].subject;
                        if (!seenTmr[sName]) { seenTmr[sName] = true; uniqTmr.push(sName); }
                    }
                    var firstSnoteTmr = null;
                    for (var fs = 0; fs < tmrMorning.length; fs++) {
                        if (this.isSnoteSupportedSubject(tmrMorning[fs].subjectCode)) { firstSnoteTmr = tmrMorning[fs]; break; }
                    }
                    return {
                        briefKey: todayDateKey + '_prep_next_morning',
                        icon: '🎒',
                        title: 'Soạn sách Sáng mai (' + this.getDayLabel(tomorrowDay) + '): ' + uniqTmr.join(', '),
                        sub: (eveSlots.length > 0 ? ('Tối nay tự học: ' + eveSlots[0].subject + ' • ') : '') + 'Nhớ kiểm tra vở & bài tập trước khi ngủ nhé!',
                        cmd: firstSnoteTmr ? ('OPEN_SUBJECT:' + firstSnoteTmr.subjectCode) : 'OPEN_TIMETABLE',
                        btnLabel: firstSnoteTmr ? ('📚 Xem bài ' + firstSnoteTmr.subject) : '📅 Xem TKB ngày mai',
                        slots: tmrMorning
                    };
                }
                if (eveSlots.length > 0) {
                    targetDay = todayDay;
                    targetSession = 'evening';
                    briefKey = todayDateKey + '_evening';
                    headerLabel = '🌙 Lịch học Tối nay (' + this.getDayLabel(todayDay) + ')';
                }
            }

            if (!targetSession) return null;

            var matched = [];
            for (var i = 0; i < allSlots.length; i++) {
                var sl = allSlots[i];
                if (Number(sl.dayOfWeek) === targetDay && sl.session === targetSession) matched.push(sl);
            }
            if (matched.length === 0) return null;

            var subjNames = [];
            var firstSnote = null;
            for (var k = 0; k < matched.length; k++) {
                var item = matched[k];
                var label = item.subject + (item.periodStart ? (' (T' + item.periodStart + (item.periodEnd > item.periodStart ? '-' + item.periodEnd : '') + ')') : '');
                subjNames.push(label);
                if (!firstSnote && this.isSnoteSupportedSubject(item.subjectCode)) firstSnote = item;
            }

            return {
                briefKey: briefKey,
                icon: targetSession === 'morning' ? '☀️' : (targetSession === 'afternoon' ? '🌤️' : '🌙'),
                title: headerLabel + ': ' + matched.length + ' môn',
                sub: subjNames.join(' • '),
                cmd: firstSnote ? ('OPEN_SUBJECT:' + firstSnote.subjectCode) : 'OPEN_TIMETABLE',
                btnLabel: firstSnote ? ('📚 Ôn nhanh ' + firstSnote.subject) : '📅 Xem chi tiết TKB',
                slots: matched
            };
        },

        isBrowserNotifEnabled: function () {
            if (!('Notification' in root)) return false;
            var pref = '0';
            try { pref = localStorage.getItem('eduPetBrowserNotif') || '0'; } catch (e) {}
            return Notification.permission === 'granted' && pref === '1';
        },

        requestBrowserNotifPermission: function () {
            if (!('Notification' in root)) {
                alert('Trình duyệt này không hỗ trợ Web Notification. Hãy bấm nút "📅 Cài chuông Lịch ĐT (.ics)" ngay bên cạnh để điện thoại tự báo thức mỗi buổi nhé!');
                return;
            }
            var self = this;
            var onResult = function (perm) {
                if (perm === 'granted') {
                    try { localStorage.setItem('eduPetBrowserNotif', '1'); } catch (e) {}
                    self.fireBrowserNotification('🦉 Đã bật nhắc lịch mỗi buổi!', 'Linh thú sẽ thông báo các môn học Sáng, Chiều và nhắc soạn sách mỗi tối cho bạn.');
                } else {
                    try { localStorage.setItem('eduPetBrowserNotif', '0'); } catch (e2) {}
                }
                self.renderScheduleTabBody();
            };
            try {
                var p = Notification.requestPermission(onResult);
                if (p && typeof p.then === 'function') p.then(onResult);
            } catch (err) {}
        },

        fireBrowserNotification: function (title, bodyText) {
            if (!this.isBrowserNotifEnabled()) return;
            try {
                if (navigator.serviceWorker && navigator.serviceWorker.ready) {
                    navigator.serviceWorker.ready.then(function (reg) {
                        if (reg && typeof reg.showNotification === 'function') {
                            reg.showNotification(title, {
                                body: bodyText,
                                icon: 'assets/mall/pets/pet_owl_1.png',
                                badge: 'assets/mall/pets/pet_owl_1.png',
                                tag: 'edupet-session-briefing'
                            });
                        }
                    }).catch(function () {});
                    return;
                }
                new Notification(title, { body: bodyText, icon: 'assets/mall/pets/pet_owl_1.png' });
            } catch (e) {}
        },

        checkSessionBriefingAndNotify: function () {
            if (this.isExamInProgress()) return false;
            var brief = this.getCurrentSessionBriefing();
            if (!brief) return false;
            var uid = (this._userContext && this._userContext.uid) ? this._userContext.uid : 'guest';
            var flagKey = 'eduPetBriefed_' + uid + '_' + brief.briefKey;
            try {
                if (localStorage.getItem(flagKey) === '1') return false;
                localStorage.setItem(flagKey, '1');
            } catch (e) {}

            var taskObj = {
                priority: 2,
                kind: 'session_briefing',
                icon: brief.icon,
                title: brief.title,
                sub: brief.sub,
                cmd: brief.cmd,
                btnLabel: brief.btnLabel
            };
            this.fireBrowserNotification(brief.title, brief.sub);
            this.fireNudgeNow(taskObj);
            return true;
        },

        getPriorityTasks: function () {
            var ctx = this._userContext || {};
            var tasks = [];
            var now = Date.now();
            var todayDay = this.getTodayEduDay();
            var nowDate = new Date();
            var curMins = nowDate.getHours() * 60 + nowDate.getMinutes();

            var tScheds = ctx.teacherSchedules || [];
            for (var i = 0; i < tScheds.length; i++) {
                var es = tScheds[i];
                var diffMin = es.startAt ? Math.round((es.startAt - now) / 60000) : 999;
                var isLive = (es.startAt && es.startAt <= now && (!es.endAt || es.endAt >= now));
                if (isLive || (diffMin >= 0 && diffMin <= 45)) {
                    tasks.push({
                        priority: 1,
                        kind: 'exam_urgent',
                        icon: '🚨',
                        title: isLive ? ('ĐANG MỞ CA THI: ' + es.title) : ('Sắp thi sau ' + diffMin + ' phút: ' + es.title),
                        sub: 'Phòng: ' + es.roomId + (es.startTime ? (' • Giờ: ' + es.startTime) : ''),
                        cmd: 'JOIN_ROOM:' + es.roomId,
                        btnLabel: '🏛️ Vào phòng thi ngay'
                    });
                }
            }

            var rem = ctx.remedialTasks || [];
            if (rem.length > 0) {
                var firstRem = rem[0];
                var remCmd = firstRem.roomId ? ('JOIN_ROOM:' + firstRem.roomId) : (firstRem.lessonId ? ('OPEN_LESSON:' + firstRem.lessonId) : 'NAV:roadmap.html');
                tasks.push({
                    priority: 2,
                    kind: 'remedial',
                    icon: '📋',
                    title: 'Thầy/Cô giao ' + rem.length + ' bài cần hoàn thành',
                    sub: firstRem.title + (firstRem.deadline ? (' • Hạn: ' + firstRem.deadline) : ''),
                    cmd: remCmd,
                    btnLabel: '▶ Làm bài giao ngay'
                });
            }

            var sessionBrief = this.getCurrentSessionBriefing();
            if (sessionBrief) {
                tasks.push({
                    priority: 3,
                    kind: 'session_briefing',
                    icon: sessionBrief.icon,
                    title: sessionBrief.title,
                    sub: sessionBrief.sub,
                    cmd: sessionBrief.cmd,
                    btnLabel: sessionBrief.btnLabel
                });
            }

            var mySched = ctx.petSchedule || [];
            var todayKey = this.getLocalDateKey(0);
            var doneMap = {};
            try { doneMap = JSON.parse(localStorage.getItem('eduPetSchedDone_' + (ctx.uid || 'guest') + '_' + todayKey) || '{}'); } catch (e) {}

            for (var s = 0; s < mySched.length; s++) {
                var slot = mySched[s];
                if (Number(slot.dayOfWeek) !== todayDay || doneMap[slot.id]) continue;
                var sp = String(slot.startTime || '19:30').split(':');
                var ep = String(slot.endTime || '20:30').split(':');
                var sMin = (Number(sp[0]) || 0) * 60 + (Number(sp[1]) || 0);
                var eMin = (Number(ep[0]) || 0) * 60 + (Number(ep[1]) || 0);
                if (curMins >= sMin - 25 && curMins <= eMin) {
                    var canSnote = this.isSnoteSupportedSubject(slot.subjectCode || slot.subject);
                    tasks.push({
                        priority: 3,
                        kind: 'timetable_now',
                        icon: slot.kind === 'school' ? '🏫' : '⏰',
                        title: (curMins >= sMin ? 'Đang trong giờ: ' : 'Sắp tới tiết: ') + slot.subject,
                        sub: slot.startTime + ' – ' + slot.endTime + (slot.note ? (' • ' + slot.note) : ''),
                        cmd: canSnote ? ('OPEN_SUBJECT:' + (slot.subjectCode || this.resolveSubjectCode(slot.subject))) : 'OPEN_TIMETABLE',
                        btnLabel: canSnote ? '📚 Mở S-Note môn này' : '📅 Xem TKB hôm nay'
                    });
                    break;
                }
            }

            var reds = ctx.redLessons || [];
            if (reds.length > 0) {
                tasks.push({
                    priority: 4,
                    kind: 'red_lesson',
                    icon: '🔴',
                    title: 'Còn ' + reds.length + ' bài Đỏ cần ôn lại trên S-Note',
                    sub: 'Ưu tiên: ' + reds[0].title,
                    cmd: 'OPEN_LESSON:' + reds[0].lessonId,
                    btnLabel: '🩺 Vá lỗ hổng ngay'
                });
            }
            if ((ctx.dueSrs || 0) > 0) {
                tasks.push({
                    priority: 4,
                    kind: 'srs_due',
                    icon: '⚡',
                    title: 'Có ' + ctx.dueSrs + ' câu sai đến hạn ôn tập SRS',
                    sub: 'Ôn 5 phút để xóa sổ lỗi & nhận thêm Vàng!',
                    cmd: 'OPEN_SRS',
                    btnLabel: '⚡ Ôn SRS ngay'
                });
            }

            for (var k = 0; k < tScheds.length; k++) {
                var upEx = tScheds[k];
                var dHours = upEx.startAt ? ((upEx.startAt - now) / 3600000) : 99;
                if (dHours > 0.75 && dHours <= 24) {
                    tasks.push({
                        priority: 5,
                        kind: 'exam_upcoming',
                        icon: '🗓️',
                        title: 'Lịch thi sắp tới: ' + upEx.title,
                        sub: (upEx.date ? (upEx.date + ' ') : '') + (upEx.startTime || '') + ' • Phòng ' + upEx.roomId,
                        cmd: 'OPEN_TIMETABLE',
                        btnLabel: '📅 Xem chi tiết lịch'
                    });
                    break;
                }
            }

            tasks.sort(function (a, b) { return a.priority - b.priority; });
            return tasks;
        },

        refreshRoamerBadge: function () {
            var el = document.getElementById('ep3d-roamer');
            if (!el) return;
            var tasks = this.getPriorityTasks();
            var badge = document.getElementById('ep3d-roam-badge');
            if (tasks.length > 0) {
                if (!badge) {
                    badge = document.createElement('div');
                    badge.id = 'ep3d-roam-badge';
                    el.appendChild(badge);
                }
                badge.innerText = tasks.length > 9 ? '9+' : String(tasks.length);
                badge.title = 'Có ' + tasks.length + ' nhắc việc & lịch học từ Thần Thú!';
            } else if (badge && badge.parentNode) {
                badge.parentNode.removeChild(badge);
            }
        },

        _knownTaskKeys: {},
        _clockWatcherTimer: null,
        _sharedChimeCtx: null,

        playSoftChime: function () {
            try {
                var AC = root.AudioContext || root.webkitAudioContext;
                if (!AC) return;
                if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
                if (!this._sharedChimeCtx) this._sharedChimeCtx = new AC();
                var ctx = this._sharedChimeCtx;
                if (ctx.state === 'suspended' && ctx.resume) {
                    var res = ctx.resume();
                    if (res && typeof res.catch === 'function') res.catch(function () {});
                }
                var now = ctx.currentTime;
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(587.33, now);
                osc.frequency.setValueAtTime(880, now + 0.11);
                gain.gain.setValueAtTime(0.06, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.34);
            } catch (e) {}
        },

        snoozeNudge: function (minutes) {
            var mins = Number(minutes) || 30;
            try { localStorage.setItem('eduPetSnoozeUntil', String(Date.now() + mins * 60000)); } catch (e) {}
            var sp = document.getElementById('ep3d-roam-speech');
            if (sp) sp.classList.remove('show');
        },

        fireNudgeNow: function (task) {
            if (!task || this.isExamInProgress()) return;
            var modal = document.getElementById('ep3d-ai-chat-modal');
            if (modal && modal.style.display === 'flex') return;

            this.playSoftChime();
            if (this._isMinimized || this.getGraphicsTier() === 'lite') {
                this.showMiniNudgeCard(task);
            } else {
                this.interactRoamer(task.icon + ' ' + task.title + ' (' + task.sub + ')', task);
            }
        },

        checkIncomingTasksAndNudge: function () {
            if (this.checkSessionBriefingAndNotify()) return;

            var tasks = this.getPriorityTasks();
            if (!tasks || tasks.length === 0) return;

            var newestUnseen = null;
            for (var i = 0; i < tasks.length; i++) {
                var t = tasks[i];
                var tKey = t.kind + '|' + t.title + '|' + t.sub;
                if (!this._knownTaskKeys[tKey]) {
                    this._knownTaskKeys[tKey] = true;
                    if (!newestUnseen) newestUnseen = t;
                }
            }
            if (!newestUnseen) return;

            try {
                var snoozeUntil = Number(localStorage.getItem('eduPetSnoozeUntil') || 0);
                if (snoozeUntil > Date.now() && newestUnseen.priority > 1) return;
            } catch (e) {}

            if (this._nudgeTimer) clearTimeout(this._nudgeTimer);
            var self = this;
            var targetTask = newestUnseen;
            this._nudgeTimer = setTimeout(function () {
                self.fireNudgeNow(targetTask);
            }, 750);
        },

        scheduleAutoNudge: function () {
            this.checkIncomingTasksAndNudge();
            if (this._clockWatcherTimer) clearInterval(this._clockWatcherTimer);
            var self = this;
            this._clockWatcherTimer = setInterval(function () {
                self.refreshRoamerBadge();
                self.checkIncomingTasksAndNudge();
            }, 30000);
        },

        showMiniNudgeCard: function (task) {
            var old = document.getElementById('ep3d-mini-nudge');
            if (old && old.parentNode) old.parentNode.removeChild(old);
            var box = document.createElement('div');
            box.id = 'ep3d-mini-nudge';
            box.style.cssText = 'position:fixed;left:12px;bottom:62px;z-index:9993;width:250px;max-width:84vw;padding:10px 12px;border-radius:16px;background:rgba(15,23,42,0.97);border:1.5px solid #38bdf8;color:#f8fafc;font-family:"Be Vietnam Pro",sans-serif;font-size:11px;box-shadow:0 16px 36px rgba(0,0,0,0.85);';
            var safeCmd = esc(task.cmd || '').replace(/'/g, "\\'");
            box.innerHTML =
                '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">' +
                    '<span style="color:#fde047;font-weight:900;font-size:10.5px;">🐾 Trợ lý Thần Thú nhắc việc</span>' +
                    '<button type="button" onclick="this.parentNode.parentNode.remove()" style="background:none;border:none;color:#94a3b8;font-weight:900;cursor:pointer;">✕</button>' +
                '</div>' +
                '<div style="font-weight:800;color:#fff;margin-bottom:2px;">' + esc(task.icon + ' ' + task.title) + '</div>' +
                '<div style="font-size:10px;color:#cbd5e1;margin-bottom:8px;">' + esc(task.sub) + '</div>' +
                '<div style="display:flex;align-items:center;">' +
                    '<button type="button" onclick="EduPet3D.executeAgentCommand(\'' + safeCmd + '\', true);this.parentNode.parentNode.remove();" style="flex:1;padding:5px 8px;border-radius:8px;background:#f59e0b;color:#0f172a;border:none;font-size:10px;font-weight:900;cursor:pointer;margin-right:5px;">' + esc(task.btnLabel) + '</button>' +
                    '<button type="button" onclick="EduPet3D.snoozeNudge(30);this.parentNode.parentNode.remove();" style="padding:5px 7px;border-radius:8px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:9.5px;font-weight:700;cursor:pointer;">30p sau</button>' +
                '</div>';
            document.body.appendChild(box);
            setTimeout(function () { if (box && box.parentNode) box.parentNode.removeChild(box); }, 10000);
        },

        /* ====================================================================
         * BO NAO AI 2 TANG + TRUNG TAM THOI KHOA BIEU & NHAC VIEC (V6.0)
         * ==================================================================== */
        getSmartContextMessage: function () {
            var tasks = this.getPriorityTasks();
            if (tasks && tasks.length > 0) {
                var t = tasks[0];
                return t.icon + ' ' + t.title + ' — ' + t.sub;
            }
            var ctx = this._userContext || {};
            var hr = new Date().getHours();
            var pool = [];

            if (ctx.totalCorrect < 200) {
                pool.push('Hôm nay chủ nhân đã hoàn thành hết việc gấp! Cày thêm ' + (200 - ctx.totalCorrect) + ' câu đúng nữa để mình tiến hóa Cấp 2 nhé! 🔥');
            } else if (ctx.totalCorrect < 500) {
                pool.push('Tuyệt vời! Cố thêm ' + (500 - ctx.totalCorrect) + ' câu đúng để mình thức tỉnh Thần Thú Cấp 3 nhé! 👑');
            }
            if (ctx.coins >= 300) {
                pool.push('Túi đang có ' + ctx.coins + ' 💰 rủng rỉnh! Ghé EduMaster Mall săn đồ hoặc cho mình ăn bánh đi chủ nhân! 🍪');
            } else {
                pool.push('Đang có ' + ctx.coins + ' 💰 — sang Khu Giải Trí 60s làm 1 ván xả stress kiếm Vàng nhé! 🎮');
            }

            if (hr >= 22 || hr < 5) {
                pool.push('Khuya rồi chủ nhân ơi, nhớ bật chế độ bảo vệ mắt 👁️ và ngủ sớm giữ sức khỏe nhé! 🌙');
            } else if (hr >= 5 && hr < 11) {
                pool.push('Chào buổi sáng năng lượng! Bấm vào tab 📅 Lịch & Nhắc việc để xem kế hoạch hôm nay nhé! ☀️');
            } else if (hr >= 18) {
                pool.push('Buổi tối ôn nhẹ 10 câu trên S-Note hoặc lập Thời khóa biểu tự học cùng mình nhé! 📚');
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
                var aff = this.extendObj({}, root.MallApp.user.petAffection || {});
                aff[this._currentPetId] = (Number(aff[this._currentPetId]) || 0) + 5;
                root.MallApp.savePatch({ petAffection: aff });
            }
            this.interactRoamer('Thích quá đi mất! (+5 Thân mật miễn phí • ' + (cnt + 1) + '/5 hôm nay) 💖');
        },
        _voiceRec: null,
        _isListening: false,
        _voiceLoopActive: false,
        _speechQueue: [],
        _speechToken: 0,
        _activeUtterance: null,
        _relistenTimer: null,
        _silentRetryCount: 0,

        supportsVoiceInput: function () {
            return Boolean(!isOldIOS && (root.SpeechRecognition || root.webkitSpeechRecognition));
        },

        isVoiceOutputEnabled: function () {
            if (!root.speechSynthesis) return false;
            try { return localStorage.getItem('eduPetVoiceOut') !== '0'; } catch (e) { return true; }
        },

        isHandsFreeEnabled: function () {
            if (!this.supportsVoiceInput()) return false;
            try { return localStorage.getItem('eduPetHandsFree') !== '0'; } catch (e) { return true; }
        },

        toggleHandsFree: function () {
            var next = !this.isHandsFreeEnabled();
            try { localStorage.setItem('eduPetHandsFree', next ? '1' : '0'); } catch (e) {}
            if (!next) {
                this._voiceLoopActive = false;
                if (this._relistenTimer) { clearTimeout(this._relistenTimer); this._relistenTimer = null; }
            }
            this.refreshHandsFreeBtn();
        },

        refreshHandsFreeBtn: function () {
            var btn = document.getElementById('ep3d-voice-loop-btn');
            if (!btn) return;
            var on = this.isHandsFreeEnabled();
            btn.innerText = on ? '🔁' : '➡️';
            btn.style.background = on ? '#0284c7' : '#1e293b';
            btn.style.color = on ? '#ffffff' : '#94a3b8';
            btn.title = on ? 'Đang bật hội thoại rảnh tay (Tự nghe lại sau khi nói xong)' : 'Đang tắt rảnh tay (Bấm Nói mỗi lượt)';
        },

        toggleVoiceOutput: function () {
            var next = !this.isVoiceOutputEnabled();
            try { localStorage.setItem('eduPetVoiceOut', next ? '1' : '0'); } catch (e) {}
            if (!next) this.stopPetSpeech();
            var spk = document.getElementById('ep3d-voice-spk-btn');
            if (spk) {
                spk.innerText = next ? '🔊' : '🔇';
                spk.title = next ? 'Đang bật giọng nói Linh thú (Bấm để tắt)' : 'Đang tắt giọng nói Linh thú (Bấm để bật)';
            }
        },

        stopPetSpeech: function () {
            this._speechToken++;
            this._speechQueue = [];
            this._activeUtterance = null;
            if (this._relistenTimer) { clearTimeout(this._relistenTimer); this._relistenTimer = null; }
            try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
            var el = document.getElementById('ep3d-roamer');
            if (el) el.classList.remove('ep3d-voice-speaking');
        },

        stopVoiceSession: function () {
            this._voiceLoopActive = false;
            this._silentRetryCount = 0;
            this.stopPetSpeech();
            if (this._voiceRec) {
                try {
                    if (typeof this._voiceRec.abort === 'function') this._voiceRec.abort();
                    else this._voiceRec.stop();
                } catch (e) {}
                this._voiceRec = null;
            }
            this.updateVoiceListenUI(false);
        },

        getPetVoiceProfile: function () {
            var pid = this._currentPetId || 'owl';
            var st = Number(this._currentStage) || 1;
            if (st === 1) return { rate: 1.06, pitch: 1.18 };
            if (pid === 'owl' || pid === 'z_suu' || pid === 'z_mui') return { rate: 0.98, pitch: 0.95 };
            if (pid === 'dragon' || pid === 'unicorn' || pid === 'z_thin' || pid === 'z_dan') {
                return { rate: 0.96, pitch: st >= 3 ? 0.88 : 0.96 };
            }
            if (pid === 'fox' || pid === 'z_ty' || pid === 'z_than') return { rate: 1.08, pitch: 1.12 };
            return { rate: 1.02, pitch: 1.05 };
        },

        splitSpeechChunks: function (text, maxLen) {
            var limit = maxLen || 155;
            var parts = String(text || '').split(/([.!?;]\s+|\n+)/);
            var segs = [];
            for (var p = 0; p < parts.length; p += 2) {
                var seg = (parts[p] || '') + (parts[p + 1] || '');
                seg = seg.replace(/\s+/g, ' ').trim();
                if (seg) segs.push(seg);
            }
            var chunks = [];
            for (var i = 0; i < segs.length; i++) {
                var s = segs[i];
                if (s.length <= limit) {
                    chunks.push(s);
                } else {
                    var words = s.split(' ');
                    var cur = '';
                    for (var w = 0; w < words.length; w++) {
                        var candidate = cur ? (cur + ' ' + words[w]) : words[w];
                        if (candidate.length > limit && cur) {
                            chunks.push(cur);
                            cur = words[w];
                        } else {
                            cur = candidate;
                        }
                    }
                    if (cur) chunks.push(cur);
                }
            }
            return chunks;
        },

        pickVietnameseVoice: function () {
            var voices = (root.speechSynthesis && root.speechSynthesis.getVoices) ? root.speechSynthesis.getVoices() : [];
            for (var i = 0; i < voices.length; i++) {
                if (voices[i] && voices[i].lang && voices[i].lang.toLowerCase().indexOf('vi') === 0) {
                    return voices[i];
                }
            }
            return null;
        },

        speakPetText: function (rawText, onDoneCb) {
            if (!this.isVoiceOutputEnabled() || this.isExamInProgress() || !rawText) {
                if (typeof onDoneCb === 'function') onDoneCb();
                return;
            }
            var clean = String(rawText)
                .replace(/```[\s\S]*?```/g, ' Đoạn mã hiển thị trên màn hình. ')
                .replace(/\[SCHEDULE_JSON\][\s\S]*?\[\/SCHEDULE_JSON\]/gi, '')
                .replace(/\[CMD:[^\]]+\]/gi, '')
                .replace(/https?:\/\/\S+/gi, '')
                .replace(/[*_`#>~]/g, ' ')
                .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ' ')
                .replace(/[\u2300-\u23FF\u2600-\u27BF\uFE0F\u200D]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
            if (!clean) {
                if (typeof onDoneCb === 'function') onDoneCb();
                return;
            }
            if (clean.length > 1800) clean = clean.slice(0, 1800) + '. Phần còn lại bạn xem trên màn hình nhé.';

            var chunks = this.splitSpeechChunks(clean, 155);
            if (chunks.length === 0) {
                if (typeof onDoneCb === 'function') onDoneCb();
                return;
            }

            this.stopPetSpeech();
            var myToken = this._speechToken;
            this._speechQueue = chunks;
            var self = this;
            var el = document.getElementById('ep3d-roamer');
            var prof = this.getPetVoiceProfile();
            var viVoice = this.pickVietnameseVoice();

            var finishAll = function () {
                if (myToken !== self._speechToken) return;
                self._activeUtterance = null;
                self._speechQueue = [];
                if (el) el.classList.remove('ep3d-voice-speaking');
                if (typeof onDoneCb === 'function') onDoneCb();
            };

            var speakNext = function () {
                if (myToken !== self._speechToken) return;
                if (self._speechQueue.length === 0) {
                    finishAll();
                    return;
                }
                var part = self._speechQueue.shift();
                try {
                    var utt = new SpeechSynthesisUtterance(part);
                    utt.lang = 'vi-VN';
                    utt.rate = prof.rate;
                    utt.pitch = prof.pitch;
                    if (viVoice) utt.voice = viVoice;
                    self._activeUtterance = utt;

                    utt.onstart = function () {
                        if (myToken === self._speechToken && el) el.classList.add('ep3d-voice-speaking');
                    };
                    utt.onend = function () {
                        if (myToken !== self._speechToken) return;
                        setTimeout(speakNext, 40);
                    };
                    utt.onerror = function (ev) {
                        if (myToken !== self._speechToken) return;
                        var errType = (ev && ev.error) ? String(ev.error) : '';
                        if (errType === 'canceled' || errType === 'interrupted') return;
                        setTimeout(speakNext, 40);
                    };
                    if (root.speechSynthesis.paused && root.speechSynthesis.resume) {
                        root.speechSynthesis.resume();
                    }
                    root.speechSynthesis.speak(utt);
                } catch (e) {
                    finishAll();
                }
            };

            speakNext();
        },

        scheduleAutoRelisten: function () {
            var self = this;
            if (!this._voiceLoopActive || !this.isHandsFreeEnabled() || !this.supportsVoiceInput() || this.isExamInProgress()) {
                return;
            }
            if (this._relistenTimer) clearTimeout(this._relistenTimer);
            this._relistenTimer = setTimeout(function () {
                self._relistenTimer = null;
                if (!self._voiceLoopActive || self._isListening || self.isExamInProgress()) return;
                var modal = document.getElementById('ep3d-ai-chat-modal');
                var modalOpen = Boolean(modal && modal.style.display === 'flex');
                self.toggleVoiceListen(!modalOpen, true);
            }, 420);
        },

        isVoiceStopCommand: function (spokenText) {
            var low = String(spokenText || '').toLowerCase().replace(/[.!?,]+/g, '').trim();
            return /^(tạm biệt|tam biet|bye|bye bye|dừng lại|dung lai|ngừng lại|ngưng nghe|tắt mic|tat mic|thôi|thoi|kết thúc|ket thuc|im lặng|đủ rồi|du roi)$/i.test(low);
        },

        updateVoiceListenUI: function (listening) {
            this._isListening = Boolean(listening);
            var el = document.getElementById('ep3d-roamer');
            if (el) {
                if (listening) el.classList.add('ep3d-voice-listening');
                else el.classList.remove('ep3d-voice-listening');
            }
            var mBtn = document.getElementById('ep3d-voice-mic-btn');
            if (mBtn) {
                if (listening) { mBtn.classList.add('ep3d-mic-active'); mBtn.innerText = '⏹️ Dừng'; }
                else { mBtn.classList.remove('ep3d-mic-active'); mBtn.innerText = '🎙️ Nói'; }
            }
            var rBtn = document.getElementById('ep3d-roam-mic-btn');
            if (rBtn) {
                if (listening) { rBtn.classList.add('ep3d-mic-active'); rBtn.innerText = '⏹️ Đang nghe...'; }
                else { rBtn.classList.remove('ep3d-mic-active'); rBtn.innerText = '🎙️ Nói'; }
            }
            var qMic = document.getElementById('ep3d-roam-quick-mic');
            if (qMic) {
                if (listening) { qMic.classList.add('ep3d-mic-active'); qMic.innerText = '⏹️'; }
                else { qMic.classList.remove('ep3d-mic-active'); qMic.innerText = '🎙️'; }
            }
            var inp = document.getElementById('ep3d-ai-input');
            if (inp) {
                inp.placeholder = listening ? '🎙️ Đang nghe bạn nói...' : 'Hỏi bài, dán TKB GV hoặc ra lệnh...';
            }
        },

        toggleVoiceListen: function (fromRoamer, isAutoLoop) {
            if (!this.supportsVoiceInput()) {
                this.interactRoamer('Trình duyệt này chưa hỗ trợ Micro. Bạn hãy bấm "💬 Hỏi AI" để nhắn tin nhé!');
                return;
            }
            if (this._isListening && this._voiceRec && !isAutoLoop) {
                this._voiceLoopActive = false;
                this._silentRetryCount = 0;
                try { this._voiceRec.stop(); } catch (e) {}
                this.updateVoiceListenUI(false);
                return;
            }

            if (!isAutoLoop) {
                this._voiceLoopActive = this.isHandsFreeEnabled();
                this._silentRetryCount = 0;
            }

            this.stopPetSpeech();
            var SR = root.SpeechRecognition || root.webkitSpeechRecognition;
            var rec = new SR();
            rec.lang = 'vi-VN';
            rec.interimResults = true;
            rec.continuous = false;
            rec.maxAlternatives = 1;

            this._voiceRec = rec;
            this.updateVoiceListenUI(true);
            var finalTranscript = '';
            var gotError = '';
            var self = this;

            rec.onresult = function (ev) {
                var interim = '';
                for (var i = ev.resultIndex; i < ev.results.length; i++) {
                    var part = ev.results[i][0] ? ev.results[i][0].transcript : '';
                    if (ev.results[i].isFinal) finalTranscript += part;
                    else interim += part;
                }
                var preview = (finalTranscript || interim).trim();
                var inp = document.getElementById('ep3d-ai-input');
                if (inp && preview) inp.value = preview;
            };

            rec.onerror = function (ev) {
                gotError = (ev && ev.error) ? String(ev.error) : 'unknown';
                if (gotError === 'not-allowed' || gotError === 'service-not-allowed') {
                    self._voiceLoopActive = false;
                    self.interactRoamer('Bạn hãy cấp quyền Micro (hoặc mở trên web HTTPS) để nói chuyện rảnh tay nhé! 🎙️');
                }
            };

            rec.onend = function () {
                self._voiceRec = null;
                self.updateVoiceListenUI(false);
                var spoken = String(finalTranscript || '').trim();

                if (!spoken) {
                    if (self._voiceLoopActive && gotError === 'no-speech' && self._silentRetryCount < 1) {
                        self._silentRetryCount++;
                        self.scheduleAutoRelisten();
                    } else {
                        self._voiceLoopActive = false;
                        self._silentRetryCount = 0;
                    }
                    return;
                }

                self._silentRetryCount = 0;
                if (self.isVoiceStopCommand(spoken)) {
                    self._voiceLoopActive = false;
                    var byeMsg = 'Okela, mình tạm tắt Micro nhé! Khi nào cần cứ bấm Nói.';
                    var modalNow = document.getElementById('ep3d-ai-chat-modal');
                    if (modalNow && modalNow.style.display === 'flex') {
                        self._chatHistory.push({ role: 'user', text: spoken });
                        self._chatHistory.push({ role: 'pet', text: byeMsg });
                        self.saveChatHistory();
                        self.renderPetAIChatLog();
                    } else {
                        self.interactRoamer(byeMsg);
                    }
                    self.speakPetText(byeMsg);
                    return;
                }

                var modal = document.getElementById('ep3d-ai-chat-modal');
                var modalOpen = Boolean(modal && modal.style.display === 'flex');

                if (fromRoamer && !modalOpen) {
                    var localHit = self.resolveLocalSmartIntent(spoken);
                    if (localHit) {
                        var isRedirectCmd = Boolean(localHit.cmd && /^(NAV:|OPEN_SRS|OPEN_SUBJECT:|OPEN_LESSON:|JOIN_ROOM:)/.test(localHit.cmd));
                        var actInfo = localHit.cmd ? self.executeAgentCommand(localHit.cmd, localHit.autoRun) : null;
                        self.interactRoamer(localHit.text, (actInfo && actInfo.actionLabel) ? { cmd: localHit.cmd, btnLabel: actInfo.actionLabel } : null);
                        self.speakPetText(localHit.text, isRedirectCmd ? null : function () {
                            self.scheduleAutoRelisten();
                        });
                        return;
                    }
                    self.openPetAIChat('chat');
                }
                var inp = document.getElementById('ep3d-ai-input');
                if (inp) inp.value = '';
                self.sendPetAIMessage(spoken, true);
            };

            try {
                rec.start();
            } catch (eStart) {
                this._voiceLoopActive = false;
                this.updateVoiceListenUI(false);
            }
        },

        openPetAIChat: function (initialTab) {
            this.injectStyles();
            this.bootstrapRadar();
            this._activeModalTab = (initialTab === 'schedule') ? 'schedule' : 'chat';

            var modal = document.getElementById('ep3d-ai-chat-modal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'ep3d-ai-chat-modal';
                modal.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:9998;background:rgba(2,6,23,0.84);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Be Vietnam Pro",sans-serif;';
                modal.onclick = function (e) { if (e.target === modal) { EduPet3D.stopVoiceSession(); modal.style.display = 'none'; } };
                document.body.appendChild(modal);
            }
            var pet = this.resolvePetObject(this._currentPetId);
            var pal = getPalette(this._currentPetId, this._currentStage);
            var stageName = (pet.stageNames && pet.stageNames[this._currentStage - 1]) ? pet.stageNames[this._currentStage - 1] : pet.name;
            var tasks = this.getPriorityTasks();
            this.loadChatHistory();
            if (this._chatHistory.length === 0) {
                var introMsg = this.getSmartContextMessage();
                var topAction = (tasks.length > 0) ? this.executeAgentCommand(tasks[0].cmd, false) : null;
                this._chatHistory.push({
                    role: 'pet',
                    text: introMsg,
                    actionUrl: (topAction && topAction.actionUrl) || '',
                    actionJs: (topAction && topAction.actionJs) || '',
                    actionLabel: (tasks.length > 0) ? tasks[0].btnLabel : ''
                });
            }

            var isSchedTab = (this._activeModalTab === 'schedule');
            var badgeHtml = tasks.length > 0
                ? '<span style="margin-left:5px;padding:1px 6px;border-radius:999px;background:#e11d48;color:#fff;font-size:9.5px;font-weight:900;">' + tasks.length + '</span>'
                : '';

            modal.innerHTML =
                '<div onclick="event.stopPropagation()" style="width:100%;max-width:440px;max-height:85vh;background:#0f172a;border:1.5px solid ' + pal.c1 + ';border-radius:24px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 25px 60px rgba(0,0,0,0.88);color:#f8fafc;">' +
                    '<div style="padding:10px 14px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border-bottom:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">' +
                        '<div style="display:flex;align-items:center;min-width:0;">' +
                            '<div style="width:42px;height:42px;margin-right:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + this.renderFramelessHTML(this._currentPetId, this._currentStage, { size: 40, pedestal: false, vfx: false, allowGlb: false }) + '</div>' +
                            '<div style="min-width:0;"><p style="margin:0;font-size:13px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(stageName) + ' <span style="font-size:10px;color:' + pal.c1 + ';">• Trợ Lý AI</span></p>' +
                            '<p style="margin:2px 0 0;font-size:10px;color:#94a3b8;">Hỏi đáp • Nhắc việc • Đọc &amp; Lập Thời khóa biểu</p></div>' +
                        '</div>' +
                        '<div style="display:flex;align-items:center;flex-shrink:0;">' +
                            (this.supportsVoiceInput() ? '<button type="button" id="ep3d-voice-loop-btn" onclick="EduPet3D.toggleHandsFree()" title="' + (this.isHandsFreeEnabled() ? 'Đang bật hội thoại rảnh tay (Tự nghe lại sau khi nói xong)' : 'Đang tắt rảnh tay (Bấm Nói mỗi lượt)') + '" style="width:28px;height:28px;border-radius:999px;background:' + (this.isHandsFreeEnabled() ? '#0284c7' : '#1e293b') + ';color:' + (this.isHandsFreeEnabled() ? '#ffffff' : '#94a3b8') + ';border:none;font-size:12px;cursor:pointer;margin-right:6px;flex-shrink:0;">' + (this.isHandsFreeEnabled() ? '🔁' : '➡️') + '</button>' : '') +
                            (root.speechSynthesis ? '<button type="button" id="ep3d-voice-spk-btn" onclick="EduPet3D.toggleVoiceOutput()" title="Bật/tắt giọng nói Linh thú" style="width:28px;height:28px;border-radius:999px;background:#1e293b;color:#fde047;border:none;font-size:13px;cursor:pointer;margin-right:6px;flex-shrink:0;">' + (this.isVoiceOutputEnabled() ? '🔊' : '🔇') + '</button>' : '') +
                            '<button type="button" onclick="EduPet3D.stopVoiceSession();document.getElementById(\'ep3d-ai-chat-modal\').style.display=\'none\'" style="width:28px;height:28px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:none;font-weight:900;cursor:pointer;flex-shrink:0;">✕</button>' +
                        '</div>' +
                    '</div>' +

                    '<div style="display:flex;background:#020617;padding:5px 10px;border-bottom:1px solid #1e293b;flex-shrink:0;">' +
                        '<button type="button" onclick="EduPet3D.switchModalTab(\'chat\')" style="flex:1;padding:7px 8px;border-radius:10px;border:none;font-size:11px;font-weight:900;cursor:pointer;margin-right:6px;' + (!isSchedTab ? 'background:#4f46e5;color:#fff;' : 'background:#1e293b;color:#94a3b8;') + '">💬 Trợ lý AI</button>' +
                        '<button type="button" onclick="EduPet3D.switchModalTab(\'schedule\')" style="flex:1;padding:7px 8px;border-radius:10px;border:none;font-size:11px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;' + (isSchedTab ? 'background:#0284c7;color:#fff;' : 'background:#1e293b;color:#94a3b8;') + '">📅 Lịch &amp; Nhắc việc' + badgeHtml + '</button>' +
                    '</div>' +

                    '<div id="ep3d-tab-chat-view" style="' + (isSchedTab ? 'display:none;' : 'display:flex;flex-direction:column;flex:1;min-height:0;') + '">' +
                        '<div id="ep3d-ai-log" style="flex:1;min-height:210px;overflow-y:auto;padding:12px;background:#020617;-webkit-overflow-scrolling:touch;"></div>' +
                        '<div id="ep3d-ai-img-bar" style="display:none;padding:6px 10px;background:#1e1b4b;border-top:1px solid #312e81;align-items:center;justify-content:space-between;flex-shrink:0;"></div>' +
                        '<div style="padding:6px 10px;border-top:1px solid #1e293b;background:#0f172a;display:flex;overflow-x:auto;-webkit-overflow-scrolling:touch;flex-shrink:0;">' +
                            '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Hôm nay mình có việc gì cần làm?\')" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#fde047;border:1px solid rgba(250,204,21,0.4);font-size:10px;font-weight:800;cursor:pointer;margin-right:6px;flex-shrink:0;">📋 Việc hôm nay</button>' +
                            '<button type="button" onclick="EduPet3D.triggerAIAutoTimetable()" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#38bdf8;border:1px solid rgba(56,189,248,0.4);font-size:10px;font-weight:800;cursor:pointer;margin-right:6px;flex-shrink:0;">📅 Lập TKB tuần</button>' +
                            '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Cho mình 1 mẹo làm bài thi đạt điểm cao!\')" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:10px;font-weight:700;cursor:pointer;margin-right:6px;flex-shrink:0;">💡 Mẹo thi</button>' +
                            '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Đố vui mình 1 câu kiến thức nhanh đi!\')" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:10px;font-weight:700;cursor:pointer;margin-right:6px;flex-shrink:0;">🎲 Đố vui</button>' +
                            '<button type="button" onclick="EduPet3D.clearChatHistory()" style="white-space:nowrap;padding:4px 9px;border-radius:999px;background:#1e293b;color:#fda4af;border:1px solid rgba(244,63,94,0.35);font-size:10px;font-weight:800;cursor:pointer;flex-shrink:0;">🗑️ Chat mới</button>' +
                        '</div>' +
                        '<form onsubmit="event.preventDefault();EduPet3D.submitPetAIForm();" style="padding:9px 10px;border-top:1px solid #1e293b;background:#0f172a;display:flex;align-items:center;flex-shrink:0;">' +
                            '<label title="Chụp ảnh Thời khóa biểu hoặc đề bài hỏi Thần Thú" style="width:34px;height:34px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#38bdf8;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-right:7px;flex-shrink:0;font-size:14px;">📷<input type="file" accept="image/*" style="display:none;" onchange="EduPet3D.handlePetImageUpload(this)"></label>' +
                            (this.supportsVoiceInput() ? '<button type="button" id="ep3d-voice-mic-btn" onclick="EduPet3D.toggleVoiceListen(false)" title="Nói chuyện rảnh tay hoặc ra lệnh bằng giọng nói" style="height:34px;padding:0 10px;border-radius:10px;background:linear-gradient(135deg,#f43f5e,#e11d48);border:1px solid #fda4af;color:#ffffff;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-right:7px;flex-shrink:0;font-size:11px;font-weight:900;white-space:nowrap;">🎙️ Nói</button>' : '') +
                            '<input type="text" id="ep3d-ai-input" maxlength="400" autocomplete="off" placeholder="Hỏi bài, dán TKB GV hoặc ra lệnh..." style="flex:1;min-width:0;padding:8px 11px;border-radius:12px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:12px;outline:none;margin-right:7px;">' +
                            '<button type="submit" id="ep3d-ai-sendbtn" style="padding:8px 13px;border-radius:12px;background:#4f46e5;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;flex-shrink:0;">Gửi</button>' +
                        '</form>' +
                    '</div>' +

                    '<div id="ep3d-tab-schedule-view" style="' + (isSchedTab ? 'display:block;flex:1;min-height:0;overflow-y:auto;padding:12px;background:#020617;-webkit-overflow-scrolling:touch;' : 'display:none;') + '"></div>' +
                '</div>';

            modal.style.display = 'flex';
            if (isSchedTab) this.renderScheduleTabBody();
            else this.renderPetAIChatLog();
        },

        switchModalTab: function (tabName) {
            this.openPetAIChat(tabName);
        },

        handlePetImageUpload: function (inputEl) {
            var file = inputEl && inputEl.files && inputEl.files[0];
            if (!file) return;
            var self = this;
            var reader = new FileReader();
            reader.onload = function (ev) {
                var img = new Image();
                img.onload = function () {
                    var maxW = 1000;
                    var scale = img.width > maxW ? (maxW / img.width) : 1;
                    var w = Math.round(img.width * scale);
                    var h = Math.round(img.height * scale);
                    var canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    var ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    var dataUrl = canvas.toDataURL('image/jpeg', 0.65);
                    var base64 = dataUrl.split(',')[1] || '';
                    self._pendingPetImage = { mimeType: 'image/jpeg', data: base64, dataUrl: dataUrl };

                    var bar = document.getElementById('ep3d-ai-img-bar');
                    if (bar) {
                        bar.style.display = 'flex';
                        bar.innerHTML =
                            '<div style="display:flex;align-items:center;min-width:0;">' +
                                '<img src="' + dataUrl + '" style="width:36px;height:36px;object-fit:cover;border-radius:8px;margin-right:8px;border:1px solid #38bdf8;">' +
                                '<span style="font-size:11px;font-weight:800;color:#e0e7ff;">📷 Đã gắn ảnh (TKB hoặc đề bài) • Bấm Gửi!</span>' +
                            '</div>' +
                            '<button type="button" onclick="EduPet3D.clearPetImage()" style="background:#be123c;color:#fff;border:none;border-radius:8px;padding:3px 8px;font-size:10px;font-weight:900;cursor:pointer;">✕</button>';
                    }
                };
                img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
            inputEl.value = '';
        },

        clearPetImage: function () {
            this._pendingPetImage = null;
            var bar = document.getElementById('ep3d-ai-img-bar');
            if (bar) { bar.style.display = 'none'; bar.innerHTML = ''; }
        },

        saveScheduleSlots: function (newSlots, replaceExisting) {
            var ctx = this._userContext || {};
            var uid = ctx.uid || '';
            var cur = replaceExisting ? [] : (ctx.petSchedule || []).slice();
            var normalized = this.normalizeScheduleList(newSlots);
            for (var i = 0; i < normalized.length; i++) {
                var ns = normalized[i];
                ns.id = 'sch_' + Date.now() + '_' + i + '_' + Math.floor(Math.random() * 999);
                var dup = false;
                for (var j = 0; j < cur.length; j++) {
                    if (cur[j].dayOfWeek === ns.dayOfWeek && cur[j].startTime === ns.startTime && cur[j].subjectCode === ns.subjectCode) {
                        cur[j] = ns;
                        dup = true;
                        break;
                    }
                }
                if (!dup) cur.push(ns);
            }
            cur = this.normalizeScheduleList(cur);
            this._userContext.petSchedule = cur;
            try { localStorage.setItem('eduPetSchedule_' + (uid || 'guest'), JSON.stringify(cur)); } catch (e) {}
            var db = this.getRealtimeDB();
            if (db && uid) {
                db.ref('users/' + uid + '/pet_schedule').set(JSON.parse(JSON.stringify(cur))).catch(function () {});
            }
            this.refreshRoamerBadge();
            return cur;
        },

        deleteScheduleSlot: function (slotId) {
            var ctx = this._userContext || {};
            var uid = ctx.uid || '';
            var next = (ctx.petSchedule || []).filter(function (s) { return s.id !== slotId; });
            this._userContext.petSchedule = next;
            try { localStorage.setItem('eduPetSchedule_' + (uid || 'guest'), JSON.stringify(next)); } catch (e) {}
            var db = this.getRealtimeDB();
            if (db && uid) {
                db.ref('users/' + uid + '/pet_schedule').set(JSON.parse(JSON.stringify(next))).catch(function () {});
            }
            this.refreshRoamerBadge();
            this.renderScheduleTabBody();
        },

        markSlotDoneToday: function (slotId) {
            var ctx = this._userContext || {};
            var uid = ctx.uid || 'guest';
            var todayKey = new Date().toISOString().slice(0, 10);
            var lsKey = 'eduPetSchedDone_' + uid + '_' + todayKey;
            var doneMap = {};
            try { doneMap = JSON.parse(localStorage.getItem(lsKey) || '{}'); } catch (e) {}
            if (doneMap[slotId]) return;
            doneMap[slotId] = true;
            try { localStorage.setItem(lsKey, JSON.stringify(doneMap)); } catch (e2) {}

            if (root.MallApp && root.MallApp.user && typeof root.MallApp.savePatch === 'function') {
                var aff = this.extendObj({}, root.MallApp.user.petAffection || {});
                aff[this._currentPetId] = (Number(aff[this._currentPetId]) || 0) + 10;
                root.MallApp.savePatch({ petAffection: aff });
            } else {
                var db = this.getRealtimeDB();
                if (db && uid && uid !== 'guest') {
                    db.ref('users/' + uid + '/petAffection/' + this._currentPetId).transaction(function (c) { return (Number(c) || 0) + 10; });
                }
            }
            this.refreshRoamerBadge();
            this.renderScheduleTabBody();
        },

        downloadExamICS: function (idx) {
            var ctx = this._userContext || {};
            var item = (ctx.teacherSchedules || [])[idx];
            if (!item) return;
            var startMs = item.startAt || (Date.now() + 3600000);
            var endMs = item.endAt || (startMs + 45 * 60000);
            var fmtUTC = function (ms) {
                var d = new Date(ms);
                var pad = function (n) { return (n < 10 ? '0' : '') + n; };
                return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00Z';
            };
            var title = 'Thi EduMaster: ' + (item.title || item.roomId);
            var desc = 'Phong thi Live Arena: ' + item.roomId + (item.note ? (' - ' + item.note) : '');
            var isIOS = /iP(ad|hone|od)/i.test(navigator.userAgent || '');
            if (isIOS) {
                var ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//EduMaster//PetAssistant//VI\r\nBEGIN:VEVENT\r\nUID:edu_' + item.roomId + '_' + startMs + '@edumaster\r\nDTSTAMP:' + fmtUTC(Date.now()) + '\r\nDTSTART:' + fmtUTC(startMs) + '\r\nDTEND:' + fmtUTC(endMs) + '\r\nSUMMARY:' + title + '\r\nDESCRIPTION:' + desc + '\r\nBEGIN:VALARM\r\nTRIGGER:-PT15M\r\nACTION:DISPLAY\r\nDESCRIPTION:Nhac lich thi EduMaster\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR';
                window.location.href = 'data:text/calendar;charset=utf8,' + encodeURIComponent(ics);
            } else {
                var gUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + fmtUTC(startMs) + '/' + fmtUTC(endMs) + '&details=' + encodeURIComponent(desc);
                window.open(gUrl, '_blank');
            }
        },

        applyManualSessionPreset: function (selVal) {
            var sEl = document.getElementById('ep3d-sch-start');
            var eEl = document.getElementById('ep3d-sch-end');
            if (!sEl || !eEl) return;
            if (selVal === 'morning') { sEl.value = '07:00'; eEl.value = '11:15'; }
            else if (selVal === 'afternoon') { sEl.value = '13:30'; eEl.value = '17:00'; }
            else { sEl.value = '19:30'; eEl.value = '20:30'; }
        },

        applyManualSessionPreset: function (selVal) {
            var sEl = document.getElementById('ep3d-sch-start');
            var eEl = document.getElementById('ep3d-sch-end');
            if (!sEl || !eEl) return;
            if (selVal === 'morning') { sEl.value = '07:00'; eEl.value = '11:15'; }
            else if (selVal === 'afternoon') { sEl.value = '13:30'; eEl.value = '17:00'; }
            else { sEl.value = '19:30'; eEl.value = '20:30'; }
        },

        addManualScheduleSlot: function () {
            var dEl = document.getElementById('ep3d-sch-day');
            var sessEl = document.getElementById('ep3d-sch-session');
            var sEl = document.getElementById('ep3d-sch-start');
            var eEl = document.getElementById('ep3d-sch-end');
            var subEl = document.getElementById('ep3d-sch-subj');
            var nEl = document.getElementById('ep3d-sch-note');
            if (!dEl || !subEl) return;
            var subjCode = subEl.value || 'MATH';
            var subjName = (this.SUBJECT_META[subjCode] && this.SUBJECT_META[subjCode].name) ? this.SUBJECT_META[subjCode].name : subjCode;
            var sessVal = (sessEl && sessEl.value) ? sessEl.value : 'evening';
            var isSchoolSlot = (sessVal === 'morning' || sessVal === 'afternoon');
            this.saveScheduleSlots([{
                dayOfWeek: Number(dEl.value) || 2,
                session: sessVal,
                kind: isSchoolSlot ? 'school' : 'study',
                startTime: (sEl && sEl.value) ? sEl.value : '19:30',
                endTime: (eEl && eEl.value) ? eEl.value : '20:30',
                subject: subjName,
                subjectCode: subjCode,
                note: (nEl && nEl.value) ? nEl.value.trim() : (isSchoolSlot ? 'Lịch học trên trường' : 'Tự học & luyện đề')
            }], false);
            if (nEl) nEl.value = '';
            this.renderScheduleTabBody();
        },

        clearSchoolScheduleSlots: function () {
            var ctx = this._userContext || {};
            var cur = ctx.petSchedule || [];
            var schoolCnt = 0;
            for (var i = 0; i < cur.length; i++) { if (cur[i].kind === 'school') schoolCnt++; }
            if (schoolCnt === 0) return;
            if (!confirm('Xóa ' + schoolCnt + ' tiết học trên trường để nhập lại TKB mới? (Lịch tự học buổi tối vẫn giữ nguyên)')) return;
            var uid = ctx.uid || '';
            var kept = cur.filter(function (s) { return s.kind !== 'school'; });
            this._userContext.petSchedule = kept;
            try { localStorage.setItem('eduPetSchedule_' + (uid || 'guest'), JSON.stringify(kept)); } catch (e) {}
            var db = this.getRealtimeDB();
            if (db && uid) {
                db.ref('users/' + uid + '/pet_schedule').set(JSON.parse(JSON.stringify(kept))).catch(function () {});
            }
            this.refreshRoamerBadge();
            this.renderScheduleTabBody();
        },

        mergeConsecutivePeriodSlots: function (rawPeriodItems) {
            var byBucket = {};
            for (var i = 0; i < rawPeriodItems.length; i++) {
                var it = rawPeriodItems[i];
                if (!it || !it.subject) continue;
                var bKey = it.dayOfWeek + '_' + it.session;
                if (!byBucket[bKey]) byBucket[bKey] = [];
                byBucket[bKey].push(it);
            }
            var merged = [];
            var bKeys = Object.keys(byBucket);
            for (var b = 0; b < bKeys.length; b++) {
                var list = byBucket[bKeys[b]];
                list.sort(function (x, y) { return (x.periodStart || 1) - (y.periodStart || 1); });
                var idx = 0;
                while (idx < list.length) {
                    var cur = this.extendObj({}, list[idx]);
                    var code = this.resolveSubjectCode(cur.subject);
                    cur.subjectCode = code;
                    if (code !== 'OTHER' && this.SUBJECT_META[code]) cur.subject = this.SUBJECT_META[code].name;
                    while (idx + 1 < list.length) {
                        var nxt = list[idx + 1];
                        var nxtCode = this.resolveSubjectCode(nxt.subject);
                        var sameSubj = (code !== 'OTHER' && nxtCode === code) || (String(nxt.subject).toLowerCase() === String(list[idx].subject).toLowerCase());
                        if (sameSubj && Number(nxt.periodStart) === Number(cur.periodEnd) + 1) {
                            cur.periodEnd = Number(nxt.periodEnd || nxt.periodStart);
                            idx++;
                        } else {
                            break;
                        }
                    }
                    var tr = this.getPeriodTimeRange(cur.session, cur.periodStart, cur.periodEnd);
                    cur.startTime = tr.startTime;
                    cur.endTime = tr.endTime;
                    cur.kind = 'school';
                    cur.note = 'Tiết ' + cur.periodStart + (cur.periodEnd > cur.periodStart ? ('–' + cur.periodEnd) : '') + ' trên trường';
                    merged.push(cur);
                    idx++;
                }
            }
            return merged;
        },

        parseExcelGridTimetable: function (rawText) {
            var text = String(rawText || '');
            if (text.indexOf('\t') === -1 && text.indexOf('|') === -1 && !/buổi\s*sáng|buoi\s*sang/i.test(text)) return [];
            var lines = text.split(/\r?\n/);
            var curSession = 'morning';
            var colToDay = {};
            var rawItems = [];

            for (var i = 0; i < lines.length; i++) {
                var line = lines[i];
                if (!line || !line.trim()) continue;
                var lowLine = line.toLowerCase();

                if (lowLine.indexOf('buổi sáng') !== -1 || lowLine.indexOf('buoi sang') !== -1) curSession = 'morning';
                else if (lowLine.indexOf('buổi chiều') !== -1 || lowLine.indexOf('buoi chieu') !== -1) curSession = 'afternoon';

                var sep = line.indexOf('\t') !== -1 ? '\t' : (line.indexOf('|') !== -1 ? '|' : ',');
                var cells = line.split(sep).map(function (c) { return c.trim(); });

                var headerHits = 0;
                var tempMap = {};
                for (var c = 0; c < cells.length; c++) {
                    var hm = cells[c].toLowerCase().match(/(?:thứ\s*|thu\s*|\bt)([2-7])\b|^(chủ\s*nhật|chu\s*nhat|cn)$/i);
                    if (hm) {
                        tempMap[c] = hm[1] ? Number(hm[1]) : 8;
                        headerHits++;
                    }
                }
                if (headerHits >= 3) {
                    colToDay = tempMap;
                    continue;
                }

                if (Object.keys(colToDay).length >= 3 && cells.length >= 2) {
                    var pMatch = 0;
                    var pColIdx = -1;
                    for (var pc = 0; pc < Math.min(2, cells.length); pc++) {
                        var mNum = cells[pc].match(/^(?:tiết\s*|tiet\s*)?([1-5])$/i);
                        if (mNum) { pMatch = Number(mNum[1]); pColIdx = pc; break; }
                    }
                    if (pMatch >= 1 && pMatch <= 5) {
                        var dayCols = Object.keys(colToDay);
                        for (var dc = 0; dc < dayCols.length; dc++) {
                            var colIdx = Number(dayCols[dc]);
                            if (colIdx <= pColIdx || colIdx >= cells.length) continue;
                            var subjCell = cells[colIdx].trim();
                            if (!subjCell || subjCell === '-' || subjCell === '_' || subjCell.toLowerCase() === 'nghỉ') continue;
                            rawItems.push({
                                dayOfWeek: colToDay[colIdx],
                                session: curSession,
                                periodStart: pMatch,
                                periodEnd: pMatch,
                                subject: subjCell
                            });
                        }
                    }
                }
            }
            return rawItems.length >= 3 ? this.mergeConsecutivePeriodSlots(rawItems) : [];
        },

        parseSchoolTimetableFast: function (rawText) {
            var gridSlots = this.parseExcelGridTimetable(rawText);
            if (gridSlots.length >= 3) return gridSlots;

            var lines = String(rawText || '').split(/\r?\n|;/);
            var out = [];
            var curSession = 'morning';
            for (var i = 0; i < lines.length; i++) {
                var line = lines[i].trim();
                if (!line) continue;
                var low = line.toLowerCase();
                if (low.indexOf('chiều') !== -1 || low.indexOf('chieu') !== -1) curSession = 'afternoon';
                else if (low.indexOf('sáng') !== -1 || low.indexOf('sang') !== -1) curSession = 'morning';
                else if (low.indexOf('tối') !== -1 || low.indexOf('toi') !== -1) curSession = 'evening';

                var dayMatch = low.match(/(?:thứ\s*|thu\s*|t)([2-7])|(chủ\s*nhật|chu\s*nhat|\bcn\b)/i);
                if (!dayMatch) continue;
                var dayNum = dayMatch[1] ? Number(dayMatch[1]) : 8;
                var colonIdx = line.indexOf(':');
                if (colonIdx === -1) colonIdx = line.indexOf('-');
                if (colonIdx === -1) continue;

                var rhs = line.slice(colonIdx + 1).trim();
                if (!rhs || /\d{1,2}\s*(?:h|:)\s*\d{0,2}/i.test(rhs)) return [];

                var rawSubjs = rhs.split(/[,/–—-]+/).map(function (s) { return s.trim(); }).filter(Boolean);
                if (rawSubjs.length === 0) continue;

                var pIdx = 1;
                var k = 0;
                while (k < rawSubjs.length && pIdx <= 5) {
                    var sClean = rawSubjs[k].replace(/^tiết\s*\d+\s*[:.]?\s*/i, '').trim();
                    if (!sClean || sClean === '_' || sClean.toLowerCase() === 'nghỉ') {
                        pIdx++;
                        k++;
                        continue;
                    }
                    var code = this.resolveSubjectCode(sClean);
                    var startP = pIdx;
                    var endP = pIdx;
                    while (k + 1 < rawSubjs.length && endP < 5) {
                        var nextClean = rawSubjs[k + 1].replace(/^tiết\s*\d+\s*[:.]?\s*/i, '').trim();
                        if (nextClean && this.resolveSubjectCode(nextClean) === code && code !== 'OTHER') {
                            k++;
                            endP++;
                        } else {
                            break;
                        }
                    }
                    var tr = this.getPeriodTimeRange(curSession === 'evening' ? 'afternoon' : curSession, startP, endP);
                    var dispName = (code !== 'OTHER' && this.SUBJECT_META[code]) ? this.SUBJECT_META[code].name : sClean;
                    out.push({
                        dayOfWeek: dayNum,
                        session: curSession,
                        kind: curSession === 'evening' ? 'study' : 'school',
                        periodStart: startP,
                        periodEnd: endP,
                        startTime: curSession === 'evening' ? '19:30' : tr.startTime,
                        endTime: curSession === 'evening' ? '21:00' : tr.endTime,
                        subject: dispName,
                        subjectCode: code,
                        note: curSession === 'evening' ? 'Học buổi tối' : ('Tiết ' + startP + (endP > startP ? ('–' + endP) : '') + ' trên trường')
                    });
                    pIdx = endP + 1;
                    k++;
                }
            }
            return out.length >= 2 ? out : [];
        },

        extractScheduleArrayFromAIReply: function (rawReply) {
            var txt = String(rawReply || '').replace(/```json/gi, '').replace(/```/g, '').trim();
            if (!txt) return [];
            var m = txt.match(/\[SCHEDULE_JSON\]([\s\S]*?)(?:\[\/SCHEDULE_JSON\]|$)/i);
            var candidate = m ? m[1].trim() : txt;
            var b1 = candidate.indexOf('[');
            var b2 = candidate.lastIndexOf(']');
            if (b1 !== -1 && b2 > b1) {
                var sliceStr = candidate.slice(b1, b2 + 1).replace(/,\s*]/g, ']');
                try {
                    var arr = JSON.parse(sliceStr);
                    if (Array.isArray(arr) && arr.length > 0) return arr;
                } catch (e1) {}
            }
            var recovered = [];
            var objRegex = /\{[^{}]*"subject"\s*:\s*"[^"]+"[^{}]*\}/g;
            var matchObj;
            while ((matchObj = objRegex.exec(candidate)) !== null) {
                try { recovered.push(JSON.parse(matchObj[0])); } catch (e2) {}
            }
            return recovered;
        },

        ensureXlsxLib: function (cb) {
            if (root.XLSX) { cb(root.XLSX); return; }
            var sc = document.createElement('script');
            sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
            sc.onload = function () { cb(root.XLSX || null); };
            sc.onerror = function () { cb(null); };
            document.head.appendChild(sc);
        },

        ensureTesseractLib: function (cb) {
            if (root.Tesseract) { cb(root.Tesseract); return; }
            var sc = document.createElement('script');
            sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
            sc.onload = function () { cb(root.Tesseract || null); };
            sc.onerror = function () { cb(null); };
            document.head.appendChild(sc);
        },

        /* OCR Du phong chay ngay tren trinh duyet (khong can Server AI, vuot moi tuong lua & file:///) */
        runLocalBrowserTableOcr: function (canvas, statusBox) {
            var self = this;
            return new Promise(function (resolve, reject) {
                if (statusBox) {
                    statusBox.style.color = '#38bdf8';
                    statusBox.innerText = '⏳ Trạm AI bị mạng chặn, đang chuyển sang Quét OCR Nội Bộ ngay trên trình duyệt (~6s)...';
                }
                self.ensureTesseractLib(function (Tesseract) {
                    if (!Tesseract || typeof Tesseract.recognize !== 'function') {
                        reject(new Error('NO_LOCAL_OCR'));
                        return;
                    }
                    Tesseract.recognize(canvas, 'vie').then(function (res) {
                        var words = (res && res.data && res.data.words) ? res.data.words : [];
                        if (!words.length) {
                            var plain = (res && res.data && res.data.text) ? res.data.text : '';
                            var fallbackFast = self.parseSchoolTimetableFast(plain);
                            if (fallbackFast.length >= 2) { resolve(fallbackFast); return; }
                            reject(new Error('LOCAL_OCR_EMPTY'));
                            return;
                        }
                        // Xac dinh toa do X cua cac cot Thu 2..Thu 7 va toa do Y cua Buoi sang / Buoi chieu
                        var rows = [];
                        for (var i = 0; i < words.length; i++) {
                            var wd = words[i];
                            if (!wd || !wd.text || !wd.bbox) continue;
                            var cy = Math.round((wd.bbox.y0 + wd.bbox.y1) / 2);
                            var cx = Math.round((wd.bbox.x0 + wd.bbox.x1) / 2);
                            var placed = false;
                            for (var r = 0; r < rows.length; r++) {
                                if (Math.abs(rows[r].y - cy) <= 14) {
                                    rows[r].items.push({ x: cx, text: wd.text });
                                    placed = true;
                                    break;
                                }
                            }
                            if (!placed) rows.push({ y: cy, items: [{ x: cx, text: wd.text }] });
                        }
                        rows.sort(function (a, b) { return a.y - b.y; });

                        var dayCenters = [];
                        var curSession = 'morning';
                        var rawSlots = [];

                        for (var ri = 0; ri < rows.length; ri++) {
                            var rItems = rows[ri].items;
                            rItems.sort(function (a, b) { return a.x - b.x; });
                            var joined = rItems.map(function (it) { return it.text; }).join(' ');
                            var lowJ = joined.toLowerCase();

                            if (lowJ.indexOf('buổi chiều') !== -1 || lowJ.indexOf('buoi chieu') !== -1 || lowJ.indexOf('chiều') === 0) {
                                curSession = 'afternoon';
                                continue;
                            }
                            if (lowJ.indexOf('buổi sáng') !== -1 || lowJ.indexOf('buoi sang') !== -1) {
                                curSession = 'morning';
                                continue;
                            }

                            // Tim dong tieu de Thu 2 .. Thu 7
                            var foundDays = [];
                            for (var wi = 0; wi < rItems.length; wi++) {
                                var tok = rItems[wi].text.replace(/[^a-zA-Z0-9]/g, '');
                                var nextTok = (wi + 1 < rItems.length) ? rItems[wi + 1].text.replace(/[^0-9]/g, '') : '';
                                if (/^(thứ|thu)$/i.test(rItems[wi].text) && /^[2-7]$/.test(nextTok)) {
                                    foundDays.push({ day: Number(nextTok), x: Math.round((rItems[wi].x + rItems[wi + 1].x) / 2) });
                                    wi++;
                                } else if (/^t([2-7])$/i.test(tok)) {
                                    foundDays.push({ day: Number(tok.slice(1)), x: rItems[wi].x });
                                }
                            }
                            if (foundDays.length >= 3) {
                                dayCenters = foundDays;
                                continue;
                            }

                            if (dayCenters.length >= 3 && rItems.length >= 2) {
                                var firstTxt = rItems[0].text.replace(/[^1-5]/g, '');
                                if (firstTxt.length === 1 && rItems[0].x < dayCenters[0].x - 15) {
                                    var pNum = Number(firstTxt);
                                    var colBuckets = {};
                                    for (var ci = 1; ci < rItems.length; ci++) {
                                        var wx = rItems[ci].x;
                                        var bestDay = 0;
                                        var bestDist = 99999;
                                        for (var di = 0; di < dayCenters.length; di++) {
                                            var dist = Math.abs(wx - dayCenters[di].x);
                                            if (dist < bestDist) { bestDist = dist; bestDay = dayCenters[di].day; }
                                        }
                                        if (bestDay && bestDist < 85) {
                                            colBuckets[bestDay] = (colBuckets[bestDay] ? (colBuckets[bestDay] + ' ') : '') + rItems[ci].text;
                                        }
                                    }
                                    var dKeys = Object.keys(colBuckets);
                                    for (var dk = 0; dk < dKeys.length; dk++) {
                                        var cellTxt = colBuckets[dKeys[dk]].trim();
                                        if (cellTxt.length >= 2) {
                                            rawSlots.push({
                                                dayOfWeek: Number(dKeys[dk]),
                                                session: curSession,
                                                periodStart: pNum,
                                                periodEnd: pNum,
                                                subject: cellTxt
                                            });
                                        }
                                    }
                                }
                            }
                        }
                        var merged = self.mergeConsecutivePeriodSlots(rawSlots);
                        if (merged.length >= 3) resolve(merged);
                        else reject(new Error('LOCAL_GRID_LOW'));
                    }).catch(reject);
                });
            });
        },

        ensureEduAILoaded: function () {
            if (root.EduAI && typeof root.EduAI.call === 'function') {
                return Promise.resolve(root.EduAI);
            }
            if (this._loadingCoreAiPromise) return this._loadingCoreAiPromise;
            var self = this;
            this._loadingCoreAiPromise = new Promise(function (resolve) {
                var sc = document.createElement('script');
                sc.src = 'assets/core-ai.js?v=4.2';
                sc.onload = function () {
                    self._loadingCoreAiPromise = null;
                    resolve((root.EduAI && typeof root.EduAI.call === 'function') ? root.EduAI : null);
                };
                sc.onerror = function () {
                    self._loadingCoreAiPromise = null;
                    resolve(null);
                };
                document.head.appendChild(sc);
            });
            return this._loadingCoreAiPromise;
        },

        invokeUnifiedEduAI: function (promptStr, sysInstruction, opts) {
            var o = opts || {};
            return this.ensureEduAILoaded().then(function (eduAi) {
                if (eduAi && typeof eduAi.call === 'function') {
                    return eduAi.call(promptStr, sysInstruction || '', o).then(function (res) {
                        if (o.returnFullRes) {
                            return (typeof res === 'string') ? { text: res, channel: '', model: '', truncated: false } : (res || {});
                        }
                        return (typeof res === 'string') ? res : ((res && res.text) ? res.text : '');
                    });
                }
                throw new Error('NO_CORE_AI');
            });
        },

        handleDirectSchoolTkbImage: function (inputEl) {
            var file = inputEl && inputEl.files && inputEl.files[0];
            if (!file) return;
            var statusBox = document.getElementById('ep3d-tkb-scan-status');
            var fName = String(file.name || '').toLowerCase();
            var self = this;

            var applyImportedSchoolSlots = function (normalized, srcLabel) {
                for (var p = 0; p < normalized.length; p++) normalized[p].kind = 'school';
                var studyKept = (self._userContext.petSchedule || []).filter(function (s) { return s.kind !== 'school'; });
                self.saveScheduleSlots(studyKept.concat(normalized), true);
                self._scheduleDayFilter = 'all';
                if (statusBox) {
                    statusBox.style.display = 'block';
                    statusBox.style.color = '#34d399';
                    statusBox.innerText = '✅ Đã nhập thành công ' + normalized.length + ' cụm tiết học (Sáng & Chiều) từ ' + srcLabel + '!';
                }
                self.renderScheduleTabBody();
            };

            if (/\.(csv|tsv|txt)$/i.test(fName)) {
                var txtReader = new FileReader();
                txtReader.onload = function (eTxt) {
                    var rawCsv = String(eTxt.target.result || '');
                    var fast = self.parseSchoolTimetableFast(rawCsv);
                    if (fast.length >= 2) {
                        applyImportedSchoolSlots(self.normalizeScheduleList(fast), 'file ' + file.name);
                    } else if (statusBox) {
                        statusBox.style.display = 'block';
                        statusBox.style.color = '#fda4af';
                        statusBox.innerText = '⚠️ Không tìm thấy cột Thứ 2..Thứ 7 trong file văn bản này.';
                    }
                };
                txtReader.readAsText(file, 'UTF-8');
                inputEl.value = '';
                return;
            }

            if (/\.(xlsx|xls)$/i.test(fName)) {
                if (statusBox) {
                    statusBox.style.display = 'block';
                    statusBox.style.color = '#fde047';
                    statusBox.innerText = '⏳ Đang đọc trực tiếp bảng Thời khóa biểu Excel...';
                }
                this.ensureXlsxLib(function (XLSX) {
                    if (!XLSX) {
                        if (statusBox) {
                            statusBox.style.color = '#fda4af';
                            statusBox.innerText = '⚠️ Không tải được bộ đọc Excel. Hãy bôi đen bảng trong Excel bấm Ctrl+C rồi dán vào ô bên dưới nhé!';
                        }
                        return;
                    }
                    var xlReader = new FileReader();
                    xlReader.onload = function (eXl) {
                        try {
                            var data = new Uint8Array(eXl.target.result);
                            var wb = XLSX.read(data, { type: 'array' });
                            var allPicked = [];
                            for (var s = 0; s < wb.SheetNames.length; s++) {
                                var ws = wb.Sheets[wb.SheetNames[s]];
                                var tsv = XLSX.utils.sheet_to_csv(ws, { FS: '\t' });
                                var slots = self.parseExcelGridTimetable(tsv);
                                if (slots.length > allPicked.length) allPicked = slots;
                            }
                            if (allPicked.length >= 2) {
                                applyImportedSchoolSlots(self.normalizeScheduleList(allPicked), 'file Excel ' + file.name);
                            } else {
                                throw new Error('NO_GRID');
                            }
                        } catch (ex) {
                            if (statusBox) {
                                statusBox.style.color = '#fda4af';
                                statusBox.innerText = '⚠️ File Excel có gộp ô lạ. Bạn hãy mở Excel, bôi đen vùng bảng TKB -> Ctrl+C rồi dán vào ô bên dưới nhé!';
                            }
                        }
                    };
                    xlReader.readAsArrayBuffer(file);
                });
                inputEl.value = '';
                return;
            }

            if (statusBox) {
                statusBox.style.display = 'block';
                statusBox.style.color = '#fde047';
                statusBox.innerText = '⏳ Đang quét bảng Thời khóa biểu từ ảnh...';
            }
            try { sessionStorage.removeItem('edumaster_dead_ai_nodes_v4'); } catch (eClr) {}

            var reader = new FileReader();
            reader.onload = function (ev) {
                var img = new Image();
                img.onload = function () {
                    var maxW = 780;
                    var scale = img.width > maxW ? (maxW / img.width) : 1;
                    var w = Math.max(1, Math.round(img.width * scale));
                    var h = Math.max(1, Math.round(img.height * scale));
                    var canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    var c2d = canvas.getContext('2d');
                    c2d.fillStyle = '#ffffff';
                    c2d.fillRect(0, 0, w, h);
                    c2d.drawImage(img, 0, 0, w, h);
                    var dataUrl = canvas.toDataURL('image/jpeg', 0.6);
                    var base64 = dataUrl.split(',')[1] || '';

                    // Neu dang mo file:/// cuc bo, uu tien chay OCR noi bo Tesseract truoc de khong doi 55s khi Vercel/Worker bi chan CORS!
                    if (window.location.protocol === 'file:') {
                        self.runLocalBrowserTableOcr(canvas, statusBox).then(function (localSlots) {
                            applyImportedSchoolSlots(self.normalizeScheduleList(localSlots), 'ảnh TKB (OCR Nội bộ)');
                        }).catch(function () {
                            if (statusBox) {
                                statusBox.style.color = '#fda4af';
                                statusBox.innerText = '⚠️ Trình duyệt đang mở ở chế độ file:/// ổ cứng nên chặn gửi ảnh lên AI. Hãy mở trên web hoặc chọn trực tiếp File Excel (.xlsx) / dán văn bản TKB bên dưới nhé!';
                            }
                        });
                        return;
                    }

                    var sysOcr = 'Bạn là máy OCR đọc bảng Thời khóa biểu trường học Việt Nam. Chỉ xuất các dòng kết quả ngắn gọn theo đúng khuôn mẫu, không giải thích.';
                    var ocrPrompt =
                        'Đọc bảng Thời khóa biểu trong ảnh (các cột Thứ 2 đến Thứ 7/CN; khối Buổi sáng tiết 1->5 và khối Buổi chiều tiết 1->5 nếu có).\n' +
                        'Liệt kê đúng thứ tự tiết 1, 2, 3, 4, 5 của từng ngày có học (ô trống ở giữa ghi "_", tiết trống ở cuối bỏ qua), mỗi buổi 1 dòng theo mẫu:\n' +
                        'Sáng T2: Chào cờ, Thể dục, Vật lí, Công nghệ\n' +
                        'Chiều T2: Công nghệ, GDĐP, GDKT&PL\n' +
                        'CHỈ XUẤT CÁC DÒNG "Sáng T..." và "Chiều T..." NHƯ MẪU TRÊN!';

                    self.invokeUnifiedEduAI(ocrPrompt, sysOcr, {
                        taskType: 'vision_ocr',
                        temperature: 0.1,
                        maxOutputTokens: 900,
                        timeoutMs: 55000,
                        images: [{ mimeType: 'image/jpeg', data: base64 }]
                    }).then(function (rawReply) {
                        var cleanReply = String(rawReply || '').replace(/```[a-z]*/gi, '').replace(/```/g, '').trim();
                        var parsedSlots = self.parseSchoolTimetableFast(cleanReply);
                        if (!parsedSlots || parsedSlots.length === 0) {
                            parsedSlots = self.extractScheduleArrayFromAIReply(cleanReply);
                        }
                        if (!parsedSlots || parsedSlots.length === 0) throw new Error('EMPTY_OCR');
                        return self.normalizeScheduleList(parsedSlots);
                    }).catch(function () {
                        return self.runLocalBrowserTableOcr(canvas, statusBox).then(function (localSlots) {
                            return self.normalizeScheduleList(localSlots);
                        });
                    }).then(function (normalized) {
                        if (!normalized || normalized.length === 0) throw new Error('NORMALIZE_EMPTY');
                        applyImportedSchoolSlots(normalized, 'ảnh TKB trường');
                    }).catch(function (err) {
                        if (statusBox) {
                            statusBox.style.color = '#fda4af';
                            statusBox.innerText = '⚠️ Không đọc được ảnh (' + ((err && err.message) || 'OCR') + '). Bạn có thể chọn trực tiếp File Excel (.xlsx) hoặc dán văn bản TKB bên dưới nhé!';
                        }
                    });
                };
                img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
            inputEl.value = '';
        },

        shareSchoolTimetableToClass: function () {
            var ctx = this._userContext || {};
            var cls = String(ctx.className || '').trim().toUpperCase();
            var clsKey = this.sanitizeClassKey(cls);
            if (!clsKey) { alert('Tài khoản của bạn chưa cập nhật tên Lớp (VD: 12A1).'); return; }
            var schoolSlots = (ctx.petSchedule || []).filter(function (s) { return s.kind === 'school'; });
            if (schoolSlots.length === 0) { alert('Chưa có tiết học trên trường nào để chia sẻ cho lớp ' + cls + '!'); return; }
            var db = this.getRealtimeDB();
            if (!db) return;
            var payload = {
                className: cls,
                updatedBy: ctx.name || 'Bạn cùng lớp',
                updatedAt: Date.now(),
                slots: JSON.parse(JSON.stringify(schoolSlots))
            };
            var self = this;
            db.ref('class_timetables/' + clsKey).set(payload).then(function () {
                self._classTimetableMeta = payload;
                self.renderScheduleTabBody();
                alert('🎉 Đã chia sẻ ' + schoolSlots.length + ' cụm tiết TKB trường cho cả lớp ' + cls + '!');
            }).catch(function () {
                alert('Không thể đẩy TKB lớp lúc này, vui lòng kiểm tra kết nối mạng.');
            });
        },

        importSharedClassTimetable: function () {
            var meta = this._classTimetableMeta;
            if (!meta || !Array.isArray(meta.slots) || meta.slots.length === 0) return;
            var studyKept = ((this._userContext && this._userContext.petSchedule) || []).filter(function (s) { return s.kind !== 'school'; });
            var imported = meta.slots.map(function (s) {
                var copy = EduPet3D.extendObj({}, s);
                copy.kind = 'school';
                copy.source = 'class_shared';
                return copy;
            });
            this.saveScheduleSlots(studyKept.concat(imported), true);
            this.renderScheduleTabBody();
            this.playSoftChime();
        },

        downloadWeeklySchoolICS: function () {
            var ctx = this._userContext || {};
            var allSlots = ctx.petSchedule || [];
            if (allSlots.length === 0) { alert('Chưa có Thời khóa biểu để cài chuông!'); return; }
            var dayCodeMap = { 2: 'MO', 3: 'TU', 4: 'WE', 5: 'TH', 6: 'FR', 7: 'SA', 8: 'SU' };
            var pad = function (n) { return (n < 10 ? '0' : '') + n; };
            var fmtLocal = function (dtObj) {
                return dtObj.getFullYear() + pad(dtObj.getMonth() + 1) + pad(dtObj.getDate()) + 'T' +
                    pad(dtObj.getHours()) + pad(dtObj.getMinutes()) + '00';
            };
            var nextDateForEduDay = function (eduDay, hh, mm) {
                var now = new Date();
                var curEdu = now.getDay() === 0 ? 8 : (now.getDay() + 1);
                var diff = eduDay - curEdu;
                if (diff < 0) diff += 7;
                return new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff, hh, mm, 0, 0);
            };

            var events = [];
            for (var d = 2; d <= 8; d++) {
                var sessions = ['morning', 'afternoon', 'evening'];
                for (var si = 0; si < sessions.length; si++) {
                    var sess = sessions[si];
                    var list = [];
                    for (var k = 0; k < allSlots.length; k++) {
                        if (Number(allSlots[k].dayOfWeek) === d && allSlots[k].session === sess) list.push(allSlots[k]);
                    }
                    if (list.length === 0) continue;

                    var names = list.map(function (it) {
                        return it.subject + (it.periodStart ? (' (T' + it.periodStart + (it.periodEnd > it.periodStart ? '-' + it.periodEnd : '') + ')') : '');
                    }).join(', ');

                    var startParts = String(list[0].startTime || '07:00').split(':');
                    var endParts = String(list[list.length - 1].endTime || '11:15').split(':');
                    var dtStart = nextDateForEduDay(d, Number(startParts[0]) || 7, Number(startParts[1]) || 0);
                    var dtEnd = nextDateForEduDay(d, Number(endParts[0]) || 11, Number(endParts[1]) || 15);
                    var sessTitle = sess === 'morning' ? 'TKB Sáng' : (sess === 'afternoon' ? 'TKB Chiều' : 'Tự học Tối');
                    var rruleDay = dayCodeMap[d] || 'MO';

                    var alarms =
                        'BEGIN:VALARM\r\nTRIGGER:-PT45M\r\nACTION:DISPLAY\r\nDESCRIPTION:Nhac ' + sessTitle + ': ' + names + '\r\nEND:VALARM\r\n' +
                        (sess === 'morning' ? 'BEGIN:VALARM\r\nTRIGGER:-PT630M\r\nACTION:DISPLAY\r\nDESCRIPTION:Soan sach vo Sang mai: ' + names + '\r\nEND:VALARM\r\n' : '');

                    events.push(
                        'BEGIN:VEVENT\r\n' +
                        'UID:edupet_tkb_' + d + '_' + sess + '@edumaster\r\n' +
                        'DTSTAMP:' + fmtLocal(new Date()) + '\r\n' +
                        'DTSTART:' + fmtLocal(dtStart) + '\r\n' +
                        'DTEND:' + fmtLocal(dtEnd) + '\r\n' +
                        'RRULE:FREQ=WEEKLY;BYDAY=' + rruleDay + '\r\n' +
                        'SUMMARY:🦉 ' + sessTitle + ': ' + names + '\r\n' +
                        'DESCRIPTION:Linh thu EduMaster nhac lich hoc moi buoi: ' + names + '\r\n' +
                        alarms +
                        'END:VEVENT'
                    );
                }
            }

            var icsContent = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//EduMaster//SchoolTimetable//VI\r\nCALSCALE:GREGORIAN\r\n' + events.join('\r\n') + '\r\nEND:VCALENDAR';
            var isIOS = /iP(ad|hone|od)/i.test(navigator.userAgent || '');
            if (isIOS) {
                window.location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(icsContent);
            } else {
                try {
                    var blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
                    var url = URL.createObjectURL(blob);
                    var a = document.createElement('a');
                    a.href = url;
                    a.download = 'TKB_EduMaster_' + (ctx.className || 'HocSinh') + '.ics';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
                } catch (e) {
                    window.location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(icsContent);
                }
            }
        },

        triggerAIAutoTimetable: function () {
            this.switchModalTab('chat');
            var ctx = this._userContext || {};
            var weakParts = [];
            var reds = ctx.redLessons || [];
            for (var i = 0; i < Math.min(3, reds.length); i++) weakParts.push(reds[i].title);
            var bySubj = ctx.mistakesBySubj || {};
            var sKeys = Object.keys(bySubj);
            for (var j = 0; j < sKeys.length; j++) {
                weakParts.push(this.getSubjectLabel(sKeys[j]) + ' (' + bySubj[sKeys[j]] + ' câu sai)');
            }
            var promptTxt = 'Hãy lập giúp mình Thời khóa biểu tự học cả tuần (từ Thứ 2 đến Chủ Nhật, khung giờ buổi tối 19:30–21:00, giữ nguyên lịch học trên trường) ưu tiên vá các điểm yếu hiện tại' +
                (weakParts.length > 0 ? (': ' + weakParts.join(', ')) : ' cho các môn chính Toán, Ngữ văn, Tiếng Anh') +
                ' và lưu giúp mình nhé!';
            this.sendPetAIMessage(promptTxt);
        },

        parseTeacherMessageToSchedule: function () {
            var ta = document.getElementById('ep3d-paste-tkb');
            if (!ta) return;
            var raw = (ta.value || '').trim();
            if (!raw) return;

            var fastSlots = this.parseSchoolTimetableFast(raw);
            if (fastSlots.length >= 2) {
                ta.value = '';
                this.saveScheduleSlots(fastSlots, false);
                var stBox = document.getElementById('ep3d-tkb-scan-status');
                if (stBox) {
                    stBox.style.display = 'block';
                    stBox.style.color = '#34d399';
                    stBox.innerText = '⚡ Đã đọc tức thì & lưu ' + fastSlots.length + ' cụm tiết vào Thời khóa biểu!';
                }
                this.renderScheduleTabBody();
                return;
            }

            ta.value = '';
            this.switchModalTab('chat');
            this.sendPetAIMessage('Hãy đọc và trích xuất đầy đủ Thời khóa biểu trên trường (Sáng/Chiều) và lịch học thêm từ nội dung sau rồi lưu vào lịch giúp mình:\n--- NỘI DUNG TKB ---\n' + raw);
        },

        saveCachedAiSchedule: function (cacheIdx) {
            var list = (this._aiProposedSchedules && this._aiProposedSchedules[cacheIdx]) ? this._aiProposedSchedules[cacheIdx] : null;
            if (!list || list.length === 0) return;
            this.saveScheduleSlots(list, false);
            var btn = document.getElementById('ep3d-save-sch-btn-' + cacheIdx);
            if (btn) {
                btn.disabled = true;
                btn.style.background = '#059669';
                btn.style.color = '#ffffff';
                btn.innerText = '✓ Đã lưu ' + list.length + ' buổi vào TKB!';
            }
        },

        renderScheduleTabBody: function () {
            var box = document.getElementById('ep3d-tab-schedule-view');
            if (!box) return;
            var ctx = this._userContext || {};
            var self = this;
            var todayDay = this.getTodayEduDay();
            var todayKey = this.getLocalDateKey(0);
            var doneMap = {};
            try { doneMap = JSON.parse(localStorage.getItem('eduPetSchedDone_' + (ctx.uid || 'guest') + '_' + todayKey) || '{}'); } catch (e) {}

            var activeBrief = this.getCurrentSessionBriefing();
            var briefBannerHtml = '';
            if (activeBrief) {
                var safeBriefCmd = esc(activeBrief.cmd).replace(/'/g, "\\'");
                briefBannerHtml =
                    '<div style="margin-bottom:10px;padding:10px;border-radius:14px;background:linear-gradient(135deg,rgba(2,132,199,0.24),rgba(30,27,75,0.9));border:1px solid #38bdf8;">' +
                        '<div style="display:flex;align-items:center;justify-content:space-between;">' +
                            '<span style="font-size:10px;font-weight:900;color:#38bdf8;text-transform:uppercase;">🔔 Điểm báo buổi học từ Thần Thú</span>' +
                            '<button type="button" onclick="EduPet3D.executeAgentCommand(\'' + safeBriefCmd + '\', true)" style="padding:3px 8px;border-radius:7px;background:#38bdf8;color:#020617;border:none;font-size:9.5px;font-weight:900;cursor:pointer;">' + esc(activeBrief.btnLabel) + '</button>' +
                        '</div>' +
                        '<p style="margin:4px 0 2px;font-size:11.5px;font-weight:900;color:#fff;">' + esc(activeBrief.icon + ' ' + activeBrief.title) + '</p>' +
                        '<p style="margin:0;font-size:10.5px;color:#e2e8f0;line-height:1.4;">' + esc(activeBrief.sub) + '</p>' +
                    '</div>';
            }

            var teacherHtml = '';
            var tScheds = ctx.teacherSchedules || [];
            var remTasks = ctx.remedialTasks || [];
            var reds = ctx.redLessons || [];

            if (tScheds.length > 0 || remTasks.length > 0 || reds.length > 0 || (ctx.dueSrs || 0) > 0) {
                teacherHtml += '<div style="margin-bottom:12px;padding:10px;border-radius:16px;background:#0f172a;border:1px solid #334155;">' +
                    '<p style="margin:0 0 8px;font-size:11px;font-weight:900;color:#fde047;text-transform:uppercase;">🔔 Nhắc việc &amp; Lịch thi từ Giáo viên</p>';

                for (var i = 0; i < tScheds.length; i++) {
                    var es = tScheds[i];
                    var safeRoom = esc(es.roomId).replace(/'/g, "\\'");
                    teacherHtml +=
                        '<div style="padding:8px 10px;border-radius:12px;background:#1e1b4b;border:1px solid #4338ca;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;">' +
                            '<div style="min-width:0;padding-right:8px;">' +
                                '<p style="margin:0;font-size:11.5px;font-weight:900;color:#fff;">🏛️ ' + esc(es.title) + '</p>' +
                                '<p style="margin:2px 0 0;font-size:10px;color:#a5b4fc;">' + esc((es.date ? (es.date + ' ') : '') + (es.startTime || '') + (es.endTime ? ('–' + es.endTime) : '')) + ' • Mã: <b>' + esc(es.roomId) + '</b></p>' +
                            '</div>' +
                            '<div style="display:flex;flex-direction:column;flex-shrink:0;">' +
                                '<button type="button" onclick="EduPet3D.executeAgentCommand(\'JOIN_ROOM:' + safeRoom + '\', true)" style="padding:4px 9px;border-radius:8px;background:#10b981;color:#020617;border:none;font-size:10px;font-weight:900;cursor:pointer;margin-bottom:4px;">▶ Vào thi</button>' +
                                '<button type="button" onclick="EduPet3D.downloadExamICS(' + i + ')" style="padding:3px 8px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:9.5px;font-weight:800;cursor:pointer;">📲 Lưu lịch</button>' +
                            '</div>' +
                        '</div>';
                }

                for (var r = 0; r < remTasks.length; r++) {
                    var rt = remTasks[r];
                    var rCmd = rt.roomId ? ('JOIN_ROOM:' + rt.roomId) : (rt.lessonId ? ('OPEN_LESSON:' + rt.lessonId) : 'NAV:roadmap.html');
                    teacherHtml +=
                        '<div style="padding:8px 10px;border-radius:12px;background:#1e293b;border:1px solid #475569;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;">' +
                            '<div style="min-width:0;padding-right:8px;">' +
                                '<p style="margin:0;font-size:11px;font-weight:800;color:#fda4af;">📋 Bài giao: ' + esc(rt.title) + '</p>' +
                                '<p style="margin:2px 0 0;font-size:9.5px;color:#94a3b8;">' + (rt.deadline ? ('Hạn nộp: ' + esc(rt.deadline)) : 'Giáo viên giao phụ đạo') + '</p>' +
                            '</div>' +
                            '<button type="button" onclick="EduPet3D.executeAgentCommand(\'' + esc(rCmd).replace(/'/g, "\\'") + '\', true)" style="padding:5px 9px;border-radius:8px;background:#f43f5e;color:#fff;border:none;font-size:10px;font-weight:900;cursor:pointer;flex-shrink:0;">Làm ngay</button>' +
                        '</div>';
                }

                if (reds.length > 0 || (ctx.dueSrs || 0) > 0) {
                    var weakCmd = reds.length > 0 ? ('OPEN_LESSON:' + reds[0].lessonId) : 'OPEN_SRS';
                    teacherHtml +=
                        '<div style="padding:8px 10px;border-radius:12px;background:#1e293b;border:1px solid #475569;display:flex;align-items:center;justify-content:space-between;">' +
                            '<div style="min-width:0;padding-right:8px;">' +
                                '<p style="margin:0;font-size:11px;font-weight:800;color:#fbbf24;">⚡ Lỗ hổng cần vá: ' + reds.length + ' bài Đỏ • ' + (ctx.dueSrs || 0) + ' câu SRS</p>' +
                                '<p style="margin:2px 0 0;font-size:9.5px;color:#94a3b8;">Hoàn thành để chuyển Đèn Xanh &amp; nhận Vàng</p>' +
                            '</div>' +
                            '<button type="button" onclick="EduPet3D.executeAgentCommand(\'' + esc(weakCmd).replace(/'/g, "\\'") + '\', true)" style="padding:5px 9px;border-radius:8px;background:#f59e0b;color:#0f172a;border:none;font-size:10px;font-weight:900;cursor:pointer;flex-shrink:0;">Ôn ngay</button>' +
                        '</div>';
                }
                teacherHtml += '</div>';
            }

            var allSlots = ctx.petSchedule || [];
            var schoolSlotsCount = 0;
            for (var sc = 0; sc < allSlots.length; sc++) { if (allSlots[sc].kind === 'school') schoolSlotsCount++; }
            var notifOn = this.isBrowserNotifEnabled();

            var reminderBarHtml =
                '<div style="display:flex;flex-wrap:wrap;margin-bottom:8px;">' +
                    '<button type="button" onclick="EduPet3D.downloadWeeklySchoolICS()" style="flex:1;min-width:145px;padding:6px 8px;border-radius:9px;background:#0284c7;color:#fff;border:none;font-size:10px;font-weight:900;cursor:pointer;margin-right:5px;margin-bottom:4px;">📅 Cài chuông Lịch ĐT (.ics)</button>' +
                    '<button type="button" onclick="EduPet3D.requestBrowserNotifPermission()" style="flex:1;min-width:135px;padding:6px 8px;border-radius:9px;background:' + (notifOn ? 'rgba(16,185,129,0.2)' : '#1e293b') + ';color:' + (notifOn ? '#34d399' : '#cbd5e1') + ';border:1px solid ' + (notifOn ? '#10b981' : '#334155') + ';font-size:10px;font-weight:800;cursor:pointer;margin-bottom:4px;">' + (notifOn ? '🔔 Đã bật TB mỗi buổi' : '🔕 Bật TB trình duyệt') + '</button>' +
                '</div>';

            var classSyncBanner = '';
            if (this._classTimetableMeta && this._classTimetableMeta.slots && this._classTimetableMeta.slots.length > 0) {
                classSyncBanner =
                    '<div style="margin-bottom:8px;padding:7px 10px;border-radius:11px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.45);display:flex;align-items:center;justify-content:space-between;">' +
                        '<div style="min-width:0;padding-right:6px;">' +
                            '<p style="margin:0;font-size:10.5px;font-weight:900;color:#34d399;">🏫 Đã có TKB trường lớp ' + esc(this._classTimetableMeta.className) + ' (' + this._classTimetableMeta.slots.length + ' cụm tiết)</p>' +
                            '<p style="margin:1px 0 0;font-size:9.5px;color:#94a3b8;">Cập nhật bởi: ' + esc(this._classTimetableMeta.updatedBy) + '</p>' +
                        '</div>' +
                        '<button type="button" onclick="EduPet3D.importSharedClassTimetable()" style="padding:5px 9px;border-radius:8px;background:#10b981;color:#020617;border:none;font-size:10px;font-weight:900;cursor:pointer;flex-shrink:0;">📥 Lấy TKB lớp</button>' +
                    '</div>';
            }

            var dayPills = [
                { id: 'today', lbl: 'Hôm nay (' + this.getDayLabel(todayDay).replace('Thứ ', 'T').replace('Chủ Nhật', 'CN') + ')' },
                { id: 'all', lbl: 'Cả tuần' },
                { id: '2', lbl: 'T2' }, { id: '3', lbl: 'T3' }, { id: '4', lbl: 'T4' },
                { id: '5', lbl: 'T5' }, { id: '6', lbl: 'T6' }, { id: '7', lbl: 'T7' }, { id: '8', lbl: 'CN' }
            ];
            var filterBar = '<div style="display:flex;overflow-x:auto;margin-bottom:8px;padding-bottom:2px;">' +
                dayPills.map(function (p) {
                    var isOn = (String(self._scheduleDayFilter) === p.id);
                    return '<button type="button" onclick="EduPet3D._scheduleDayFilter=\'' + p.id + '\';EduPet3D.renderScheduleTabBody();" style="white-space:nowrap;padding:4px 9px;border-radius:8px;border:none;font-size:10px;font-weight:800;cursor:pointer;margin-right:5px;flex-shrink:0;' + (isOn ? 'background:#38bdf8;color:#020617;' : 'background:#1e293b;color:#cbd5e1;') + '">' + p.lbl + '</button>';
                }).join('') +
            '</div>';

            var filteredSlots = allSlots.filter(function (s) {
                if (self._scheduleDayFilter === 'all') return true;
                if (self._scheduleDayFilter === 'today') return Number(s.dayOfWeek) === todayDay;
                return Number(s.dayOfWeek) === Number(self._scheduleDayFilter);
            });

            var renderOneSlotRow = function (sl) {
                var isDone = (Number(sl.dayOfWeek) === todayDay && doneMap[sl.id]);
                var safeId = esc(sl.id).replace(/'/g, "\\'");
                var subCode = sl.subjectCode || self.resolveSubjectCode(sl.subject);
                var canSnote = self.isSnoteSupportedSubject(subCode);
                var sessMeta = self.getSessionMeta(sl.session);
                var kindBadge = sl.kind === 'school'
                    ? '<span style="padding:1px 5px;border-radius:5px;background:rgba(56,189,248,0.16);color:#38bdf8;font-size:9px;font-weight:900;margin-right:4px;">🏫 Trường</span>'
                    : '<span style="padding:1px 5px;border-radius:5px;background:rgba(168,85,247,0.16);color:#c084fc;font-size:9px;font-weight:900;margin-right:4px;">🏠 Tự học</span>';

                return '<div style="padding:8px 10px;border-radius:12px;background:#0f172a;border:1px solid ' + (isDone ? '#10b981' : '#1e293b') + ';margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;">' +
                    '<div style="min-width:0;padding-right:8px;">' +
                        '<div style="display:flex;align-items:center;flex-wrap:wrap;">' +
                            (self._scheduleDayFilter === 'all'
                                ? '<span style="padding:2px 6px;border-radius:6px;background:#1e293b;color:' + sessMeta.color + ';font-size:9.5px;font-weight:900;margin-right:5px;">' + esc(self.getDayLabel(sl.dayOfWeek)) + ' • ' + sessMeta.shortLbl + '</span>'
                                : '') +
                            kindBadge +
                            '<span style="padding:1px 6px;border-radius:6px;background:#1e293b;color:#cbd5e1;font-size:9.5px;font-weight:800;margin-right:5px;">' + esc(sl.startTime + '–' + sl.endTime) + '</span>' +
                            '<span style="font-size:11.5px;font-weight:900;color:' + (isDone ? '#6ee7b7' : '#fff') + ';text-decoration:' + (isDone ? 'line-through' : 'none') + ';">' + esc(self.getSubjectLabel(sl.subject)) + '</span>' +
                        '</div>' +
                        (sl.note ? '<p style="margin:3px 0 0;font-size:10px;color:#94a3b8;">' + esc(sl.note) + '</p>' : '') +
                    '</div>' +
                    '<div style="display:flex;align-items:center;flex-shrink:0;">' +
                        (Number(sl.dayOfWeek) === todayDay
                            ? '<button type="button" onclick="EduPet3D.markSlotDoneToday(\'' + safeId + '\')" style="padding:4px 7px;border-radius:7px;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-right:4px;' + (isDone ? 'background:#059669;color:#fff;' : 'background:#1e293b;color:#34d399;') + '">' + (isDone ? '✓ Xong' : '✓') + '</button>'
                            : '') +
                        (canSnote
                            ? '<button type="button" onclick="EduPet3D.executeAgentCommand(\'OPEN_SUBJECT:' + subCode + '\', true)" style="padding:4px 7px;border-radius:7px;background:#4f46e5;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-right:4px;">Ôn</button>'
                            : '') +
                        '<button type="button" onclick="EduPet3D.deleteScheduleSlot(\'' + safeId + '\')" style="padding:4px 6px;border-radius:7px;background:#1e293b;color:#94a3b8;border:none;font-size:9.5px;font-weight:900;cursor:pointer;">✕</button>' +
                    '</div>' +
                '</div>';
            };

            var slotsHtml = '';
            if (filteredSlots.length === 0) {
                slotsHtml = '<div style="padding:14px;border-radius:14px;background:#0f172a;border:1px dashed #334155;text-align:center;font-size:11px;color:#94a3b8;margin-bottom:10px;">Chưa có lịch học cho mục này. Bấm <b>📷 Quét Ảnh / Excel TKB</b> hoặc dán văn bản TKB bên dưới nhé!</div>';
            } else if (this._scheduleDayFilter !== 'all') {
                var sessOrder = ['morning', 'afternoon', 'evening'];
                slotsHtml = '<div style="margin-bottom:10px;">';
                for (var g = 0; g < sessOrder.length; g++) {
                    var sk = sessOrder[g];
                    var groupItems = filteredSlots.filter(function (it) { return it.session === sk; });
                    if (groupItems.length === 0) continue;
                    var sm = this.getSessionMeta(sk);
                    slotsHtml +=
                        '<div style="margin:6px 0 4px;display:flex;align-items:center;">' +
                            '<span style="padding:2px 8px;border-radius:999px;background:' + sm.bg + ';color:' + sm.color + ';font-size:10px;font-weight:900;">' + sm.shortLbl + ' (' + groupItems.length + ' môn)</span>' +
                        '</div>' +
                        groupItems.map(renderOneSlotRow).join('');
                }
                slotsHtml += '</div>';
            } else {
                slotsHtml = '<div style="margin-bottom:10px;">' + filteredSlots.map(renderOneSlotRow).join('') + '</div>';
            }

            var subjOpts = Object.keys(this.SUBJECT_META).map(function (k) {
                return '<option value="' + k + '">' + esc(self.SUBJECT_META[k].name) + '</option>';
            }).join('');

            var classActionsHtml = '';
            if (ctx.className && schoolSlotsCount > 0) {
                classActionsHtml =
                    '<div style="display:flex;margin-bottom:8px;">' +
                        '<button type="button" onclick="EduPet3D.shareSchoolTimetableToClass()" style="flex:1;padding:6px 8px;border-radius:9px;background:rgba(56,189,248,0.14);color:#38bdf8;border:1px solid rgba(56,189,248,0.4);font-size:10px;font-weight:900;cursor:pointer;margin-right:5px;">🏫 Chia sẻ TKB cho lớp ' + esc(ctx.className) + '</button>' +
                        '<button type="button" onclick="EduPet3D.clearSchoolScheduleSlots()" style="padding:6px 8px;border-radius:9px;background:#1e293b;color:#fda4af;border:1px solid #334155;font-size:10px;font-weight:800;cursor:pointer;">🗑️ Xóa TKB trường</button>' +
                    '</div>';
            }

            var toolsHtml =
                '<div style="padding:10px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;margin-bottom:10px;">' +
                    '<p style="margin:0 0 8px;font-size:11px;font-weight:900;color:#38bdf8;text-transform:uppercase;">🏫 Import TKB Trường &amp; Xếp Lịch Thông Minh</p>' +
                    '<div style="display:flex;flex-wrap:wrap;margin-bottom:8px;">' +
                        '<label style="flex:1;min-width:155px;padding:8px 9px;border-radius:10px;background:linear-gradient(135deg,#059669,#0284c7);color:#fff;font-size:10.5px;font-weight:900;cursor:pointer;text-align:center;margin-right:5px;margin-bottom:4px;">📷 Quét Ảnh / Excel TKB<input type="file" accept="image/*,.xlsx,.xls,.csv,.tsv,.txt" style="display:none;" onchange="EduPet3D.handleDirectSchoolTkbImage(this)"></label>' +
                        '<button type="button" onclick="EduPet3D.triggerAIAutoTimetable()" style="flex:1;min-width:145px;padding:8px 9px;border-radius:10px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;border:none;font-size:10.5px;font-weight:900;cursor:pointer;margin-bottom:4px;">✨ AI Xếp lịch tự ôn tối</button>' +
                    '</div>' +
                    '<div id="ep3d-tkb-scan-status" style="display:none;margin-bottom:8px;padding:6px 9px;border-radius:9px;background:#1e293b;font-size:10.5px;font-weight:800;"></div>' +
                    classActionsHtml +
                    '<div style="margin-bottom:8px;">' +
                        '<textarea id="ep3d-paste-tkb" rows="2" placeholder="Dán TKB trường hoặc bảng Excel (VD: Sáng T2: Chào cờ, Toán, Toán, Văn, Anh; Chiều T4: Lý, Hóa)..." style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:11px;outline:none;resize:vertical;"></textarea>' +
                        '<button type="button" onclick="EduPet3D.parseTeacherMessageToSchedule()" style="margin-top:4px;width:100%;padding:6px 10px;border-radius:9px;background:#1e293b;color:#fde047;border:1px solid rgba(250,204,21,0.4);font-size:10.5px;font-weight:800;cursor:pointer;">📥 Đọc &amp; Lưu TKB từ văn bản trên</button>' +
                    '</div>' +
                    '<div style="border-top:1px solid #1e293b;padding-top:8px;">' +
                        '<p style="margin:0 0 6px;font-size:10px;font-weight:800;color:#94a3b8;">➕ Thêm nhanh 1 môn / buổi học:</p>' +
                        '<div style="display:flex;flex-wrap:wrap;margin-bottom:6px;">' +
                            '<select id="ep3d-sch-day" style="padding:5px 6px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:11px;margin-right:4px;margin-bottom:4px;">' +
                                '<option value="2">Thứ 2</option><option value="3">Thứ 3</option><option value="4">Thứ 4</option><option value="5">Thứ 5</option><option value="6">Thứ 6</option><option value="7">Thứ 7</option><option value="8">Chủ Nhật</option>' +
                            '</select>' +
                            '<select id="ep3d-sch-session" onchange="EduPet3D.applyManualSessionPreset(this.value)" style="padding:5px 6px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#38bdf8;font-size:11px;font-weight:800;margin-right:4px;margin-bottom:4px;">' +
                                '<option value="morning">☀️ Sáng (Trường)</option><option value="afternoon">🌤️ Chiều (Trường)</option><option value="evening" selected>🌙 Tối (Tự học)</option>' +
                            '</select>' +
                            '<select id="ep3d-sch-subj" style="flex:1;min-width:105px;padding:5px 6px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:11px;margin-bottom:4px;">' + subjOpts + '</select>' +
                        '</div>' +
                        '<div style="display:flex;align-items:center;">' +
                            '<input type="time" id="ep3d-sch-start" value="19:30" style="padding:4px 6px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:11px;margin-right:4px;">' +
                            '<span style="color:#64748b;font-size:11px;margin-right:4px;">–</span>' +
                            '<input type="time" id="ep3d-sch-end" value="20:30" style="padding:4px 6px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:11px;margin-right:5px;">' +
                            '<input type="text" id="ep3d-sch-note" placeholder="Tiết / Ghi chú..." style="flex:1;min-width:0;padding:5px 8px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:11px;margin-right:5px;">' +
                            '<button type="button" onclick="EduPet3D.addManualScheduleSlot()" style="padding:5px 10px;border-radius:8px;background:#10b981;color:#020617;border:none;font-size:11px;font-weight:900;cursor:pointer;flex-shrink:0;">+ Thêm</button>' +
                        '</div>' +
                    '</div>' +
                '</div>';

            box.innerHTML = briefBannerHtml + teacherHtml +
                '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">' +
                    '<p style="margin:0;font-size:11px;font-weight:900;color:#fff;text-transform:uppercase;">📅 Thời Khóa Biểu Của Bạn (' + allSlots.length + ' buổi)</p>' +
                    (schoolSlotsCount > 0 ? '<span style="font-size:9.5px;font-weight:800;color:#38bdf8;">🏫 ' + schoolSlotsCount + ' tiết trường</span>' : '') +
                '</div>' +
                reminderBarHtml + classSyncBanner + filterBar + slotsHtml + toolsHtml;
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
                    setTimeout(function () { window.location.href = arg; }, 750);
                }
                return { actionUrl: arg, actionLabel: (navLabels[arg] || ('🚀 Đi tới ' + arg)) + ' →' };
            }

            if (act === 'OPEN_SRS') {
                try { localStorage.setItem('eduMaster_autoStartMistakes', '1'); } catch (e) {}
                if (autoRun) {
                    setTimeout(function () { window.location.href = 'exam.html'; }, 750);
                }
                return { actionUrl: 'exam.html', actionLabel: '⚡ Mở ngay Sổ tay SRS →' };
            }

            if (act === 'OPEN_SUBJECT' && arg) {
                var sCode = this.resolveSubjectCode(arg);
                var sMeta = this.SUBJECT_META[sCode];
                try { localStorage.setItem('snote_last_subject', sCode); } catch (e) {}
                if (autoRun) {
                    setTimeout(function () { window.location.href = 'snote.html'; }, 750);
                }
                return { actionUrl: 'snote.html', actionLabel: '📚 Học ' + (sMeta ? sMeta.name : sCode) + ' trên S-Note →' };
            }

            if (act === 'OPEN_LESSON' && arg) {
                try { localStorage.setItem('snote_jump_lesson', arg); } catch (e) {}
                if (autoRun) {
                    setTimeout(function () { window.location.href = 'snote.html'; }, 750);
                }
                return { actionUrl: 'snote.html', actionLabel: '📖 Mở thẳng bài học này →' };
            }

            if (act === 'JOIN_ROOM' && arg) {
                var targetUrl = 'arena.html?room=' + encodeURIComponent(arg);
                if (autoRun) {
                    setTimeout(function () { window.location.href = targetUrl; }, 750);
                }
                return { actionUrl: targetUrl, actionLabel: '🏛️ Vào phòng thi ' + arg + ' →' };
            }

            if (act === 'OPEN_TIMETABLE') {
                var targetDayFilter = '';
                if (arg === 'tomorrow') targetDayFilter = String(this.getTomorrowEduDay());
                else if (arg === 'today' || arg === 'all' || /^[2-8]$/.test(arg)) targetDayFilter = arg;

                if (autoRun) {
                    if (targetDayFilter) this._scheduleDayFilter = targetDayFilter;
                    this.openPetAIChat('schedule');
                }
                var jsFilter = targetDayFilter ? ("EduPet3D._scheduleDayFilter='" + targetDayFilter + "';") : '';
                return { actionJs: jsFilter + "EduPet3D.openPetAIChat('schedule');", actionLabel: '📅 Mở Thời khóa biểu & Nhắc việc' };
            }

            if (act === 'MALL_TAB' && arg) {
                if (curPage === 'mall' && root.MallApp && typeof root.MallApp.switchTab === 'function') {
                    if (autoRun) {
                        setTimeout(function () {
                            root.MallApp.switchTab(arg);
                            var m = document.getElementById('ep3d-ai-chat-modal');
                            if (m) m.style.display = 'none';
                        }, 650);
                    }
                    return { actionJs: "MallApp.switchTab('" + esc(arg) + "');document.getElementById('ep3d-ai-chat-modal').style.display='none';", actionLabel: '✨ Mở ngay mục này →' };
                } else {
                    if (autoRun) {
                        setTimeout(function () { window.location.href = 'mall.html'; }, 750);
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

        getChatStorageKey: function () {
            var uid = (this._userContext && this._userContext.uid) ? this._userContext.uid : 'guest';
            return 'eduPetChatHist_' + uid;
        },

        loadChatHistory: function () {
            if (this._chatHistory.length > 0) return;
            try {
                var saved = JSON.parse(localStorage.getItem(this.getChatStorageKey()) || '[]');
                if (Array.isArray(saved) && saved.length > 0) {
                    this._chatHistory = saved.slice(-24);
                }
            } catch (e) {}
        },

        saveChatHistory: function () {
            var clean = [];
            for (var i = 0; i < this._chatHistory.length; i++) {
                var m = this._chatHistory[i];
                if (!m || !m.text || m.isError || m.isStreaming || m.text.indexOf('⏳') === 0) continue;
                var cp = this.extendObj({}, m);
                if (cp.imgDataUrl) delete cp.imgDataUrl;
                clean.push(cp);
            }
            if (clean.length > 24) clean = clean.slice(clean.length - 24);
            try { localStorage.setItem(this.getChatStorageKey(), JSON.stringify(clean)); } catch (e) {}
        },

        clearChatHistory: function () {
            this._chatHistory = [];
            try { localStorage.removeItem(this.getChatStorageKey()); } catch (e) {}
            this.openPetAIChat('chat');
        },

        copyPetMsg: function (idx, btnEl) {
            var m = this._chatHistory[idx];
            if (!m || !m.text) return;
            var txt = String(m.text);
            var done = function () {
                if (!btnEl) return;
                var old = btnEl.innerText;
                btnEl.innerText = '✓ Đã chép';
                setTimeout(function () { if (btnEl) btnEl.innerText = old; }, 1400);
            };
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                navigator.clipboard.writeText(txt).then(done).catch(function () {});
                return;
            }
            try {
                var ta = document.createElement('textarea');
                ta.value = txt;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                done();
            } catch (e) {}
        },

        retryPetAIMessage: function (idx) {
            var m = this._chatHistory[idx];
            if (!m || !m.retryPrompt) return;
            try { if (root.localStorage) root.localStorage.removeItem('edumaster_dead_ai_nodes_v4'); } catch (e1) {}
            try { if (root.sessionStorage) root.sessionStorage.removeItem('edumaster_dead_ai_nodes_v4'); } catch (e2) {}
            var promptTxt = m.retryPrompt;
            this._chatHistory.splice(idx, 1);
            this.sendPetAIMessage(promptTxt, false);
        },

        formatChatMarkdownES5: function (rawText) {
            var s = String(rawText || '').replace(/\r\n/g, '\n');
            var tokens = [];
            var put = function (html) {
                var key = '@@EPTOK_' + tokens.length + '@@';
                tokens.push(html);
                return key;
            };
            s = s.replace(/```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```/g, function (_, lang, code) {
                var lbl = lang ? ('<div style="font-size:9px;color:#94a3b8;text-transform:uppercase;margin-bottom:3px;font-weight:800;">' + esc(lang) + '</div>') : '';
                return put('<pre style="margin:6px 0;padding:8px 10px;border-radius:10px;background:#020617;border:1px solid #334155;overflow-x:auto;font-family:monospace;font-size:11px;line-height:1.45;color:#e2e8f0;white-space:pre;">' + lbl + '<code>' + esc(String(code || '').replace(/\n$/, '')) + '</code></pre>');
            });
            s = s.replace(/`([^`\n]+)`/g, function (_, code) {
                return put('<code style="padding:1px 5px;border-radius:5px;background:#0f172a;border:1px solid #334155;color:#38bdf8;font-family:monospace;font-size:11px;">' + esc(code) + '</code>');
            });
            s = s.replace(/\$\$([\s\S]+?)\$\$/g, function (m) {
                return put('<span class="ep3d-math">' + esc(m) + '</span>');
            });
            s = s.replace(/\$([^\$\n]{1,140})\$/g, function (m) {
                return put('<span class="ep3d-math">' + esc(m) + '</span>');
            });
            s = esc(s);
            s = s.replace(/^#{1,3}\s+(.+)$/gm, '<div style="font-weight:900;color:#fde047;margin:6px 0 3px;">$1</div>');
            s = s.replace(/\*\*([^\*\n]+)\*\*/g, '<b>$1</b>');
            s = s.replace(/\*([^\*\n]+)\*/g, '<i>$1</i>');
            s = s.replace(/^\s*[-*]\s+(.+)$/gm, '<div style="padding-left:10px;margin:2px 0;">• $1</div>');
            s = s.replace(/\n/g, '<br>');
            s = s.replace(/(<\/div>|<\/pre>)<br>/g, '$1');
            s = s.replace(/<br>(<div|<pre)/g, '$1');
            for (var i = 0; i < tokens.length; i++) {
                var val = tokens[i];
                s = s.replace('@@EPTOK_' + i + '@@', function () { return val; });
            }
            return s;
        },

        renderPetAIChatLog: function () {
            var log = document.getElementById('ep3d-ai-log');
            if (!log) return;
            var self = this;
            log.innerHTML = this._chatHistory.map(function (m, idx) {
                var isMe = m.role === 'user';
                var isStreaming = Boolean(!isMe && m.isStreaming && m.streamId);
                var isPending = (!isMe && (m.isStreaming || String(m.text || '').indexOf('⏳') === 0));
                var thumbHtml = (!isMe || !m.imgDataUrl) ? '' : '<img src="' + m.imgDataUrl + '" style="display:block;max-width:100%;max-height:130px;border-radius:10px;margin-bottom:6px;">';
                var schedCardHtml = '';
                if (!isMe && Array.isArray(m.scheduleSlots) && m.scheduleSlots.length > 0) {
                    var rows = m.scheduleSlots.map(function (sl) {
                        return '<div style="font-size:10.5px;padding:3px 0;border-bottom:1px dashed #334155;color:#e2e8f0;"><b>' + esc(self.getDayLabel(sl.dayOfWeek)) + '</b> (' + esc(sl.startTime + '–' + sl.endTime) + '): <span style="color:#38bdf8;font-weight:800;">' + esc(sl.subject) + '</span>' + (sl.note ? (' • ' + esc(sl.note)) : '') + '</div>';
                    }).join('');
                    var saveBtnHtml = m.scheduleAutoSaved
                        ? '<div style="margin-top:6px;font-size:10.5px;font-weight:900;color:#34d399;">✓ Đã tự động lưu ' + m.scheduleSlots.length + ' buổi vào Thời khóa biểu!</div>'
                        : '<button type="button" id="ep3d-save-sch-btn-' + m.scheduleCacheIdx + '" onclick="EduPet3D.saveCachedAiSchedule(' + m.scheduleCacheIdx + ')" style="margin-top:6px;width:100%;padding:6px 10px;border-radius:8px;background:#10b981;color:#020617;border:none;font-size:10.5px;font-weight:900;cursor:pointer;">✅ Lưu ' + m.scheduleSlots.length + ' buổi vào Thời khóa biểu</button>';
                    schedCardHtml = '<div style="margin-top:7px;padding:8px;border-radius:10px;background:#0f172a;border:1px solid #38bdf8;">' + rows + saveBtnHtml + '</div>';
                }

                var actionBtn = '';
                if (!isMe && m.actionLabel) {
                    if (m.actionJs) {
                        actionBtn = '<div style="margin-top:6px;"><button type="button" onclick="' + m.actionJs + '" style="display:inline-block;padding:5px 11px;border-radius:8px;background:#f59e0b;color:#0f172a;border:none;font-size:10.5px;font-weight:900;cursor:pointer;">' + esc(m.actionLabel) + '</button></div>';
                    } else if (m.actionUrl) {
                        actionBtn = '<div style="margin-top:6px;"><a href="' + esc(m.actionUrl) + '" style="display:inline-block;padding:5px 11px;border-radius:8px;background:#f59e0b;color:#0f172a;font-size:10.5px;font-weight:900;text-decoration:none;">' + esc(m.actionLabel) + '</a></div>';
                    }
                }

                var truncBtn = (!isMe && !isPending && m.truncated)
                    ? '<button type="button" onclick="EduPet3D.sendPetAIMessage(\'Hãy viết tiếp phần bị cắt ngay sau đoạn trên, không lặp lại ý cũ.\', false)" style="background:#0284c7;border:none;color:#fff;border-radius:6px;font-size:9.5px;font-weight:900;cursor:pointer;padding:2px 8px;margin-right:6px;">↪️ Viết tiếp</button>'
                    : '';

                var toolsRow = '';
                if (!isMe && !isPending) {
                    var metaSpan = m.aiMeta ? ('<span style="margin-left:auto;font-size:8.5px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px;">' + esc(m.aiMeta) + '</span>') : '';
                    toolsRow = '<div style="display:flex;align-items:center;flex-wrap:wrap;margin-top:5px;padding-top:4px;border-top:1px solid rgba(148,163,184,0.16);">' +
                        truncBtn +
                        '<button type="button" onclick="EduPet3D.copyPetMsg(' + idx + ', this)" style="background:none;border:none;color:#94a3b8;font-size:9.5px;font-weight:700;cursor:pointer;padding:2px 6px 2px 0;margin-right:6px;">📋 Chép</button>' +
                        (root.speechSynthesis && typeof self.speakPetText === 'function' ? '<button type="button" onclick="EduPet3D.speakPetText(EduPet3D._chatHistory[' + idx + '].text)" style="background:none;border:none;color:#94a3b8;font-size:9.5px;font-weight:700;cursor:pointer;padding:2px 6px 2px 0;margin-right:6px;">🔊 Nghe</button>' : '') +
                        (m.isError && m.retryPrompt ? '<button type="button" onclick="EduPet3D.retryPetAIMessage(' + idx + ')" style="background:#be123c;border:none;color:#fff;border-radius:6px;font-size:9.5px;font-weight:900;cursor:pointer;padding:2px 8px;">🔄 Thử lại</button>' : '') +
                        metaSpan +
                    '</div>';
                }

                var bodyHtml = '';
                if (isMe) {
                    bodyHtml = esc(m.text).replace(/\n/g, '<br>');
                } else if (isStreaming) {
                    var initHtml = m.hasStreamText
                        ? (self.formatChatMarkdownES5(String(m.text || '').replace(/\[SCHEDULE_JSON\][\s\S]*$/i, '\n\n⏳ *Đang tạo bảng Thời khóa biểu...*').replace(/\[CMD:[^\]]*$/i, '').replace(/\[CMD:[^\]]+\]/gi, '').trim()) + '<span class="ep3d-stream-cursor"></span>')
                        : ('<span style="color:#94a3b8;">' + esc(m.statusText || m.text || '⏳ Đang suy nghĩ...') + '</span><span class="ep3d-stream-cursor"></span>');
                    bodyHtml = '<span id="' + m.streamId + '">' + initHtml + '</span>';
                } else {
                    bodyHtml = self.formatChatMarkdownES5(m.text);
                }

                var bubbleStyle = isMe
                    ? 'background:#4f46e5;color:#fff;'
                    : (m.isError ? 'background:rgba(136,19,55,0.45);color:#fecdd3;border:1px solid #f43f5e;' : 'background:#1e293b;color:#e2e8f0;border:1px solid #334155;');

                return '<div style="display:flex;justify-content:' + (isMe ? 'flex-end' : 'flex-start') + ';margin-bottom:8px;">' +
                    '<div style="max-width:90%;padding:8px 11px;border-radius:14px;font-size:12px;line-height:1.5;word-wrap:break-word;' + bubbleStyle + '">' +
                        thumbHtml + bodyHtml + schedCardHtml + actionBtn + toolsRow +
                    '</div>' +
                '</div>';
            }).join('');
            log.scrollTop = log.scrollHeight;
            setTimeout(function () {
                if (root.MathJax && typeof root.MathJax.typesetPromise === 'function') {
                    root.MathJax.typesetPromise([log]).catch(function () {});
                } else if (typeof root.renderMathInElement === 'function') {
                    try {
                        root.renderMathInElement(log, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
                    } catch (e) {}
                }
            }, 60);
        },

        submitPetAIForm: function () {
            var inp = document.getElementById('ep3d-ai-input');
            if (!inp) return;
            var txt = (inp.value || '').trim();
            if (!txt && !this._pendingPetImage) return;
            inp.value = '';
            this.sendPetAIMessage(txt || '📷 Hãy đọc ảnh này (nếu là Thời khóa biểu hãy trích xuất lịch giúp mình, nếu là bài tập hãy hướng dẫn giải nhé!)');
        },

        /* Bo nao Agent 0ms: Hieu lenh dieu huong, nhac viec, mo dung mon/bai & tu thuc thi */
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

            // 1. Hoi danh tinh nguoi dung (tra loi 0ms tu ho so)
            if (low.indexOf('tôi là ai') !== -1 || low.indexOf('toi la ai') !== -1 || low.indexOf('mình là ai') !== -1 || low.indexOf('minh la ai') !== -1 || low.indexOf('tôi tên gì') !== -1 || low.indexOf('hồ sơ của tôi') !== -1 || low.indexOf('biết tên tôi') !== -1) {
                var uName = ctx.name || 'Chủ nhân';
                var uCls = ctx.className ? (' lớp ' + ctx.className) : '';
                var uGrd = ctx.grade ? (' (Khối ' + ctx.grade + ')') : '';
                return {
                    text: 'Chủ nhân là **' + uName + '**' + uCls + uGrd + ', hiện đang có **' + (ctx.coins || 0) + ' 💰**, **' + (ctx.totalCorrect || 0) + ' câu đúng** và **' + (ctx.dueSrs || 0) + ' câu SRS** cần ôn. Hôm nay chủ nhân muốn hỏi bài hay nhờ việc gì cứ bảo mình nhé!'
                };
            }

            // 2. Hoi cong viec / nhac viec hom nay
            if (low.indexOf('việc gì') !== -1 || low.indexOf('viec gi') !== -1 || low.indexOf('nhắc việc') !== -1 || low.indexOf('nhac viec') !== -1 || low.indexOf('cần làm') !== -1 || low.indexOf('can lam') !== -1 || low.indexOf('công việc') !== -1 || low.indexOf('cong viec') !== -1 || low.indexOf('nhiệm vụ') !== -1 || low.indexOf('hôm nay làm gì') !== -1 || low.indexOf('hôm nay có gì') !== -1) {
                var tasks = this.getPriorityTasks();
                if (tasks.length === 0) {
                    return { text: 'Tuyệt vời! Hôm nay chủ nhân không có ca thi gấp hay bài giao tồn đọng nào. Có thể hỏi mình bất cứ kiến thức nào hoặc sang S-Note ôn bài mới nhé! ✨', cmd: 'OPEN_TIMETABLE:today', autoRun: false };
                }
                var lines = tasks.slice(0, 4).map(function (t, idx) {
                    return (idx + 1) + '. ' + t.icon + ' **' + t.title + '** (' + t.sub + ')';
                }).join('\n');
                return {
                    text: 'Chủ nhân đang có **' + tasks.length + ' việc ưu tiên** sau:\n' + lines,
                    cmd: tasks[0].cmd,
                    autoRun: false
                };
            }

            // 3. Xem thoi khoa bieu (bat ca bien the giong noi "thoi co bieu")
            if ((low.indexOf('thời khóa biểu') !== -1 || low.indexOf('thoi khoa bieu') !== -1 || low.indexOf('thời khoá biểu') !== -1 || low.indexOf('thời có biểu') !== -1 || low.indexOf('thoi co bieu') !== -1 || low.indexOf('xem lịch') !== -1 || low.indexOf('lịch học') !== -1 || low.indexOf('lịch thi') !== -1 || low.indexOf('tkb') !== -1) &&
                low.indexOf('lập') === -1 && low.indexOf('tạo') === -1 && low.indexOf('đọc') === -1 && low.indexOf('trích') === -1 && low.indexOf('sách') === -1 && low.length < 48) {
                var dayArg = 'today';
                var dayDesc = 'hôm nay';
                var thuMatch = low.match(/(?:thứ|thu)\s*([2-7])/i);
                if (low.indexOf('ngày mai') !== -1 || low.indexOf('ngay mai') !== -1 || /\bmai\b/i.test(low)) {
                    dayArg = 'tomorrow';
                    dayDesc = 'ngày mai (' + this.getDayLabel(this.getTomorrowEduDay()) + ')';
                } else if (low.indexOf('cả tuần') !== -1 || low.indexOf('ca tuan') !== -1 || low.indexOf('tuần này') !== -1) {
                    dayArg = 'all';
                    dayDesc = 'cả tuần';
                } else if (low.indexOf('chủ nhật') !== -1 || low.indexOf('chu nhat') !== -1) {
                    dayArg = '8';
                    dayDesc = 'Chủ Nhật';
                } else if (thuMatch && thuMatch[1]) {
                    dayArg = thuMatch[1];
                    dayDesc = 'Thứ ' + thuMatch[1];
                }
                return {
                    text: 'Mình mở ngay Thời khóa biểu **' + dayDesc + '** cho chủ nhân xem nhé!',
                    cmd: 'OPEN_TIMETABLE:' + dayArg,
                    autoRun: true
                };
            }

            // 4. Neu la cau hoi kien thuc / tro chuyen mo -> nhuong 100% cho AI, khong tu y chuyen trang
            var isGeneralQ = /(là gì|la gi|như thế nào|nhu the nao|tại sao|tai sao|vì sao|vi sao|giải thích|giai thich|dịch |dich |viết |viet |so sánh|so sanh|ví dụ|vi du|cách làm|hướng dẫn|huong dan|\bcode\b|lập trình|lap trinh)/i.test(low);
            if (isGeneralQ) return null;

            var hasNavVerb = /(^|\s)(mở|mo|vào|vao|sang|về|ve|đi tới|di toi|chuyển|chuyen|bật|bat|tắt|tat|hạ|ha|xem)\s+/i.test(low);
            var isAskingWhere = (low.indexOf('ở đâu') !== -1 || low.indexOf('o dau') !== -1 || low.indexOf('vào đâu') !== -1 || low.indexOf('chỗ nào') !== -1);
            if (!hasNavVerb && !isAskingWhere) return null;

            if (low.indexOf('mall') !== -1 || low.indexOf('shop') !== -1 || low.indexOf('siêu thị') !== -1 || low.indexOf('cửa hàng') !== -1) {
                if (curPage === 'mall') {
                    return { text: 'Chủ nhân đang ở ngay trong EduMaster Mall rồi nè! Muốn mở tab Avatar, Linh Thú hay Giải Trí 60s cứ bảo mình nhé! 🛍️' };
                }
                return { text: 'Tuân lệnh! Đang đưa chủ nhân sang EduMaster Mall... 🚀', cmd: 'NAV:mall.html', autoRun: hasNavVerb };
            }
            if (low.indexOf('giải trí') !== -1 || low.indexOf('giai tri') !== -1 || low.indexOf('chơi game') !== -1 || (isAskingWhere && lastPetMsg.indexOf('giải trí') !== -1)) {
                return { text: 'Okela! Mở ngay Khu Giải Trí 60s nhé! 🎮', cmd: 'MALL_TAB:arcade', autoRun: hasNavVerb };
            }
            if (low.indexOf('đấu giá') !== -1 || low.indexOf('dau gia') !== -1) {
                return { text: 'Đưa chủ nhân tới Sàn Đấu Giá ngay! 🔨', cmd: 'MALL_TAB:auction', autoRun: hasNavVerb };
            }
            if (low.indexOf('rương') !== -1 || low.indexOf('gacha') !== -1) {
                return { text: 'Mở gian hàng Rương Gacha thử vận may nào! 🎁', cmd: 'MALL_TAB:chest', autoRun: hasNavVerb };
            }
            if (low.indexOf('srs') !== -1 || low.indexOf('câu sai') !== -1 || low.indexOf('cau sai') !== -1 || (isAskingWhere && (lastPetMsg.indexOf('srs') !== -1 || lastPetMsg.indexOf('câu sai') !== -1))) {
                return {
                    text: 'Chủ nhân có **' + (ctx.dueSrs || 0) + ' câu sai** cần ôn. Mình mở thẳng Sổ tay SRS nhé! ⚡',
                    cmd: 'OPEN_SRS',
                    autoRun: hasNavVerb && !isAskingWhere
                };
            }
            if (hasNavVerb && low.length <= 30 && (low.indexOf('mở ') !== -1 || low.indexOf('vào ') !== -1 || low.indexOf('ôn ') !== -1)) {
                var subjKeywords = [
                    { k: 'toán', c: 'MATH', n: 'Toán học' }, { k: 'tiếng anh', c: 'ENG', n: 'Tiếng Anh' },
                    { k: 'môn anh', c: 'ENG', n: 'Tiếng Anh' }, { k: 'ngữ văn', c: 'LIT', n: 'Ngữ văn' },
                    { k: 'môn văn', c: 'LIT', n: 'Ngữ văn' }, { k: 'khtn', c: 'SCI', n: 'Khoa học tự nhiên' },
                    { k: 'vật lí', c: 'PHY', n: 'Vật lí' }, { k: 'vật lý', c: 'PHY', n: 'Vật lí' },
                    { k: 'hóa học', c: 'CHEM', n: 'Hóa học' }, { k: 'sinh học', c: 'BIO', n: 'Sinh học' },
                    { k: 'lịch sử', c: 'HIST', n: 'Lịch sử' }, { k: 'địa lí', c: 'GEO', n: 'Địa lí' },
                    { k: 'địa lý', c: 'GEO', n: 'Địa lí' }, { k: 'tin học', c: 'IT', n: 'Tin học' }
                ];
                for (var sk = 0; sk < subjKeywords.length; sk++) {
                    if (low.indexOf(subjKeywords[sk].k) !== -1) {
                        return { text: 'Mở ngay sổ tay **' + subjKeywords[sk].n + '** trên S-Note AI! 📚', cmd: 'OPEN_SUBJECT:' + subjKeywords[sk].c, autoRun: true };
                    }
                }
            }
            if (low.indexOf('s-note') !== -1 || low.indexOf('snote') !== -1) {
                return { text: 'Đang mở Sổ tay S-Note AI chuẩn SGK! 📚', cmd: 'NAV:snote.html', autoRun: hasNavVerb };
            }
            if (low.indexOf('arena') !== -1 || low.indexOf('phòng thi') !== -1) {
                var rList = ctx.teacherSchedules || [];
                if (rList.length > 0 && rList[0].roomId) {
                    return { text: 'Phát hiện phòng thi **' + rList[0].roomId + '** (' + rList[0].title + ')! Đưa chủ nhân vào ngay! 🏛️', cmd: 'JOIN_ROOM:' + rList[0].roomId, autoRun: hasNavVerb };
                }
                return { text: 'Đưa chủ nhân vào Phòng thi Live Arena! 🏛️', cmd: 'NAV:arena.html', autoRun: hasNavVerb };
            }
            if (low.indexOf('lộ trình') !== -1 || low.indexOf('lo trinh') !== -1) {
                return { text: 'Mở trang Lộ trình cá nhân nhé! 🧭', cmd: 'NAV:roadmap.html', autoRun: hasNavVerb };
            }
            if (low.indexOf('thẻ căn cước') !== -1 || low.indexOf('thẻ 3d') !== -1 || low.indexOf('hồ sơ') !== -1) {
                return { text: 'Mở ngay Thẻ Căn Cước 3D VIP! 🪪', cmd: 'OPEN_CARD', autoRun: true };
            }
            if (low.indexOf('lite') !== -1 || low.indexOf('hạ đồ họa') !== -1 || low.indexOf('siêu mượt') !== -1) {
                return { text: 'Đã chuyển sang chế độ ⚡ LITE siêu mượt tiết kiệm pin!', cmd: 'GFX:lite', autoRun: true };
            }
            if (low.indexOf('ultra') !== -1 || low.indexOf('đồ họa cao') !== -1) {
                return { text: 'Đã bật chế độ 🔥 ULTRA bung hết hiệu ứng 3D!', cmd: 'GFX:ultra', autoRun: true };
            }
            if (low.indexOf('bảo vệ mắt') !== -1 || low.indexOf('đau mắt') !== -1) {
                return { text: 'Đã bật/tắt chế độ 👁️ Bảo vệ mắt dịu nhẹ!', cmd: 'EYE_CARE', autoRun: true };
            }

            return null;
        },

        sendPetAIMessage: function (txt, fromVoice) {
            var imgObj = this._pendingPetImage;
            if (!txt && !imgObj) return;
            this.clearPetImage();

            var localAns = imgObj ? null : this.resolveLocalSmartIntent(txt);
            this._chatHistory.push({ role: 'user', text: txt, imgDataUrl: imgObj ? imgObj.dataUrl : '' });
            if (localAns) {
                var actInfo = localAns.cmd ? this.executeAgentCommand(localAns.cmd, localAns.autoRun) : null;
                this._chatHistory.push({
                    role: 'pet',
                    text: localAns.text,
                    actionUrl: (actInfo && actInfo.actionUrl) || '',
                    actionJs: (actInfo && actInfo.actionJs) || '',
                    actionLabel: (actInfo && actInfo.actionLabel) || ''
                });
                this.saveChatHistory();
                this.renderPetAIChatLog();
                if (fromVoice && typeof this.speakPetText === 'function') {
                    var selfVoice = this;
                    var isNavOut = Boolean(localAns.cmd && /^(NAV:|OPEN_SRS|OPEN_SUBJECT:|OPEN_LESSON:|JOIN_ROOM:)/.test(localAns.cmd) && localAns.autoRun);
                    this.speakPetText(localAns.text, isNavOut ? null : function () {
                        selfVoice.scheduleAutoRelisten();
                    });
                }
                return;
            }

           var streamDomId = 'ep3d-stream-' + Date.now() + '-' + Math.floor(Math.random() * 999);
            var initWaitText = imgObj ? '⏳ Đang đọc ảnh & phân tích...' : '⏳ Đang suy nghĩ...';
            var pendingMsg = {
                role: 'pet',
                text: initWaitText,
                statusText: initWaitText,
                isStreaming: true,
                hasStreamText: false,
                streamId: streamDomId
            };
            this._chatHistory.push(pendingMsg);
            this.renderPetAIChatLog();

            var self = this;
            var pid = this._currentPetId || 'owl';
            var persona = (PET_PALETTES[pid] && PET_PALETTES[pid].persona) ? PET_PALETTES[pid].persona : 'Linh thú đồng hành thông minh, thân thiện';
            var ctx = this._userContext || {};
            var curPage = this.getCurrentPageName();
            var lowQ = String(txt || '').toLowerCase();
            var isScheduleReq = Boolean(imgObj) || (lowQ.indexOf('thời khóa biểu') !== -1 || lowQ.indexOf('thoi khoa bieu') !== -1 || lowQ.indexOf('lập lịch') !== -1 || lowQ.indexOf('xếp lịch') !== -1 || lowQ.indexOf('tkb') !== -1);
            var wantAutoSave = (lowQ.indexOf('lưu') !== -1 || lowQ.indexOf('trích xuất') !== -1 || lowQ.indexOf('lập giúp') !== -1);

            var nowObj = new Date();
            var pad = function (n) { return (n < 10 ? '0' : '') + n; };
            var todayEdu = this.getTodayEduDay();
            var tmrEdu = this.getTomorrowEduDay();
            var nowText = this.getDayLabel(todayEdu) + ', ' + pad(nowObj.getDate()) + '/' + pad(nowObj.getMonth() + 1) + '/' + nowObj.getFullYear() + ' ' + pad(nowObj.getHours()) + ':' + pad(nowObj.getMinutes());

            var schedOfDay = function (dNum) {
                var arr = [];
                var list = ctx.petSchedule || [];
                for (var s = 0; s < list.length; s++) {
                    if (Number(list[s].dayOfWeek) === dNum) {
                        arr.push(list[s].startTime + '-' + list[s].endTime + ' ' + list[s].subject);
                    }
                }
                return arr.join(', ');
            };
            var todaySchedStr = schedOfDay(todayEdu);
            var tmrSchedStr = schedOfDay(tmrEdu);

            var weakSummary = [];
            var reds = ctx.redLessons || [];
            for (var r = 0; r < Math.min(3, reds.length); r++) weakSummary.push('Bài Đỏ: ' + reds[r].title);
            var bySubj = ctx.mistakesBySubj || {};
            Object.keys(bySubj).forEach(function (k) { weakSummary.push('SRS ' + k + ': ' + bySubj[k] + ' câu'); });

            var recentHist = '';
            var startIdx = Math.max(0, this._chatHistory.length - 11);
            for (var h = startIdx; h < this._chatHistory.length - 1; h++) {
                var item = this._chatHistory[h];
                if (!item || !item.text || item.isError || item.isStreaming || item.text.indexOf('⏳') === 0) continue;
                var snip = String(item.text);
                if (snip.length > 700) snip = snip.slice(0, 700) + '...';
                recentHist += (item.role === 'user' ? 'Người dùng: ' : 'Trợ lý: ') + snip + '\n';
            }

            var sysPrompt =
                'Bạn là Trợ lý AI toàn năng kiêm Linh Thú đồng hành trong EduMaster. Trang hiện tại: ' + curPage + '. Thời gian hiện tại: ' + nowText + '.\n' +
                'Sắc thái giọng điệu: ' + persona + ' (giữ tự nhiên, tinh tế, thông minh như ChatGPT — không gượng ép hay lặp lại tên học sinh ở mọi câu).\n' +
                'Ngữ cảnh người dùng (chỉ nhắc tới khi câu hỏi liên quan): Tên ' + (ctx.name || 'Chủ nhân') + ', Lớp ' + (ctx.className || '?') + ', Khối ' + (ctx.grade || '?') + ', ' + (ctx.coins || 0) + ' Vàng, ' + (ctx.totalCorrect || 0) + ' câu đúng, ' + (ctx.dueSrs || 0) + ' câu SRS.\n' +
                (todaySchedStr ? ('Lịch hôm nay (' + this.getDayLabel(todayEdu) + '): ' + todaySchedStr + '.\n') : '') +
                (tmrSchedStr ? ('Lịch ngày mai (' + this.getDayLabel(tmrEdu) + '): ' + tmrSchedStr + '.\n') : '') +
                (weakSummary.length > 0 ? ('Điểm yếu cần ưu tiên: ' + weakSummary.join(', ') + '.\n') : '') +
                'QUY TẮC TRẢ LỜI:\n' +
                '1) Bạn được trả lời MỌI CHỦ ĐỀ người dùng hỏi (học tập, Toán/Lý/Hóa/Văn/Anh, giải bài tập từng bước, lập trình, dịch thuật, viết lách, đời sống, khoa học, kỹ năng, tư vấn...).\n' +
                '2) Điều chỉnh độ dài linh hoạt: hỏi nhanh/trò chuyện thì gọn 1–3 câu; hỏi sâu/giải bài/lập luận thì trả lời đầy đủ, mạch lạc bằng Markdown (**in đậm**, gạch đầu dòng `-`, khối code ``` nếu cần) và công thức LaTeX `$...$` / `$$...$$`.\n' +
                '3) Nếu người dùng nhờ LẬP/TRÍCH XUẤT THỜI KHÓA BIỂU (hoặc gửi ảnh TKB), gộp các tiết liền nhau cùng môn, tóm tắt gọn và gắn đúng 1 khối cuối cùng:\n' +
                '[SCHEDULE_JSON][{"dayOfWeek":2,"session":"morning","kind":"school","periodStart":1,"periodEnd":2,"startTime":"07:00","endTime":"08:35","subject":"Toán học","note":"Tiết 1–2 trên trường"}][/SCHEDULE_JSON]\n' +
                '(dayOfWeek: 2=T2..7=T7, 8=CN; kind="school" hoặc "study").\n' +
                '4) Chỉ khi người dùng muốn mở trang/tính năng trong EduMaster mới gắn 1 thẻ lệnh cuối: [CMD:NAV:mall.html], [CMD:NAV:exam.html], [CMD:NAV:arena.html], [CMD:NAV:snote.html], [CMD:OPEN_SRS], [CMD:OPEN_SUBJECT:MATH], [CMD:OPEN_TIMETABLE:today|tomorrow|all], [CMD:OPEN_CARD].';

            var userPrompt = (recentHist ? ('Hội thoại gần nhất:\n' + recentHist + '\n') : '') + 'Người dùng vừa hỏi: ' + txt;

            var settled = false;
            var guardTimer = null;
            var flushTimer = null;
            var latestStreamText = '';

            var isStillAttached = function () {
                return self._chatHistory.indexOf(pendingMsg) !== -1;
            };
            var clearTimers = function () {
                if (guardTimer) { clearTimeout(guardTimer); guardTimer = null; }
                if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
            };
            var resetWatchdog = function (ms) {
                if (guardTimer) clearTimeout(guardTimer);
                guardTimer = setTimeout(function () {
                    finishError('Hết thời gian chờ phản hồi từ cổng AI.');
                }, ms);
            };
            var updateStreamDOM = function () {
                flushTimer = null;
                if (settled || !isStillAttached()) return;
                var target = document.getElementById(streamDomId);
                if (!target) return;
                var logEl = document.getElementById('ep3d-ai-log');
                var nearBottom = !logEl || ((logEl.scrollHeight - logEl.scrollTop - logEl.clientHeight) < 90);
                if (pendingMsg.hasStreamText) {
                    var preview = String(latestStreamText || '')
                        .replace(/\[SCHEDULE_JSON\][\s\S]*$/i, '\n\n⏳ *Đang tạo bảng Thời khóa biểu...*')
                        .replace(/\[CMD:[^\]]*$/i, '')
                        .replace(/\[CMD:[^\]]+\]/gi, '')
                        .trim();
                    target.innerHTML = self.formatChatMarkdownES5(preview) + '<span class="ep3d-stream-cursor"></span>';
                } else {
                    target.innerHTML = '<span style="color:#94a3b8;">' + esc(pendingMsg.statusText) + '</span><span class="ep3d-stream-cursor"></span>';
                }
                if (logEl && nearBottom) logEl.scrollTop = logEl.scrollHeight;
            };
            var scheduleStreamPaint = function (immediate) {
                if (immediate) {
                    if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
                    updateStreamDOM();
                    return;
                }
                if (!flushTimer) flushTimer = setTimeout(updateStreamDOM, 75);
            };

            var finishError = function (errMsg) {
                if (settled) return;
                settled = true;
                clearTimers();
                if (!isStillAttached()) return;
                pendingMsg.isStreaming = false;
                var protoHint = (window.location.protocol === 'file:')
                    ? '\n(Bạn đang mở file trực tiếp từ ổ cứng `file:///`, mạng/tường lửa có thể đang chặn cổng AI. Hãy mở qua Hosting HTTPS hoặc bấm Thử lại nhé!)'
                    : '';
                pendingMsg.text = '⚠️ Chưa kết nối được cổng AI: ' + (errMsg || 'Mạng bị gián đoạn.') + protoHint;
                pendingMsg.isError = true;
                pendingMsg.retryPrompt = txt;
                self.renderPetAIChatLog();
            };

            var finishReply = function (resObj) {
                if (settled) return;
                settled = true;
                clearTimers();
                if (!isStillAttached()) return;

                var rawReply = (typeof resObj === 'string') ? resObj : ((resObj && resObj.text) ? resObj.text : '');
                var channelLbl = (resObj && resObj.channel) ? String(resObj.channel) : '';
                var modelLbl = (resObj && resObj.model) ? String(resObj.model) : '';
                var isTrunc = Boolean(resObj && resObj.truncated);

                var cleanText = String(rawReply || '').trim();
                var parsedSlots = [];
                var schMatch = cleanText.match(/\[SCHEDULE_JSON\]([\s\S]*?)\[\/SCHEDULE_JSON\]/i);
                if (schMatch && schMatch[1]) {
                    cleanText = cleanText.replace(schMatch[0], '').trim();
                    parsedSlots = self.normalizeScheduleList(self.extractScheduleArrayFromAIReply(schMatch[1]));
                }

                var cmdMatch = cleanText.match(/\[CMD:([A-Z0-9_.:-]+)\]/i);
                var actInfo = null;
                if (cmdMatch && cmdMatch[1]) {
                    cleanText = cleanText.replace(cmdMatch[0], '').trim();
                    actInfo = self.executeAgentCommand(cmdMatch[1], false);
                }

                pendingMsg.isStreaming = false;
                if (!cleanText && parsedSlots.length === 0) {
                    settled = false;
                    finishError('AI trả về nội dung rỗng.');
                    return;
                }

                pendingMsg.text = cleanText || 'Đã trích xuất lịch học xong!';
                pendingMsg.truncated = isTrunc;
                pendingMsg.aiMeta = channelLbl + (modelLbl ? (' • ' + modelLbl) : '');
                if (parsedSlots.length > 0) {
                    if (!self._aiProposedSchedules) self._aiProposedSchedules = [];
                    var cIdx = self._aiProposedSchedules.length;
                    self._aiProposedSchedules.push(parsedSlots);
                    pendingMsg.scheduleSlots = parsedSlots;
                    pendingMsg.scheduleCacheIdx = cIdx;
                    if (wantAutoSave) {
                        self.saveScheduleSlots(parsedSlots, false);
                        pendingMsg.scheduleAutoSaved = true;
                    }
                    if (!actInfo) actInfo = self.executeAgentCommand('OPEN_TIMETABLE:all', false);
                }
                if (actInfo) {
                    pendingMsg.actionUrl = actInfo.actionUrl || '';
                    pendingMsg.actionJs = actInfo.actionJs || '';
                    pendingMsg.actionLabel = actInfo.actionLabel || '';
                }
                self.saveChatHistory();
                self.renderPetAIChatLog();
                if (fromVoice && typeof self.speakPetText === 'function') {
                    self.speakPetText(pendingMsg.text, function () {
                        self.scheduleAutoRelisten();
                    });
                }
            };

            var wantsDeep = Boolean(isScheduleReq || lowQ.length > 120 || /(chi tiết|chi tiet|chuyên sâu|giải bài|giai bai|từng bước|lập trình|\bcode\b|viết bài|bài văn|phân tích|tạo đề|soạn đề|so sánh)/i.test(lowQ));
            var aiOpts = {
                taskType: imgObj ? 'vision_ocr' : (wantsDeep ? 'heavy_author' : 'fast_json'),
                temperature: isScheduleReq ? 0.2 : 0.45,
                maxOutputTokens: wantsDeep ? 4096 : 2048,
                timeoutMs: 48000,
                returnFullRes: true,
                onStatus: function (msg) {
                    if (settled || !isStillAttached() || pendingMsg.hasStreamText) return;
                    pendingMsg.statusText = '⏳ ' + String(msg || 'Đang chuyển trạm AI...');
                    resetWatchdog(45000);
                    scheduleStreamPaint(true);
                },
                onChunk: function (textSoFar) {
                    if (settled || !isStillAttached()) return;
                    latestStreamText = String(textSoFar || '');
                    if (!latestStreamText) return;
                    pendingMsg.hasStreamText = true;
                    pendingMsg.text = latestStreamText;
                    resetWatchdog(30000);
                    scheduleStreamPaint(false);
                }
            };
            if (imgObj && imgObj.data) {
                aiOpts.images = [{ mimeType: imgObj.mimeType, data: imgObj.data }];
            }

            resetWatchdog(75000);

            var aiPromise = this.invokeUnifiedEduAI(userPrompt, sysPrompt, aiOpts);
            if (aiPromise && typeof aiPromise.then === 'function') {
                aiPromise.then(function (resObj) {
                    var txtOut = (typeof resObj === 'string') ? resObj.trim() : ((resObj && resObj.text) ? String(resObj.text).trim() : '');
                    if (!txtOut) finishError('Cổng AI chưa phản hồi nội dung.');
                    else finishReply(resObj);
                }).catch(function (err) {
                    finishError((err && err.message) ? err.message : 'Lỗi mạng hoặc CORS.');
                });
            } else {
                finishError('Chưa tải được mô-đun kết nối AI.');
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
            return 'Mình đang nghe đây! Chủ nhân có thể bảo mình "hôm nay có việc gì", "lập thời khóa biểu", "học Toán", "mở SRS" hoặc chụp ảnh TKB/đề bài gửi mình nhé! ✨';
        },

        mountRoamingCompanion: function (petId, totalCorrect, displayStageOverride) {
            this.injectStyles();
            this.bootstrapRadar();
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
            this.refreshRoamerBadge();
            this.startRoamLoop();
            this.scheduleAutoNudge();
        },

        refreshRoamerDOM: function () {
            var el = document.getElementById('ep3d-roamer');
            if (!el) return;
            var pet = this.resolvePetObject(this._currentPetId);
            var tier = this.getGraphicsTier();
            var pal = getPalette(this._currentPetId, this._currentStage);

            if (this._isMinimized || tier === 'lite') {
                el.className = 'ep3d-min';
                el.title = 'Mở Trợ lý Thần Thú & Lịch học (' + (pet.name || '') + ')';
                el.onclick = function () {
                    var tasks = EduPet3D.getPriorityTasks();
                    if (tasks.length > 0 || EduPet3D.getGraphicsTier() === 'lite') {
                        EduPet3D.openPetAIChat(tasks.length > 0 ? 'schedule' : 'chat');
                        return;
                    }
                    EduPet3D.toggleMinimize(false);
                };
                el.innerHTML = '<div style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;">' + buildChibiElementalSVG(this._currentPetId, this._currentStage) + '</div>';
                this.refreshRoamerBadge();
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
            this.refreshRoamerBadge();
        },

        toggleMinimize: function (minFlag) {
            this._isMinimized = Boolean(minFlag);
            try { localStorage.setItem('eduPetRoamMin', this._isMinimized ? '1' : '0'); } catch (e) {}
            this.refreshRoamerDOM();
        },

        interactRoamer: function (customMsg, priorityTask) {
            var el = document.getElementById('ep3d-roamer');
            if (!el || this._isMinimized || this.getGraphicsTier() === 'lite') return;
            el.classList.remove('ep3d-jumping');
            void el.offsetWidth;
            el.classList.add('ep3d-jumping');

            var pet = this.resolvePetObject(this._currentPetId);
            var stageName = (pet.stageNames && pet.stageNames[this._currentStage - 1]) ? pet.stageNames[this._currentStage - 1] : pet.name;
            var tasks = this.getPriorityTasks();
            var activeTask = priorityTask || (tasks.length > 0 ? tasks[0] : null);
            var msg = customMsg || this.getSmartContextMessage();

            var quickTaskRow = '';
            if (activeTask && activeTask.cmd) {
                var safeCmd = esc(activeTask.cmd).replace(/'/g, "\\'");
                quickTaskRow =
                    '<div style="display:flex;justify-content:center;margin-bottom:6px;">' +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.executeAgentCommand(\'' + safeCmd + '\', true);" style="padding:4px 9px;border-radius:8px;background:#f59e0b;color:#0f172a;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-right:4px;">' + esc(activeTask.btnLabel) + '</button>' +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.snoozeNudge(30);" style="padding:4px 7px;border-radius:8px;background:#1e293b;color:#94a3b8;border:1px solid #334155;font-size:9px;font-weight:700;cursor:pointer;">30p sau</button>' +
                    '</div>';
            }

            var sp = document.getElementById('ep3d-roam-speech');
            if (sp) {
                sp.innerHTML =
                    '<div style="color:#fde047;font-weight:900;margin-bottom:3px;">' + esc(stageName) + ' (Lv.' + this._currentStage + ')</div>' +
                    '<div style="margin-bottom:7px;">' + esc(msg) + '</div>' +
                    quickTaskRow +
                    '<div style="display:flex;justify-content:center;flex-wrap:wrap;">' +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.petCompanion();" style="padding:3px 7px;border-radius:8px;background:#ec4899;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-right:4px;margin-bottom:2px;">👋 Vuốt ve</button>' +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.openPetAIChat(\'schedule\');" style="padding:3px 7px;border-radius:8px;background:#0284c7;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-right:4px;margin-bottom:2px;">📅 Lịch' + (tasks.length > 0 ? (' (' + tasks.length + ')') : '') + '</button>' +
                        (this.supportsVoiceInput() ? '<button type="button" id="ep3d-roam-mic-btn" onclick="event.stopPropagation();EduPet3D.toggleVoiceListen(true);" style="padding:3px 7px;border-radius:8px;background:#e11d48;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-right:4px;margin-bottom:2px;">🎙️ Nói</button>' : '') +
                        '<button type="button" onclick="event.stopPropagation();EduPet3D.openPetAIChat(\'chat\');" style="padding:3px 7px;border-radius:8px;background:#4f46e5;color:#fff;border:none;font-size:9.5px;font-weight:900;cursor:pointer;margin-bottom:2px;">💬 Hỏi AI</button>' +
                    '</div>';
                sp.classList.add('show');
                clearTimeout(this._speechTimer);
                this._speechTimer = setTimeout(function () {
                    if (sp) sp.classList.remove('show');
                }, 15000);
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
