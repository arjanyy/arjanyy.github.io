import { chromium } from 'playwright-core'
import { writeFile } from 'node:fs/promises'
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1122 } })
  await page.goto(new URL('./cv.html', import.meta.url).href)
  await page.evaluate(() => document.fonts.ready)
  console.log('CV height', await page.evaluate(() => document.body.offsetHeight))
  if (
    !(await page.evaluate(
      () => document.images[0].naturalWidth && document.body.offsetHeight <= 1122,
    ))
  )
    throw Error('Check the portrait or page height before publishing')
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true })
  await writeFile('CV-Arjanit_Gojani.pdf', pdf)
} finally {
  await browser.close()
}
