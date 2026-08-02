import { test, expect, Locator } from "@playwright/test";
test("verify no of books", async ({ page }) => {
test.slow();
    await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500");
    let noofbooks = 0;
    let initialheight = 0;
    while (true) {
        const books = await page.locator("#productsDiv h3").all();
        noofbooks += books.length;
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        })
        await page.waitForTimeout(2000);
        const currentHeight = await page.evaluate(() => {
            return document.body.scrollHeight;
        })
        if (currentHeight == initialheight) {
            break;
        }
        initialheight = currentHeight;

    }
    console.log("count of books",noofbooks);
})