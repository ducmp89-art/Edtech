/* ============================================================================
 * EDUMASTER MALL CATALOG V1.0 (assets/mall-catalog.js)
 * Cau hinh trung tam 6 Gian Hang Sieu Thi Tri Thuc (EduMaster Mall 2026)
 * Tuong thich 100% Safari iOS 12 (ES5 thuan, khong optional chaining/nullish)
 * Dung chung cho: exam.html, arena.html, snote.html, roadmap.html, admin.html
 * ============================================================================ */
(function (root) {
    'use strict';

    var COLLECTIONS = {
        academy: {
            id: 'academy',
            name: 'Học Viện Anime',
            shortName: 'Học Viện',
            icon: '🎓',
            color: '#3b82f6',
            badgeCls: 'bg-blue-100 text-blue-700 border-blue-300',
            setBonusDesc: 'Sở hữu đủ Bộ Học Viện (Avatar + Linh Thú + Nền): +5% Vàng vĩnh viễn'
        },
        cyber: {
            id: 'cyber',
            name: 'Cyber Esports',
            shortName: 'Cyber',
            icon: '⚡',
            color: '#8b5cf6',
            badgeCls: 'bg-purple-100 text-purple-700 border-purple-300',
            setBonusDesc: 'Sở hữu đủ Bộ Cyber (Avatar + Linh Thú + Nền): +5% Vàng vĩnh viễn'
        },
        ancient: {
            id: 'ancient',
            name: 'Cổ Phong Kiếm Hiệp',
            shortName: 'Cổ Phong',
            icon: '🐉',
            color: '#f59e0b',
            badgeCls: 'bg-amber-100 text-amber-800 border-amber-300',
            setBonusDesc: 'Sở hữu đủ Bộ Cổ Phong (Avatar + Linh Thú + Nền): +5% Vàng vĩnh viễn'
        },
        cosmic: {
            id: 'cosmic',
            name: 'Vũ Trụ Thời Không',
            shortName: 'Vũ Trụ',
            icon: '🌌',
            color: '#ec4899',
            badgeCls: 'bg-rose-100 text-rose-700 border-rose-300',
            setBonusDesc: 'Sở hữu đủ Bộ Vũ Trụ (Avatar + Linh Thú + Nền): +5% Vàng vĩnh viễn'
        },
        anime2d: {
            id: 'anime2d',
            name: 'Anime 2D Học Đường',
            shortName: 'Anime 2D',
            icon: '🌸',
            color: '#f43f5e',
            badgeCls: 'bg-pink-100 text-pink-700 border-pink-300',
            setBonusDesc: 'Sở hữu Bộ Anime 2D + Linh Thú Đồng Hành: +5% Vàng vĩnh viễn'
        }
    };

    var RARITIES = {
        common: {
            id: 'common',
            label: 'Thường',
            cls: 'bg-slate-100 text-slate-600 border-slate-300',
            passives: { goldBonusPct: 0, bossDmgPct: 0, extraWheelSpins: 0, arenaLobbyEntry: false }
        },
        rare: {
            id: 'rare',
            label: 'Hiếm',
            cls: 'bg-blue-100 text-blue-700 border-blue-300',
            passives: { goldBonusPct: 10, bossDmgPct: 0, extraWheelSpins: 0, arenaLobbyEntry: false }
        },
        epic: {
            id: 'epic',
            label: 'Sử Thi',
            cls: 'bg-purple-100 text-purple-700 border-purple-300',
            passives: { goldBonusPct: 15, bossDmgPct: 15, extraWheelSpins: 0, arenaLobbyEntry: false }
        },
        legendary: {
            id: 'legendary',
            label: 'Huyền Thoại',
            cls: 'bg-rose-100 text-rose-700 border-rose-300',
            passives: { goldBonusPct: 20, bossDmgPct: 25, extraWheelSpins: 2, arenaLobbyEntry: true }
        }
    };

    /* ------------------------------------------------------------------------
     * GIAN HANG 1A: AVATAR DIGITAL ART (Giu nguyen 9 ID cu + mo rong)
     * ------------------------------------------------------------------------ */
    var AVATARS = [
        /* ===== 1. HE HOC VIEN (3D STYLIZED - 6 MAU) ===== */
        {
            id: 'frame-default',
            name: 'Tân Sinh Viên',
            desc: 'Tân binh đầy triển vọng của Học viện Tri thức',
            price: 0,
            rarity: 'common',
            collection: 'academy',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ac_c1.png',
            fullImg: 'assets/mall/avatars/avt_ac_c1_full.png',
            soulPets: ['owl', 'z_tuat'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-ac-c2',
            name: 'Nữ Sinh Năng Động',
            desc: 'Tươi tắn, tràn đầy năng lượng chinh phục điểm 10',
            price: 150,
            rarity: 'common',
            collection: 'academy',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_ac_c2.png',
            fullImg: 'assets/mall/avatars/avt_ac_c2_full.png',
            soulPets: ['owl', 'z_mao'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-ac-c3',
            name: 'Học Bá Thư Viện',
            desc: 'Điềm tĩnh, nắm trọn bí kíp mọi môn học',
            price: 200,
            rarity: 'common',
            collection: 'academy',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ac_c3.png',
            fullImg: 'assets/mall/avatars/avt_ac_c3_full.png',
            soulPets: ['owl', 'z_mui'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'frame-academy-m',
            name: 'Hội Trưởng Kỷ Luật',
            desc: 'Nghiêm túc chuẩn xác, bậc thầy quản lý thời gian',
            price: 600,
            rarity: 'rare',
            collection: 'academy',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_ac_rare.png',
            fullImg: 'assets/mall/avatars/avt_ac_rare_full.png',
            soulPets: ['z_mao', 'cat'],
            defaultFrame: 'frame-elite'
        },
        {
            id: 'frame-ice',
            name: 'Pháp Sư Tinh Tú',
            desc: 'Bậc thầy chiêm tinh Học viện, bình tĩnh bách phát bách trúng',
            price: 1800,
            rarity: 'epic',
            collection: 'academy',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ac_epic.png',
            fullImg: 'assets/mall/avatars/avt_ac_epic_full.png',
            soulPets: ['owl', 'cat'],
            defaultFrame: 'frame-ice'
        },
        {
            id: 'avt-ac-leg',
            name: 'Thủ Khoa Hoàng Kim',
            desc: 'Huyền thoại Học Viện — Đội vương miện Nguyệt Quế tối thượng',
            price: 5800,
            rarity: 'legendary',
            collection: 'academy',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ac_leg.png',
            fullImg: 'assets/mall/avatars/avt_ac_leg_full.png',
            soulPets: ['unicorn', 'owl', 'z_dau'],
            defaultFrame: 'frame-legend',
            chestLocked: true
        },

        /* ===== 2. HE CYBER ESPORTS (3D STYLIZED - 6 MAU) ===== */
        {
            id: 'avt-cy-c1',
            name: 'Tân Binh Neon',
            desc: 'Phong cách Techwear trẻ trung, sẵn sàng nhập cuộc',
            price: 180,
            rarity: 'common',
            collection: 'cyber',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_cy_c1.png',
            fullImg: 'assets/mall/avatars/avt_cy_c1_full.png',
            soulPets: ['robot', 'z_ty'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-cy-c2',
            name: 'Nữ Streamer Neon',
            desc: 'Khuấy động phòng thi với năng lượng Esports rực rỡ',
            price: 200,
            rarity: 'common',
            collection: 'cyber',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_cy_c2.png',
            fullImg: 'assets/mall/avatars/avt_cy_c2_full.png',
            soulPets: ['robot', 'z_mao'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-cy-c3',
            name: 'Kỹ Thuật Viên Drone',
            desc: 'Điều khiển biệt đội Drone AI phân tích đề siêu tốc',
            price: 220,
            rarity: 'common',
            collection: 'cyber',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_cy_c3.png',
            fullImg: 'assets/mall/avatars/avt_cy_c3_full.png',
            soulPets: ['robot', 'fox'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-cy-rare',
            name: 'Xạ Thủ Neon',
            desc: 'Nhắm chuẩn từng đáp án, không trượt một câu nào',
            price: 750,
            rarity: 'rare',
            collection: 'cyber',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_cy_rare.png',
            fullImg: 'assets/mall/avatars/avt_cy_rare_full.png',
            soulPets: ['fox', 'z_ty'],
            defaultFrame: 'frame-elite'
        },
        {
            id: 'frame-elite',
            name: 'Nữ Thần Hacker',
            desc: 'Giải mã mọi đề thi khó nhằn trong chớp mắt',
            price: 2000,
            rarity: 'epic',
            collection: 'cyber',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_cy_epic.png',
            fullImg: 'assets/mall/avatars/avt_cy_epic_full.png',
            soulPets: ['robot', 'cat'],
            defaultFrame: 'frame-thunder'
        },
        {
            id: 'frame-thunder',
            name: 'Lôi Thần Cyber',
            desc: 'Huyền thoại Cyber Esports — Chiến giáp plasma thống trị Bảng Vàng',
            price: 6200,
            rarity: 'legendary',
            collection: 'cyber',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_cy_leg.png',
            fullImg: 'assets/mall/avatars/avt_cy_leg_full.png',
            soulPets: ['robot', 'fox', 'z_thin'],
            defaultFrame: 'frame-thunder',
            chestLocked: true
        },

        /* ===== 3. HE CO PHONG (3D STYLIZED - 6 MAU) ===== */
        {
            id: 'avt-an-c1',
            name: 'Môn Sinh Võ Quán',
            desc: 'Kiên trì luyện công mỗi ngày, bền bỉ vượt mọi thử thách',
            price: 180,
            rarity: 'common',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_an_c1.png',
            fullImg: 'assets/mall/avatars/avt_an_c1_full.png',
            soulPets: ['z_dan', 'z_suu'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-an-c2',
            name: 'Tiểu Thư Trà Quán',
            desc: 'Tâm tĩnh trí sáng, thưởng trà giải đề cực mượt',
            price: 200,
            rarity: 'common',
            collection: 'ancient',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_an_c2.png',
            fullImg: 'assets/mall/avatars/avt_an_c2_full.png',
            soulPets: ['z_mao', 'z_mui'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-an-c3',
            name: 'Kiếm Khách Tập Sự',
            desc: 'Lãng du giang hồ tri thức, từng bước thành cao thủ',
            price: 220,
            rarity: 'common',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_an_c3.png',
            fullImg: 'assets/mall/avatars/avt_an_c3_full.png',
            soulPets: ['z_ngo', 'z_tuat'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'frame-legend',
            name: 'Thanh Xà Kiếm Khách',
            desc: 'Sắc sảo, điềm tĩnh nhìn thấu mọi bẫy đề thi',
            price: 850,
            rarity: 'rare',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_an_rare.png',
            fullImg: 'assets/mall/avatars/avt_an_rare_full.png',
            soulPets: ['z_ran', 'dragon'],
            defaultFrame: 'frame-legend'
        },
        {
            id: 'frame-fire',
            name: 'Hỏa Pháp Sư',
            desc: 'Thiêu rụi mọi câu hỏi hóc búa bằng chuỗi Combo rực lửa',
            price: 2200,
            rarity: 'epic',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_an_epic.png',
            fullImg: 'assets/mall/avatars/avt_an_epic_full.png',
            soulPets: ['z_dan', 'dragon'],
            defaultFrame: 'frame-fire'
        },
        {
            id: 'frame-legend-2',
            name: 'Long Thần Hóa Thân',
            desc: 'Huyền thoại Cổ Phong — Chủ nhân Chân Long Thập Nhị Chi',
            price: 6800,
            rarity: 'legendary',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_an_leg.png',
            fullImg: 'assets/mall/avatars/avt_an_leg_full.png',
            soulPets: ['z_thin', 'dragon'],
            defaultFrame: 'frame-legend-2',
            chestLocked: true
        },
        {
            id: 'frame-vip1',
            name: 'Chí Tôn Vũ Trụ',
            desc: 'Huyền thoại Vũ Trụ — Hóa thân Chí Tôn nắm giữ tinh hà và đôi cánh quang năng',
            price: 80000,
            rarity: 'legendary',
            collection: 'cosmic',
            gender: 'male',
            icon: 'assets/mall/avatars/vip1.png',
            fullImg: 'assets/mall/avatars/vip1.png',
            soulPets: ['usagi', 'owl'],
            defaultFrame: 'frame-legend-2',
            chestLocked: false
        },
        {
            id: 'frame-vip2',
            name: 'Hắc Lôi Đế Quân',
            desc: 'Huyền thoại Cổ Phong — Bậc thầy cổ trận triệu hồi kim lôi phá tan bóng tối',
            price: 80000,
            rarity: 'legendary',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/vip2.png',
            fullImg: 'assets/mall/avatars/vip2.png',
            soulPets: ['z_thin', 'usagi'],
            defaultFrame: 'frame-legend-2',
            chestLocked: false
        },
        {
            id: 'frame-vip3',
            name: 'Xích Liên Ma Tôn',
            desc: 'Huyền thoại Cổ Phong — Chiến giáp kim hỏa cùng xiềng xích phong ấn thượng cổ',
            price: 80000,
            rarity: 'legendary',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/vip3.png',
            fullImg: 'assets/mall/avatars/vip3.png',
            soulPets: ['dragon', 'usagi'],
            defaultFrame: 'frame-legend-2',
            chestLocked: false
        },
        {
            id: 'frame-vip4',
            name: 'Viêm Long Chí Tôn',
            desc: 'Huyền thoại Cổ Phong — Huyết mạch Viêm Long nâng đỡ sơn hà trong lòng bàn tay',
            price: 80000,
            rarity: 'legendary',
            collection: 'ancient',
            gender: 'male',
            icon: 'assets/mall/avatars/vip4.png',
            fullImg: 'assets/mall/avatars/vip4.png',
            soulPets: ['z_thin', 'dragon'],
            defaultFrame: 'frame-legend-2',
            chestLocked: false
        },
       
        /* ===== 4. HE VU TRU (3D STYLIZED - 6 MAU) ===== */
        {
            id: 'avt-co-c1',
            name: 'Thám Hiểm Tinh Không',
            desc: 'Khám phá những chân trời tri thức mới ngoài vũ trụ',
            price: 180,
            rarity: 'common',
            collection: 'cosmic',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_co_c1.png',
            fullImg: 'assets/mall/avatars/avt_co_c1_full.png',
            soulPets: ['z_dau', 'unicorn'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-co-c2',
            name: 'Thiên Văn Học Giả',
            desc: 'Quan sát tinh tú, soi sáng từng công thức khó',
            price: 200,
            rarity: 'common',
            collection: 'cosmic',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_co_c2.png',
            fullImg: 'assets/mall/avatars/avt_co_c2_full.png',
            soulPets: ['z_hoi', 'owl'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-co-c3',
            name: 'Sứ Giả Sao Băng',
            desc: 'Mang ánh sáng sao băng bứt tốc về đích sớm nhất',
            price: 220,
            rarity: 'common',
            collection: 'cosmic',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_co_c3.png',
            fullImg: 'assets/mall/avatars/avt_co_c3_full.png',
            soulPets: ['unicorn', 'fox'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-co-rare',
            name: 'Thần Thời Không',
            desc: 'Làm chủ đồng hồ cát thời gian trong mọi ca thi',
            price: 900,
            rarity: 'rare',
            collection: 'cosmic',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_co_rare.png',
            fullImg: 'assets/mall/avatars/avt_co_rare_full.png',
            soulPets: ['z_dau', 'owl'],
            defaultFrame: 'frame-ice'
        },
        {
            id: 'frame-legend-3',
            name: 'Nữ Thần Tinh Vân',
            desc: 'Hào quang ngân hà, nắm giữ tri thức toàn vũ trụ',
            price: 2600,
            rarity: 'epic',
            collection: 'cosmic',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_co_epic.png',
            fullImg: 'assets/mall/avatars/avt_co_epic_full.png',
            soulPets: ['unicorn', 'z_hoi'],
            defaultFrame: 'frame-legend-3'
        },
        {
            id: 'frame-mythic',
            name: 'Thực Thể Tối Thượng',
            desc: 'Trùm cuối độc tôn Vũ Trụ EduMaster — Uy quyền tuyệt đối',
            price: 8000,
            rarity: 'legendary',
            collection: 'cosmic',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_co_leg.png',
            fullImg: 'assets/mall/avatars/avt_co_leg_full.png',
            soulPets: ['z_thin', 'dragon', 'unicorn'],
            defaultFrame: 'frame-mythic',
            chestLocked: true
        },

        /* ===== 5. HE ANIME 2D HOC DUONG & CHIEN BINH (6 MAU) ===== */
        {
            id: 'avt-ani-c1',
            name: 'Nam Sinh Techwear',
            desc: 'Tóc hai màu mắt dị sắc — Chất lừ chuẩn gu Gen Z',
            price: 250,
            rarity: 'common',
            collection: 'anime2d',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ani_c1.png',
            fullImg: 'assets/mall/avatars/avt_ani_c1_full.png',
            soulPets: ['cat', 'z_tuat'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-ani-c2',
            name: 'Nữ Sinh Hoa Anh Đào',
            desc: 'Năng động, đáng yêu dưới sắc hoa anh đào học đường',
            price: 250,
            rarity: 'common',
            collection: 'anime2d',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_ani_c2.png',
            fullImg: 'assets/mall/avatars/avt_ani_c2_full.png',
            soulPets: ['z_mao', 'owl'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-ani-c3',
            name: 'Nữ Sinh Cyber Street',
            desc: 'Cá tính, sành điệu với tai nghe và phong cách đường phố',
            price: 280,
            rarity: 'common',
            collection: 'anime2d',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_ani_c3.png',
            fullImg: 'assets/mall/avatars/avt_ani_c3_full.png',
            soulPets: ['robot', 'z_mao'],
            defaultFrame: 'frame-default'
        },
        {
            id: 'avt-ani-rare',
            name: 'Học Bá Tinh Tú 2D',
            desc: 'Lạnh lùng thông minh, triệu hồi sách ma pháp giải đề',
            price: 950,
            rarity: 'rare',
            collection: 'anime2d',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ani_rare.png',
            fullImg: 'assets/mall/avatars/avt_ani_rare_full.png',
            soulPets: ['owl', 'z_ty'],
            defaultFrame: 'frame-elite'
        },
        {
            id: 'avt-ani-epic',
            name: 'Hỏa Hổ Chiến Cơ',
            desc: 'Nữ chiến binh song đao rực lửa đồng hành cùng Dần Hỏa Vương',
            price: 2500,
            rarity: 'epic',
            collection: 'anime2d',
            gender: 'female',
            icon: 'assets/mall/avatars/avt_ani_epic.png',
            fullImg: 'assets/mall/avatars/avt_ani_epic_full.png',
            soulPets: ['z_dan', 'z_ngo'],
            defaultFrame: 'frame-fire'
        },
        {
            id: 'avt-ani-leg',
            name: 'Tề Thiên Kiếm Khách',
            desc: 'Huyền thoại Anime 2D — 72 phép biến hóa phá đảo mọi đấu trường',
            price: 6500,
            rarity: 'legendary',
            collection: 'anime2d',
            gender: 'male',
            icon: 'assets/mall/avatars/avt_ani_leg.png',
            fullImg: 'assets/mall/avatars/avt_ani_leg_full.png',
            soulPets: ['z_than', 'z_dan'],
            defaultFrame: 'frame-legend',
            chestLocked: true
        }
    ];

    /* ------------------------------------------------------------------------
     * GIAN HANG 1B: KHUNG VIEN MIX & MATCH (CSS/SVG AN TOAN IOS 12)
     * ------------------------------------------------------------------------ */
    var FRAMES = [
        { id: 'frame-default', name: 'Viền Cơ Bản', desc: 'Thanh lịch mặc định', price: 0, rarity: 'common', cssClass: 'frame-default' },
        { id: 'frame-elite', name: 'Viền Lam Quang', desc: 'Ánh sáng xanh học viện', price: 250, rarity: 'rare', cssClass: 'frame-elite' },
        { id: 'frame-fire', name: 'Viền Hỏa Diệm', desc: 'Lửa rực cháy nhịp tim', price: 400, rarity: 'rare', cssClass: 'frame-fire' },
        { id: 'frame-ice', name: 'Viền Băng Tinh', desc: 'Hào quang sương giá lấp lánh', price: 500, rarity: 'rare', cssClass: 'frame-ice' },
        { id: 'frame-thunder', name: 'Viền Lôi Điện', desc: 'Chớp tím Cyber Esports', price: 900, rarity: 'epic', cssClass: 'frame-thunder' },
        { id: 'frame-legend', name: 'Viền Hoàng Kim', desc: 'Vòng ánh kim vương giả', price: 1400, rarity: 'epic', cssClass: 'frame-legend' },
        { id: 'frame-legend-2', name: 'Viền Anh Đào Kim', desc: 'Vàng hồng Cổ Phong lấp lánh', price: 1800, rarity: 'legendary', cssClass: 'frame-legend-2' },
        { id: 'frame-mythic', name: 'Viền Tinh Vân RGB', desc: 'Hào quang đa sắc tối thượng', price: 2500, rarity: 'legendary', cssClass: 'frame-mythic' }
    ];

    /* ------------------------------------------------------------------------
     * GIAN HANG 2: TRAI LINH THU DIGITAL ART + TIEN HOA 3 CAP
     * (Giu nguyen 6 ID cu: owl, cat, fox, robot, dragon, unicorn)
     * ------------------------------------------------------------------------ */
    var PET_STAGES = [
        { stage: 1, minCorrect: 0, label: 'Cấp 1 • Ấu Thú', ring: 'border-slate-300', glow: 'none' },
        { stage: 2, minCorrect: 200, label: 'Cấp 2 • Trưởng Thành', ring: 'border-blue-400', glow: '0 0 12px rgba(59,130,246,0.65)' },
        { stage: 3, minCorrect: 500, label: 'Cấp 3 • Thần Thú', ring: 'border-amber-400', glow: '0 0 18px rgba(251,191,36,0.9)' }
    ];

    var PETS = [
        {
            id: 'usagi',
            emoji: '🐰',
            name: 'Thỏ Usagi Ngộ Nghĩnh',
            stageNames: ['Usagi Tinh Nghịch', 'Usagi Hiệp Sĩ Sao', 'Usagi Hoàng Gia'],
            rarity: 'epic',
            collection: 'anime',
            price: 35000,
            desc: 'Siêu lầy lội, tiếp năng lượng vui vẻ mọi kỳ thi',
            img: 'assets/mall/pets/pet_usagi_1.png',
            bg: 'linear-gradient(135deg, #ca8a04, #facc15)',
            ring: '0 0 12px rgba(250,204,21,0.65)',
            lines: {
                start: 'Yahaa! Quẩy tung phòng thi thôi nào! 🐰✨',
                correct: 'Đỉnh nóc kịch trần luôn! Chuẩn không cần chỉnh! 🌟',
                wrong: 'Úi chà trượt nhẹ rồi, để Usagi ghi sổ ôn lại nhé!',
                combo: 'Cháy quá cháy quá! Không ai cản nổi! 🔥🚀'
            }
        },
        {
            id: 'owl',
            emoji: '🦉',
            name: 'Cú Đêm Học Giả',
            stageNames: ['Cú Nhỏ Học Giả', 'Cú Pháp Sư', 'Đại Hiền Triết Cú'],
            rarity: 'common',
            collection: 'academy',
            price: 0,
            desc: 'Thông thái, đồng hành cùng bạn mọi kỳ thi',
            img: 'assets/mall/pets/pet_owl.jpg',
            bg: 'linear-gradient(135deg, #312e81, #4f46e5)',
            ring: '0 0 12px rgba(99,102,241,0.55)',
            lines: {
                start: 'Bình tĩnh đọc kỹ đề nhé, chúc làm tốt!',
                correct: 'Tuyệt vời! Chính xác hoàn toàn ✨',
                wrong: 'Chưa đúng rồi, đã lưu vào Sổ tay ôn lại!',
                combo: 'Đang cháy cực mạnh! 🔥'
            }
        },
        {
            id: 'cat',
            emoji: '🐺',
            name: 'Sói Bạc Lãnh Huyết',
            stageNames: ['Sói Tuyết Nhỏ', 'Sói Bạc Lãnh Huyết', 'Băng Lang Thần Thú'],
            rarity: 'rare',
            collection: 'academy',
            price: 400,
            desc: 'Sắc bén, lạnh lùng chốt trọn điểm 10',
            img: 'assets/mall/pets/pet_wolf.jpg',
            bg: 'linear-gradient(135deg, #0f172a, #0284c7)',
            ring: '0 0 14px rgba(56,189,248,0.65)',
            lines: {
                start: 'Tập trung tối đa, săn trọn điểm 10 nào!',
                correct: 'Chuẩn xác như sói săn mồi! ❄️',
                wrong: 'Sai một nhịp không sao, câu sau gỡ lại ngay!',
                combo: 'Lạnh lùng quét sạch bảng điểm! 🐺'
            }
        },
        {
            id: 'fox',
            emoji: '⚡',
            name: 'Lôi Ưng Tốc Độ',
            stageNames: ['Ưng Điện Nhỏ', 'Lôi Ưng Tốc Độ', 'Thiên Lôi Thần Ưng'],
            rarity: 'rare',
            collection: 'cyber',
            price: 700,
            desc: 'Phản xạ tia chớp, bắt bài mọi bẫy đề',
            img: 'assets/mall/pets/pet_falcon.jpg',
            bg: 'linear-gradient(135deg, #3b0764, #7c3aed)',
            ring: '0 0 14px rgba(168,85,247,0.7)',
            lines: {
                start: 'Tốc độ và chính xác — xuất kích thôi!',
                correct: 'Nhanh như chớp! Bẫy này quá dễ! ⚡',
                wrong: 'Chậm lại 1 giây soi kỹ lời giải nhé!',
                combo: 'Tốc độ ánh sáng! Không gì cản nổi! ⚡'
            }
        },
        {
            id: 'robot',
            emoji: '🤖',
            name: 'Chiến Giáp Cyber AI',
            stageNames: ['Drone AI Mini', 'Chiến Giáp Cyber AI', 'Siêu Trí Tuệ Mecha'],
            rarity: 'epic',
            collection: 'cyber',
            price: 1500,
            desc: 'Mecha công nghệ cao, phân tích chính xác 99.9%',
            img: 'assets/mall/pets/pet_cyber.jpg',
            bg: 'linear-gradient(135deg, #090d16, #0891b2)',
            ring: '0 0 15px rgba(6,182,212,0.75)',
            lines: {
                start: 'Hệ thống Cyber sẵn sàng! Kích hoạt tư duy!',
                correct: 'Xác nhận: Đáp án chuẩn xác 100% 🤖',
                wrong: 'Phát hiện lỗi nhỏ. Đã đồng bộ Sổ tay SRS!',
                combo: 'Hiệu suất vượt ngưỡng! Quá bá đạo! 🚀'
            }
        },
        {
            id: 'dragon',
            emoji: '🐉',
            name: 'Hỏa Long Chiến Thần',
            stageNames: ['Ấu Long Lửa', 'Hỏa Long Chiến Thần', 'Xích Viêm Thần Long'],
            rarity: 'epic',
            collection: 'ancient',
            price: 2500,
            desc: 'Linh thú Cổ Phong tối thượng của các Thủ khoa',
            img: 'assets/mall/pets/pet_dragon.jpg',
            bg: 'linear-gradient(135deg, #450a0a, #ea580c)',
            ring: '0 0 16px rgba(249,115,22,0.8)',
            lines: {
                start: 'Bùng cháy hết mình, quét sạch đề thi!',
                correct: 'Uy lực tuyệt đối! Một phát ăn ngay 🔥',
                wrong: 'Chiến thần cũng có lúc sẩy chân, đứng dậy ngay!',
                combo: 'Bất khả chiến bại! Thống trị đấu trường! 👑'
            }
        },
        {
            id: 'unicorn',
            emoji: '🔥',
            name: 'Phượng Hoàng Bất Tử',
            stageNames: ['Hỏa Điểu Tinh Vân', 'Phượng Hoàng Bất Tử', 'Thái Dương Thần Phượng'],
            rarity: 'legendary',
            collection: 'cosmic',
            price: 4200,
            desc: 'Hào quang hoàng kim — Linh thú Huyền Thoại Vũ Trụ',
            img: 'assets/mall/pets/pet_phoenix.jpg',
            bg: 'linear-gradient(135deg, #78350f, #f59e0b, #ef4444)',
            ring: '0 0 18px rgba(251,191,36,0.9)',
            chestLocked: true,
            lines: {
                start: 'Hào quang tri thức đang tỏa sáng cùng bạn ✨',
                correct: 'Rực rỡ tuyệt đối! Đẳng cấp Thủ khoa! 🌟',
                wrong: 'Tái sinh từ mỗi câu sai — lần sau chắc chắn đúng!',
                combo: 'Hào quang bất tử! Đỉnh cao tri thức! 👑'
            }
        },
        {
            id: 'z_ty',
            emoji: '🐭',
            name: 'Tý Chiêu Tài',
            stageNames: ['Bé Chuột Chiêu Tài', 'Tý Thám Hiểm Đèn Lồng', 'Thiên Lôi Thử Vương'],
            rarity: 'rare',
            collection: 'academy',
            price: 600,
            desc: 'Nhanh trí, tinh anh — Bậc thầy săn mẹo giải nhanh',
            img: 'assets/mall/pets/pet_z_ty_1.png',
            stageImgs: ['assets/mall/pets/pet_z_ty_1.png', 'assets/mall/pets/pet_z_ty_2.png', 'assets/mall/pets/pet_z_ty_3.png'],
            bg: 'linear-gradient(135deg, #78350f, #f59e0b)',
            ring: '0 0 14px rgba(250,204,21,0.72)',
            lines: {
                start: 'Đèn lồng soi sáng rồi, tìm nhanh đáp án chuẩn nào! 🐭',
                correct: 'Tinh mắt quá chủ nhân ơi! Trúng phóc! ✨',
                wrong: 'Suýt nữa thì trúng bẫy, lưu SRS ngay để lần sau không trượt!',
                combo: 'Nhanh như chớp, Vàng rơi đầy túi! 💰'
            }
        },
        {
            id: 'z_suu',
            emoji: '🐃',
            name: 'Sửu Đại Lực',
            stageNames: ['Bê Con Cỏ May Mắn', 'Sửu Chiến Binh Búa Gỗ', 'Ngọc Ngưu Thần Tướng'],
            rarity: 'rare',
            collection: 'ancient',
            price: 800,
            desc: 'Bền bỉ, vững chãi — Cày bài không biết mệt mỏi',
            img: 'assets/mall/pets/pet_z_suu_1.png',
            stageImgs: ['assets/mall/pets/pet_z_suu_1.png', 'assets/mall/pets/pet_z_suu_2.png', 'assets/mall/pets/pet_z_suu_3.png'],
            bg: 'linear-gradient(135deg, #064e3b, #10b981)',
            ring: '0 0 14px rgba(16,185,129,0.75)',
            lines: {
                start: 'Chậm mà chắc, búa ngọc sẵn sàng đập tan câu khó! 🐃',
                correct: 'Vững như bàn thạch! Quá chuẩn xác! 💚',
                wrong: 'Không nản chí! Kiên trì ôn lại 1 lượt là nắm chắc ngay!',
                combo: 'Sức mạnh vô song, không đề nào làm khó được! 🔥'
            }
        },
        {
            id: 'z_dan',
            emoji: '🐯',
            name: 'Dần Hỏa Vương',
            stageNames: ['Hổ Con Nhai Trúc', 'Dần Kiếm Sĩ Lửa', 'Hỏa Hổ Chiến Thần'],
            rarity: 'epic',
            collection: 'ancient',
            price: 1800,
            desc: 'Uy mãnh bùng cháy — Khí chất Chúa Sơn Lâm đấu trường',
            img: 'assets/mall/pets/pet_z_dan_1.png',
            stageImgs: ['assets/mall/pets/pet_z_dan_1.png', 'assets/mall/pets/pet_z_dan_2.png', 'assets/mall/pets/pet_z_dan_3.png'],
            bg: 'linear-gradient(135deg, #7c2d12, #f97316)',
            ring: '0 0 16px rgba(249,115,22,0.82)',
            lines: {
                start: 'Gầm vang đấu trường! Quét sạch điểm 10 nào! 🐯',
                correct: 'Một trảo chốt hạ! Uy lực tuyệt đối! 🔥',
                wrong: 'Chúa sơn lâm không bao giờ bỏ cuộc, phục thù ngay!',
                combo: 'Ngọn lửa chiến thần đang bùng cháy dữ dội! ⚔️'
            }
        },
        {
            id: 'z_mao',
            emoji: '🐱',
            name: 'Mão Linh Miêu',
            stageNames: ['Mèo Tam Thể Cầu May', 'Mão Ninja Cần Câu', 'Thủy Ngọc Linh Miêu'],
            rarity: 'rare',
            collection: 'academy',
            price: 900,
            desc: 'Khéo léo, linh hoạt — Chiêu tài gọi may mắn phòng thi',
            img: 'assets/mall/pets/pet_z_mao_1.png',
            stageImgs: ['assets/mall/pets/pet_z_mao_1.png', 'assets/mall/pets/pet_z_mao_2.png', 'assets/mall/pets/pet_z_mao_3.png'],
            bg: 'linear-gradient(135deg, #0e7490, #38bdf8)',
            ring: '0 0 14px rgba(56,189,248,0.75)',
            lines: {
                start: 'Meo~ Nhẹ nhàng tinh tế, câu nào cũng qua hết! 🐱',
                correct: 'Mượt mà hoàn hảo! Thả tim cho chủ nhân! 💖',
                wrong: 'Meo~ Sai chút xíu thôi, đọc kỹ lại đề là ra ngay!',
                combo: 'Chuỗi combo êm ru như bước chân linh miêu! ✨'
            }
        },
        {
            id: 'z_thin',
            emoji: '🐲',
            name: 'Thìn Thanh Long',
            stageNames: ['Ấu Long Ngọc Bích', 'Thanh Long Pháp Sư', 'Cửu Thiên Thanh Long'],
            rarity: 'legendary',
            collection: 'cosmic',
            price: 4800,
            desc: 'Chân Long 12 Con Giáp — Đạp mây hô phong hoán vũ',
            img: 'assets/mall/pets/pet_z_thin_1.png',
            stageImgs: ['assets/mall/pets/pet_z_thin_1.png', 'assets/mall/pets/pet_z_thin_2.png', 'assets/mall/pets/pet_z_thin_3.png'],
            bg: 'linear-gradient(135deg, #065f46, #10b981, #fbbf24)',
            ring: '0 0 18px rgba(52,211,153,0.92)',
            chestLocked: true,
            lines: {
                start: 'Thanh Long xuất thế! Đỉnh cao bảng vàng gọi tên chủ nhân! 🐲',
                correct: 'Khí phách Chân Long! Chính xác tuyệt đối! 🌟',
                wrong: 'Ghi nhớ lỗi này để vươn mình hóa rồng mạnh mẽ hơn!',
                combo: 'Đạp mây vượt gió, thống trị toàn trường! 👑'
            }
        },
        {
            id: 'z_ran',
            emoji: '🐍',
            name: 'Tỵ Ngọc Xà',
            stageNames: ['Bé Rắn Mũ Trạng', 'Tỵ Lữ Khách Đèn Ngọc', 'Thanh Xà Tiên Tôn'],
            rarity: 'epic',
            collection: 'ancient',
            price: 1600,
            desc: 'Mưu trí, sắc sảo — Nhìn thấu mọi câu hỏi đánh đố',
            img: 'assets/mall/pets/pet_z_ran_1.png',
            stageImgs: ['assets/mall/pets/pet_z_ran_1.png', 'assets/mall/pets/pet_z_ran_2.png', 'assets/mall/pets/pet_z_ran_3.png'],
            bg: 'linear-gradient(135deg, #065f46, #2dd4bf)',
            ring: '0 0 15px rgba(45,212,191,0.8)',
            lines: {
                start: 'Mắt ngọc soi rõ từng từ khóa, không bẫy nào qua mặt được! 🐍',
                correct: 'Sắc sảo tuyệt vời! Quá thông minh! 💎',
                wrong: 'Đề gài hơi sâu đấy, lưu lại lần sau ta hóa giải trong 3 giây!',
                combo: 'Tư duy sắc bén như trượng ngọc Thanh Xà! ✨'
            }
        },
        {
            id: 'z_ngo',
            emoji: '🐴',
            name: 'Ngọ Xích Thố',
            stageNames: ['Ngựa Con Cà Rốt', 'Ngọ Kỵ Sĩ Lửa', 'Xích Thố Thần Mã'],
            rarity: 'epic',
            collection: 'ancient',
            price: 2000,
            desc: 'Mã đáo thành công — Bứt tốc thần sầu về đích đầu tiên',
            img: 'assets/mall/pets/pet_z_ngo_1.png',
            stageImgs: ['assets/mall/pets/pet_z_ngo_1.png', 'assets/mall/pets/pet_z_ngo_2.png', 'assets/mall/pets/pet_z_ngo_3.png'],
            bg: 'linear-gradient(135deg, #9a3412, #fb923c)',
            ring: '0 0 16px rgba(251,146,60,0.85)',
            lines: {
                start: 'Mã đáo thành công! Phi nước đại tới điểm 10 nào! 🐴',
                correct: 'Tốc độ thần sầu! Về đích cực sớm! 🔥',
                wrong: 'Vấp nhẹ một nhịp thôi, tăng tốc vượt qua câu kế tiếp!',
                combo: 'Bốn vó rực lửa, không ai đuổi kịp chủ nhân! ⚡'
            }
        },
        {
            id: 'z_mui',
            emoji: '🐐',
            name: 'Mùi Tiên Dương',
            stageNames: ['Dê Trắng Chuông Vàng', 'Mùi Hiền Giả Đèn Rừng', 'Thảo Mộc Tiên Dương'],
            rarity: 'rare',
            collection: 'academy',
            price: 850,
            desc: 'Ôn hòa, điềm tĩnh — Giữ tâm lý vững vàng suốt giờ thi',
            img: 'assets/mall/pets/pet_z_mui_1.png',
            stageImgs: ['assets/mall/pets/pet_z_mui_1.png', 'assets/mall/pets/pet_z_mui_2.png', 'assets/mall/pets/pet_z_mui_3.png'],
            bg: 'linear-gradient(135deg, #047857, #6ee7b7)',
            ring: '0 0 14px rgba(110,231,183,0.75)',
            lines: {
                start: 'Hít thở thật sâu, bình tĩnh tự tin là chắc thắng! 🐐',
                correct: 'Nhẹ nhàng mà chuẩn xác 100%! 🌿',
                wrong: 'Không sao đâu, bình tĩnh xem lời giải rồi đi tiếp nhé!',
                combo: 'Tâm tĩnh trí sáng, chuỗi đúng lên vùn vụt! ✨'
            }
        },
        {
            id: 'z_than',
            emoji: '🐵',
            name: 'Thân Tề Thiên',
            stageNames: ['Khỉ Con Đào Tiên', 'Thân Hành Giả', 'Tề Thiên Đại Thánh'],
            rarity: 'legendary',
            collection: 'ancient',
            price: 4500,
            desc: '72 phép biến hóa — Đạp Cân Đẩu Vân phá đảo mọi kỳ thi',
            img: 'assets/mall/pets/pet_z_than_1.png',
            stageImgs: ['assets/mall/pets/pet_z_than_1.png', 'assets/mall/pets/pet_z_than_2.png', 'assets/mall/pets/pet_z_than_3.png'],
            bg: 'linear-gradient(135deg, #991b1b, #f59e0b)',
            ring: '0 0 18px rgba(251,191,36,0.92)',
            chestLocked: true,
            lines: {
                start: 'Lão Tôn tới rồi đây! Đề khó cỡ nào cũng hóa giải hết! 🐵',
                correct: 'Một gậy Như Ý chốt gọn đáp án chuẩn! 🔥',
                wrong: 'Hừ, yêu quái bẫy đề này khá đấy, lần sau ta thu phục ngay!',
                combo: 'Cân Đẩu Vân bay vút lên Top 1 toàn trường! 👑'
            }
        },
        {
            id: 'z_dau',
            emoji: '🐔',
            name: 'Dậu Kim Kê',
            stageNames: ['Gà Con Hướng Dương', 'Dậu Kèn Hiệu Bình Minh', 'Thái Dương Kim Kê'],
            rarity: 'epic',
            collection: 'cosmic',
            price: 1900,
            desc: 'Kỷ luật đúng giờ — Đánh thức năng lượng học tập mỗi sáng',
            img: 'assets/mall/pets/pet_z_dau_1.png',
            stageImgs: ['assets/mall/pets/pet_z_dau_1.png', 'assets/mall/pets/pet_z_dau_2.png', 'assets/mall/pets/pet_z_dau_3.png'],
            bg: 'linear-gradient(135deg, #b45309, #facc15)',
            ring: '0 0 16px rgba(250,204,21,0.85)',
            lines: {
                start: 'Ò ó o~ Đánh thức 100% công lực não bộ nào! 🐔',
                correct: 'Rực rỡ như ánh bình minh! Quá đỉnh! ☀️',
                wrong: 'Tỉnh táo lại nào, đọc kỹ từng chữ là thấy đáp án ngay!',
                combo: 'Đôi cánh Kim Kê tỏa sáng khắp bảng xếp hạng! 🌟'
            }
        },
        {
            id: 'z_tuat',
            emoji: '🐶',
            name: 'Tuất Thần Khuyển',
            stageNames: ['Cún Con Chuông Vàng', 'Tuất Vệ Binh Khiên Gỗ', 'Kim Giáp Thần Khuyển'],
            rarity: 'rare',
            collection: 'academy',
            price: 1000,
            desc: 'Trung thành bảo vệ — Giữ vững chuỗi ngày học không đứt đoạn',
            img: 'assets/mall/pets/pet_z_tuat_1.png',
            stageImgs: ['assets/mall/pets/pet_z_tuat_1.png', 'assets/mall/pets/pet_z_tuat_2.png', 'assets/mall/pets/pet_z_tuat_3.png'],
            bg: 'linear-gradient(135deg, #92400e, #fbbf24)',
            ring: '0 0 15px rgba(251,191,36,0.78)',
            lines: {
                start: 'Gâu gâu! Mình luôn ở đây bảo vệ chuỗi thắng của chủ nhân! 🐶',
                correct: 'Quá tuyệt vời chủ nhân ơi! Giữ vững phong độ nhé! 🛡️',
                wrong: 'Đừng lo, mình đã ghi chép lại câu này vào Sổ SRS rồi!',
                combo: 'Khiên vàng bất bại, điểm 10 trong tầm tay! 🏆'
            }
        },
        {
            id: 'z_hoi',
            emoji: '🐷',
            name: 'Hợi Phúc Lộc',
            stageNames: ['Heo Hồng Thỏi Vàng', 'Hợi Lữ Khách Túi Vàng', 'Thiên Bồng Phúc Lộc'],
            rarity: 'epic',
            collection: 'cosmic',
            price: 2200,
            desc: 'Phúc lộc sung túc — Vui vẻ xả stress, rinh Vàng đầy rương',
            img: 'assets/mall/pets/pet_z_hoi_1.png',
            stageImgs: ['assets/mall/pets/pet_z_hoi_1.png', 'assets/mall/pets/pet_z_hoi_2.png', 'assets/mall/pets/pet_z_hoi_3.png'],
            bg: 'linear-gradient(135deg, #9d174d, #f472b6, #fbbf24)',
            ring: '0 0 16px rgba(244,114,182,0.85)',
            lines: {
                start: 'Học vui thì điểm mới cao, rinh thật nhiều Vàng nào! 🐷',
                correct: 'Chuẩn không cần chỉnh! Lộc Vàng tới rồi! 💰',
                wrong: 'Cười lên nào, sai 1 câu để nhớ mãi không bao giờ quên!',
                combo: 'Phúc lộc tràn đầy, may mắn ngập tràn! 🎉'
            }
        }
    ];

    /* ------------------------------------------------------------------------
     * GIAN HANG 3: BANNER HO SO, GIAO DIEN NEN & HAO QUANG TEN
     * ------------------------------------------------------------------------ */
    var BANNERS = [
        { id: 'banner-default', name: 'Thẻ Học Viện Chuẩn', desc: 'Sân trường Học Viện Tri Thức rực rỡ nắng sớm', price: 0, rarity: 'common', collection: 'academy', bg: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', img: 'assets/mall/banners/banner_default.jpg' },
        { id: 'banner-academy', name: 'Thư Viện Hoàng Gia', desc: 'Đại sảnh Thư Viện mái vòm tinh tú & cổ thư hoàng kim', price: 300, rarity: 'rare', collection: 'academy', bg: 'linear-gradient(135deg, #172554, #1d4ed8, #d97706)', img: 'assets/mall/banners/banner_academy.jpg' },
        { id: 'banner-cyber', name: 'Đấu Trường Neon', desc: 'Đấu trường Esports tương lai với lưới hologram tím lam', price: 500, rarity: 'rare', collection: 'cyber', bg: 'linear-gradient(135deg, #090d16, #6d28d9, #06b6d4)', img: 'assets/mall/banners/banner_cyber.jpg' },
        { id: 'banner-ancient', name: 'Long Phụng Trình Tường', desc: 'Tiên cung mái ngói hoàng kim trên biển mây Cổ Phong', price: 800, rarity: 'epic', collection: 'ancient', bg: 'linear-gradient(135deg, #450a0a, #b91c1c, #f59e0b)', img: 'assets/mall/banners/banner_ancient.jpg' },
        { id: 'banner-anime2d', name: 'Sân Trường Hoa Anh Đào', desc: 'Sân thượng học đường Anime 2D ngập tràn sắc hoa anh đào', price: 900, rarity: 'epic', collection: 'anime2d', bg: 'linear-gradient(135deg, #831843, #f43f5e, #fb923c)', img: 'assets/mall/banners/banner_anime2d.jpg' },
        { id: 'banner-cosmic', name: 'Dải Ngân Hà Vô Cực', desc: 'Tinh vân xoắn ốc & vòng thiên văn hoàng kim Huyền Thoại', price: 1500, rarity: 'legendary', collection: 'cosmic', bg: 'linear-gradient(135deg, #020617, #312e81, #a21caf, #f59e0b)', img: 'assets/mall/banners/banner_cosmic.jpg' },
        {
            id: 'banner-z-aries',
            name: '♈ Bạch Dương Tinh Không',
            desc: 'Cung Lửa tiên phong (21/3 – 19/4) • Thần Dương dưới ánh trăng cực quang',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'fire',
            dateRange: '21/03 – 19/04',
            startMD: [3, 21],
            endMD: [4, 19],
            bg: 'linear-gradient(135deg, #451a03 0%, #9a3412 52%, #1e1b4b 100%)',
            img: 'assets/mall/banners/banner_z_aries.jpg'
        },
        {
            id: 'banner-z-taurus',
            name: '♉ Kim Ngưu Ngọc Điện',
            desc: 'Cung Đất bền bỉ (20/4 – 20/5) • Thần Ngưu ngọc lục bảo dưới trời sao',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'earth',
            dateRange: '20/04 – 20/05',
            startMD: [4, 20],
            endMD: [5, 20],
            bg: 'linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_taurus.jpg'
        },
        {
            id: 'banner-z-gemini',
            name: '♊ Song Tử Ngân Hà',
            desc: 'Cung Khí linh hoạt (21/5 – 21/6) • Song sinh ánh bạc giữa dải cực quang',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'air',
            dateRange: '21/05 – 21/06',
            startMD: [5, 21],
            endMD: [6, 21],
            bg: 'linear-gradient(135deg, #0c4a6e 0%, #3730a3 52%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_gemini.jpg'
        },
        {
            id: 'banner-z-cancer',
            name: '♋ Nguyệt Quang Cự Giải',
            desc: 'Cung Nước sâu lắng (22/6 – 22/7) • Biển đêm pha lê & trăng tròn ngọc trai',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'water',
            dateRange: '22/06 – 22/07',
            startMD: [6, 22],
            endMD: [7, 22],
            bg: 'linear-gradient(135deg, #083344 0%, #155e75 50%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_cancer.jpg'
        },
        {
            id: 'banner-z-leo',
            name: '♌ Thái Dương Sư Vương',
            desc: 'Cung Lửa kiêu hãnh (23/7 – 22/8) • Sư Tử hoàng kim dưới vầng trăng sáng',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'fire',
            dateRange: '23/07 – 22/08',
            startMD: [7, 23],
            endMD: [8, 22],
            bg: 'linear-gradient(135deg, #451a03 0%, #b45309 50%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_leo.jpg'
        },
        {
            id: 'banner-z-virgo',
            name: '♍ Thánh Nữ Tinh Tú',
            desc: 'Cung Đất thuần khiết (23/8 – 22/9) • Đôi cánh ánh sao & nhành lúa vàng',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'earth',
            dateRange: '23/08 – 22/09',
            startMD: [8, 23],
            endMD: [9, 22],
            bg: 'linear-gradient(135deg, #064e3b 0%, #1e3a5f 52%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_virgo.jpg'
        },
        {
            id: 'banner-z-libra',
            name: '♎ Cán Cân Thiên Bình',
            desc: 'Cung Khí hài hòa (23/9 – 23/10) • Cán cân hoàng kim cân bằng tinh cầu',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'air',
            dateRange: '23/09 – 23/10',
            startMD: [9, 23],
            endMD: [10, 23],
            bg: 'linear-gradient(135deg, #312e81 0%, #4c1d95 52%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_libra.jpg'
        },
        {
            id: 'banner-z-scorpio',
            name: '♏ Huyền Ảnh Thiên Yết',
            desc: 'Cung Nước bí ẩn (24/10 – 22/11) • Tinh vân tím hồng giữa trời sao sâu thẳm',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'water',
            dateRange: '24/10 – 22/11',
            startMD: [10, 24],
            endMD: [11, 22],
            bg: 'linear-gradient(135deg, #3b0764 0%, #701a75 50%, #090d16 100%)',
            img: 'assets/mall/banners/banner_z_scorpio.jpg'
        },
        {
            id: 'banner-z-sagittarius',
            name: '♐ Cung Thủ Tinh Không',
            desc: 'Cung Lửa tự do (23/11 – 21/12) • Mũi tên sao băng xé màn đêm cực quang',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'fire',
            dateRange: '23/11 – 21/12',
            startMD: [11, 23],
            endMD: [12, 21],
            bg: 'linear-gradient(135deg, #1e1b4b 0%, #6d28d9 52%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_sagittarius.jpg'
        },
        {
            id: 'banner-z-capricorn',
            name: '♑ Ma Kết Đỉnh Pha Lê',
            desc: 'Cung Đất kiên định (22/12 – 19/1) • Thần Dê Biển trên đỉnh núi ánh sao',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'earth',
            dateRange: '22/12 – 19/01',
            startMD: [12, 22],
            endMD: [1, 19],
            bg: 'linear-gradient(135deg, #042f2e 0%, #115e59 50%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_capricorn.jpg'
        },
        {
            id: 'banner-z-aquarius',
            name: '♒ Bảo Bình Suối Sao',
            desc: 'Cung Khí sáng tạo (20/1 – 18/2) • Bình pha lê rót dòng ngân hà rực sáng',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'air',
            dateRange: '20/01 – 18/02',
            startMD: [1, 20],
            endMD: [2, 18],
            bg: 'linear-gradient(135deg, #082f49 0%, #0284c7 50%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_aquarius.jpg'
        },
        {
            id: 'banner-z-pisces',
            name: '♓ Song Ngư Bể Sao',
            desc: 'Cung Nước mộng mơ (19/2 – 20/3) • Đôi cá ánh sáng giữa đại dương cực quang',
            price: 1800,
            rarity: 'epic',
            zodiac: true,
            element: 'water',
            dateRange: '19/02 – 20/03',
            startMD: [2, 19],
            endMD: [3, 20],
            bg: 'linear-gradient(135deg, #172554 0%, #4338ca 50%, #0f172a 100%)',
            img: 'assets/mall/banners/banner_z_pisces.jpg'
        }
    ];

    var THEMES = [
        { id: 'default', icon: '🌤️', name: 'Sáng Mặc Định', desc: 'Nền chuyển sắc dịu mắt tiêu chuẩn', price: 0, collection: 'academy', preview: 'linear-gradient(135deg,#e0e7ff,#fce7f3)' },
        { id: 'ice', icon: '🏔️', name: 'Tuyết Băng Học Viện', desc: 'Mát lạnh, tỉnh táo khi ôn thi', price: 400, collection: 'academy', preview: 'linear-gradient(135deg,#bae6fd,#e0f2fe)' },
        { id: 'cyber', icon: '⚡', name: 'Cyber Neon', desc: 'Phong cách Esports công nghệ tương lai', price: 650, collection: 'cyber', preview: 'linear-gradient(135deg,#0f172a,#164e63,#4c1d95)' },
        { id: 'ancient', icon: '🏮', name: 'Hỏa Diệm Cổ Phong', desc: 'Đỏ son hoàng kim khí chất Kiếm Hiệp', price: 700, collection: 'ancient', preview: 'linear-gradient(135deg,#1c1917,#7f1d1d,#b45309)' },
        { id: 'space', icon: '🌌', name: 'Vũ Trụ Đêm', desc: 'Không gian thiên hà tập trung sâu', price: 800, collection: 'cosmic', preview: 'linear-gradient(135deg,#090d16,#312e81)' }
    ];

    var AURAS = [
        { id: 'default', name: 'Tên Mặc Định', desc: 'Màu xanh tiêu chuẩn', price: 0, cls: 'text-blue-600' },
        { id: 'gold', name: '✨ Ánh Kim Hoàng Gia', desc: 'Tên phát sáng ánh vàng rực rỡ', price: 350, cls: 'aura-gold' },
        { id: 'fire', name: '🔥 Hỏa Diệm Chiến Thần', desc: 'Tên rực lửa nổi bật', price: 600, cls: 'aura-fire' },
        { id: 'rainbow', name: '🌈 Hào Quang Cầu Vồng', desc: 'Hiệu ứng đa sắc độc quyền', price: 1200, cls: 'aura-rainbow' }
    ];
    /* ------------------------------------------------------------------------
     * GIAN HANG 3B: DANH HIEU ESPORTS (PRO TITLES) & HIEU UNG XUAT TRAN ARENA
     * ------------------------------------------------------------------------ */
    var PRO_TITLES = [
        { id: 'title_scholar', name: 'Học Bá Tốc Độ', desc: 'Tốc độ giải đề vượt trội mọi bảng đấu', rarity: 'common', price: 300, icon: '⚡', cssClass: 'ep-title-common' },
        { id: 'title_sniper', name: 'Xạ Thủ Trắc Nghiệm', desc: 'Nhắm chuẩn từng đáp án, không trượt một câu', rarity: 'rare', price: 800, icon: '🎯', cssClass: 'ep-title-rare' },
        { id: 'title_boss_slayer', name: 'Kẻ Hủy Diệt Boss', desc: 'Ác mộng của mọi Boss lớp cuối tuần', rarity: 'epic', price: 1800, icon: '🔥', cssClass: 'ep-title-epic' },
        { id: 'title_emperor', name: 'Chiến Thần Bất Bại', desc: 'Danh hiệu Huyền Thoại dành cho Thủ khoa Arena', rarity: 'legendary', price: 3500, icon: '👑', cssClass: 'ep-title-legend' }
    ];

    var ENTRANCE_VFX = [
        { id: 'vfx_cyber_bolt', name: 'Sét Cyber Phá Không', desc: 'Tia sét xanh lam quét ngang sảnh chờ khi bạn bước vào Arena', rarity: 'rare', price: 1200, color: '#06b6d4', sound: 'thunder', style: 'cyber', icon: '⚡' },
        { id: 'vfx_usagi_party', name: 'Cơn Bão Sao Usagi', desc: 'Mưa sao vàng tinh nghịch và hào quang vui nhộn khuấy động sảnh chờ', rarity: 'rare', price: 1500, color: '#facc15', sound: 'chime', style: 'usagi', icon: '🐰' },
        { id: 'vfx_sakura_storm', name: 'Bão Hoa Anh Đào', desc: 'Cơn mưa cánh hoa anh đào rực rỡ chào đón tại Arena', rarity: 'epic', price: 2200, color: '#f472b6', sound: 'chime', style: 'sakura', icon: '🌸' },
        { id: 'vfx_inferno_flame', name: 'Địa Ngục Viêm Long', desc: 'Cột lửa đỏ rực bùng phát cùng tàn lửa rực cháy toàn sảnh Arena', rarity: 'epic', price: 3200, color: '#ef4444', sound: 'thunder', style: 'inferno', icon: '🔥' },
        { id: 'vfx_golden_throne', name: 'Hào Quang Đế Vương', desc: 'Spotlight Hoàng Kim tối thượng chấn động toàn phòng thi', rarity: 'legendary', price: 4500, color: '#f59e0b', sound: 'fanfare', style: 'gold', icon: '👑' },
        { id: 'vfx_jade_dragon', name: 'Thanh Long Giáng Thế', desc: 'Sóng năng lượng Ngọc Bích cùng cổ trận Long Thần uy nghi giáng lâm', rarity: 'legendary', price: 6500, color: '#10b981', sound: 'fanfare', style: 'dragon', icon: '🐉' },
        { id: 'vfx_cosmic_void', name: 'Hố Đen Tinh Hà', desc: 'Vòng xoáy vũ trụ và mưa sao băng ngũ sắc dành riêng cho Chí Tôn', rarity: 'legendary', price: 8500, color: '#8b5cf6', sound: 'fanfare', style: 'cosmic', icon: '🌌' }
    ];

    /* ------------------------------------------------------------------------
     * GIAN HANG 4: VAT PHAM TRO GIUP & THE TANG TOC (BOOSTERS)
     * ------------------------------------------------------------------------ */
    var POWERUPS = [
        { id: 'fifty', icon: '✂️', name: 'Trợ giúp 50/50', desc: 'Ẩn ngay 2 đáp án sai của câu trắc nghiệm', price: 30, kind: 'exam' },
        { id: 'shield', icon: '🛡️', name: 'Khiên Bảo Vệ', desc: 'Đỡ 1 lần trả lời sai, giữ nguyên Tim/Giây/Combo', price: 40, kind: 'exam' },
        { id: 'freeze', icon: '❄️', name: 'Đóng Băng 15s', desc: 'Tạm dừng đồng hồ đếm ngược 15 giây', price: 35, kind: 'exam' },
        { id: 'streak_save', icon: '🔥', name: 'Thẻ Bảo Toàn Chuỗi', desc: 'Tự động cứu chuỗi điểm danh 7 ngày nếu lỡ quên 1 ngày', price: 350, kind: 'booster' },
        { id: 'gold_x2', icon: '💰', name: 'Thẻ x2 Vàng (15 phút)', desc: 'Nhân đôi toàn bộ Vàng nhận từ bài luyện tập trong 15 phút', price: 200, kind: 'booster' },
        { id: 'boss_x2', icon: '⚔️', name: 'Thẻ x2 Sát Thương Boss', desc: 'Nhân đôi sát thương đánh Boss lớp trong 15 phút', price: 150, kind: 'booster' }
    ];

    /* ------------------------------------------------------------------------
     * GIAN HANG 5: QUA CONG DONG (SOCIAL FLEXING) & RUONG PITY 10/10
     * ------------------------------------------------------------------------ */
    var SOCIAL_ITEMS = [
        {
            id: 'class_fireworks',
            icon: '🎆',
            name: 'Pháo Hoa Mưa Vàng Cả Lớp',
            desc: 'Bắn pháo hoa toàn lớp đang online — mỗi bạn nhặt ngay +10 💰!',
            price: 500,
            rewardPerStudent: 10
        },
        {
            id: 'class_shoutout',
            icon: '📢',
            name: 'Loa Phát Thanh Vinh Danh',
            desc: 'Phát thông điệp chúc mừng hoặc thách đấu lên đầu màn hình lớp (5 phút)',
            price: 150
        }
    ];

    var CHESTS = {
        silver: {
            id: 'silver',
            name: 'Rương May Mắn',
            rarity: 'rare',
            price: 150,
            desc: 'Nhận gói 2–4 Vật phẩm Trợ giúp, Thẻ x2 Vàng hoặc túi Vàng 100–220 💰!'
        },
        elite: {
            id: 'elite',
            name: 'Rương Tinh Anh',
            rarity: 'epic',
            price: 500,
            pityMax: 10,
            desc: 'Cơ hội trúng Avatar & Linh Thú bậc Hiếm / Sử Thi + Bảo hiểm Pity 10/10 chắc chắn ra đồ Sử Thi! (Đồ Huyền Thoại chỉ mở bằng thực lực).'
        }
    };
    /* ------------------------------------------------------------------------
     * GIAI DOAN 2: LO REN MANH VO TINH HOA (CHONG QUAY TRUNG GACHA)
     * ------------------------------------------------------------------------ */
    var SHARD_VALUES = {
        common: 15,
        rare: 40,
        epic: 100,
        legendary: 250
    };

    var FORGE_RECIPES = [
        { id: 'fg_avt_ac_leg', kind: 'avatar', targetId: 'avt-ac-leg', shards: 320, tag: 'Huyền Thoại' },
        { id: 'fg_avt_cy_leg', kind: 'avatar', targetId: 'frame-thunder', shards: 340, tag: 'Huyền Thoại' },
        { id: 'fg_avt_ani_leg', kind: 'avatar', targetId: 'avt-ani-leg', shards: 350, tag: 'Huyền Thoại' },
        { id: 'fg_pet_thin', kind: 'pet', targetId: 'z_thin', shards: 300, tag: 'Huyền Thoại' },
        { id: 'fg_pet_than', kind: 'pet', targetId: 'z_than', shards: 280, tag: 'Huyền Thoại' },
        { id: 'fg_title_emp', kind: 'title', targetId: 'title_emperor', shards: 200, tag: 'Danh Hiệu' },
        { id: 'fg_vfx_gold', kind: 'entrance', targetId: 'vfx_golden_throne', shards: 260, tag: 'Xuất Trận' },
        { id: 'fg_gold_pack', kind: 'gold', targetId: 'gold_500', name: 'Túi 500 Vàng Tinh Luyện', icon: '💰', desc: 'Chuyển hóa 80 Mảnh Vỡ thành 500 Vàng ngay lập tức', shards: 80, goldAmount: 500, tag: 'Quy Đổi' }
    ];

    /* ------------------------------------------------------------------------
     * GIAN HANG 6: KE QUA THUC TE (MAC DINH — GV TUY CHINH TU ADMIN.HTML)
     * ------------------------------------------------------------------------ */
    var REAL_REWARDS_DEFAULT = [
        { id: 'rw_seat', icon: '🪑', name: 'Đặc quyền Chọn Chỗ Ngồi 1 Tuần', desc: 'Đổi phiếu gửi Giáo viên chủ nhiệm duyệt', price: 1200, stock: 5 },
        { id: 'rw_duty', icon: '🧹', name: 'Thẻ Miễn 1 Lần Trực Nhật', desc: 'Có hiệu lực trong tuần học hiện tại', price: 1500, stock: 5 },
        { id: 'rw_bonus', icon: '⭐', name: 'Phiếu +0.5 Điểm Khuyến Khích', desc: 'Áp dụng cho 1 bài kiểm tra miệng/15 phút theo quy định GV', price: 2500, stock: 3 },
        { id: 'rw_gift', icon: '🎁', name: 'Quà Tặng Bất Ngờ Từ Giáo Viên', desc: 'Sổ tay / Bút VIP / Trà sữa trao trực tiếp trên lớp', price: 3500, stock: 2 }
    ];

    /* ------------------------------------------------------------------------
     * HAM TIEN ICH DUNG CHUNG (ES5 SAFE FOR IOS 12)
     * ------------------------------------------------------------------------ */
    function findById(list, id) {
        if (!list || !id) return null;
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === id) return list[i];
        }
        return null;
    }

    function isDirectUrl(s) {
        if (!s || typeof s !== 'string') return false;
        return s.indexOf('http://') === 0 || s.indexOf('https://') === 0 || s.indexOf('data:image/') === 0;
    }

    function getAvatar(id) {
        if (isDirectUrl(id)) {
            return {
                id: id,
                name: 'Avatar Độc Bản',
                desc: 'Chế tác riêng tại Xưởng Triệu Hồi Vô Tận',
                price: 300,
                rarity: 'epic',
                collection: 'cosmic',
                icon: id
            };
        }
        return findById(AVATARS, id) || AVATARS[0];
    }

    function mergeListUnique(targetArr, cloudMap, kind) {
        if (!cloudMap || typeof cloudMap !== 'object') return;
        var keys = Object.keys(cloudMap);
        for (var i = 0; i < keys.length; i++) {
            var it = cloudMap[keys[i]];
            if (!it || typeof it !== 'object' || !it.id || it.active === false) continue;
            var exists = false;
            for (var j = 0; j < targetArr.length; j++) {
                if (targetArr[j].id === it.id) {
                    // Bao ve 30 Avatar & 18 Linh Thu goc V3.0: khong cho du lieu .jpg cu tren Firebase ghi de
                    if (!targetArr[j].isCloud) {
                        var safePatch = Object.assign({}, it);
                        if (kind === 'avatar' && targetArr[j].icon && targetArr[j].icon.indexOf('.png') !== -1) {
                            delete safePatch.icon;
                            delete safePatch.fullImg;
                            delete safePatch.name;
                            delete safePatch.desc;
                            delete safePatch.rarity;
                            delete safePatch.price;
                        }
                        if (kind === 'pet' && targetArr[j].img && targetArr[j].img.indexOf('.png') !== -1) {
                            delete safePatch.img;
                            delete safePatch.stageImgs;
                        }
                        if (kind === 'banner' && targetArr[j].img) {
                            delete safePatch.img;
                        }
                        targetArr[j] = Object.assign({}, targetArr[j], safePatch);
                    } else {
                        targetArr[j] = Object.assign({}, targetArr[j], it);
                    }
                    exists = true;
                    break;
                }
            }
            if (!exists) {
                var clean = Object.assign({}, it, { isCloud: true });
                if (kind === 'avatar' && !clean.icon) clean.icon = clean.img || 'assets/mall/avatars/avt_default.jpg';
                if (kind === 'pet' && !clean.img) clean.img = clean.icon || 'assets/mall/pets/pet_owl.jpg';
                if (kind === 'banner' && !clean.bg) clean.bg = 'linear-gradient(135deg,#1e3a8a,#3b82f6)';
                targetArr.push(clean);
            }
        }
    }

    function mergeDynamicCatalog(cloudObj) {
        if (!cloudObj || typeof cloudObj !== 'object') return;
        if (cloudObj.avatars) mergeListUnique(AVATARS, cloudObj.avatars, 'avatar');
        if (cloudObj.pets) mergeListUnique(PETS, cloudObj.pets, 'pet');
        if (cloudObj.banners) mergeListUnique(BANNERS, cloudObj.banners, 'banner');
    }

    function getFrame(id) {
        return findById(FRAMES, id) || FRAMES[0];
    }

    function getPet(id) {
        return findById(PETS, id) || PETS[0];
    }

    function getBanner(id) {
        return findById(BANNERS, id) || BANNERS[0];
    }
    function getTitle(id) {
        if (!id) return null;
        return findById(PRO_TITLES, id);
    }

    function getEntrance(id) {
        if (!id) return null;
        return findById(ENTRANCE_VFX, id);
    }

    function escHtml(s) {
        return String(s || '').replace(/[&<>'"]/g, function (t) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[t];
        });
    }

    function renderTitleBadge(titleId, size) {
        var t = getTitle(titleId);
        if (!t) return '';
        var szCls = size === 'xs' ? ' ep-title-xs' : (size === 'lg' ? ' ep-title-lg' : '');
        return '<span class="ep-title-badge ' + escHtml(t.cssClass || 'ep-title-common') + szCls + '">' +
            '<span class="ep-title-ico">' + escHtml(t.icon || '✦') + '</span> ' + escHtml(t.name) +
        '</span>';
    }

    function getPetStage(totalCorrect) {
        var n = Number(totalCorrect) || 0;
        var cur = PET_STAGES[0];
        for (var i = 0; i < PET_STAGES.length; i++) {
            if (n >= PET_STAGES[i].minCorrect) cur = PET_STAGES[i];
        }
        return cur;
    }

    function getPetStageImage(petId, stageOrCorrect) {
        var pet = getPet(petId);
        var st = Number(stageOrCorrect) || 1;
        if (st > 3) st = getPetStage(st).stage;
        st = Math.max(1, Math.min(3, st));
        if (pet && Array.isArray(pet.stageImgs) && pet.stageImgs[st - 1]) {
            return pet.stageImgs[st - 1];
        }
        return (pet && pet.img) ? pet.img : 'assets/mall/pets/pet_owl.jpg';
    }

    function getCollectionBonus(studentInfo) {
        if (!studentInfo) return { activeSets: [], goldBonusPct: 0 };
        var ownedAvt = Array.isArray(studentInfo.unlockedFrames) ? studentInfo.unlockedFrames : [];
        var ownedPets = Array.isArray(studentInfo.unlockedMascots) ? studentInfo.unlockedMascots : [];
        var ownedThemes = Array.isArray(studentInfo.unlockedThemes) ? studentInfo.unlockedThemes : [];
        var activeSets = [];
        var colKeys = Object.keys(COLLECTIONS);

        for (var i = 0; i < colKeys.length; i++) {
            var ck = colKeys[i];
            var hasAvt = false, hasPet = false, hasTheme = false;
            for (var a = 0; a < AVATARS.length; a++) {
                if (AVATARS[a].collection === ck && ownedAvt.indexOf(AVATARS[a].id) !== -1) { hasAvt = true; break; }
            }
            for (var p = 0; p < PETS.length; p++) {
                if (PETS[p].collection === ck && ownedPets.indexOf(PETS[p].id) !== -1) { hasPet = true; break; }
            }
            for (var t = 0; t < THEMES.length; t++) {
                if (THEMES[t].collection === ck && ownedThemes.indexOf(THEMES[t].id) !== -1) { hasTheme = true; break; }
            }
            if (hasAvt && hasPet && hasTheme) activeSets.push(ck);
        }
        return { activeSets: activeSets, goldBonusPct: activeSets.length > 0 ? 5 : 0 };
    }

    function getSoulLink(studentInfo) {
        if (!studentInfo) return { active: false, goldBonusPct: 0, bossDmgPct: 0, label: '' };
        var avt = getAvatar(studentInfo.avatar || studentInfo.frame || 'frame-default');
        var petId = studentInfo.mascot || 'owl';
        var pet = getPet(petId);
        var matched = false;
        if (avt && Array.isArray(avt.soulPets) && avt.soulPets.indexOf(petId) !== -1) {
            matched = true;
        } else if (avt && pet && avt.collection && pet.collection && avt.collection === pet.collection) {
            matched = true;
        }
        if (!matched) return { active: false, goldBonusPct: 0, bossDmgPct: 0, label: '' };
        return {
            active: true,
            goldBonusPct: 5,
            bossDmgPct: 10,
            label: avt.name + ' × ' + (pet ? pet.name : 'Linh Thú')
        };
    }

    function getVipPassives(studentInfo) {
        var avt = getAvatar(studentInfo ? (studentInfo.avatar || studentInfo.frame) : 'frame-default');
        var rar = RARITIES[avt.rarity] || RARITIES.common;
        var setBonus = getCollectionBonus(studentInfo);
        var soulLink = getSoulLink(studentInfo);
        var now = Date.now();
        var goldBoostActive = studentInfo && Number(studentInfo.goldX2Until || 0) > now;
        var bossBoostActive = studentInfo && Number(studentInfo.bossX2Until || 0) > now;

        return {
            rarity: rar.id,
            rarityLabel: rar.label,
            goldBonusPct: (rar.passives.goldBonusPct || 0) + setBonus.goldBonusPct + soulLink.goldBonusPct,
            bossDmgPct: (rar.passives.bossDmgPct || 0) + soulLink.bossDmgPct,
            extraWheelSpins: rar.passives.extraWheelSpins || 0,
            arenaLobbyEntry: Boolean(rar.passives.arenaLobbyEntry),
            goldMultiplier: goldBoostActive ? 2 : 1,
            bossMultiplier: bossBoostActive ? 2 : 1,
            activeSets: setBonus.activeSets,
            soulLink: soulLink
        };
    }

    function getDailyFlashSale(dateStr) {
        var dStr = dateStr;
        if (!dStr) {
            var d = new Date();
            dStr = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        }
        var seed = 0;
        for (var i = 0; i < dStr.length; i++) {
            seed = ((seed * 31) + dStr.charCodeAt(i)) % 100000;
        }
        var pool = [];
        for (var a = 0; a < AVATARS.length; a++) {
            if (AVATARS[a].price > 0 && !AVATARS[a].chestLocked) pool.push({ kind: 'avatar', id: AVATARS[a].id, discountPct: 20 });
        }
        for (var p = 0; p < PETS.length; p++) {
            if (PETS[p].price > 0 && !PETS[p].chestLocked) pool.push({ kind: 'pet', id: PETS[p].id, discountPct: 20 });
        }
        for (var t = 0; t < THEMES.length; t++) {
            if (THEMES[t].price > 0) pool.push({ kind: 'theme', id: THEMES[t].id, discountPct: 25 });
        }
        var picks = [];
        for (var k = 0; k < 3 && pool.length > 0; k++) {
            var idx = (seed + k * 7) % pool.length;
            picks.push(pool.splice(idx, 1)[0]);
        }
        return picks;
    }

    root.EDU_MALL = {
        VERSION: '3.2.0',
        COLLECTIONS: COLLECTIONS,
        RARITIES: RARITIES,
        SHARD_VALUES: SHARD_VALUES,
        FORGE_RECIPES: FORGE_RECIPES,
        AVATARS: AVATARS,
        FRAMES: FRAMES,
        PET_STAGES: PET_STAGES,
        PETS: PETS,
        BANNERS: BANNERS,
        THEMES: THEMES,
        AURAS: AURAS,
        PRO_TITLES: PRO_TITLES,
        ENTRANCE_VFX: ENTRANCE_VFX,
        POWERUPS: POWERUPS,
        SOCIAL_ITEMS: SOCIAL_ITEMS,
        CHESTS: CHESTS,
        REAL_REWARDS_DEFAULT: REAL_REWARDS_DEFAULT,
        getAvatar: getAvatar,
        getFrame: getFrame,
        getPet: getPet,
        getBanner: getBanner,
        getCurrentZodiacBannerId: function(dateObj) {
            var d = dateObj || new Date();
            var m = d.getMonth() + 1;
            var day = d.getDate();
            var cur = m * 100 + day;
            var list = this.BANNERS || [];
            for (var i = 0; i < list.length; i++) {
                var b = list[i];
                if (!b || !b.zodiac || !b.startMD || !b.endMD) continue;
                var startVal = b.startMD[0] * 100 + b.startMD[1];
                var endVal = b.endMD[0] * 100 + b.endMD[1];
                if (startVal <= endVal) {
                    if (cur >= startVal && cur <= endVal) return b.id;
                } else {
                    if (cur >= startVal || cur <= endVal) return b.id;
                }
            }
            return '';
        },
        getBannerPriceInfo: function(bannerObj, dateObj) {
            var basePrice = Number(bannerObj && bannerObj.price) || 0;
            var activeZId = this.getCurrentZodiacBannerId(dateObj);
            var isCur = Boolean(bannerObj && bannerObj.id && bannerObj.id === activeZId);
            if (isCur && basePrice > 0) {
                return {
                    originalPrice: basePrice,
                    finalPrice: Math.round(basePrice * 0.8),
                    discountPct: 20,
                    isCurrentZodiac: true
                };
            }
            return {
                originalPrice: basePrice,
                finalPrice: basePrice,
                discountPct: 0,
                isCurrentZodiac: false
            };
        },
        getTitle: getTitle,
        getEntrance: getEntrance,
        renderTitleBadge: renderTitleBadge,
        isDirectUrl: isDirectUrl,
        mergeDynamicCatalog: mergeDynamicCatalog,
        getPetStage: getPetStage,
        getPetStageImage: getPetStageImage,
        getCollectionBonus: getCollectionBonus,
        getSoulLink: getSoulLink,
        getVipPassives: getVipPassives,
        getDailyFlashSale: getDailyFlashSale
    };
})(typeof window !== 'undefined' ? window : this);
