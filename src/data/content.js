import { GITHUB_URL, IMAGE_TOOLS_URL, USEFUL_TOOLS_URL } from './seo.js'

export const CONTENT = {
  vi: {
    locale: 'vi',
    nextLocaleLabel: 'EN',
    langSwitchAria: 'Chuyển ngôn ngữ sang tiếng Anh',
    themeToggleAria: 'Chuyển giao diện sáng tối',
    menuToggleAria: 'Mở điều hướng',
    skipToContent: 'Chuyển đến nội dung chính',
    nav: {
      tools: 'Công cụ',
      principles: 'Triết lý',
      about: 'Giới thiệu',
      github: 'GitHub',
    },
    hero: {
      eyebrow: 'PHẠM THANH SƠN · SONPT.DEV',
      headline: 'Công cụ web miễn phí cho công việc hằng ngày.',
      subtext:
        'Tập hợp tiện ích chỉnh sửa ảnh và công cụ lập trình chạy ngay trên trình duyệt, không quảng cáo.',
      primaryCta: 'Khám phá công cụ',
      secondaryCta: 'GitHub',
      imageAlt:
        'Khối hình học tối giản và lăng kính ánh sáng xanh đại diện cho hệ sinh thái công cụ sonpt.dev',
    },
    showcase: {
      heading: 'Công cụ đang vận hành',
      lead: 'Mỗi công cụ giải quyết trọn vẹn một nhóm tác vụ cụ thể: mở lên là dùng ngay, không cần đăng nhập.',
      projects: [
        {
          id: 'image-tools',
          name: 'Image Tools',
          domain: 'image-tools.sonpt.dev',
          url: IMAGE_TOOLS_URL,
          badge: '26 công cụ ảnh',
          modeTag: 'AI & Edge',
          summary:
            'Xử lý và thiết kế ảnh miễn phí ngay trên trình duyệt. Kết hợp tốc độ biên của Cloudflare với các tác vụ AI thiết thực cho bán hàng, hồ sơ và web.',
          cta: 'Mở Image Tools',
          image: '/images/image-tools-visual.jpg',
          imageAlt:
            'Minh họa không gian cắt ảnh và tách nền chính xác của Image Tools',
          highlights: [
            'Tách nền AI tự động',
            'AI tăng độ nét 2x và 4x',
            'Ảnh thẻ 3x4, 4x6, Passport (PDF 300 DPI)',
            'Ảnh sản phẩm Shopee, Lazada, Tiki, TikTok',
            'Nén và đổi định dạng JPG, PNG, WebP, AVIF',
            'Cắt thông minh, xoay, chỉnh màu và Watermark',
          ],
        },
        {
          id: 'useful-tools',
          name: 'Useful Tools',
          domain: 'tools.sonpt.dev',
          url: USEFUL_TOOLS_URL,
          badge: '37 dev tools',
          modeTag: 'Offline PWA',
          summary:
            'Bộ tiện ích lập trình offline-first chạy hoàn toàn cục bộ trên máy bạn. Dữ liệu nhạy cảm như JWT, JSON hay SQL không bao giờ rời khỏi trình duyệt.',
          cta: 'Mở Useful Tools',
          highlights: [
            'Hoạt động ngoại tuyến (PWA), mở nhanh không cần mạng',
            'Tự động lưu bản nháp cục bộ trên trình duyệt',
            'Chuyển đổi tức thì giữa 37 công cụ không tải lại trang',
          ],
          image: '/images/useful-tools-visual.jpg',
          imageAlt:
            'Minh họa hệ thống mô-đun công cụ lập trình offline của Useful Tools',
          groups: [
            {
              title: 'Format & Diff',
              count: '7 công cụ',
              detail: 'JSON, SQL, HTML, CSS, XML, JSON Compare',
            },
            {
              title: 'Preview',
              count: '3 công cụ',
              detail: 'OpenAPI YAML, Mermaid Diagram, Markdown',
            },
            {
              title: 'Encode & Generate',
              count: '9 công cụ',
              detail: 'JWT, Base64, URL, SHA Hash, UUID, Fake Data',
            },
            {
              title: 'Text & Dev',
              count: '18 công cụ',
              detail: 'Regex Tester, Cron Helper, Text Diff, Converter',
            },
          ],
        },
      ],
    },
    principles: {
      heading: 'Cách những công cụ này được xây dựng',
      lead: 'Ưu tiên tốc độ, sự gọn gàng và quyền kiểm soát dữ liệu của người dùng.',
      items: [
        {
          id: 'free',
          title: 'Miễn phí không rào cản',
          body: 'Không tường phí ẩn, không chèn quảng cáo gây nhiễu và không bắt buộc tạo tài khoản cho những tác vụ cơ bản.',
        },
        {
          id: 'privacy',
          title: 'Tôn trọng quyền riêng tư',
          body: 'Các công cụ lập trình chạy 100% cục bộ offline-first. Công cụ ảnh xử lý nhanh trên biên và không khai thác dữ liệu người dùng.',
        },
        {
          id: 'focused',
          title: 'Gọn gàng và đúng việc',
          body: 'Giao diện tập trung trực diện vào đầu vào và kết quả, hoạt động mượt trên cả điện thoại, máy tính bảng và desktop.',
        },
      ],
      metrics: [
        { value: '63+', label: 'Công cụ miễn phí (26 ảnh + 37 dev)' },
        { value: '2', label: 'Ứng dụng web đang vận hành' },
        { value: '0đ', label: 'Chi phí sử dụng cho cộng đồng' },
      ],
    },
    about: {
      heading: 'Về Phạm Thanh Sơn',
      body: 'Tôi là Phạm Thanh Sơn, kỹ sư phần mềm xây dựng sonpt.dev như một không gian cá nhân để phát triển các công cụ web nhỏ, thực dụng và miễn phí. Hệ sinh thái này sẽ tiếp tục được mở rộng thêm nhiều tiện ích mới theo nhu cầu thực tế.',
      roadmapNote: 'Bạn có ý tưởng công cụ mới hoặc muốn góp ý cải tiến?',
      githubCta: 'Xem GitHub @swptsreal',
      githubUrl: GITHUB_URL,
    },
    footer: {
      tagline: 'Công cụ web miễn phí, nhanh và riêng tư.',
      ecosystemHeading: 'Hệ sinh thái',
      connectHeading: 'Kết nối',
      sitemapLabel: 'Sitemap',
      copyright: 'Phạm Thanh Sơn',
    },
  },

  en: {
    locale: 'en',
    nextLocaleLabel: 'VI',
    langSwitchAria: 'Switch language to Vietnamese',
    themeToggleAria: 'Toggle light and dark theme',
    menuToggleAria: 'Toggle navigation menu',
    skipToContent: 'Skip to main content',
    nav: {
      tools: 'Tools',
      principles: 'Principles',
      about: 'About',
      github: 'GitHub',
    },
    hero: {
      eyebrow: 'PHAM THANH SON · SONPT.DEV',
      headline: 'Free, fast web utilities built for everyday work.',
      subtext:
        'Browser-first image editing and offline developer utilities. Fast, private, and free without clutter or sign-ups.',
      primaryCta: 'Explore tools',
      secondaryCta: 'GitHub',
      imageAlt:
        'Minimalist studio dial, glass prism with cobalt refraction, and precision zinc blocks representing sonpt.dev',
    },
    showcase: {
      heading: 'Live tools',
      lead: 'Each app focuses cleanly on one practical domain: open the browser and get the job done right away.',
      projects: [
        {
          id: 'image-tools',
          name: 'Image Tools',
          domain: 'image-tools.sonpt.dev',
          url: IMAGE_TOOLS_URL,
          badge: '26 image tools',
          modeTag: 'AI & Edge',
          summary:
            'Free browser-based image processing and design suite. Combines Cloudflare edge speed with practical AI utilities for portraits, e-commerce, and web publishing.',
          cta: 'Open Image Tools',
          image: '/images/image-tools-visual.jpg',
          imageAlt:
            'Minimalist crop frame and transparency removal visual representing Image Tools',
          highlights: [
            'AI background removal',
            '2x and 4x AI upscaling',
            '3x4, 4x6, and Passport ID photos (300 DPI PDF)',
            'Product photos for Shopee, Lazada, Tiki, TikTok',
            'Compress and convert JPG, PNG, WebP, AVIF',
            'Smart crop, rotate, color adjust, and watermark',
          ],
        },
        {
          id: 'useful-tools',
          name: 'Useful Tools',
          domain: 'tools.sonpt.dev',
          url: USEFUL_TOOLS_URL,
          badge: '37 dev tools',
          modeTag: 'Offline PWA',
          summary:
            'Offline-first developer utilities running 100% locally in your browser. Sensitive payloads like JWTs, JSON, and SQL never leave your device.',
          cta: 'Open Useful Tools',
          highlights: [
            'Installable PWA that works reliably offline',
            'Local browser drafts preserved automatically',
            'Instant switching across all 37 utilities without reloads',
          ],
          image: '/images/useful-tools-visual.jpg',
          imageAlt:
            'Modular drafting grid and ceramic blocks representing Useful Tools offline developer utilities',
          groups: [
            {
              title: 'Format & Diff',
              count: '7 tools',
              detail: 'JSON, SQL, HTML, CSS, XML, JSON Compare',
            },
            {
              title: 'Preview',
              count: '3 tools',
              detail: 'OpenAPI YAML, Mermaid Diagram, Markdown',
            },
            {
              title: 'Encode & Generate',
              count: '9 tools',
              detail: 'JWT, Base64, URL, SHA Hash, UUID, Fake Data',
            },
            {
              title: 'Text & Dev',
              count: '18 tools',
              detail: 'Regex Tester, Cron Helper, Text Diff, Converters',
            },
          ],
        },
      ],
    },
    principles: {
      heading: 'How these tools are built',
      lead: 'Designed around speed, clarity, and respect for your data.',
      items: [
        {
          id: 'free',
          title: 'Free without friction',
          body: 'No hidden paywalls, no intrusive ads, and no forced accounts just to complete routine daily tasks.',
        },
        {
          id: 'privacy',
          title: 'Privacy by default',
          body: 'Developer utilities run 100% locally offline as a PWA. Image workflows process swiftly at the edge without harvesting your files.',
        },
        {
          id: 'focused',
          title: 'Calm and task-first',
          body: 'Clean layouts focused directly on input and output, responsive across mobile, tablet, and desktop screens.',
        },
      ],
      metrics: [
        { value: '63+', label: 'Free utilities (26 image + 37 dev)' },
        { value: '2', label: 'Live web applications' },
        { value: '$0', label: 'Cost to use for everyone' },
      ],
    },
    about: {
      heading: 'About Pham Thanh Son',
      body: 'I am Pham Thanh Son, a software engineer building sonpt.dev as an independent home for small, dependable, free web tools. More utilities are actively planned and shipped over time.',
      roadmapNote: 'Have an idea for a new utility or feedback on an existing tool?',
      githubCta: 'Visit GitHub @swptsreal',
      githubUrl: GITHUB_URL,
    },
    footer: {
      tagline: 'Free, fast, privacy-first web utilities.',
      ecosystemHeading: 'Ecosystem',
      connectHeading: 'Connect',
      sitemapLabel: 'Sitemap',
      copyright: 'Pham Thanh Son',
    },
  },
}
