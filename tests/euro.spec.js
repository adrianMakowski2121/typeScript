import { test, expect } from '@playwright/test';

let number = "";

test('test', async ({ page }) => {
  await page.goto('https://www.euro.com.pl/');
  await page.getByRole('button', { name: 'ZAAKCEPTUJ' }).click();
  await page.getByRole('button', { name: 'Zadzwoń 855 855' }).click();
  let number = await page.getByRole('button', { name: '855 855 855', exact: true }).innerText();

  console.log(`+48 ${number}`);
});