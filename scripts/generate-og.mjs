import fs from 'node:fs'
import path from 'node:path'
import { chromium } from '@playwright/test'

const heroImagePath = path.resolve('public/images/hero-studio.jpg')
const outPath = path.resolve('public/og-image.png')

const heroBase64 = fs.readFileSync(heroImagePath).toString('base64')

const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1200px;
        height: 630px;
        background: #fafafa;
        color: #09090b;
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
        display: flex;
        align-items: stretch;
        overflow: hidden;
      }
      .left {
        width: 660px;
        padding: 64px 56px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .mark {
        width: 36px;
        height: 36px;
        border-radius: 9px;
        background: #09090b;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
        padding: 8px;
      }
      .mark span { display: block; border-radius: 2px; background: #fafafa; }
      .mark span:nth-child(2) { border-radius: 999px; background: #2563eb; }
      .mark span:nth-child(3) { grid-column: span 2; }
      .domain {
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        font-size: 22px;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .eyebrow {
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        font-size: 14px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #1d4ed8;
        font-weight: 600;
        margin-bottom: 18px;
      }
      h1 {
        font-size: 52px;
        line-height: 1.08;
        letter-spacing: -0.03em;
        font-weight: 800;
        color: #09090b;
      }
      .sub {
        margin-top: 20px;
        font-size: 21px;
        line-height: 1.5;
        color: #52525b;
      }
      .pills {
        display: flex;
        gap: 12px;
      }
      .pill {
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        font-size: 15px;
        font-weight: 600;
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid #e4e4e7;
        background: #ffffff;
        color: #09090b;
      }
      .pill.accent {
        border-color: #bfdbfe;
        background: #eff6ff;
        color: #1d4ed8;
      }
      .right {
        width: 540px;
        padding: 40px 44px 40px 0;
        display: flex;
        align-items: center;
      }
      .frame {
        width: 100%;
        height: 100%;
        border-radius: 20px;
        overflow: hidden;
        border: 1px solid #e4e4e7;
        box-shadow: 0 20px 50px -24px rgba(9, 9, 11, 0.25);
      }
      .frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
    </style>
  </head>
  <body>
    <div class="left">
      <div class="brand">
        <div class="mark"><span></span><span></span><span></span></div>
        <div class="domain">sonpt.dev</div>
      </div>

      <div>
        <div class="eyebrow">PHẠM THANH SƠN · FREE WEB UTILITIES</div>
        <h1>Công cụ web miễn phí, nhanh và riêng tư.</h1>
        <p class="sub">26 công cụ xử lý ảnh AI và 37 công cụ lập trình offline ngay trên trình duyệt.</p>
      </div>

      <div class="pills">
        <div class="pill accent">image-tools.sonpt.dev</div>
        <div class="pill">tools.sonpt.dev</div>
      </div>
    </div>
    <div class="right">
      <div class="frame">
        <img src="data:image/jpeg;base64,${heroBase64}" alt="" />
      </div>
    </div>
  </body>
</html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html, { waitUntil: 'load' })
await page.screenshot({ path: outPath, type: 'png' })
await browser.close()
console.log(`Generated OG image at ${outPath}`)
