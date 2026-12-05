import { test, expect } from '@playwright/test';



test('test', async ({ page }) => {
  await page.goto('https://crispy-goggles-v7rwgqg5rx92xv75-8000.app.github.dev/');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('list').getByRole('link', { name: 'Sign Up' }).click();
  await page.getByRole('link', { name: 'Login', exact: true }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).click();
  await page.getByRole('textbox', { name: 'Email address:' }).fill('andreirobertpaval26@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('pmjs8cp');
  await page.getByRole('textbox', { name: 'Password:' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password:' }).fill('pmjs8cpX');
  await page.getByRole('textbox', { name: 'Password:' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password:' }).fill('pmjs8cpXscp4!');
  await page.getByRole('textbox', { name: 'Password:' }).press('Enter');
  await page.getByRole('link', { name: 'Go to organisational assets' }).click();
  await page.getByRole('link', { name: 'Organisational Assets', exact: true }).click();
  await page.getByRole('link', { name: 'Contact Us' }).click();
  await page.getByRole('link', { name: 'Manage Bookings' }).click();
  await page.getByRole('link', { name: 'Completed Bookings' }).click();
  await page.getByRole('link', { name: 'Organisational Assets' }).click();
  await page.getByRole('button', { name: 'Add Product' }).click();
 
});