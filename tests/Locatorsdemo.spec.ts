import { test, expect, Locator } from "@playwright/test";

test("First Locators class", async ({ page }) => {
    await page.goto("http://demo.nopcommerce.com/");
    let logo: Locator = page.getByAltText("nopCommerce demo store");
   // await expect(logo).toBeVisible();

});

test("verify by getByText locator", async ({ page }) => {
    await page.goto("http://demo.nopcommerce.com/");
    let textlocator: Locator = page.getByText("Welcome to our store");
    //await expect(textlocator).toBeVisible();
    await page.getByRole("link", { name: 'Register' }).click();
    await expect(page.getByRole("heading", { name: 'Register' })).toBeVisible();
    await page.getByLabel("First name:").fill("Teja");


})