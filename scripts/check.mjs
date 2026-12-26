import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import { chromium } from 'playwright-core'
import { createRequire } from 'node:module'

const root = process.cwd()
const mime = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
}
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    let file = resolve(root, '.' + path)
    if (file !== root && !file.startsWith(root + sep)) throw Error()
    if ((await stat(file)).isDirectory()) file += '/index.html'
    const contents = await readFile(file)
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' })
    res.end(contents)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
const production = process.env.PORTFOLIO_URL
if (!production) await new Promise((done) => server.listen(0, '127.0.0.1', done))
const url = production || 'http://127.0.0.1:' + server.address().port + '/'
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
const issues = []
const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const audit = async (page) => {
  const violations = await page.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [
      v.id,
      v.nodes.map((n) => n.target).slice(0, 3),
    ]),
  )
  assert.deepEqual(violations, [])
}
const layout = async (p) => {
  const scroll = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  assert.ok(scroll <= 1, 'Horizontal overflow of ' + scroll + 'px')
}
async function open(width, height) {
  const p = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
  p.setDefaultTimeout(6000)
  p.on('pageerror', (e) => issues.push(e.message))
  p.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.status() + ' ' + r.url())
  })
  await p.goto(url, { waitUntil: 'load', timeout: 30000 })
  await p.evaluate(() => document.fonts.ready)
  return p
}
try {
  for (const [w, h] of [
    [320, 700],
    [390, 844],
    [600, 860],
    [768, 1024],
    [820, 1180],
    [930, 820],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
  ]) {
    const p = await open(w, h)
    await layout(p)
    assert.ok(
      await p
        .locator('.photo img')
        .evaluate((img) => img.naturalWidth > 0 && img.currentSrc.includes('arjanit-gojani')),
    )
    assert.ok(await p.locator('h1').evaluate((el) => el.scrollWidth < innerWidth))
    if (w <= 920) await p.click('.menu')
    await p.click('#navigation a[href="#projects"]')
    await p.waitForSelector('#navigation a[href="#projects"][aria-current]', { state: 'attached' })
    if (w <= 920) assert.equal(await p.locator('#navigation').isVisible(), false)
    await p.locator('.card h3 button').first().click()
    await p.waitForSelector('dialog[open]')
    assert.equal(await p.locator('#dialog-title').innerText(), 'MjeshtriKS')
    assert.ok(await p.locator('dialog').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    await p.keyboard.press('Escape')
    assert.equal(await p.locator('dialog').count(), 0)
    await p.locator('.theme').click()
    await p.reload()
    assert.equal(await p.locator('html').getAttribute('data-theme'), 'light')
    await layout(p)
    await p.close()
    console.log('Layout, navigation, dialog and theme', w, h)
  }
  const p = await open(1280, 820)
  const btn = (name) => p.getByRole('button', { name, exact: true })
  await p.addScriptTag({ path: axePath })
  await audit(p)
  await p.click('.theme')
  await audit(p)
  await p.click('.theme')
  for (const control of await p.locator('#skills .switches button').all()) {
    await control.click()
    const n = await p.locator('.tech li').count()
    assert.ok(n >= 4)
    await p.waitForFunction(() =>
      [...document.querySelectorAll('.tech img')].every((i) => i.naturalWidth),
    )
    await p.click('.example button')
    await p.click('dialog .close')
  }
  await btn('Python').click()
  assert.equal(await p.locator('.card').count(), 1)
  await p.fill('.search input', 'unknown-project')
  await btn('Clear filters').click()
  assert.equal(await p.locator('.card').count(), 6)
  await btn('All Projects').click()
  assert.equal(await p.locator('.card').count(), 21)
  const urls = await p
    .locator('.card .links a[href^="https://github.com"]')
    .evaluateAll((links) => links.map((a) => a.href))
  assert.equal(new Set(urls).size, 21)
  await layout(p)
  for (const card of await p.locator('.card').all()) {
    await card.locator('h3 button').click()
    assert.equal(await p.locator('dialog h2').textContent(), await card.locator('h3').textContent())
    await p.waitForFunction(() =>
      [...document.querySelectorAll('dialog img')].every((img) => img.naturalWidth),
    )
    assert.equal(await p.locator('dialog .missing').count(), 0)
    await p.keyboard.press('Escape')
  }
  await btn('Try the method').click()
  await p.waitForSelector('dialog #demo')
  await p.fill('#c', '9')
  await p.fill('#x0', '3')
  await p.click('#go')
  assert.match(await p.locator('#msg').innerText(), /≈ 3 after/)
  await p.fill('#c', '-1')
  await p.click('#go')
  assert.match(await p.locator('#msg').innerText(), /positive/)
  await p.keyboard.press('Escape')
  await p.keyboard.press('Control+k')
  await p.waitForSelector('dialog input')
  await p.keyboard.type('ghost')
  await p.keyboard.press('Enter')
  assert.equal(await p.locator('dialog h2').textContent(), 'GhostMode AI')
  await audit(p)
  await p.keyboard.press('Escape')
  await p.click('.shortcut')
  await audit(p)
  await p.keyboard.press('ArrowDown')
  await p.keyboard.press('Enter')
  await p.waitForURL('**/#about')
  await p.click('.contact-form button')
  assert.equal(await p.locator('.contact-form').evaluate((f) => f.checkValidity()), false)
  for (const [k, v] of Object.entries({
    name: 'Test Visitor',
    email: 'email',
    subject: 'A & B',
    message: 'Test message',
  }))
    await p.fill('.contact-form [name=' + k + ']', v)
  await p.click('.contact-form button')
  assert.equal(await p.locator('.contact-form').evaluate((f) => f.checkValidity()), false)
  await p.fill('.contact-form input[type=email]', 'test@example.org')
  // Chrome headless has no email handler. Inspect the fallback link without sending anything.
  await p.click('.contact-form button')
  const href = await p.locator('.contact-form a').getAttribute('href')
  assert.match(href, /subject=A%20%26%20B/)
  assert.match(href, /test%40example.org/)
  await p.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          window.copied = text
        },
      },
    })
  })
  await p.click('.email button')
  assert.equal(await p.evaluate(() => window.copied), await p.locator('.email a').textContent())
  await p.goto(url + '#demo')
  await p.waitForSelector('#msg')
  assert.match(await p.locator('#msg').innerText(), /1.4142/)
  await p.goto(new URL('projects/', url).href)
  await p.fill('#query', 'GhostMode')
  assert.equal(await p.locator('article:visible').count(), 1)
  await p.check('#web')
  assert.ok(await p.isVisible('#empty'))
  await p.click('#clear')
  assert.equal(await p.locator('article:visible').count(), 20)
  assert.deepEqual(issues, [])
  console.log(
    'Passed accessibility, projects, skills, search, calculator, form, contact and directory checks',
  )
} finally {
  await browser.close()
  server.close()
}
