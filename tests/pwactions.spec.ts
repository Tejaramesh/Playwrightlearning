import { test, expect, Locator } from "@playwright/test";

test("pratice textfield", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    let firstName: Locator = page.locator("#name");
    await expect(firstName).toBeVisible();
    await expect(firstName).toBeEnabled();
    await firstName.fill("Automation entered");
    let value: string = await firstName.inputValue();
    console.log(value);

})

test("radiobuttons field", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    let radioBtn: Locator = page.locator("#male");
    await expect(radioBtn).toBeVisible();
    await expect(radioBtn).toBeEnabled();
    expect(await radioBtn.isChecked()).toBe(false);
    await radioBtn.check();
    expect(await radioBtn.isChecked()).toBe(true);
    await expect(radioBtn).toBeChecked();
})

test.only("Checkbox  field", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //select specific checkbox
    // const checkbx:Locator=page.getByLabel("Sunday");
    // await expect(checkbx).toBeVisible();
    // await expect(checkbx).toBeEnabled();
    // expect(await checkbx.isChecked()).toBe(false);
    // await checkbx.check();
    //  expect(await checkbx.isChecked())
    // .toBe(true);

    //If I want to store in an array and select all checkboxes

    const days: string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let checkboxes: Locator[] = days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);

    // for (let checkbox of checkboxes) {
    //     await checkbox.click();
    // }
    //how to uncheck last 3 checkboxes and put assertion

    // for (let checkbox of checkboxes.slice(-3)) {
    //     await checkbox.uncheck();
    //     await expect(checkbox).not.toBeChecked();
    // }
    // for (let checkbox of checkboxes) {
    //     if (await checkbox.isChecked()) {
    //         await checkbox.uncheck();
    //         await expect(checkbox).not.toBeChecked();
    //     }
    //     else {
    //         await checkbox.click();
    //         await expect(checkbox).toBeChecked();
    //     }
    // }
    let indexes: number[] = [1, 3, 6];
    for (let i of indexes) {
        await checkboxes[i].check();
        await expect(checkboxes[i]).toBeChecked();

    }
})