import { test, expect, Locator } from "@playwright/test"

test("Read and print data from a table that uses pagination.", async ({ page }) => {
     
    await page.goto("https://testautomationpractice.blogspot.com/")
    const table = page.locator("#productTable>tbody");
    const nextPage = page.locator("#pagination>li");
    const count = await nextPage.count();
    for (let i = 0; i < count; i++) {//1,2,3
         await nextPage.nth(i).click();
        const rows: Locator = table.locator("tr");
        const rowslist: Locator[] = await rows.all();
        for (let row of rowslist) {
            console.log(await row.innerText());
        }
        const checkboxes: Locator[] = await rows.locator("td>input[type='checkbox']").all();
        for (let checkbox of checkboxes) {
            await checkbox.click();
        }
    }

    })