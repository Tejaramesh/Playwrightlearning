import { test, expect, chromium, Page } from "@playwright/test"

test("handle multiple tabs", async () => {
    let browser = await chromium.launch();
    let context = await browser.newContext();
    let parentpage = await context.newPage()
    await parentpage.goto("https://testautomationpractice.blogspot.com/")
    const [childPage] = await Promise.all([context.waitForEvent('page'), parentpage.locator("//button[text()='New Tab']").click()]);
    // context.waitForEvent('page');
    // parentpage.locator("//button[text()='New Tab']").click();
    console.log(await parentpage.title());
    console.log(await childPage.title());

})