import { test, expect } from '@playwright/test';

let priceText = ""; 

test('test', async ({ page }) => {
  await page.goto('https://www.mediaexpert.pl/?utm_source=AdMarketplace');
  await page.getByRole('button', { name: 'ZAAKCEPTUJ WSZYSTKIE' }).click();
  await page.getByRole('link', { name: 'Kontakt', exact: true }).click();
  let priceText = await page.getByLabel('esklep@mediaexpert.pl').innerText();

  console.log(priceText);
});