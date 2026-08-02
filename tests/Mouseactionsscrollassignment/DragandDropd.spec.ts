import { test, expect } from "@playwright/test";

test("drag and drop", async ({ page }) => {
    await page.goto("https://demo.guru99.com/test/drag_drop.html");
    const source = page.locator(".block14");
    const target = page.locator("#bank .placeholder");
    await source.dragTo(target);
    const price = page.locator(".ui-widget-content .block13:nth-child(2)");
    const target2 = page.locator("#amt7 .placeholder");
    await price.dragTo(target2);
    await page.waitForTimeout(2000);
    const src = page.locator(".block15");
    const src1 = page.locator(".field15");
    const target3 = page.locator("#amt8 .placeholder");
    await src.hover()
    await page.mouse.down()
    await src1.hover()
    await page.mouse.up();
    await price.hover()
    await page.mouse.down()
    await target3.hover()
    await page.mouse.up()
    await page.waitForTimeout(2000);
    const sucmsg = page.locator("//a[text()='Perfect!']");
    console.log(await sucmsg.innerText())
    await expect(sucmsg).toBeVisible();



})