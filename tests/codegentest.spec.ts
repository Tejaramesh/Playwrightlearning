import { test, expect } from '@playwright/test';

test('test', async ({ page,context }) => {
  await context.tracing.start({screenshots:true,snapshots:true})
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Teja');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('test');
  await page.getByRole('textbox', { name: 'Email:' }).fill('test@123.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('Teja@1234');
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('Teja@1234');
  await page.getByRole('button', { name: 'Regter' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await context.tracing.stop({path:'trace.zip'});
});