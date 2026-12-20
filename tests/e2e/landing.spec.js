import { test, expect } from '@playwright/test'

const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
]

test.describe('sonpt.dev landing page', () => {
  test('renders Vietnamese landing page with core links and product info', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByText('Phạm Thanh Sơn').first()).toBeVisible()

    const imageToolsLink = page.locator('a[href="https://image-tools.sonpt.dev/"]').first()
    const usefulToolsLink = page.locator('a[href="https://tools.sonpt.dev/"]').first()
    const githubLink = page.locator('a[href="https://github.com/swptsreal"]').first()

    await expect(imageToolsLink).toBeVisible()
    await expect(usefulToolsLink).toBeVisible()
    await expect(githubLink).toBeVisible()

    await expect(page.getByText('Image Tools').first()).toBeVisible()
    await expect(page.getByText('Useful Tools').first()).toBeVisible()
  })

  test('supports English route and interactive VI/EN language toggle', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')

    const langButton = page.getByRole('button', { name: /switch language|chuyển ngôn ngữ/i })
    await langButton.click()

    await expect(page).toHaveURL(/\/en\/?$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/web utilities/i)

    await langButton.click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
  })

  test('direct visit to /en renders English content and canonical URL', async ({ page }) => {
    await page.goto('/en')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://sonpt.dev/en')
  })

  test('toggles light and dark theme and persists across reloads', async ({ page }) => {
    await page.goto('/')

    const html = page.locator('html')
    const initialTheme = await html.getAttribute('data-theme')
    const themeToggle = page.getByRole('button', { name: /chuyển giao diện|toggle theme/i })

    await themeToggle.click()
    const nextTheme = initialTheme === 'dark' ? 'light' : 'dark'
    await expect(html).toHaveAttribute('data-theme', nextTheme)

    await page.reload()
    await expect(html).toHaveAttribute('data-theme', nextTheme)
  })

  test('serves pre-rendered static HTML with complete SEO metadata and JSON-LD', async ({ request }) => {
    for (const route of ['/', '/en']) {
      const response = await request.get(route)
      expect(response.status()).toBe(200)
      const html = await response.text()

      expect(html).toContain('<h1')
      expect(html).toContain('https://image-tools.sonpt.dev/')
      expect(html).toContain('https://tools.sonpt.dev/')
      expect(html).toContain('https://github.com/swptsreal')
      expect(html).toContain('rel="canonical"')
      expect(html).toContain('hreflang="vi"')
      expect(html).toContain('hreflang="en"')
      expect(html).toContain('hreflang="x-default"')
      expect(html).toContain('property="og:image"')
      expect(html).toContain('application/ld+json')

      const match = html.match(/<script type="application\/ld\+json" id="page-jsonld">([\s\S]*?)<\/script>/)
      expect(match).not.toBeNull()
      const jsonLd = JSON.parse(match[1])
      expect(jsonLd['@context']).toBe('https://schema.org')
      expect(Array.isArray(jsonLd['@graph'])).toBe(true)
      const types = jsonLd['@graph'].map((node) => node['@type'])
      expect(types).toContain('Person')
      expect(types).toContain('WebSite')
      expect(types).toContain('ItemList')
    }

    const sitemapRes = await request.get('/sitemap.xml')
    expect(sitemapRes.status()).toBe(200)
    const sitemapText = await sitemapRes.text()
    expect(sitemapText).toContain('https://sonpt.dev/')
    expect(sitemapText).toContain('https://sonpt.dev/en')

    const robotsRes = await request.get('/robots.txt')
    expect(robotsRes.status()).toBe(200)
    const robotsText = await robotsRes.text()
    expect(robotsText).toContain('Sitemap: https://sonpt.dev/sitemap.xml')
  })

  for (const vp of VIEWPORTS) {
    test(`has clean layout without horizontal overflow on ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - window.innerWidth
      })
      expect(overflow).toBeLessThanOrEqual(1)

      const headerHeight = await page.locator('header').evaluate((el) => el.getBoundingClientRect().height)
      expect(headerHeight).toBeLessThanOrEqual(80)

      // All visible images must load cleanly
      const brokenImages = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'))
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.onload = resolve
                  img.onerror = resolve
                }),
          ),
        )
        return imgs.filter((img) => img.naturalWidth === 0).map((img) => img.src)
      })
      expect(brokenImages).toEqual([])

      if (vp.name === 'desktop') {
        const primaryCta = page.getByRole('link', { name: /khám phá công cụ/i })
        const box = await primaryCta.boundingBox()
        expect(box).not.toBeNull()
        expect(box.y + box.height).toBeLessThanOrEqual(vp.height)
      }
    })
  }
})
