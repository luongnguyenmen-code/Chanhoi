/**
 * ============================================================================
 * CẤU HÌNH TRUNG TÂM — CHANHOI (VALORANT STREAMER BIO-LINK & BLOG)
 * Đã đồng bộ thông tin từ: https://linkbio.co/8051204yXttQf
 * Chỉnh sửa toàn bộ thông tin cá nhân, video nền, link liên hệ, bài blog,
 * crosshair và nhạc nền ngay tại file này!
 * ============================================================================
 */

export const siteConfig = {
  // 1. CẤU HÌNH CHUNG, VIDEO NỀN & TÔNG MÀU AGENT
  meta: {
    siteTitle:'ChanhOi — Valorant Streamer Bio & Gaming Journal',
    defaultAgentTheme:'chanhoi', //'chanhoi' |'coral' |'sage' |'amber'
    backgroundImage:'/images/bg-valorant.jpg',
    // Video nền vòng lặp mượt mà (đặt file.mp4 vào public/video/ để đổi video bất kỳ)
    backgroundVideo:'/video/bg-valorant.mp4',
    enableParticles: true,
    enableCustomCursor: true,
  },

  // 2. MÀN HÌNH CHÀO (SPLASH SCREEN - PHONG CÁCH GUNS.LOL)
  splash: {
    phrases: [
      'click to enter...',
      'hello, lại là ChanhOi đây!',
      'nhấn vào màn hình để vào phòng stream',
    ],
    subtitle:'bật âm lượng nhỏ để nghe nhạc nền SSD (W/n) & xem nền video nhé',
    badgeText:'CHANHOI • VALORANT STREAMER',
  },

  // 3. THÔNG TIN PROFILE TRUNG TÂM (ĐỒNG BỘ TỪ LINKBIO)
  profile: {
    displayName:'ChanhOi',
    fullName:'Bùi Trần Khánh Linh',
    birthYear:'2006',
    occupation:'Làm Việc Tự Do • Streamer',
    avatar:'/images/avatar-chanhoi.jpg',
    status:'ingame', //'online' |'ingame' |'idle' |'dnd'
    statusLabel:'Streaming • VALORANT',
    pronouns:'2006 • she/her',
    location:'Vietnam (SEA)',
    views:'18.9K',
    bioQuote:
      'ChanhOi hiện tại làm Stream (2006) • Chanh không nhận Donate. Link server Discord Cộng Đồng Valorant ở ngay bên dưới ạa.',
    greetingNote: [
      'Hello, lại là ChanhOi đây!',
      'Cảm ơn mọi người rất nhiều vì đã luôn ủng hộ ChanhOi nhaaa',
      'Sự yêu thương của mọi người chính là động lực để ChanhOi tiếp tục cố gắng! Yêu mọi người rất nhiều!',
    ],
    typewriterLines: [
      'Valorant Streamer (2006) | Chanh không nhận Donate',
      'ChanhOi Main • Wingman đặt Spike còn ChanhOi gánh mood cho cả phòng',
      'Làm Việc Tự Do • Giao lưu cùng Cộng Đồng ValoRant mỗi tối',
      'Cảm ơn mọi người đã luôn đồng hành & ủng hộ ChanhOi nhaaa',
    ],
    vcard: {
      fullName:'Bùi Trần Khánh Linh',
      nickname:'ChanhOi',
      title:'Valorant Streamer • Làm Việc Tự Do',
      phone:'0364763934',
      email:'khanhlinh114v@gmail.com',
      website:'https://linkbio.co/8051204yXttQf',
      note:'Hello, lại là ChanhOi đây! Cảm ơn mọi người đã luôn ủng hộ ChanhOi nhaaa.',
    },
  },

  // 4. HỆ THỐNG HUY HIỆU (BADGES CÓ TOOLTIP — BẢNG MÀU SÁNG RÕ NÉT)
  badges: [
    {
      id:'streamer',
      label:'Valorant Streamer',
      tooltip:'Hiện tại đang làm Streamer Valorant & Làm Việc Tự Do',
      icon:'radio',
      color:'#1F7A4C',
    },
    {
      id:'birthyear',
      label:'2006',
      tooltip:'Bùi Trần Khánh Linh (ChanhOi) — Sinh năm 2006',
      icon:'sparkles',
      color:'#D63A49',
    },
    {
      id:'nodonate',
      label:'Không Nhận Donate',
      tooltip:'Chanh không nhận Donate — Chỉ cần mọi người xem stream & ủng hộ vui vẻ là đủ rồi ạa!',
      icon:'heart',
      color:'#15803D',
    },
    {
      id:'agent',
      label:'ChanhOi Main',
      tooltip:'Agent yêu thích: ChanhOi / Clove / Jett • Server SEA / HK / SG',
      icon:'crosshair',
      color:'#B45309',
    },
    {
      id:'community',
      label:'Cộng Đồng Valorant',
      tooltip:'Kênh Discord giao lưu, tìm party bắn chung cùng ChanhOi & mọi người',
      icon:'globe',
      color:'#0F766E',
    },
  ],

  // 5. NÚT NỔI BẬT CHÍNH (LINK SERVER DISCORD CỘNG ĐỒNG VALORANT)
  featuredLink: {
    label:'Cộng Đồng ValoRant',
    subtitle:'Tham gia server Discord giao lưu, tìm team bắn chung cùng ChanhOi',
    url:'https://discord.gg/bcugd4Ez7',
    badge:'JOIN DISCORD',
  },

  // 6. LIÊN KẾT MẠNG XÃ HỘI & LIÊN HỆ CÔNG VIỆC (ĐỒNG BỘ TỪ LINKBIO)
  socials: [
    {
      id:'facebook',
      name:'Facebook',
      handle:'Bùi Trần Khánh Linh',
      type:'link',
      url:'https://www.facebook.com/share/19ejYfjCYd/?mibextid=wwXIfr',
      accent:'#2563EB',
    },
    {
      id:'discord',
      name:'Discord Server',
      handle:'discord.gg/bcugd4Ez7',
      type:'link',
      url:'https://discord.gg/bcugd4Ez7',
      accent:'#4F46E5',
    },
    {
      id:'phone',
      name:'Phone (Mobile)',
      handle:'0364763934',
      type:'copy',
      copyValue:'0364763934',
      toastMessage:'Đã copy số điện thoại: 0364763934',
      accent:'#1F7A4C',
    },
    {
      id:'email',
      name:'Email (Work)',
      handle:'khanhlinh114v@gmail.com',
      type:'copy',
      copyValue:'khanhlinh114v@gmail.com',
      toastMessage:'Đã copy Email công việc: khanhlinh114v@gmail.com',
      accent:'#D63A49',
    },
    {
      id:'vcard',
      name:'Save Contact',
      handle:'Tải danh bạ (.vcf)',
      type:'vcard',
      toastMessage:'Đã tải danh bạ Bùi Trần Khánh Linh (ChanhOi)',
      accent:'#15803D',
    },
    {
      id:'linkbio',
      name:'Linkbio Gốc',
      handle:'linkbio.co/8051204...',
      type:'link',
      url:'https://linkbio.co/8051204yXttQf',
      accent:'#B45309',
    },
  ],

  // 7. THẺ TRẠNG THÁI HOẠT ĐỘNG (DISCORD / VALORANT PRESENCE)
  activity: {
    appName:'VALORANT',
    details:'Giao lưu cùng Cộng Đồng ValoRant',
    state:'Playing Valorant • Chill Queue & Talkshow',
    startMinutesAgo: 32,
    coverImage:'/images/blog-clove.jpg',
    badgeText:'ON STREAM',
  },

  // 8. DANH SÁCH NHẠC NỀN (PLAYLIST)
  playlist: [
    {
      id:'wn-ssd',
      title:'SSD',
      artist:'W/n ft. 267, Nguyenn, PAR SG',
      mood:'Official MP3',
      cover:'/images/avatar-chanhoi.jpg',
      src:'/audio/W_n - SSD ft. (267, Nguyenn, PAR SG) - W_n.mp3',
      synthPreset:'sakura',
    },
    {
      id:'wingman-midnight',
      title:'Wingman Midnight',
      artist:'ChanhOi Lo-Fi Radio',
      mood:'Warm Rhodes • 72 BPM',
      cover:'/images/bg-valorant.jpg',
      src:'',
      synthPreset:'sakura',
    },
    {
      id:'after-stream-chill',
      title:'After Stream Chill',
      artist:'Dreamy Synth Beats',
      mood:'Chill Jazz Chords • 68 BPM',
      cover:'/images/blog-clove.jpg',
      src:'',
      synthPreset:'clove',
    },
  ],

  // 9. TAB NHẬT KÝ / BLOG
  blogPosts: [
    {
      id:'hello-lai-la-chanhoi-day',
      title:'Hello, lại là ChanhOi đây! Chuyện bắt đầu làm Streamer và lập Cộng Đồng ValoRant',
      tag:'#Daily',
      date:'16/12/2026',
      readTime:'3 phút đọc',
      cover:'/images/blog-setup.jpg',
      excerpt:
        'Cảm ơn mọi người rất nhiều vì đã luôn ghé xem stream và trò chuyện cùng ChanhOi mỗi tối. Đây là vài tâm sự nhỏ của Chanh về lý do không nhận donate và tạo server Discord...',
      content: [
        {
          type:'paragraph',
          text:'Hello, lại là ChanhOi đây! Nhiều bạn mới vào kênh hay hỏi vì sao Chanh lại ghi rõ trên bio là không nhận Donate. Đơn giản lắm: mình lên stream trước hết vì thích cảm giác được bắn Valorant vui vẻ và có thêm thật nhiều người bạn hợp cạ.',
        },
        {
          type:'heading',
          text:'Động lực lớn nhất là những lời chào ở khung chat mỗi tối',
        },
        {
          type:'paragraph',
          text:'Có những hôm bắn trượt liên tục muốn tắt máy sớm, nhưng chỉ cần thấy mọi người trêu đùa vui vẻ, rủ vào phòng custom hoặc nhắn "cố lên ChanhOi" là mood lại tăng vọt 200%. Sự yêu thương của mọi người thực sự là động lực lớn nhất để mình tiếp tục cố gắng từng ngày!',
        },
        {
          type:'quote',
          text:'Sự yêu thương của mọi người chính là động lực để ChanhOi tiếp tục cố gắng! Yêu mọi người rất nhiều!',
        },
        {
          type:'tips',
          title:'Vào server Cộng Đồng ValoRant có gì vui?',
          items: [
            'Tìm đồng đội duo / 5-stack đánh rank, swiftplay và unrated chill không toxic.',
            'Cập nhật lịch lên stream sớm nhất và cùng tham gia các buổi custom vui vẻ cuối tuần.',
            'Chia sẻ crosshair, highlights, clip hài hước và tán gẫu đủ chuyện trên đời.',
          ],
        },
      ],
    },
    {
      id:'meo-choi-chanhoi-wingman-cuc-dinh',
      title:'Mẹo chơi cực mượt từ ChanhOi: Dùng Dizzy mở thông tin và đặt Spike an toàn',
      tag:'#Tips',
      date:'11/12/2026',
      readTime:'4 phút đọc',
      cover:'/images/blog-clove.jpg',
      excerpt:
        'Bộ kỹ năng tái sử dụng được cực mạnh khi đánh phối hợp team. Đây là 3 mẹo nhỏ ChanhOi hay áp dụng trên stream mỗi tối!',
      content: [
        {
          type:'paragraph',
          text:'Điểm khiến ChanhOi mê lối chơi Initiator nhất chính là khả năng kiểm soát thông tin liên tục bằng Dizzy (E) và giải phóng tay súng cho cả team nhờ bé Wingman (Q) tự chạy vào đặt hoặc gỡ Spike.',
        },
        {
          type:'heading',
          text:'1. Ném Dizzy lên cao để soi góc thay vì chỉ để flash',
        },
        {
          type:'paragraph',
          text:'Đầu round đừng ngại tung Dizzy cao qua tường ở các khu vực như A Main Ascent hay B Main Sunset. Chỉ cần thấy tia nước bắn ra hướng nào là cả team biết ngay vị trí địch để xử lý, xong lại nhặt cầu về hồi chiêu sau 10 giây siêu lời!',
        },
        {
          type:'heading',
          text:'2. Luôn đi cùng Wingman để bọc lót khi đặt Spike',
        },
        {
          type:'paragraph',
          text:'Thay vì thả Wingman chạy một mình dễ bị bắn hạ sớm, hãy ném thêm Mosh Pit (C) ép địch rời góc kê rồi giữ tâm bọc cho Wingman đặt Spike gọn gàng. Đối thủ sẽ buộc phải chọn giữa bắn Wingman hoặc đấu súng với bạn.',
        },
        {
          type:'quote',
          text:'Bí quyết của ChanhOi là biết nhặt lại mấy bé linh thú đúng lúc — càng cuối round, đội bạn càng áp đảo tài nguyên!',
        },
      ],
    },
    {
      id:'nhat-ky-leo-rank-cung-viewer',
      title:'Nhật ký đêm 5-stack cùng server Discord: Cười đau bụng nhưng vẫn thắng thông 5 trận',
      tag:'#LeoRank',
      date:'06/12/2026',
      readTime:'3 phút đọc',
      cover:'/images/blog-rank.jpg',
      excerpt:
        'Tưởng đâu 5-stack giải trí cuối tuần sẽ toàn pha xử lý hài hước, ai ngờ cả team phối hợp cùng ChanhOi + Clove + Jett mượt bất ngờ và lội ngược dòng 13-11!',
      content: [
        {
          type:'paragraph',
          text:'Tối cuối tuần vừa rồi trên Discord Cộng Đồng ValoRant, tụi mình lập team 5 người bắn chuỗi 5 trận liên tiếp. Map kịch tính nhất là trận Haven bị dẫn trước 4-8 ở lượt phòng thủ nhưng không ai tụt tinh thần cả.',
        },
        {
          type:'paragraph',
          text:'Sang lượt tấn công, mọi người thống nhất đánh chậm lấy thông tin bằng Dizzy rồi mới burst site thật gọn. Cảm giác cả 5 người cùng hô "Nice try!" và ăn mừng lúc chốt hạ 13-11 thực sự là kỷ niệm cực vui trên stream.',
        },
        {
          type:'quote',
          text:'Thắng hay thua đều vui, quan trọng là tìm được những đồng đội hợp cạ để cười thoải mái sau một ngày dài.',
        },
      ],
    },
    {
      id:'nhung-pha-clutch-highlight-tren-stream',
      title:'Tổng hợp những khoảnh khắc Clutch hài hước & Highlight đáng nhớ nhất tháng',
      tag:'#LeoRank',
      date:'29/11/2026',
      readTime:'2 phút đọc',
      cover:'/images/gallery-ace.jpg',
      excerpt:
        'Từ pha Wingman tự gỡ Spike thần kỳ trong làn smoke cho tới pha 4K bằng Mystbloom Phantom khiến khung chat nổ tung.',
      content: [
        {
          type:'paragraph',
          text:'Mỗi lần xem lại mấy clip ngắn viewer cắt gửi trong Discord là mình lại bật cười. Có những round tưởng thua chắc rồi mà Wingman vẫn kịp chạy vào gỡ bom đúng 0.2 giây cuối cùng!',
        },
        {
          type:'paragraph',
          text:'Bạn nào có clip hay hoặc ảnh chụp khoảnh khắc bắn chung cùng ChanhOi nhớ gửi vào kênh #highlights trong Discord Cộng Đồng ValoRant để mình trưng bày thêm ở tab Highlights nhé.',
        },
      ],
    },
  ],

  // 10. TAB VALORANT LOADOUT
  loadout: {
    crosshairs: [
      {
        id:'chanhoi-lime-dot',
        name:'ChanhOi Lime Dot',
        tag:'Main • Tap Vandal',
        description:'Chấm tròn xanh chanh nổi bật cực dễ nhìn trên mọi nền map, căn đầu siêu gọn.',
        code:'0;P;c;8;u;9BE564FF;h;0;d;1;z;3;0b;0;1b;0',
        preview: {
          type:'dot',
          color:'#9BE564',
          dotSize: 5,
          outline: true,
        },
      },
      {
        id:'clean-white-cross',
        name:'Crisp Crosshair (1-4-2-2)',
        tag:'Tryhard • Spray & Tap',
        description:'Tâm chữ thập mảnh cổ điển, cân bằng tốt cả lúc tap lẫn sấy tầm trung.',
        code:'0;s;1;P;c;5;h;0;m;1;0l;4;0o;2;0a;1;0f;0;1b;0;S;c;4;o;1',
        preview: {
          type:'cross',
          color:'#F1EFEA',
          length: 8,
          thickness: 2,
          gap: 4,
          outline: true,
          centerDot: false,
        },
      },
      {
        id:'pastel-flower',
        name:'Sakura Mini Flower',
        tag:'Cute • Chill Swiftplay',
        description:'Tâm hoa hồng phấn xinh xắn cho những trận Swiftplay giao lưu cùng viewer.',
        code:'0;P;c;8;u;F49EA9FF;h;0;d;1;z;1;0t;4;0l;1;0o;2;0a;1;0f;0;1b;0',
        preview: {
          type:'flower',
          color:'#F49EA9',
          length: 4,
          thickness: 4,
          gap: 3,
          centerDot: true,
        },
      },
    ],
    settings: [
      { label:'Mouse DPI', value:'800', sub:'1000Hz Polling' },
      { label:'In-Game Sens', value:'0.32', sub:'Raw Input: ON' },
      { label:'eDPI', value:'256', sub:'Balanced Aim' },
      { label:'Scoped / ADS', value:'1.00', sub:'Match 1:1' },
      { label:'Resolution', value:'1920×1080', sub:'16:9 Native' },
      { label:'Refresh Rate', value:'240 Hz', sub:'Low Latency ON' },
    ],
    gear: [
      { category:'Mouse', name:'Logitech G Pro X Superlight 2', note:'Nhẹ tay, tracking & flick mượt' },
      { category:'Keyboard', name:'Wooting 60HE+ Custom', note:'Rapid Trigger nhạy cực đã' },
      { category:'Mousepad', name:'Artisan Zero Soft', note:'Bề mặt êm tay, kiểm soát tâm chuẩn' },
      { category:'Headset', name:'HyperX Cloud III Wireless', note:'Đeo stream lâu không đau tai' },
      { category:'Monitor', name:'LG UltraGear G4 27G440A-B (240Hz)', note:'27 inch IPS 1ms + Màn phụ Dahua 24 inch 144Hz' },
    ],
    topAgents: [
      {
        name:'ChanhOi',
        role:'Initiator',
        winRate: 62.5,
        kd:'1.22',
        matches: 184,
        accent:'#1F7A4C',
        note:'Tủ số 1 của ChanhOi luôn! Wingman đặt Spike uy tín 100%',
        signature:'Wingman & Thrash',
      },
      {
        name:'Clove',
        role:'Controller',
        winRate: 58.6,
        kd:'1.26',
        matches: 129,
        accent:'#D63A49',
        note:'Thiếu smoke là khóa Clove ngay — vừa bắn thoải mái vừa thả smoke gánh team',
        signature:'Not Dead Yet',
      },
      {
        name:'Jett',
        role:'Duelist',
        winRate: 56.2,
        kd:'1.30',
        matches: 112,
        accent:'#B45309',
        note:'Hôm nào vào tay là lock Jett bay thẳng vào site tạo highlight cho khung chat xem',
        signature:'Blade Storm',
      },
    ],
  },

  // 11. TAB HIGHLIGHTS / GALLERY
  gallery: [
    {
      id:'mystbloom-phantom',
      title:'Mystbloom Phantom — Hồng Sakura',
      category:'Skins',
      tag:'Skin Yêu Thích #1',
      date:'Loadout chính',
      image:'/images/gallery-mystbloom.jpg',
      description:
        'Hiệu ứng hoa anh đào nở rộ mỗi lần kết liễu thực sự là chân ái! Âm thanh bắn êm tai giúp mình sấy Phantom tự tin hơn hẳn.',
      videoUrl:'',
      weapon:'Phantom',
    },
    {
      id:'jett-ace-haven',
      title:'Highlight 1v4 Clutch & Ace trên Stream',
      category:'Clips',
      tag:'Ace Highlight',
      date:'12/12/2026',
      image:'/images/gallery-ace.jpg',
      description:
        'Pha xử lý clutch cực căng ở round quyết định khiến cả kênh chat lẫn Discord reo hò không ngớt!',
      videoUrl:'',
      weapon:'Blade Storm / Vandal',
      duration:'0:28',
    },
    {
      id:'evori-dreamwings',
      title:'Evori Dreamwings — Bộ Sưu Tập Đêm Sao',
      category:'Skins',
      tag:'Favorite Bundle',
      date:'Full Upgrade',
      image:'/images/gallery-dreamwings.jpg',
      description:
        'Mấy bé linh thú nhỏ xinh đi kèm mỗi lần inspect súng làm mấy round eco cũng trở nên siêu dễ thương.',
      videoUrl:'',
      weapon:'Vandal / Ghost',
    },
    {
      id:'night-desk-corner',
      title:'Góc Stream Đêm Khuya — Chill & Lo-Fi',
      category:'Moments',
      tag:'Stream Corner',
      date:'06/12/2026',
      image:'/images/blog-setup.jpg',
      description:
        'Góc nhỏ quen thuộc mỗi tối lên sóng giao lưu cùng Cộng Đồng ValoRant.',
      videoUrl:'',
      weapon:'Setup',
    },
    {
      id:'chanhoi-wingman-clutch',
      title:'Wingman Gỡ Spike Thần Kỳ 0.2s Cuối',
      category:'Clips',
      tag:'Funny Clutch',
      date:'09/12/2026',
      image:'/images/blog-clove.jpg',
      description:
        'Đội bạn tưởng thắng chắc nhưng quên mất bé Wingman vẫn đang chăm chỉ gỡ Spike trong làn smoke!',
      videoUrl:'',
      weapon:'ChanhOi • Wingman',
      duration:'0:22',
    },
    {
      id:'discord-5stack-streak',
      title:'Chuỗi 5 Win Streak Cùng Team Discord',
      category:'Moments',
      tag:'Community Night',
      date:'14/12/2026',
      image:'/images/blog-rank.jpg',
      description:
        'Cảm ơn mọi người trong server Cộng Đồng ValoRant đã cùng tạo nên một buổi tối siêu vui.',
      videoUrl:'',
      weapon:'5-Stack Competitive',
    },
  ],

  // 12. TAB CẤU HÌNH PC (ĐỒNG BỘ TỪ THONGTIN.JPG)
  pcSpecs: {
    summary: 'Intel Core i5-14600KF • PNY RTX 5060 8GB • Dual Monitor 240Hz / 144Hz',
    core: [
      {
        category: 'CPU',
        name: 'Intel Core i5-14600KF',
        detail: 'Up to 5.3GHz • 14 Nhân 20 Luồng • 24MB Cache • 125W',
        icon: 'cpu',
      },
      {
        category: 'VGA / GPU',
        name: 'PNY RTX 5060 8GB ARGB EPIC-X RGB OC',
        detail: 'Triple Fan • Bản ép xung OC • Chơi Valorant & Stream mượt mà',
        icon: 'gpu',
      },
      {
        category: 'Mainboard',
        name: 'MSI B760M Gaming Plus Wifi DDR4',
        detail: 'Tích hợp sẵn Wifi + Bluetooth',
        icon: 'board',
      },
      {
        category: 'RAM',
        name: 'Adata XPG D50 RGB 16GB (1×16GB)',
        detail: 'DDR4 • Bus 3200MHz',
        icon: 'ram',
      },
      {
        category: 'SSD',
        name: 'Micron 512GB M.2 2280 NVMe',
        detail: 'PCIe Gen3x4 (MTFDHBL512TDQ)',
        icon: 'ssd',
      },
      {
        category: 'Tản nhiệt nước',
        name: 'Antec OMNI 360 MATRIX ARGB',
        detail: 'AIO 360mm • Màu đen',
        icon: 'cooler',
      },
      {
        category: 'Nguồn (PSU)',
        name: 'Antec G750 Plus Gold — 750W',
        detail: 'Chuẩn 80 Plus Gold • Semi-Modular',
        icon: 'psu',
      },
      {
        category: 'Vỏ máy (Case)',
        name: 'Antec C2M ARGB (Black)',
        detail: 'Hỗ trợ mATX / ITX • Kèm sẵn 3 Fan ARGB',
        icon: 'case',
      },
    ],
    monitors: [
      {
        role: 'Màn hình chính',
        name: 'LG UltraGear G4 27G440A-B',
        specs: '27 inch • IPS • Full HD • 240Hz • 1ms',
      },
      {
        role: 'Màn hình phụ',
        name: 'Dahua Gaming LM24-B221',
        specs: '24 inch • IPS • Full HD • 144Hz • 5ms',
      },
    ],
  },
};
