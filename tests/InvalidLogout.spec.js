import { test, expect } from '@playwright/test';

test('Logout without login test case', async ({ page }) => {
    
  await page.goto('https://adactinhotelapp.com/Logout.php');
  

  await expect(page.locator('.reg_success').last()).toHaveText('You have successfully logged out. Click here to login again');


});