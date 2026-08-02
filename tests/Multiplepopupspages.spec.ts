import { test, expect, chromium } from "@playwright/test"

test("multiple popups", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    await Promise.all([page.waitForEvent('popup'), await page.locator("#PopUp").click()]);
    const allpopups = context.pages();

    console.log(allpopups.length);
    for (let page of allpopups) {
        console.log(await page.title());
        if (await page.title() === 'Selenium') {
            console.log(page.url());
        }

    }


})