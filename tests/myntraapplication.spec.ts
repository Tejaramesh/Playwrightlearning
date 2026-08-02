import {test,expect,Locator} from "@playwright/test";

test("validate multiselect dropdown",async ({page})=>{
    await page.goto("https://www.myntra.com/");
    await page.getByPlaceholder("Search for products, brands and more").pressSequentially("Samsung Mobile");
    await page.waitForTimeout(3000);
    let options:Locator= page.locator("ul[class='desktop-group']>li:not(.desktop-suggestionTitle)");
    let count=await options.count();
    console.log(count);
    for(let i=0;i<count;i++){
        if(await options.nth(i).innerText()==='Samsung Mobile S23'){
        }
    }
    for(let i=0;i<count;i++){
        console.log(await options.nth(i).innerText());
        console.log(await options.nth(i).textContent());

    }


})