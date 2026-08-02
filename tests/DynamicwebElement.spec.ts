import { test, expect, Locator } from "@playwright/test";

test("verfiy dynamic webElement", async ({ page }) => {
    await page.goto("https://flipkart.com")
    //ul>li.humcQA
    await page.waitForTimeout(3000);
    let inputfiled: Locator = page.getByRole('textbox', { name: 'Search for Products, Brands' });
    await inputfiled.fill("smart")

    await page.waitForTimeout(3000);
    let options: Locator = page.locator("ul>li[class='humcQA']");
    
    let count = await options.count();
    for (let i = 0; i < count; i++) {
        let text = await options.nth(i).innerText();
        if (text === "smart") {
            options.nth(i).click();
        }
    }
})
