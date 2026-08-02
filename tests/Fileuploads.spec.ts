import { test, expect } from "@playwright/test";

test("verify Fileupload feature", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#singleFileInput").setInputFiles("C://PlaywrightDemos//tests//uploads//Test Automation Interview Preparation - 2023.pdf");
    await page.locator("//button[text()='Upload Single File']").click();
    const sucmsg = page.locator("p#singleFileStatus");
    expect(sucmsg).toContainText('Test Automation Interview Preparation - 2023.pdf')

})
test.only("verify multifile upload feature", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles(["tests//uploads//Test Automation Interview Preparation - 2023.pdf", "tests//uploads//1782859772782.pdf"]);
    await page.locator("//button[text()='Upload Multiple Files']").click();
    const sucmsg = page.locator("p#multipleFilesStatus");
    expect(sucmsg).toContainText('Test Automation Interview Preparation - 2023.pdf')
    await page.waitForTimeout(2000);

})