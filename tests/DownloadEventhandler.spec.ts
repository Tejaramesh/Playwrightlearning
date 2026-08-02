import { test, expect } from "@playwright/test"
import fs from 'fs';
test("verify download event", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");
    await page.locator("#inputText").fill("All is Well");
    await page.locator("button[id='generateTxt']").click();

    const [download] = await Promise.all([
        page.waitForEvent('download'), page.locator("a[id='txtDownloadLink']").click()
    ])

    await download.saveAs("Downloads/testfile.txt");
    const fileexist=fs.existsSync('Downloads/testfile.txt');
    const downloadpath="Downloads/testfile.txt";
    expect(fileexist).toBeTruthy();
    if(fileexist){
        fs.unlinkSync(downloadpath);
    }
})