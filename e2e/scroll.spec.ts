import { test, expect } from "@playwright/test"

// Section links must land the same way no matter where on the page you start,
// including from below a section whose left column is "sticky" (How It Works).
test.describe("section links land the same from any starting point", () => {
  test.skip(({ isMobile }) => isMobile, "the section links are desktop only")
  test.use({ viewport: { width: 1280, height: 900 } })

  const SECTIONS = ["process", "how", "services", "reviews", "visit"]
  const STARTS = [0, 1500, 3000, 4500, 6500, 9000, 99999]

  for (const id of SECTIONS) {
    for (const start of STARTS) {
      test(`${id} from scroll position ${start}`, async ({ page }) => {
        await page.goto("/new-design")
        await expect(page.locator(`#${id} h2`).first()).toBeAttached()
        await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), start)
        await page.waitForTimeout(400) // let reveal animations and sticky layout settle
        const labels: Record<string, string> = {
          process: "Process",
          how: "How it works",
          services: "Services",
          reviews: "Reviews",
          visit: "Visit",
        }
        await page.locator("header nav").getByRole("link", { name: labels[id], exact: true }).click()
        await page.waitForTimeout(1800) // smooth scroll
        const top = await page
          .locator(`#${id} h2`)
          .first()
          .evaluate(el => Math.round(el.getBoundingClientRect().top))
        expect(top, "heading sits just under the header").toBeGreaterThanOrEqual(76)
        expect(top, "heading sits just under the header").toBeLessThanOrEqual(92)
      })
    }
  }

  for (const start of STARTS) {
    test(`how it works shows steps 01, 02 and 03 together (from ${start})`, async ({ page }) => {
      await page.goto("/new-design")
      await expect(page.locator("#how h2")).toBeAttached()
      await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), start)
      await page.waitForTimeout(400)
      await page.locator("header nav").getByRole("link", { name: "How it works", exact: true }).click()
      await page.waitForTimeout(1800)
      const steps = await page.locator("#how ol li").evaluateAll(els =>
        els.map(el => {
          const r = el.getBoundingClientRect()
          return { top: Math.round(r.top), bottom: Math.round(r.bottom) }
        }),
      )
      expect(steps).toHaveLength(3)
      expect(steps[0].top, "step 01 is not cut off at the top").toBeGreaterThanOrEqual(60)
      expect(steps[2].bottom, "step 03 is fully on screen").toBeLessThanOrEqual(900)
    })
  }
})

test.describe("section links and the address bar", () => {
  test.skip(({ isMobile }) => isMobile, "the section links are desktop only")
  test.use({ viewport: { width: 1280, height: 900 } })

  const labels: Record<string, string> = {
    process: "Process",
    how: "How it works",
    services: "Services",
    reviews: "Reviews",
    visit: "Visit",
  }

  for (const [id, label] of Object.entries(labels)) {
    test(`clicking ${label} puts #${id} in the URL`, async ({ page }) => {
      await page.goto("/new-design")
      await expect(page.locator(`#${id}`)).toBeAttached()
      await page.locator("header nav").getByRole("link", { name: label, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`/new-design#${id}$`))
    })

    test(`opening /new-design#${id} scrolls straight to that section`, async ({ page }) => {
      await page.goto(`/new-design#${id}`)
      await expect(page.locator(`#${id} h2`).first()).toBeAttached()
      await page.waitForTimeout(1200)
      const top = await page.locator(`#${id}`).evaluate(el => {
        const pad = parseFloat(getComputedStyle(el).paddingTop) || 0
        return Math.round(el.getBoundingClientRect().top + pad)
      })
      expect(top, "section content sits just under the header").toBeGreaterThanOrEqual(76)
      expect(top, "section content sits just under the header").toBeLessThanOrEqual(92)
    })
  }

  test("opening #how shows steps 1, 2 and 3 together", async ({ page }) => {
    await page.goto("/new-design#how")
    await expect(page.locator("#how ol li")).toHaveCount(3)
    await page.waitForTimeout(1200)
    const steps = await page.locator("#how ol li").evaluateAll(els =>
      els.map(el => {
        const r = el.getBoundingClientRect()
        return { top: Math.round(r.top), bottom: Math.round(r.bottom) }
      }),
    )
    expect(steps[0].top).toBeGreaterThanOrEqual(60)
    expect(steps[2].bottom).toBeLessThanOrEqual(900)
  })

  test("clicking the logo scrolls to the top and clears the hash", async ({ page }) => {
    await page.goto("/new-design#services")
    await page.waitForTimeout(1200)
    await page
      .locator("header")
      .getByRole("link", { name: /Wasatch Custom Fitz/i })
      .first()
      .click()
    await page.waitForFunction(() => window.scrollY < 5)
    expect(new URL(page.url()).hash).toBe("")
  })
})
