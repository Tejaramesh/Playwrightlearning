import { test, expect } from "@playwright/test";

test.beforeAll('runs before all test',  () => {
    console.log("runs before all tests");
})

test.afterAll('runs after all tests',  () => {
    console.log("runs after all tests");
})
test.beforeEach('runs each tests',  () => {
    console.log("runs before each tests");
})
test.afterEach('runs after each tests',  () => {
    console.log("runs after each tests");})

test('test1',  () => {
    console.log('This is test1.....');
})
test('test2',  () => {
    console.log('This is test2.....');
})
test('test3',  () => {
    console.log('This is test3.....');
})
