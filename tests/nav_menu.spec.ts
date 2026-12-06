import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://crispy-goggles-v7rwgqg5rx92xv75-8000.app.github.dev/';

async function assertNotErrorPage(page: Page) {
  await expect(page.locator('body')).not.toContainText(/404|not found|page does not exist/i);
}

test('admin can navigate main pages and organisational assets', async ({ page }) => {
  await test.step('Open app and log in as admin', async () => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    const continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    await continueButton.click({ timeout: 5000 }).catch(() => {});

    await page.getByRole('list').getByRole('link', { name: 'Login' }).click();
    await page.getByRole('textbox', { name: 'Email address:' }).fill('andreirobertpaval26@gmail.com');

    const passwordInput = page.getByRole('textbox', { name: 'Password:' });
    await passwordInput.fill('pmjs8cpXscp4!');
    await passwordInput.press('Enter');

    await expect(page.getByRole('link', { name: 'About AssetKeeper' })).toBeVisible();
    await assertNotErrorPage(page);
  });

  await test.step('Navigate through admin pages and organisational assets', async () => {
    await page.getByRole('link', { name: 'About AssetKeeper' }).click();
    await assertNotErrorPage(page);

    await page.getByRole('link', { name: 'Go to organisational assets' }).click();
    await assertNotErrorPage(page);

    await page.getByRole('link', { name: 'Home' }).click();
    await assertNotErrorPage(page);

    await page.getByRole('link', { name: 'Organisational Assets', exact: true }).click();
    await assertNotErrorPage(page);

    await page.getByRole('link', { name: 'Contact Us' }).click();
    await assertNotErrorPage(page);

    await page.getByRole('link', { name: 'Manage Bookings' }).click();
    await assertNotErrorPage(page);

    await page.getByRole('link', { name: 'Completed Bookings' }).click();
    await assertNotErrorPage(page);

    const orgAssetsLink = page.getByRole('link', { name: 'Organisational Assets' });
    await expect(orgAssetsLink).toBeVisible();
    await orgAssetsLink.click();
    await assertNotErrorPage(page);
  });
});