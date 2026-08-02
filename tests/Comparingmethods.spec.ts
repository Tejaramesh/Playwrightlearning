import { test, expect, Locator } from "@playwright/test";

test("validate diff methods", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    let products: Locator = page.locator(".product-title");
    console.log(await products.count());
    let count: number = await products.count()
    for (let i = 0; i < count; i++) {
        console.log(await products.nth(i).innerText());
        console.log(await products.nth(i).textContent());
    }
    let allinnertext: string[] = await products.allInnerTexts();

    console.log(allinnertext);
    let alltext: string[] = await products.allTextContents();
    console.log(alltext);
    let trimmedtextcontent: string[] = alltext.map(text => text.trim());
    console.log(trimmedtextcontent);

    let locatorlist: Locator[] = await products.all();
    console.log(locatorlist);
    for (let locator of locatorlist) {
        console.log(await locator.innerText());

    }


})