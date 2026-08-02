import {test,expect} from "@playwright/test";
  //test.describe.configure({mode:'parallel'})

test('test1',()=>{
    console.log("test1 is executed");
})
test('test2',()=>{
    console.log("test2 is executed");
})
test('test3',()=>{
    test.slow();
    console.log("test3 is executed");
})