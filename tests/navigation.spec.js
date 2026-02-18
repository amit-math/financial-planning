const { test, expect } = require('@playwright/test');

test.describe('Cross-Page Navigation', () => {

  test('index nav About link navigates to about page', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('.nav-links a[href="about.html"]').click();
    await expect(page).toHaveTitle(/About/);
  });

  test('about nav Home link navigates to index page', async ({ page }) => {
    await page.goto('/about.html');
    await page.locator('.nav-links a[href="index.html"]').click();
    await expect(page).toHaveTitle(/MoneyWise — Financial Literacy/);
  });

  test('about CTA navigates to index community section', async ({ page }) => {
    await page.goto('/about.html');
    await page.locator('.about-cta .btn-primary').click();
    await expect(page).toHaveURL(/#community/);
    await expect(page).toHaveTitle(/MoneyWise — Financial Literacy/);
  });

  test('index logo links to index.html', async ({ page }) => {
    await page.goto('/index.html');
    const logo = page.locator('.logo');
    await expect(logo).toHaveAttribute('href', 'index.html');
  });

  test('about logo links to index.html', async ({ page }) => {
    await page.goto('/about.html');
    const logo = page.locator('.logo');
    await expect(logo).toHaveAttribute('href', 'index.html');
  });

  test('index footer About link navigates to about page', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('.footer-links a[href="about.html"]').click();
    await expect(page).toHaveTitle(/About/);
  });

  test('about footer Home link navigates to index page', async ({ page }) => {
    await page.goto('/about.html');
    await page.locator('.footer-links a[href="index.html"]').click();
    await expect(page).toHaveTitle(/MoneyWise — Financial Literacy/);
  });

  test('nav Join the Community button links to community section', async ({ page }) => {
    await page.goto('/index.html');
    const ctaBtn = page.locator('.nav-cta-desktop');
    await expect(ctaBtn).toHaveAttribute('href', '#community');
  });
});
