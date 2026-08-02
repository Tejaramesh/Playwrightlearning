import { test, expect, Page } from "@playwright/test";
let page: Page


test.beforeAll("before all initalize browser steup", async ({ browser }) => {
    page = await browser.newPage();
    await page.goto("https://www.demoblaze.com/index.html");
})

test.beforeEach('before each test', async () => {
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('tejar');
    await page.locator("#loginpassword").fill('Teja@1234');
    await page.getByRole('button', { name: 'Log in' }).click();
})


test.afterEach('logout from application', async () => {
    await page.getByRole('link', { name: 'Log out' }).click();
})

test.afterAll('close broswer', async () => {
    await page.close();
});

    test.describe('somke test', async () => {

        test('verify logout button is displayed', async () => {
            let logoutbtn = page.getByRole('link', { name: 'Log out' });
            await expect(logoutbtn).toBeVisible();
        })
        test('verify no ofproducts', async () => {
            let products = page.locator(".card-title");
            await expect(products).toHaveCount(9);
        })
        test('verify product addtocart', async () => {
            await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
            await page.getByRole('link', { name: 'Add to cart' }).click();
            page.on('dialog', async dialog => {
                expect(dialog.message()).toContain('Product added to cdcsafdcsart');
                console.log(dialog.message());
                await dialog.accept();
            })
        })

    })
