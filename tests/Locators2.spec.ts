import { test, expect, Locator } from "@playwright/test";
test("verify locators", async ({ page }) => {

    await page.goto("file:///C:/Users/admin/Downloads/app.html");
    //locate using getByRole
    await page.getByRole("button", { name: 'Primary Action' }).click();
    await page.getByRole("textbox", { name: "username" }).fill("Teja");
    const alert = page.getByRole("alert");
    const text = await alert.textContent();
    console.log(`'${text}'`);

    let check: Locator = page.getByRole("checkbox");
    await check.check();
    await expect(check).toBeChecked();

    await page.getByText("Submit Form").click();
    let elevis: Locator = page.getByText("List item 1");
    await expect(elevis).toBeVisible();
    await page.getByLabel("Email Address:").fill("test@email.cim");
    await page.getByLabel("Standard").check();
    await page.getByPlaceholder("Type your message here...").fill("Hi I am textbox field");
    await page.getByPlaceholder("Search products...").fill("HI I am located using placeholder");
    let imgcontent: string | null = await page.getByAltText("logo image").textContent();
    console.log(`${imgcontent}`);
    await page.getByTitle("Home page link").click();
    let tooltip: string | null = await page.getByTitle("Tooltip text").textContent();
    console.log(`'${tooltip}'`);
    let test: string | null = await page.getByTestId("product-name").first().textContent();
    console.log(`'${test}'`);
    await page.getByTestId("nav-contact").click();
})