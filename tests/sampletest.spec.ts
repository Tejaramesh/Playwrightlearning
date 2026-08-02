import { test, expect } from "@playwright/test"

test("sample test one", async ({ page }) => {
    await page.goto("http://www.automationpractice.com/index.php");
    let acttitle = await page.title();
    let acturl = page.url();
    await expect(page).toHaveTitle("InMotion Hosting");
    await expect(page).toHaveURL(/automationpractice/);


})