import { test, expect, Locator, Frame } from "@playwright/test";

// test("verfiy frames using frame method", async ({ page }) => {
//     await page.goto("https://ui.vision/demo/webtest/frames/");

//     const frame = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1' });

//     await frame?.locator("input[name='mytext1']").fill("test");

//     console.log(page.frames().length);
//     await frame?.fill("input[name='mytext1']", "test123");

// })


// test.only("verfiy frames using frame locator", async ({ page }) => {
//     await page.goto("https://ui.vision/demo/webtest/frames/");

//     const frame = page.frameLocator("frame[src='frame_2.html']");
//     await frame?.locator("input[name='mytext2']").fill("test");
//     await page.waitForTimeout(3000);
// })

/* test.only("verify frames inner frames /child frames", async ({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");
    const frame: Frame | null = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_3" });
    if (frame) {
        let input = frame.locator("input[name='mytext3']");
        await input.fill("Hi I am test3")
         console.log(await input.inputValue());
         let childframe:Frame[]=frame.childFrames();
         console.log(frame.childFrames().length);
         let firstchild=childframe[0];
         let radio=firstchild.locator(".AB7Lab");
         await radio.nth(0).click();
         await page.waitForTimeout(3000);

    }
    else {
        console.log("frame not found");
    }
}) */



test.only("verify frames Assignment", async ({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");
    const frame=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_5"});
    if(frame){
        console.log("frame found");
        await frame.locator("input[name='mytext5']").fill("test 5 Hi");
        await frame.locator("center a").click();
        const child=frame.childFrames();
        console.log(child.length);
        if(child.length===0){
            const logo=frame.locator("#logo");
            await expect(logo).toBeVisible();

        }
    }
    else{
        console.log("frame not found");
    }

    const fourthframe=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_4'})
    await fourthframe?.locator("input[name='mytext4']").fill("test 4");

})