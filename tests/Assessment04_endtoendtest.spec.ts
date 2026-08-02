import { test, expect, Locator } from "@playwright/test";

test("end to end flight booking", async ({ page }) => {
    await page.goto("https://blazedemo.com/")
    const fromdpdown: Locator = page.locator("select[name='fromPort']")
    const todpdown: Locator = page.locator("select[name='toPort']")
    await fromdpdown.selectOption({ value: 'Boston' })
    await todpdown.selectOption("London")
    await page.locator("input[type='submit']").click();

    const rows: Locator = page.locator(".table>tbody>tr");
    let rowscount = await rows.count()
    const prices: string[] = [];
    for (let i = 0; i < rowscount; i++) {
        let price = await rows.nth(i).locator("td").nth(5).innerText();
        console.log(price)
        prices.push(price);

    }
    //Log and sort the prices
    const sortedPrices = [...prices.sort()]
    console.log(sortedPrices[0]);
    for (let i = 0; i < rowscount; i++) {
        await rows.nth(i).locator('td input[type="submit"]').click();
        break;
    }

    await page.locator('#inputName').fill("test user");
    await page.locator('#address').fill("test address");
    await page.locator('#city').fill("test city");
    await page.locator('#state').fill("test state");
    await page.locator('#zipCode').fill("35672");
    await page.locator("#creditCardNumber").fill("234543");
    await page.locator('#creditCardMonth').fill("11");
    await page.locator('#creditCardYear').fill("2017");
    await page.locator('#nameOnCard').fill("John");
    await page.getByRole("checkbox", { name: 'Remember me' }).click();
    await page.locator("input[type='submit']").click();
    const successmessage = await page.locator("div[class='container hero-unit'] h1").innerText();
     expect(successmessage).toBeTruthy();

})