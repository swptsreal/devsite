export const SITE_URL = 'https://sonpt.dev'
export const SITE_NAME = 'sonpt.dev'
export const AUTHOR_NAME = 'Phạm Thanh Sơn'
export const AUTHOR_NAME_ASCII = 'Pham Thanh Son'
export const GITHUB_URL = 'https://github.com/swptsreal'
export const IMAGE_TOOLS_URL = 'https://image-tools.sonpt.dev/'
export const USEFUL_TOOLS_URL = 'https://tools.sonpt.dev/'
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const OG_IMAGE_WIDTH = '1200'
export const OG_IMAGE_HEIGHT = '630'

export const SEO_BY_LOCALE = {
  vi: {
    lang: 'vi',
    locale: 'vi_VN',
    alternateLocale: 'en_US',
    path: '/',
    canonical: `${SITE_URL}/`,
    title: 'sonpt.dev | Công cụ Web & Dev Miễn phí bởi Phạm Thanh Sơn',
    description:
      'Hệ sinh thái công cụ web miễn phí của Phạm Thanh Sơn: 26 công cụ chỉnh sửa ảnh AI (Image Tools) và 37 công cụ lập trình offline (Useful Tools). Nhanh, riêng tư, không quảng cáo.',
    keywords:
      'sonpt.dev, Phạm Thanh Sơn, công cụ web miễn phí, chỉnh sửa ảnh online miễn phí, công cụ lập trình offline, image tools, useful tools, developer tools, tách nền ảnh AI, ảnh thẻ online',
    ogImageAlt: 'sonpt.dev: Hệ sinh thái công cụ web miễn phí của Phạm Thanh Sơn',
  },
  en: {
    lang: 'en',
    locale: 'en_US',
    alternateLocale: 'vi_VN',
    path: '/en',
    canonical: `${SITE_URL}/en`,
    title: 'sonpt.dev | Free Web & Developer Utilities by Pham Thanh Son',
    description:
      'Free, privacy-first web utilities by Pham Thanh Son: 26 browser image tools with AI background removal and upscaling, plus 37 offline-first developer tools. Fast and ad-free.',
    keywords:
      'sonpt.dev, Pham Thanh Son, swptsreal, free web utilities, offline developer tools, browser image editor, AI background remover, JSON formatter offline, PWA dev tools',
    ogImageAlt: 'sonpt.dev: Free web and developer utilities by Pham Thanh Son',
  },
}

export function buildJsonLd(locale = 'vi') {
  const isEn = locale === 'en'
  const meta = SEO_BY_LOCALE[isEn ? 'en' : 'vi']

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#author`,
        name: AUTHOR_NAME,
        alternateName: [AUTHOR_NAME_ASCII, 'swptsreal'],
        url: `${SITE_URL}/`,
        sameAs: [GITHUB_URL],
        jobTitle: isEn ? 'Software Engineer' : 'Kỹ sư Phần mềm',
        description: isEn
          ? 'Independent software engineer building fast, free, privacy-first web utilities at sonpt.dev.'
          : 'Kỹ sư phần mềm độc lập xây dựng hệ sinh thái công cụ web miễn phí, nhanh và tôn trọng quyền riêng tư tại sonpt.dev.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: isEn ? 'en' : 'vi',
        description: meta.description,
        publisher: { '@id': `${SITE_URL}/#author` },
        author: { '@id': `${SITE_URL}/#author` },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#tools`,
        name: isEn ? 'Free Web Utilities on sonpt.dev' : 'Hệ sinh thái công cụ miễn phí trên sonpt.dev',
        numberOfItems: 2,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Image Tools',
              url: IMAGE_TOOLS_URL,
              applicationCategory: 'MultimediaApplication',
              operatingSystem: 'Any',
              isAccessibleForFree: true,
              author: { '@id': `${SITE_URL}/#author` },
              description: isEn
                ? '26 free browser-based image processing and design tools including AI background removal, 2x/4x upscaling, ID photos, e-commerce product photos, compression, and format conversion.'
                : '26 công cụ xử lý và thiết kế ảnh miễn phí ngay trên trình duyệt: tách nền AI, tăng độ nét 2x/4x, ảnh thẻ chuẩn 300 DPI, ảnh sản phẩm sàn thương mại điện tử, nén và đổi định dạng.',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Useful Tools',
              url: USEFUL_TOOLS_URL,
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Any',
              browserRequirements: 'Works offline as a Progressive Web App.',
              isAccessibleForFree: true,
              author: { '@id': `${SITE_URL}/#author` },
              description: isEn
                ? '37 free offline-first developer utilities running 100% locally in your browser: JSON/SQL/HTML/XML formatters, Mermaid and Markdown previews, JWT/Base64 tools, generators, and regex tester.'
                : '37 công cụ lập trình offline-first chạy 100% cục bộ trên trình duyệt: định dạng JSON/SQL/HTML/XML, xem trước Mermaid/Markdown/OpenAPI, giải mã JWT/Base64, bộ sinh dữ liệu và kiểm thử Regex.',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
            },
          },
        ],
      },
    ],
  }
}
