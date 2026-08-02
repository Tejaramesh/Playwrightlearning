import { test, expect, Locator } from "@playwright/test";

test("verify dynamic dropdown", async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const table: Locator = page.locator(".table.table-striped");
    await expect(table).toBeVisible();
    const browserlocator: Locator = page.locator("tbody>tr>td:first-of-type");
    const browserName: string[] = await browserlocator.allInnerTexts();
    // const browserlocatorarray:Locator[]=await browserlocator.all();
    console.log(browserName);
    let cpuvalue='';
    for (let singlebrowser of browserName) {
        if (singlebrowser === "Chrome") {
            const val = page.locator("//tr//td[text()='Chrome']/following-sibling::td");
            console.log(await val.allInnerTexts())
            const chromeconfig: string[] = await val.allInnerTexts();
            for (let val of chromeconfig) {
                if (val.includes('%')) {
                    cpuvalue = val;
                    console.log(val.split('%')[0]);
                }
            }

        }
    }

    const expectvalue:string=await page.locator("p#chrome-cpu").innerText();
     expect(expectvalue).toContain(cpuvalue);
     console.log(expectvalue,cpuvalue);


})