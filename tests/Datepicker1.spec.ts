import { test, expect, Locator, Page } from "@playwright/test"


async function jqueyDatepicker(eyear: string, emonth: string, edate: string, page: Page, isFuture: boolean) {

    while (true) {
        const month = await page.locator(".ui-datepicker-month").textContent();
        const year = await page.locator(".ui-datepicker-year").textContent();

        if (month === emonth && year === eyear) {
            break;
        }

        if (isFuture === true) {
            let next = page.locator(".ui-datepicker-next");
            await next.click();
        }
        else {
            let next = page.locator(".ui-datepicker-prev");
            await next.click();
        }

    }


    const allDates = await page.locator(".ui-datepicker-calendar tr td").all();
    for (let date of allDates) {
        let value = await date.innerText();
        if (value == edate) {
            await date.click()
            break
        }

    }

}


test("verify date picker", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    let dateinput = page.locator("input[id='datepicker']");
    await expect(dateinput).toBeVisible();
    //await dateinput.fill("07/28/2026");

    //how to hadle using date picker:
    const eyear = '2021';
    const emonth = 'May';
    const edate = '22';
    await dateinput.click();
    await page.waitForTimeout(2000);
    await jqueyDatepicker(eyear, emonth, edate, page, false);
})