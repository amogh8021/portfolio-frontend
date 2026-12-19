import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:4173'
const screenshots = process.env.PORTFOLIO_SCREENSHOTS || 'screenshots'
await mkdir(screenshots, { recursive: true })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(base)
  await page.getByRole('heading', { level: 1 }).waitFor()
  await page.locator('.assembly').waitFor()
  await page.locator('.hero-line').first().getByText('I build').waitFor()
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.hero-line > span')).transform === 'none')
  const navigation = await page.evaluate(() => {
    const timing = performance.getEntriesByType('navigation')[0]
    return { domContentLoaded: Math.round(timing.domContentLoadedEventEnd), load: Math.round(timing.loadEventEnd) }
  })
  console.log('Local Chromium navigation timing (milliseconds):', navigation)
  await page.screenshot({ path: screenshots + '/desktop.png', fullPage: true, animations: 'disabled' })
  await page.locator('.layer-buttons').getByRole('button', { name: 'Data' }).click()
  assert.equal(await page.locator('.layer-buttons').getByRole('button', { name: 'Data' }).getAttribute('aria-pressed'), 'true')
  const stack = await page.locator('.assembly').elementHandle()
  const positions = new Map()
  for (const stage of [1, 2, 3, 4, 5, 4, 3, 2, 1, 0]) {
    await page.evaluate(index => {
      const section = document.querySelectorAll('main > section')[index]
      window.scrollTo({top: index ? section.offsetTop : 0, behavior: 'instant'})
    }, stage)
    await page.locator(`.traveller[data-stage="${stage}"]`).waitFor({state:'attached', timeout:3000})
    assert.ok(await stack.evaluate(el => el.isConnected && el.querySelectorAll('.plane').length === 5))
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    const x = await stack.evaluate(el => {
      const rect = el.getBoundingClientRect()
      return (rect.left + rect.width / 2) / innerWidth
    })
    assert.ok(stage ? Math.abs(x - .5) < .01 : x > .65, `Camera at ${x} in stage ${stage}`)
    if (stage) {
      const section = page.locator('main > section').nth(stage)
      assert.equal(await section.evaluate(el => getComputedStyle(el).opacity), '1')
      await page.evaluate(index => {
        const section = document.querySelectorAll('main > section')[index]
        window.scrollTo({top: section.offsetTop - innerHeight * .62, behavior: 'instant'})
      }, stage)
      await page.waitForFunction(index => {
        const panel = document.querySelectorAll('.plane')[index - 1]
        return parseFloat(panel.style.getPropertyValue('--hole')) > 10 &&
          panel.getBoundingClientRect().width > innerWidth && getComputedStyle(panel).visibility === 'visible'
      }, stage, {timeout:3000})
      await page.screenshot({ path: screenshots + '/pass-' + stage + '.png' })
      await page.evaluate(index => window.scrollTo({top: document.querySelectorAll('main > section')[index].offsetTop, behavior: 'instant'}), stage)
      await page.waitForFunction(index => getComputedStyle(document.querySelectorAll('.plane')[index - 1]).visibility === 'hidden', stage)
    }
    if (positions.has(stage)) assert.ok(Math.abs(positions.get(stage) - x) < .01)
    positions.set(stage, x)
    await page.screenshot({ path: screenshots + "/stage-" + stage + ".png" })
  }
  await page.getByRole('button', { name: 'Simulate failure' }).click()
  await page.getByText('Incident open', { exact: true }).waitFor()
  await page.getByRole('button', { name: 'Recover API' }).click()
  await page.getByText('Recovered', { exact: true }).waitFor()
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await page.getByText('Operational', { exact: true }).waitFor()
  await page.getByRole('button', { name: 'Data', exact: true }).last().click()
  await page.getByText('The persistence layer', { exact: false }).waitFor()
  assert.equal(await page.locator('.related-projects a').count(), 2)
  await page.getByRole('button', { name: 'MERN', exact: true }).click()
  assert.equal(await page.locator('.case-study').count(), 1)
  await page.keyboard.press('Control+k')
  await page.getByRole('textbox', { name: 'Search portfolio' }).fill('bookstore')
  await page.keyboard.press('Enter')
  await page.locator('#bookstore[open]').waitFor()
  await page.goto(base + '/#notes')
  await page.getByRole('button', { name: 'Run example' }).click()
  await page.getByText('200 OK', { exact: false }).last().waitFor()
  await page.getByLabel('Method').selectOption('POST')
  await page.getByRole('button', { name: 'Run example' }).click()
  await page.getByText('201 Created', { exact: false }).waitFor()
  if (await page.getByRole('button', { name: 'Send message' }).count()) {
    let attempts = 0
    await page.route('**/{test-contact,api/contact}', route => {
      attempts += 1
      assert.equal(route.request().postDataJSON().name, 'Test reviewer')
      return route.fulfill({ status: attempts === 1 ? 503 : 200, body: '{}' })
    })
    await page.getByRole('button', { name: 'Send message' }).click()
    assert.equal(attempts, 0)
    await page.getByLabel('Name', { exact: true }).fill('Test reviewer')
    await page.getByLabel('Email', { exact: true }).fill('test@example.com')
    await page.getByLabel('Message', { exact: true }).fill('Local test message')
    await page.getByRole('button', { name: 'Send message' }).click()
    await page.getByText('Sending failed.', { exact: false }).waitFor()
    await page.getByRole('button', { name: 'Send message' }).click()
    await page.getByText('Message accepted by the contact service.').waitFor()
    assert.equal(attempts, 2)
  }
  await page.getByRole('link', { name: 'Recruiter view' }).click()
  await page.waitForURL('**/recruiter')
  assert.equal(await page.locator('.scene').count(), 0)
  assert.equal(await page.locator('canvas').count(), 0)
  assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), 'Amogh Shrivastav')
  const pdf = await page.request.get(base + await page.getByRole('link', { name: 'View PDF' }).first().getAttribute('href'))
  assert.match(pdf.headers()['content-type'], /application\/pdf/)
  const downloadEvent = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download PDF' }).first().click()
  assert.equal((await downloadEvent).suggestedFilename(), 'amogh-shrivastav-mern.pdf')
  const java = page.getByText('Java Backend', { exact: true }).locator('..')
  const javaDownload = page.waitForEvent('download')
  await java.getByRole('link', { name: 'Download PDF' }).click()
  assert.equal((await javaDownload).suggestedFilename(), 'amogh-shrivastav-java-backend.pdf')
  assert.deepEqual(errors, [])

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1, reducedMotion: 'reduce' })
  await mobile.goto(base)
  await mobile.getByRole('heading', { level: 1 }).waitFor()
  assert.equal(await mobile.locator('.hero-copy').evaluate(el => getComputedStyle(el).animationName), 'none')
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390)
  assert.equal(await mobile.locator('canvas').count(), 0)
  await mobile.locator('.assembly').waitFor()
  await mobile.screenshot({ path: screenshots + '/mobile.png', fullPage: true, animations: 'disabled' })
  await mobile.locator('.mobile-menu summary').click()
  await mobile.locator('.mobile-menu').getByRole('link', { name: 'architecture' }).click()
  await mobile.waitForURL('**/#architecture')
  const tablet = await browser.newPage({ viewport: { width: 820, height: 1180 }, hasTouch: true })
  await tablet.goto(base)
  await tablet.locator('.assembly').waitFor()
  await tablet.getByRole('link', { name: 'Explore projects' }).click()
  await tablet.waitForURL('**/#work')
  assert.equal(await tablet.evaluate(() => document.documentElement.scrollWidth), 820)
  await tablet.screenshot({ path: screenshots + '/tablet.png', animations: 'disabled' })
  console.log('Chromium desktop, tablet and mobile checks passed.')
} finally {
  await browser.close()
}
