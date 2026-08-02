import { test, expect, Locator } from "@playwright/test";

test("Verify locators", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    let products: Locator = page.locator("//h2/a[contains(text(),'computer')]");
    let counts: number = await products.count();
    expect(counts).toBeGreaterThan(0);
    console.log("first computer ", await products.first().textContent())
    console.log("first computer ", await products.last().textContent())
    console.log("first computer ", await products.nth(1).textContent())
    let linktext: Locator = page.locator("//div[contains(@class,'follow-us')]//li[position()=4]");
    expect(await linktext.textContent()).toEqual("YouTube");


})
