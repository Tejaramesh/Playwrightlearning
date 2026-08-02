import { test, expect, Locator } from "@playwright/test";

test("multiselect dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("//select[@class='form-control' and @id='colors']").selectOption(["Yellow","White","Red"]);
     await page.locator("//select[@class='form-control' and @id='colors']").selectOption([{ value: "red" }, { value: "green" }, { value: "blue" }]);
     await page.locator("//select[@class='form-control' and @id='colors']").selectOption([{label:"White"},{label:"Yellow"}]);

    let multidropdownOptions: Locator = page.locator("//select[@class='form-control' and @id='colors']//option");
    await expect(multidropdownOptions).toHaveCount(7);
    let values: string[] = (await multidropdownOptions.allInnerTexts()).map(text=>text.trim());
    console.log(values);
    expect(values).toContain("Green");
    for(let value of values){
        console.log(value);
    }



    
    await page.waitForTimeout(5000);



})