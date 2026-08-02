import { test, expect, Locator } from "@playwright/test";

test("find duplicate drodpwon options", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    // await page.locator("//select[@class='form-control' and @id='animals']").selectOption(["Cheetah", "Deer", "Dog"]);

    let multidropdownOptions: Locator = page.locator("//select[@class='form-control' and @id='colors']//option");
    let values: string[] = (await multidropdownOptions.allInnerTexts()).map(text => text.trim());
    console.log(values);
    let uniqueoption=new Set<string>();
    let duplicateoption=[];
    for(let value of values){
        if(uniqueoption.has(value)){
            duplicateoption.push(value);
        }
        else{
            uniqueoption.add(value);
        }
        }
        console.log(duplicateoption);
        expect(duplicateoption.length).toBe(0);
})