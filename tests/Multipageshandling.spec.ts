import { test, expect, Locator } from "@playwright/test"

test("Verify multipage table", async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html")
    const table: Locator = page.locator("#example>tbody");
    let hasmorepages = true

    while (hasmorepages == true) {
        const rows: Locator = table.locator("tr");
        const rowsLocators: Locator[] = await rows.all();
        for (let row of rowsLocators) {
            console.log(await row.innerText());
        }
        const nextbutton: Locator = page.locator("button[aria-label='Next']");
        const isDisabled: string | null = await nextbutton.getAttribute("class");
        if (isDisabled?.includes("disabled")) {
            hasmorepages = false

        }
        else {
            nextbutton.click();
        }

    }
})

test("Verify Filteris working by selecting dropdown", async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html")
    const table: Locator = page.locator("#example>tbody")
    //#example>tbody>tr
    const dropdown: Locator = page.locator("select[aria-controls='example']");
    await dropdown.selectOption({ value: '50' });
    const rows: Locator = page.locator("#example>tbody>tr")
    const rowsLocator: Locator[] = await rows.all();
    await expect(rows).toHaveCount(50);
    expect(rowsLocator.length).toBe(50);
    await page.pause()
})

test.only("Verify search value displayed in table", async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    const search: Locator = page.locator("input[type='search']");
    await search.fill("Olivia Liang")
    const rowsarray: Locator[] = await page.locator("tbody tr").all();
    let matchFound = false;
    if (rowsarray.length >= 1) {
        for (let rows of rowsarray) {
            if ((await rows.innerText()).includes("Olivia Liang")) {
                matchFound = true;
                console.log("Record present and Match found")
                break;
            }
        }
    }
    else {
        console.log("Record not found");
    }
    expect(matchFound).toBeTruthy();
    await page.pause()

})