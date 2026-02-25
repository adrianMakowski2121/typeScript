import { test, expect } from '@playwright/test';

let number = "";

test('test', async ({ page }) => {
  await page.goto('https://www.x-kom.pl/');
  await page.getByRole('button', { name: 'W porządku' }).click();
  let number = await page.getByRole('link', { name: '377 00 00 34 377 00 00' }).innerText();

  console.log(number)
});