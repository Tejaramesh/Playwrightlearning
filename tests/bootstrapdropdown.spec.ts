import {test,expect,Locator} from "@playwright/test";

test("validate multiselect dropdown",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   
    await page.getByRole("textbox",{name:"username"}).fill("Admin");
    await page.getByRole("textbox",{name:"password"}).fill("admin123");
    await page.locator("button[type='submit']").click();
    await page.locator("li>a>span").nth(2).click();





})