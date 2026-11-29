import type { Locator } from '@playwright/test'
import { expect, test } from './fixtures.ts'

function luminance(cssColor: string) {
  const rgb = cssColor.startsWith('#')
    ? cssColor.slice(1).match(/.{2}/g)?.map((value) => Number.parseInt(value, 16))
    : cssColor.match(/[\d.]+/g)?.slice(0, 3).map(Number)
  if (!rgb || rgb.length !== 3) throw new Error(`Expected a computed RGB color, got ${cssColor}`)
  const linear = rgb.map((value) => {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}

async function checkContrast(locator: Locator, foreground: string, background: string, threshold = 4.5) {
  const colors = await locator.evaluate((element, properties) => {
    const computed = getComputedStyle(element)
    return properties.map((property) => computed.getPropertyValue(property))
  }, [foreground, background])
  const [dark, light] = colors.map(luminance).sort((a, b) => a - b)
  expect((light + 0.05) / (dark + 0.05)).toBeGreaterThanOrEqual(threshold)
}

test('AC-12 · Kontras dasar header, CTA, kolom, filter aktif dan pesan', async ({ page }) => {
  await page.goto('/')
  await checkContrast(page.locator('.site-header'), 'color', 'background-color')
  const search = page.getByRole('button', { name: 'Cari', exact: true })
  await checkContrast(search, 'color', 'background-color')
  await search.hover()
  await checkContrast(search, 'color', 'background-color')
  const group = page.getByRole('button', { name: 'Laptop', exact: true })
  await group.press('Enter')
  await checkContrast(group, 'color', '--color-accent-selected')
  const categoryColors = await group.evaluate((element) => ({
    color: getComputedStyle(element).color,
    gradient: getComputedStyle(element.parentElement!).backgroundImage,
  }))
  for (const stop of categoryColors.gradient.match(/rgb\([^)]+\)/g) ?? []) {
    expect((luminance(stop) + 0.05) / (luminance(categoryColors.color) + 0.05)).toBeGreaterThanOrEqual(4.5)
  }
  await checkContrast(page.getByRole('link', { name: 'Lihat semua Laptop', exact: true }), 'color', 'background-color')
  await checkContrast(page.getByRole('contentinfo'), 'color', 'background-color')
  await checkContrast(page.getByRole('contentinfo'), '--color-footer-muted', 'background-color')
  await page.goto('/kategori/laptop?brand=acer')
  const chip = page.getByRole('button', { name: /Hapus filter merek/ })
  await checkContrast(chip, 'color', 'background-color')
  const toggle = page.getByRole('button', { name: 'Filter', exact: true })
  if (await toggle.isVisible()) await toggle.press('Space')
  const minimum = page.getByLabel('Harga minimum (Rp)')
  await checkContrast(minimum, 'border-top-color', 'background-color', 3)
  await minimum.fill('100.000')
  await minimum.press('Enter')
  await expect(minimum).toBeFocused()
  await expect(minimum).toHaveAttribute('aria-describedby', 'filter-min-error')
  await checkContrast(page.getByRole('alert'), 'color', 'background-color')
})
