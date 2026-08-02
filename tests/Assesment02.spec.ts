import { test, expect, Locator } from "@playwright/test"

test("dynamic web table", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    const table: Locator = page.locator("#taskTable>tbody");
    const headers: Locator = page.locator("#taskTable>thead");
    const rows: Locator = table.locator("tr");
    const rowslocator: Locator[] = await rows.all();

    for (let rows of rowslocator) {
        const processName = await rows.locator("td").nth(0).innerText();
        console.log(processName);
        if (processName === 'Chrome') {
            const cpuLoad = await rows.locator("td", { hasText: '%' }).innerText()
            const expcpuLoad = await page.locator("strong.chrome-cpu").innerText();
            expect(expcpuLoad).toBe(cpuLoad);
           
        }

    }
})
test("Memory Usage value for the Firefox process", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    const table: Locator = page.locator("#taskTable>tbody");
    const headers: Locator = page.locator("#taskTable>thead");
    const rows: Locator = table.locator("tr");
    const rowslocator: Locator[] = await rows.all();

    for (let rows of rowslocator) {
        const processName = await rows.locator("td").nth(0).innerText();
        console.log(processName);
        if (processName === 'Firefox') {
            const memory = await rows.locator("td", { hasText: /MB$/ }).innerText()
            const expmemory = await page.locator("strong.firefox-memory").innerText();
            expect(expmemory).toBe(memory);
           
        }

    }
})

test("Network Speed value for the Chrome process", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")
    const table: Locator = page.locator("#taskTable>tbody");
    const rows: Locator = table.locator("tr");
    const rowslocator: Locator[] = await rows.all();

    for (let rows of rowslocator) {
        const processName = await rows.locator("td").nth(0).innerText();
        console.log(processName);
        if (processName === 'Chrome') {
            const networkspeed: string = await rows.locator("td", { hasText: 'Mbps' }).innerText();
            const expnetworkspeed = await page.locator("strong.chrome-network").innerText();
            expect(expnetworkspeed).toBe(networkspeed);
        }
    }
})

test.only("Disk Space value for the Firefox process", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    const table: Locator = page.locator("#taskTable>tbody");
    const headers: Locator = page.locator("#taskTable>thead");
    const rows: Locator = table.locator("tr");
    const rowslocator: Locator[] = await rows.all();

    for (let rows of rowslocator) {
        const processName = await rows.locator("td").nth(0).innerText();
        console.log(processName);
        if (processName === 'Firefox') {
            const diskSpace = await rows.locator("td", { hasText: '/s' }).innerText()
            const expdisSpace = await page.locator("strong.firefox-disk").innerText();
            expect(diskSpace).toBe(expdisSpace);
        }

    }
})