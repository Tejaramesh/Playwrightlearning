import { test, expect, chromium } from "@playwright/test";

test("verify contexts", async () => {
    let browser = await chromium.launch();
    let context = await browser.newContext()
    let page1 = await context.newPage();
    let page2 = await context.newPage();
    await page1.goto("https://myntra.com");
    await expect(page1).toHaveTitle("Online Shopping for Women, Men, Kids Fashion & Lifestyle - Myntra");
    await expect(page1).toHaveURL("https://www.myntra.com/");
    await page2.goto("https://amazon.com")
    await expect(page2).toHaveTitle("Amazon.com. Spend less. Smile more.");
    await expect(page2).toHaveURL("https://www.amazon.com/");


})