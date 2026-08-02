import { test, expect, Locator } from "@playwright/test"

test("single select dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    let dpdown: Locator = page.locator("#country");
    // based on text
    await dpdown.selectOption("Australia");
    //based on value
    await dpdown.selectOption({ value: "japan" });
    //based on label
    await dpdown.selectOption({ label: "India" });
    //by index
    await dpdown.selectOption({ index: 2 });

    let options: Locator = page.locator("#country>option");
    console.log(await options.count());
    await expect(options).toHaveCount(10);

    let textvalues: string[] = (await options.allInnerTexts()).map(text=>text.trim());
    console.log(textvalues);
    expect(textvalues).toContain("Canada");
    for(let values of textvalues){
        console.log(values);
    }


})