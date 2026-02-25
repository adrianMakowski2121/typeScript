import { test, expect } from '@playwright/test';

let number = "";

test('test', async ({ page }) => {
  await page.goto('https://mediamarkt.pl/');
  await page.locator('[data-test="pwa-consent-layer-accept-all"]').click();
  let number = await page.getByText('+48 799 35 35').innerText();

  console.log(number);
});