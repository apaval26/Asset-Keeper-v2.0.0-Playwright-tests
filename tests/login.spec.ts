import { test, expect } from '@playwright/test';

const BASE_URL =
  process.env.BASE_URL || 'https://crispy-goggles-v7rwgqg5rx92xv75-8000.app.github.dev';

test.describe('Authentication & Asset Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await test.step('Navigate to the login form', async () => {
      await page.goto(BASE_URL);

      // Handle GitHub Codespaces interstitial screen if present
      const continueButton = page.getByRole('button', { name: 'Continue', exact: true });
      if (await continueButton.isVisible()) {
        await continueButton.click();
      }

      const loginLink = page.getByRole('link', { name: 'Login', exact: true });
      await expect(loginLink).toBeVisible();
      await loginLink.click();
    });
  });

  test('displays an error and blocks access with invalid credentials', async ({ page }) => {
    const email = 'invalid.user@example.com';

    await test.step('Submit invalid password', async () => {
      await page.getByRole('textbox', { name: 'Email address:' }).fill(email);
      const passwordInput = page.getByRole('textbox', { name: 'Password:' });
      await passwordInput.fill('WrongPassword123!');
      await passwordInput.press('Enter');
    });

    await test.step('Verify authentication failure state', async () => {
      // Tighten this match to your app's exact error message once verified
      await expect(page.getByText(/invalid|incorrect|please enter a correct/i)).toBeVisible();
      await expect(page.getByRole('link', { name: 'Go to organisational assets' })).toBeHidden();
    });
  });

  test('prevents login when email, password, or both fields are left blank', async ({ page }) => {
    const emailInput = page.getByRole('textbox', { name: 'Email address:' });
    const passwordInput = page.getByRole('textbox', { name: 'Password:' });

    await test.step('Submit with empty email and non-empty password', async () => {
      await emailInput.fill('');
      await passwordInput.fill('SomePassword123!');
      await passwordInput.press('Enter');

      const emailValidationMsg = await emailInput.evaluate(
        (el: HTMLInputElement) => el.validationMessage,
      );
      if (!emailValidationMsg) {
        await expect(page.getByText(/email.*required|enter.*email|required/i)).toBeVisible();
      } else {
        expect(emailValidationMsg.length).toBeGreaterThan(0);
      }

      await expect(page.getByRole('link', { name: 'Go to organisational assets' })).toBeHidden();
    });

    await test.step('Submit with non-empty email and empty password', async () => {
      await emailInput.fill('user@example.com');
      await passwordInput.fill('');
      await passwordInput.press('Enter');

      const passwordValidationMsg = await passwordInput.evaluate(
        (el: HTMLInputElement) => el.validationMessage,
      );
      if (!passwordValidationMsg) {
        await expect(page.getByText(/password.*required|enter.*password|required/i)).toBeVisible();
      } else {
        expect(passwordValidationMsg.length).toBeGreaterThan(0);
      }

      await expect(page.getByRole('link', { name: 'Go to organisational assets' })).toBeHidden();
    });

    await test.step('Submit with both email and password blank', async () => {
      await emailInput.fill('');
      await passwordInput.fill('');
      await passwordInput.press('Enter');

      const emailValidationMsg = await emailInput.evaluate(
        (el: HTMLInputElement) => el.validationMessage,
      );
      const passwordValidationMsg = await passwordInput.evaluate(
        (el: HTMLInputElement) => el.validationMessage,
      );

      if (!emailValidationMsg && !passwordValidationMsg) {
        await expect(page.getByText(/required|enter.*email|enter.*password/i)).toBeVisible();
      } else {
        expect(emailValidationMsg.length + passwordValidationMsg.length).toBeGreaterThan(0);
      }

      await expect(page.getByRole('link', { name: 'Go to organisational assets' })).toBeHidden();
    });
  });
});