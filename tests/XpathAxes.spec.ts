import { test, expect, Locator } from "@playwright/test";

test("Verify xpath axes", async ({ page }) => {
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    let value: string | null = await page.locator("//td[text()='Germany']").textContent();
    console.log(value);
    expect(value).toEqual("Germany");
    let row: Locator = page.locator("//td[text()='Germany']/parent::tr");
    await expect(row).toContainText("Alfreds Futterkiste");
    await expect(row).toContainText("Germany");
    console.log(await row.textContent());
    let countele: Locator = page.locator("//table[@id='customers']//tr[2]/child::td");
    await expect(countele).toHaveCount(3);
    let table: Locator = page.locator("//td[text()='Maria Anders']/ancestor::table");
    await expect(table).toHaveAttribute("id", "customers");
    let alldata: Locator = page.locator("//table[@id='customers']/descendant::td");
    let teachDat: string[] = await alldata.allTextContents();

    for (let i = 0; i < teachDat.length; i++) {
        console.log(teachDat[i]);

    }
});