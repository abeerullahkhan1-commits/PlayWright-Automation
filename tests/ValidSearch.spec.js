import { test, expect } from '@playwright/test';

test('Search test case', async ({ page }) => {

  await page.goto('https://adactinhotelapp.com/');
  await page.fill('#username', 'haristester01');
  await page.fill('#password', 'haristester01');
  await page.click('#login');
  await expect(page.locator('.welcome_menu').first()).toHaveText('Welcome to Adactin Group of Hotels');

  await page.selectOption('#location', 'Sydney');
  await page.selectOption('#hotels', 'Hotel Creek');
  await page.selectOption('#room_type', 'Standard');
  await page.selectOption('#room_nos', '1 - One');
  await page.fill('#datepick_in', '31/03/2026');
  await page.fill('#datepick_out', '01/04/2026');
  await page.selectOption('#adult_room', '1 - One');
  await page.click('#Submit');

  await expect(page.locator('.login_title')).toHaveText('Select Hotel');



});