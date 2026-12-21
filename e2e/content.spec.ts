import { test, expect } from "@playwright/test"

// The fees change on January 1, 2027, and the page switches by itself, so both sides of that date are checked
const BEFORE = new Date("2026-12-19T12:00:00")
const AFTER = new Date("2027-01-15T12:00:00")

async function openPolicy(page: import("@playwright/test").Page) {
  await page.getByRole("button", { name: /Cancellation & Refund Policy/ }).click()
  return page.getByRole("dialog")
}

async function openAfterHours(page: import("@playwright/test").Page) {
  await page.getByRole("button", { name: /View After-Hours Appointments/ }).click()
  return page.getByRole("dialog")
}

test("before January 1 the policy shows the $250 peak fee as coming, and $50 until then", async ({ page }) => {
  await page.clock.setFixedTime(BEFORE)
  await page.goto("/")
  const dialog = await openPolicy(page)
  await expect(dialog.getByText("Peak season", { exact: true })).toBeVisible()
  await expect(dialog.getByText("$250", { exact: true })).toBeVisible()
  await expect(dialog.getByText("$50", { exact: true })).toBeVisible()
  await expect(dialog.getByText(/starts January 1, 2027\. Until then, the fee is \$50/)).toBeVisible()
})

test("after January 1 the policy drops the until-then wording by itself", async ({ page }) => {
  await page.clock.setFixedTime(AFTER)
  await page.goto("/")
  const dialog = await openPolicy(page)
  await expect(dialog.getByText("$250", { exact: true })).toBeVisible()
  await expect(dialog.getByText(/Until then/)).toHaveCount(0)
})

test("the after-hours popup shows the $120 fee", async ({ page }) => {
  await page.goto("/")
  const dialog = await openAfterHours(page)
  await expect(dialog.getByText(/for an additional \$120 after-hours fee/)).toBeVisible()
  await expect(page.getByText(/\$150/)).toHaveCount(0)
})

test("the policy gives the peak dates and says the appointment date decides the fee", async ({ page }) => {
  await page.goto("/")
  const dialog = await openPolicy(page)
  await expect(dialog.getByText("December 1 through March 31", { exact: true })).toBeVisible()
  await expect(dialog.getByText("April 1 through November 30", { exact: true })).toBeVisible()
  await expect(dialog.getByText(/based on the date of your appointment, not the date you booked it/)).toBeVisible()
})

test("Custom Fit and footbeds use the latest wording", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("#how").getByText(/Need a custom liner, a heat mold, a custom footbed/)).toBeVisible()
  await expect(page.locator("#services").getByText("Sidas Custom-Molded Footbeds")).toBeVisible()
})

test("the waitlist popup says the calendar changes often and the waitlist does not cancel appointments", async ({
  page,
}) => {
  await page.goto("/")
  const dialog = await openAfterHours(page)
  await expect(dialog.getByText(/join the waitlist directly through the online booking link/)).toBeVisible()
  await expect(dialog.getByText(/calendar changes often/).first()).toBeVisible()
  await expect(dialog.getByText("Booking through the waitlist does not cancel an existing appointment.")).toBeVisible()
  await expect(dialog.getByText(/true last-minute openings/)).toHaveCount(0)
})

test("the policy asks for 24 hours' notice and charges the fee under 24 hours", async ({ page }) => {
  await page.goto("/")
  const dialog = await openPolicy(page)
  await expect(dialog.getByText(/We ask for at least 24 hours' notice/)).toBeVisible()
  await expect(dialog.getByText(/24–48/)).toHaveCount(0)
  await expect(dialog.getByText(/less than 24 hours' notice, or don't show up/)).toBeVisible()
})

test("How It Works lists the four appointment types in order", async ({ page }) => {
  await page.goto("/")
  const titles = await page.locator("#how ol li h3").allTextContents()
  expect(titles).toEqual(["Full Fit Session", "Final Fit Session", "Custom Fit Session", "Boot Work Drop-Off"])
  await expect(page.locator("#how").getByText(/Not sure which appointment to choose/)).toBeVisible()
})

test("services show the updated price list", async ({ page }) => {
  await page.goto("/")
  const names = await page.locator("#services h3").allTextContents()
  expect(names.slice(0, 6)).toEqual([
    "Boot Fit Analysis",
    "Boot Modifications",
    "Liner & Shell Molding",
    "Footbeds",
    "Boot Sole Modifications",
    "General Shop Labor",
  ])
  await expect(page.locator("#services").getByText("Hardware Services")).toHaveCount(0)
  await expect(page.locator("#services").getByText("Volume Reduction", { exact: true })).toHaveCount(0)
  await expect(page.locator("#services").getByText("$90")).toBeVisible()
  await expect(page.locator("#services").getByText("Buckle replacements: $35–$75")).toBeVisible()
  await expect(page.locator("#services").getByText("Booster strap install: $25")).toBeVisible()
  await expect(page.locator("#services").getByText("Heating system install: $25")).toBeVisible()
})

test("Premium Name Brand Products comes between How It Works and Services & Pricing", async ({ page }) => {
  await page.goto("/")
  const tops = await page.evaluate(() => {
    const top = (text: string) => {
      const h = [...document.querySelectorAll("h2")].find(e => e.textContent?.includes(text))
      return h ? h.getBoundingClientRect().top + window.scrollY : -1
    }
    return [top("How It Works"), top("Premium Name Brand Products"), top("Services & Pricing")]
  })
  expect(tops[0]).toBeGreaterThan(0)
  expect(tops[1]).toBeGreaterThan(tops[0])
  expect(tops[2]).toBeGreaterThan(tops[1])
})

test("the availability notice follows Mandy's wording", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: /Availability & Waitlist/ }).click()
  await expect(page.getByText(/If you're hoping to get in sooner, you can join the waitlist/)).toBeVisible()
  await expect(page.getByText(/does not automatically cancel an existing appointment/)).toBeVisible()
  await expect(page.getByText(/may need to be rescheduled/)).toHaveCount(0)
})

test("the top notice asks people to read the appointment descriptions", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByText(/Please read the appointment descriptions carefully before booking/)).toBeVisible()
  await expect(page.getByText(/don't have to read all of it/i)).toHaveCount(0)
})

test("the not-found page tells search engines not to index it", async ({ page }) => {
  await page.goto("/nope")
  await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(1)
})

test("the popups are tracked", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator('[data-track="open_policy"]')).toHaveCount(1)
  expect(await page.locator('[data-track="open_after_hours"]').count()).toBeGreaterThanOrEqual(1)
})
