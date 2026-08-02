import { test, expect, Locator } from "@playwright/test";

test("Handle simple alert dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', (dialog) => {
        console.log(dialog.message());
        console.log(dialog.type());
        expect(dialog.message()).toContain('I am an alert box!')
        expect(dialog.type()).toContain('alert')
        //console.log(dialog.page())
        dialog.accept();


    })
    await page.locator("button[id='alertBtn']").click();


})

test("Handle Confirmation  dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', (dialog) => {
        console.log(dialog.message());
        console.log(dialog.type());
        expect(dialog.message()).toContain('Press a button!')
        expect(dialog.type()).toContain('confirm')
       //dialog.accept();
        dialog.dismiss();
    })
    await page.locator("button[id='confirmBtn']").click();
    const acttext = await page.locator("p[id='demo']").innerText();
    //expect(acttext).toContain("You pressed OK!");
    expect(acttext).toContain("You pressed Cancel!");

})


test.only("Handle Prompt alert dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', (dialog) => {
        console.log(dialog.message());
        console.log(dialog.type());
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.type()).toContain('prompt')
        console.log(dialog.defaultValue());
       dialog.accept("Teja");
      //  dialog.dismiss();
    })
    await page.locator("button[id='promptBtn']").click();
    const acttext = await page.locator("p[id='demo']").innerText();
    //expect(acttext).toContain("You pressed OK!");
    expect(acttext).toContain("Hello Teja! How are you today?");

})