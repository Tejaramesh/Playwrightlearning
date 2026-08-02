import { test, expect } from '@playwright/test';

test("screenshot demo", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const timestamp = Date.now();
    // await page.screenshot({ path: 'screenshots/' + 'homepage' + timestamp + '.png', fullPage: true });
    const productimage= page.locator(".product-grid");
    await productimage.screenshot({path:"screenshots/"+"productimage"+timestamp+".png"});


})