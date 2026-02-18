const { test, expect } = require('@playwright/test');

test.describe('About Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/about.html');
  });

  test('page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/About/);
  });

  test('about link has active styling in nav', async ({ page }) => {
    const aboutLink = page.locator('.nav-links a.active');
    await expect(aboutLink).toHaveText('About');
  });

  test('hero section displays heading', async ({ page }) => {
    await expect(page.locator('.about-hero h1')).toContainText('Financially Fearless');
  });

  test('mission section renders with statistics', async ({ page }) => {
    await expect(page.locator('#mission')).toBeVisible();
    await expect(page.locator('.mission-text h2')).toContainText('Financial Literacy Gap');
    await expect(page.locator('.big-stat')).toHaveText('79%');
  });

  test('corporate mandate section has 4 pillar cards', async ({ page }) => {
    const pillars = page.locator('.pillar-card');
    await expect(pillars).toHaveCount(4);

    const expectedTitles = [
      'Universal Access',
      'Evidence-Based Curriculum',
      'Community-First Approach',
      'Long-Term Impact',
    ];

    for (let i = 0; i < expectedTitles.length; i++) {
      await expect(pillars.nth(i).locator('h3')).toHaveText(expectedTitles[i]);
    }
  });

  test('our story section renders with quote', async ({ page }) => {
    await expect(page.locator('#story')).toBeVisible();
    await expect(page.locator('.story-quote')).toBeVisible();
    await expect(page.locator('.story-quote')).toContainText('School had to be the equalizer');
  });

  test('core values section has 4 value cards', async ({ page }) => {
    const values = page.locator('.value-card');
    await expect(values).toHaveCount(4);

    const expectedValues = [
      'Clarity Over Complexity',
      'Equity & Inclusion',
      'Action Over Theory',
      'Transparency',
    ];

    for (let i = 0; i < expectedValues.length; i++) {
      await expect(values.nth(i).locator('h3')).toHaveText(expectedValues[i]);
    }
  });

  test('team section has 4 team members', async ({ page }) => {
    const members = page.locator('.team-card');
    await expect(members).toHaveCount(4);

    const expectedNames = ['David Rivera', 'Aisha Patel', 'Marcus Johnson', 'Lisa Chen'];
    for (let i = 0; i < expectedNames.length; i++) {
      await expect(members.nth(i).locator('h3')).toHaveText(expectedNames[i]);
    }
  });

  test('each team member has a role', async ({ page }) => {
    const roles = page.locator('.team-role');
    await expect(roles).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(roles.nth(i)).not.toBeEmpty();
    }
  });

  test('partners section displays partner organizations', async ({ page }) => {
    const partners = page.locator('.partner-logo');
    await expect(partners).toHaveCount(4);
  });

  test('CTA button links to community section on index', async ({ page }) => {
    const ctaLink = page.locator('.about-cta .btn-primary');
    await expect(ctaLink).toHaveText('Join the Community');
    await expect(ctaLink).toHaveAttribute('href', 'index.html#community');
  });

  test('footer contains correct links', async ({ page }) => {
    await expect(page.locator('footer')).toContainText('2026 MoneyWise');
    await expect(page.locator('.footer-links a[href="index.html"]')).toBeVisible();
    await expect(page.locator('.footer-links a[href="about.html"]')).toBeVisible();
  });
});

test.describe('About Page - Mobile', () => {

  test('hamburger menu works on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/about.html');

    const navLinks = page.locator('.nav-links');
    await expect(navLinks).not.toBeVisible();

    await page.locator('#hamburger').click();
    await expect(navLinks).toBeVisible();
  });
});
