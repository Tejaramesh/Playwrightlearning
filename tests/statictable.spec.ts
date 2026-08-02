import { test, expect, Locator } from "@playwright/test";

test("validate static dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const table: Locator = page.locator("table[name='BookTable']>tbody");
    const rows: Locator = table.locator("tr");
    await expect(rows).toHaveCount(7);
    const count: number = await rows.count();
    expect(count).toBe(7);
    const headers: Locator = rows.locator("th")
    const headerval: Locator[] = await headers.all();
    for (let header of headerval) {
        console.log(await header.innerText());
    }
    const secondrow: Locator = rows.nth(2).locator("td");
    const secondrowtextValues: string[] = await secondrow.allInnerTexts();
    console.log("second row values", secondrowtextValues);


    console.log("print all table values")
    const rowsValue: Locator = rows.locator("td");
    const eachrowlocator: Locator[] = await rowsValue.all();
    for (let i of eachrowlocator) {
        const text = await i.innerText();
        console.log(text);
    }

    console.log("Print book name for Mukesh");
    const author: Locator = page.locator("//table[@name='BookTable']/tbody/tr/td/parent::tr/td[2]");
    const authortext: string[] = await author.allInnerTexts();
    const book: Locator = page.locator("//table[@name='BookTable']/tbody/tr/td/parent::tr/td[1]");
    const countss: number = await book.count();
    for (let i = 0; i < countss; i++) {
        if (authortext[i] == 'Mukesh') {
            console.log(await book.nth(i).innerText());
        }
    }

})