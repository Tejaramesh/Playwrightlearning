import { test, expect, Locator, Page } from "@playwright/test"


async function datefiller(emonth: string, eyear: string, edate: string, page: Page) {
    const monthdropdown = page.locator(".ui-datepicker-month");
    const yeardropdown = page.locator(".ui-datepicker-year");
    await monthdropdown.selectOption(emonth);
    await yeardropdown.selectOption(eyear);
    const datelocator = await page.locator(".ui-datepicker-calendar tbody td").all();
    for (let dateloc of datelocator) {
        const date = await dateloc.innerText()
        if (date == edate) {
            await dateloc.click();
            break;
        }
    }
}
async function dropdown(page: Page, etext: string) {
    const dropdwnoptions = page.locator(".select2-results__options>li");
    const optionvalues = await dropdwnoptions.all();
    for (let value of optionvalues) {
        let text = await value.innerText();
        if (text === etext) {
            await value.click();
            break;
        }
    }
}

test("verify datepicker 01", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("input[id='txtDate']").click();

    await page.waitForTimeout(3000);

})


test("verify datepicker 02", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    //await page.getByPlaceholder("Start Date").fill("20-04-2000");
    const start = page.locator("input[id='start-date']");
    const end = page.locator("input[id='end-date']");
    await start.fill("2025-10-20");
    await end.fill("2026-10-20")
    await page.waitForTimeout(3000);
});


test.only("verify datepicker 03", async ({ page }) => {
    await page.goto("https://www.dummyticket.com/dummy-ticket-for-visa-application/");
    await page.locator("#product_549").click();
    await page.locator("#travname").fill("Akash");
    await page.locator("#travlastname").fill("Ratore");
    await page.locator("#dob").click();
    await datefiller('Mar', '2001', '2', page);
    await page.locator("//label[normalize-space()='Male']/preceding-sibling::input[@name='sex']").check();
    await page.locator("#addmorepax").check();
    await page.locator("#fromcity").fill("Toronto");
    await page.locator("#tocity").fill("Mumbai");
    await page.locator("#departon").click();
    await datefiller('Nov', '2026', '25', page);
    await page.locator("#notes").fill("Need visa as soon as possible");
    await page.locator("#select2-reasondummy-container").click();;
    await dropdown(page, 'Visa application')
    await page.locator("#billing_email").fill("abc.123@email.com");
    await page.getByPlaceholder("House number and street name").fill("123 Scott Street, Niagara Falls");
    await page.getByPlaceholder("Apartment, suite, unit, etc. (optional)").fill("Ontario, L2C 6M1");
    await page.locator("//span[@class='woocommerce-input-wrapper']/input[@id='billing_city']").fill("test town");
    await page.locator("#select2-billing_state-container").click();
    await dropdown(page, 'Chhattisgarh');
    await page.locator("#billing_postcode").fill('12345');
    await page.locator("#billing_phone").fill("234565432");
    await page.locator("#place_order").click();
}
);
