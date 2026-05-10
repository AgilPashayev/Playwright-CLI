import { test, expect } from '@playwright/test';

test.describe('Codemify Store critical user workflow', () => {
  const baseUrl = 'https://codemify-demo-app.vercel.app/demo-app';
  const username = 'standard_user';
  const password = 'my_secret_code';

  test('login, add item to cart, verify cart', async ({ page }) => {
    await page.goto(baseUrl);
    await expect(page.locator('h1')).toContainText('🛒 Codemify Store');
    await expect(page.locator('text=Please login to continue')).toBeVisible();

    // login
    await page.fill('input[data-test="username"], input[placeholder="Username"], input[type="text"]', username);
    await page.fill('input[data-test="password"], input[placeholder="Password"], input[type="password"]', password);
    await page.click('button[data-test="login-button"], button:has-text("Login")');

    // verify logged in via product listing
    await expect(page.locator('h2:has-text("Products")')).toBeVisible();

    // add first product to cart
    const addToCart = page.locator('button:has-text("Add to Cart"), button:has-text("Add to cart")').first();
    await expect(addToCart).toBeVisible({ timeout: 10000 });
    await addToCart.click();

    // verify cart badge count
    const cartBadge = page.locator('span.cart-badge');
    await expect(cartBadge).toHaveText('1');

    // open cart and verify item present
    await page.click('button.nav-link:has-text("Cart")');
    await expect(page.locator('text=Your Shopping Cart')).toBeVisible();
    await expect(page.locator('text=Codemify Backpack')).toBeVisible();
    await expect(page.locator('text=Total')).toBeVisible();
  });
});