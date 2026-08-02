import { test, expect } from "@playwright/test"

test("dynamic scroll handling", async ({ page }) => {
    test.slow();
    await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500");
    let previousheight = 0;
    let bookfound = false
    while (true) {

        const booktexts = await page.locator("#productsDiv h3").allInnerTexts();
        if (booktexts.includes('I Love You All Year Round')) {
            bookfound = true;
            expect(bookfound).toBeTruthy();
            break;
        }

        //scroll down page
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        })
        await page.waitForTimeout(2000);
        //get current height
        let currenheight = await page.evaluate(() => {
            return document.body.scrollHeight;
        })
        console.log("previous height", previousheight);
        console.log("current Height", currenheight);
        //break if previous height and current height matches
        if (previousheight == currenheight) {
            break;
        }
        //if not swap currentheigh to previous height
        previousheight = currenheight;
    }
  if(!bookfound){
    console.log("book not found");
  }
    console.log("reached end of the page");

})