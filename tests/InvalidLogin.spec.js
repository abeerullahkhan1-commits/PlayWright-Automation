import { test, expect } from '@playwright/test';
import Logindata from '../testdata/Logindata.json';

test('Invalid Login test case ', async ({ page }) => {

  await page.goto('https://adactinhotelapp.com/');
  await page.fill('#username', 'abeer01');
  await page.fill('#password', 'abeer01');
  await page.click('#login');
  
  await expect(page.locator('.auth_error').first()).toHaveText('Invalid Login details or Your Password might have expired. Click here to reset your password');
});