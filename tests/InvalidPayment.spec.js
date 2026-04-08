import { test, expect } from '@playwright/test';

test('Invalid Payment test case', async ({ page }) => {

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

  await page.click('#radiobutton_0');
  await page.click('#continue');

  await expect(page.locator('.login_title').last()).toHaveText('Book A Hotel ');

  await page.fill('#first_name', 'Abeer');
  await page.fill('#last_name', 'Khan');
  await page.fill('#address', 'Street 123, Australia');
  await page.fill('#cc_num', '000');
  await page.selectOption('#cc_type', 'VISA');
  await page.selectOption('#cc_exp_month', 'July');
  await page.selectOption('#cc_exp_year', '2029');
  await page.fill('#cc_cvv', '420');
  await page.click('#book_now');

  await expect(page.locator('#cc_num_span').last()).toHaveText('Please Enter your 16 Digit Credit Card Number');


});