import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

const PAGES = [
  { path: "/", heading: /Expert Ski Boot Fitting/i },
  { path: "/calendar", heading: null },
]

for (const { path, heading } of PAGES) {
  test(`${path} loads without console errors`, async ({ page }) => {
    const errors: string[] = []
    page.on("console", msg => {
      // Only count errors from our own pages; the booking site and analytics are third parties
      const from = msg.location().url
      if (msg.type() === "error" && (!from || from.startsWith("http://localhost"))) errors.push(msg.text())
    })
    page.on("pageerror", err => errors.push(err.message))
    await page.goto(path)
    if (heading) await expect(page.locator("h1").first()).toHaveText(heading)
    await page.waitForLoadState("networkidle")
    // Third-party embeds (analytics, booking calendar) are not ours to fix
    expect(errors.filter(e => !/googletagmanager|google-analytics|as\.me|requestStorageAccess/i.test(e))).toEqual([])
  })
}

test("the old preview address still works and lands on the home page", async ({ page }) => {
  await page.goto("/new-design")
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator("h1").first()).toHaveText(/Expert Ski Boot Fitting/i)
})

test("the old preview address keeps its section link", async ({ page }) => {
  await page.goto("/new-design#services")
  await expect(page).toHaveURL(/\/#services$/)
})

test("unknown address shows the 404 page", async ({ page }) => {
  await page.goto("/nope")
  await expect(page.getByText("Page Not Found")).toBeVisible()
})

// The brand orange is intentionally kept as is, so the contrast rule is excluded
for (const path of ["/"]) {
  test(`${path} has no accessibility violations (contrast excluded)`, async ({ page }) => {
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    // Reveal animations fade content in, so wait for them to settle before scanning
    await page.waitForTimeout(1500)
    const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze()
    expect(results.violations.map(v => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([])
  })
}

test("theme defaults to light and remembers a choice before first paint", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("html")).not.toHaveClass(/dark/)
  await page.getByRole("button", { name: "Toggle theme" }).click()
  await expect(page.locator("html")).toHaveClass(/dark/)
  expect(await page.evaluate(() => localStorage.getItem("color"))).toBe("dark")
  await page.reload()
  await expect(page.locator("html")).toHaveClass(/dark/)
})

test("nav link scrolls the section heading just under the header", async ({ page, isMobile }) => {
  test.skip(isMobile, "the section links are desktop only")
  await page.goto("/")
  await page.getByRole("link", { name: "Services", exact: true }).first().click()
  await page.waitForTimeout(1500)
  const top = await page.locator("#services h2").evaluate(el => Math.round(el.getBoundingClientRect().top))
  expect(top).toBeGreaterThanOrEqual(70)
  expect(top).toBeLessThanOrEqual(100)
})

test("in season the hours show today and highlight it", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-17T12:00:00") }) // a Thursday
  await page.goto("/")
  await expect(page.getByText("Today", { exact: true })).toBeVisible()
})

test("off season the hours do not claim today", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-07-15T12:00:00") })
  await page.goto("/")
  await expect(page.getByText("Today", { exact: true })).toHaveCount(0)
})

test("long reviews expand and tell screen readers", async ({ page }) => {
  await page.goto("/")
  const button = page.getByRole("button", { name: /full review/i }).first()
  await expect(button).toHaveAttribute("aria-expanded", "false")
  await button.click()
  await expect(page.getByRole("button", { name: /show less/i }).first()).toHaveAttribute("aria-expanded", "true")
})

test("favicon.ico and the iPhone icon are served as images", async ({ request }) => {
  for (const path of ["/favicon.ico", "/apple-touch-icon-180x180.png", "/robots.txt", "/sitemap.xml"]) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(200)
  }
  expect((await request.get("/favicon.ico")).headers()["content-type"]).toMatch(/icon|image/)
  expect((await request.get("/apple-touch-icon-180x180.png")).headers()["content-type"]).toMatch(/image\/png/)
})

test("the footer name takes you back to the top", async ({ page }) => {
  await page.goto("/")
  await page.locator("footer").scrollIntoViewIfNeeded()
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(1000)
  await page
    .locator("footer")
    .getByRole("link", { name: /back to top/i })
    .click()
  await page.waitForFunction(() => window.scrollY < 5)
})

test("every booking link opens the calendar in a new tab", async ({ page }) => {
  await page.goto("/")
  const links = page.locator('a[href*="wasatchfitzcalendar.as.me"]')
  await expect(links.first()).toBeAttached() // the page is lazy-loaded, so wait for it
  expect(await links.count()).toBeGreaterThanOrEqual(5)
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("target", "_blank")
    await expect(link).toHaveAttribute("rel", /noopener/)
  }
})

test("map links open in a new tab and show their icons", async ({ page }) => {
  await page.goto("/")
  for (const name of ["Open in Google Maps", "Open in Apple Maps"]) {
    const link = page.getByRole("link", { name })
    await expect(link).toHaveAttribute("target", "_blank")
    await expect(link).toHaveAttribute("rel", /noopener/)
    await expect(link.locator("svg")).toBeAttached()
  }
})

test("the Garrett Polinsky credit link opens in a new tab", async ({ page }) => {
  await page.goto("/")
  const link = page.locator("footer").getByRole("link", { name: "Garrett Polinsky" })
  await expect(link).toHaveAttribute("target", "_blank")
  await expect(link).toHaveAttribute("rel", /noopener/)
})

test.describe("location card", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] })
  // Reading the clipboard from a test is only allowed in Chromium
  test.skip(({ browserName }) => browserName !== "chromium", "clipboard permissions are Chromium only")

  test("copy address puts the full address on the clipboard", async ({ page }) => {
    await page.goto("/")
    const button = page.getByRole("button", { name: "Copy address" })
    await button.scrollIntoViewIfNeeded()
    await button.click()
    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("357 E 3300 S #9, South Salt Lake, UT 84115")
    // The label goes back by itself
    await expect(page.getByRole("button", { name: "Copy address" })).toBeVisible({ timeout: 4000 })
  })

  test("the map buttons stand out from their card in dark mode", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("color", "dark"))
    await page.goto("/")
    await expect(page.locator("html")).toHaveClass(/dark/)
    const link = page.getByRole("link", { name: "Open in Google Maps" })
    await link.scrollIntoViewIfNeeded()
    const { button, card } = await link.evaluate(el => {
      const card = el.closest(".rounded-3xl") as HTMLElement
      return { button: getComputedStyle(el).backgroundColor, card: getComputedStyle(card).backgroundColor }
    })
    expect(button).not.toBe(card)
  })
})

test.describe("phone menu", () => {
  test.skip(({ isMobile }) => !isMobile, "the menu button only shows on phones and tablets")

  test("lists the sections and jumps to the one you pick", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("button", { name: "Open menu" }).click()
    const menu = page.getByRole("dialog")
    await expect(menu).toBeVisible()
    for (const label of ["How it works", "Services", "Process", "Reviews", "Visit"]) {
      await expect(menu.getByRole("link", { name: label, exact: true })).toBeVisible()
    }
    await expect(menu.getByRole("link", { name: "Book Appointment" })).toHaveAttribute("target", "_blank")
    await menu.getByRole("link", { name: "Services", exact: true }).click()
    await expect(menu).toBeHidden()
    await expect(page).toHaveURL(/#services$/)
    await page.waitForTimeout(2000)
    const top = await page.locator("#services h2").evaluate(el => Math.round(el.getBoundingClientRect().top))
    expect(top).toBeGreaterThanOrEqual(70)
    expect(top).toBeLessThanOrEqual(100)
  })

  test("the desktop section links are not shown", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("header nav")).toBeHidden()
  })
})

test("keyboard focus shows a visible outline", async ({ page, isMobile, browserName }) => {
  test.skip(isMobile || browserName === "webkit", "needs a keyboard; Safari skips links when tabbing by default")
  await page.goto("/")
  await expect(page.locator("h1")).toBeVisible()
  const seen: string[] = []
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab")
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement
      const cs = getComputedStyle(el)
      return {
        tag: el.tagName,
        text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 25),
        style: cs.outlineStyle,
        width: parseFloat(cs.outlineWidth),
      }
    })
    if (info.tag === "BODY") continue
    expect(info.style, `${info.tag} "${info.text}" has a focus outline`).not.toBe("none")
    expect(info.width, `${info.tag} "${info.text}" outline is thick enough`).toBeGreaterThanOrEqual(2)
    seen.push(info.text)
  }
  expect(seen.length).toBeGreaterThan(3)
})

test("clickable actions are marked for analytics", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("h1")).toBeVisible()
  expect(await page.locator('[data-track="book_click"]').count()).toBeGreaterThanOrEqual(5)
  expect(await page.locator('[data-track="phone_click"]').count()).toBeGreaterThanOrEqual(2)
  await expect(page.locator('[data-track="map_click"]')).toHaveCount(2)
  await expect(page.locator('[data-track="copy_address"]')).toHaveCount(1)
})
