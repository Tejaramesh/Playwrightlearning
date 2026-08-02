import { test, expect, Locator } from "@playwright/test";

test("sort drodpwon options", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    // await page.locator("//select[@class='form-control' and @id='animals']").selectOption(["Cheetah", "Deer", "Dog"]);

    let multidropdownOptions: Locator = page.locator("//select[@class='form-control' and @id='colors']//option");
    let values: string[] = (await multidropdownOptions.allInnerTexts()).map(text => text.trim());
    console.log(values);
    let originalvalue: string[] = [...values];
    let expectedvalues: string[] = [...values].sort();
    console.log(originalvalue)
    console.log(expectedvalues)
    expect(originalvalue).toEqual(expectedvalues);
})