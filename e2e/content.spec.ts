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

test("the after-hours fee is $50 now and $150 from January 1", async ({ page }) => {
  await page.clock.setFixedTime(BEFORE)
  await page.goto("/")
  let dialog = await openAfterHours(page)
  await expect(dialog.getByText(/after-hours fee of \$50/)).toBeVisible()
  await expect(dialog.getByText(/Starting January 1, 2027, the after-hours fee will be \$150/)).toBeVisible()
  await page.keyboard.press("Escape")

  await page.clock.setFixedTime(AFTER)
  await page.reload()
  dialog = await openAfterHours(page)
  await expect(dialog.getByText(/after-hours fee of \$150/)).toBeVisible()
  await expect(dialog.getByText(/Starting January 1, 2027/)).toHaveCount(0)
})

test("the waitlist is joined through the booking link and the booking link does not cancel appointments", async ({
  page,
}) => {
  await page.goto("/")
  const dialog = await openAfterHours(page)
  await expect(dialog.getByText(/join the waitlist directly through the online booking link/)).toBeVisible()
  await expect(dialog.getByText("The booking link does not cancel appointments.")).toBeVisible()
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
