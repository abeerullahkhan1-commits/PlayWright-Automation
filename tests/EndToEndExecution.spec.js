import { test, expect } from '@playwright/test';
import Logindata from '../testdata/Logindata.json';

Logindata.ValidUsers.forEach((data) => {

test(`End to End Execution Test Case ${data.username}`, async ({ page }) => {

  await page.goto('https://adactinhotelapp.com/');
  await page.fill('#username', data.username);
  await page.fill('#password', data.password);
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
  await page.fill('#cc_num', '1231231231231231');
  await page.selectOption('#cc_type', 'VISA');
  await page.selectOption('#cc_exp_month', 'July');
  await page.selectOption('#cc_exp_year', '2029');
  await page.fill('#cc_cvv', '420');
  await page.click('#book_now');

//   await page.waitForLoadState('networkidle');;
  await page.waitForSelector('#order_no', { state: 'visible' });
  await expect(page.locator('#order_no')).toHaveValue(/.+/);
  
  const orderNo = await page.locator('#order_no').inputValue();

  await page.click('#my_itinerary');
    
  const table = page.locator('#booked_form');
  
  await expect(table).toContainText(orderNo, { timeout: 15000 });
  
  await page.click('#logout');

  await expect(page.locator('.reg_success')).toHaveText('You have successfully logged out.  Click here to login again');

});

});