import { test, expect } from "@playwright/test";
/* test("verify keyboard actions", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const inputfield = page.locator("#input1");
    await inputfield.focus();
    await page.keyboard.insertText("Welcome");
    await page.keyboard.down('Control');
    await page.keyboard.press('A');
    await page.keyboard.up('Control');
      await page.keyboard.down('Control');
    await page.keyboard.press('C');
    await page.keyboard.up('Control');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.down('Control');
    await page.keyboard.press('V');
    await page.keyboard.up('Control');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.down('Control');
    await page.keyboard.press('V');
    await page.keyboard.up('Control');
    await page.waitForTimeout(3000);

}) */
test.only("verify keyboard actions in simple way", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const inputfield = page.locator("#input1");
    await inputfield.focus();
    await page.keyboard.type("Welcome");

    await page.keyboard.press('Control+A');
    await page.keyboard.press("Control+C");

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press("Control+V");
    await page.waitForTimeout(3000);

})