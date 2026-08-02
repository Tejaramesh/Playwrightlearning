import { test, expect, chromium } from "@playwright/test";
test("Mouse hover", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/")
    const btn = page.locator("button[class='dropbtn']");
    await btn.hover();
    const childbtn = page.locator("div[class='dropdown-content'] a:nth-child(2)");
    await childbtn.hover();
    await page.waitForTimeout(3000);
    const dblelemtn=page.locator("button[ondblclick='myFunction1()']");
    await dblelemtn.dblclick();
    await page.waitForTimeout(3000);
    await expect(page.locator("#field2")).toHaveValue("Hello World!")

})