import { test, expect } from "@playwright/test"

// Very small phones (320px) must not scroll sideways: the Visit cards used to grow to fit the email address.
for (const width of [320, 360]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 640 })
    await page.goto("/")
    await page.locator("#visit").scrollIntoViewIfNeeded()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}
