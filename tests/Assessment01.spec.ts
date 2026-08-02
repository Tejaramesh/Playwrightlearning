import { test, expect, Locator } from "@playwright/test";

test("Interact with the Order by Dropdown:", async ({ page }) => {
    await page.goto("https://www.bstackdemo.com/");
    let dropdown: Locator = page.locator("//div[@class='sort']/select");
    await expect(dropdown).toBeVisible();
    await expect(dropdown).toBeEnabled();
    await dropdown.selectOption("Lowest to highest");
    let productName: string[] = await page.locator("p.shelf-item__title").allInnerTexts();
    let productPrice: string[] = await page.locator("p.shelf-item__title+div>div:first-of-type").allInnerTexts();
    /*    for (let name of productName) {
           console.log(name);
       }
       for (let price of productPrice) {
           console.log(price);
       } */
    console.log(productName.length);
    console.log(productPrice.length);
    expect(productName.length).toEqual(productPrice.length);
    for (let i = 0; i < productName.length; i++) {
        console.log(productName[i], "->", productPrice[i]);
    }
    console.log(productName[0]);
    console.log(productPrice[0]);
    console.log(`Lowest Priced Product: ${productName[0]} : ${productPrice[0]}`);
     console.log(`Highest Priced Product: ${productName[productName.length - 1]} : ${productPrice[productPrice.length - 1]}`);
})