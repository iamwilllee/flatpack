import { test, expect } from '@playwright/test'

test('a first-time visitor can try a theme, install a button and find a component', async ({ page }) => {
  await page.goto('/#/')
  const sample = page.locator('[data-slot="material-selector"]')
  await sample.getByRole('button', { name: 'Oak', exact: true }).click()
  await expect(page.getByRole('combobox', { name: 'Theme' })).toHaveCount(0)
  await expect(sample.getByRole('img')).toHaveAttribute('alt', /Oak/)
  await page.getByRole('link', { name: 'Explore six themes' }).click()
  await expect(page.getByRole('combobox', { name: 'Preview scene' })).toHaveText(/Component docs/)
  await page.goBack()
  await page.getByRole('link', { name: 'Start installing' }).click()
  await expect(page.locator('#usage pre').first()).toContainText('/r/flatpack-theme.json')
  await expect(page.locator('#usage pre').nth(2)).toContainText('/r/button.json')
  await page.getByRole('button', { name: 'Clicks · 0' }).click()
  await expect(page.getByRole('button', { name: 'Clicks · 1' })).toBeVisible()
  await page.getByRole('button', { name: 'Overview', exact: true }).click()
  const search = page.getByRole('searchbox', { name: 'Search components' })
  await search.fill('unmatched-component-name')
  await page.getByRole('button', { name: 'Clear filter' }).click()
  await expect(search).toHaveValue('')
  for (const query of ['DateRangePicker', 'date range', '日期范围']) {
    await search.fill(query)
    await expect(page.locator('.fp-component-results').getByRole('link', { name: /DatePicker/ })).toBeVisible()
  }
  await page.locator('.fp-component-results').getByRole('link', { name: /DatePicker/ }).click()
  await expect(page).toHaveURL(/#\/components\/date-picker$/)
})

test('the assembly opens once on load and leaves manual choices alone', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.clock.install()
  await page.goto('/#/')
  const assembly = page.locator('.assembly')
  await expect(assembly).toHaveAttribute('data-view', 'assembled')
  await page.clock.runFor(1200)
  await expect(assembly).toHaveAttribute('data-view', 'exploded')
  await page.reload()
  await expect(assembly).toHaveAttribute('data-view', 'assembled')
  await assembly.getByRole('textbox', { name: 'Demo email' }).focus()
  await page.clock.runFor(1500)
  await expect(assembly).toHaveAttribute('data-view', 'assembled')
  await assembly.getByRole('button', { name: 'Show demo passphrase' }).click()
  await expect(assembly.getByLabel('Demo passphrase', { exact: true })).toHaveAttribute('type', 'text')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(assembly).toHaveAttribute('data-view', 'exploded')
  await assembly.getByRole('tab', { name: 'Assembled', exact: true }).click()
  await page.clock.runFor(1500)
  await expect(assembly).toHaveAttribute('data-view', 'assembled')
})

test('the home page introduces all three design principles in both languages', async ({ page }) => {
  await page.goto('/#/')
  const rules = page.getByRole('region', { name: 'Three rules' })
  await expect(rules.getByRole('heading', { level: 3 })).toHaveText(['Square to read, round to touch', 'Black and white', 'Whitespace'])
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Switch language' }).click()
  const translated = page.getByRole('region', { name: '三条原则' })
  await expect(translated.getByRole('heading', { level: 3 })).toHaveText(['看的方，用的圆', '黑白', '留白'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
})

test('component detail preserves the gallery and hands off the selected example', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/#/components')
  const sidebar = page.locator('.fp-comp-aside')
  await expect(sidebar.getByRole('link', { name: 'All components' })).toHaveAttribute('aria-current', 'page')
  const galleryLink = page.locator('#cmp-select h2 a')
  await galleryLink.scrollIntoViewIfNeeded()
  const scroll = await page.evaluate(() => window.scrollY)
  await galleryLink.click()
  await expect(page).toHaveURL(/#\/components\/select$/)
  await expect(page.getByRole('combobox', { name: 'Layout preset' })).toContainText('All square')
  await page.getByRole('button', { name: 'Copy for Agent' }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('/docs/select.md')
  await page.getByRole('tab', { name: 'Disabled option' }).click()
  await page.getByRole('button', { name: 'Copy example' }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('"disabled": true')
  await page.goBack()
  await expect(galleryLink).toBeInViewport()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(scroll, -1)
  const search = page.getByRole('searchbox', { name: 'Search components' })
  await search.fill('Button')
  await sidebar.getByRole('link', { name: 'Button', exact: true }).click()
  await page.getByRole('tab', { name: 'Icon button' }).click()
  await page.getByRole('button', { name: 'Copy example' }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('aria-label="Search"')
  await sidebar.getByRole('link', { name: 'All components' }).click()
  await expect(search).toHaveValue('Button')
  await page.goto('/#/components/select')
  await page.reload()
  await page.getByRole('link', { name: /In use/ }).click()
  await expect(page.getByRole('combobox', { name: 'Preset', exact: true })).toBeVisible()
})

test('selected sidebar text and icon stay legible in both color schemes', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto('/#/components/card')
    const card = page.locator('.fp-comp-aside').getByRole('link', { name: 'Card', exact: true })
    await expect(card).toHaveAttribute('aria-current', 'page')
    const colors = await card.evaluate(el => ({
      background: getComputedStyle(el).backgroundColor,
      label: getComputedStyle(el.querySelector('[data-slot="sidebar-item-text"]')!).color,
      icon: getComputedStyle(el.querySelector('svg')!).stroke,
    }))
    expect(colors.label).not.toBe(colors.background)
    expect(colors.icon).toBe(colors.label)
  }
})

test('home and component pages render when storage is blocked', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage blocked', 'SecurityError') },
  }))
  for (const route of ['/', '/components/select']) {
    await page.goto('/#' + route)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  }
})

test('Card handoff includes versioned example dependencies and image', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/#/components/card')
  await page.getByRole('button', { name: 'Copy for Agent' }).click()
  const text = await page.evaluate(() => navigator.clipboard.readText())
  for (const item of ['card', 'button', 'image']) expect(text).toMatch(new RegExp('/v/\\d+\\.\\d+\\.\\d+/r/' + item + '\\.json'))
  expect(text).toContain('import { Card')
  expect(text).toContain('/examples/chair.webp')
})

test('a stale lazy chunk reloads once and preserves the requested route', async ({ page }) => {
  await page.goto('/#/components/select')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Select')
  await page.evaluate(() => window.dispatchEvent(new Event('vite:preloadError', { cancelable: true })))
  await expect(page).toHaveURL(/\?fp-reloaded=1#\/components\/select$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Select')
  expect(await page.evaluate(() => window.dispatchEvent(new Event('vite:preloadError', { cancelable: true })))).toBe(true)
})
