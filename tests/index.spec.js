const { test, expect } = require('@playwright/test');

test.describe('Home Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
  });

  test('page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/MoneyWise/);
  });

  test('navigation renders all links', async ({ page }) => {
    const navLinks = page.locator('.nav-links a');
    await expect(navLinks).toHaveCount(6);
    await expect(navLinks.nth(0)).toHaveText('About');
    await expect(navLinks.nth(1)).toHaveText('Topics');
    await expect(navLinks.nth(2)).toHaveText('Why It Matters');
    await expect(navLinks.nth(3)).toHaveText('Stories');
    await expect(navLinks.nth(4)).toHaveText('Quiz');
    await expect(navLinks.nth(5)).toHaveText('Community');
  });

  test('hero section displays heading and CTA', async ({ page }) => {
    await expect(page.locator('.hero h1')).toContainText('Financial Future');
    await expect(page.locator('.hero .btn-primary')).toHaveText('Join the Community');
    await expect(page.locator('.hero .btn-secondary')).toHaveText('Explore Topics');
  });

  test('hero stats are visible', async ({ page }) => {
    const stats = page.locator('.stat');
    await expect(stats).toHaveCount(3);
    await expect(page.locator('.stat-number').nth(0)).toHaveText('12+');
    await expect(page.locator('.stat-number').nth(1)).toHaveText('6');
    await expect(page.locator('.stat-number').nth(2)).toHaveText('500+');
  });

  test('all 6 topic cards render with correct titles', async ({ page }) => {
    const cards = page.locator('.topic-card');
    await expect(cards).toHaveCount(6);

    const expectedTopics = [
      'Budgeting Basics',
      'Saving Strategies',
      'Intro to Investing',
      'Credit & Debt',
      'Taxes & Income',
      'Career & Earning',
    ];

    for (let i = 0; i < expectedTopics.length; i++) {
      await expect(cards.nth(i).locator('h3')).toHaveText(expectedTopics[i]);
    }
  });

  test('each topic card has subtopics listed', async ({ page }) => {
    const cards = page.locator('.topic-card');
    for (let i = 0; i < 6; i++) {
      const items = cards.nth(i).locator('.topic-list li');
      await expect(items).toHaveCount(4);
    }
  });

  test('why it matters section has 3 items', async ({ page }) => {
    const items = page.locator('.why-item');
    await expect(items).toHaveCount(3);
  });

  test('student stories section has 3 testimonials', async ({ page }) => {
    const cards = page.locator('.testimonial-card');
    await expect(cards).toHaveCount(3);
  });
});

test.describe('Quiz Functionality', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
  });

  test('quiz loads with question 1 of 5', async ({ page }) => {
    await expect(page.locator('#quizProgress')).toHaveText('Question 1 of 5');
    await expect(page.locator('#quizQuestion')).not.toBeEmpty();
  });

  test('quiz displays 4 answer options', async ({ page }) => {
    const options = page.locator('.quiz-option');
    await expect(options).toHaveCount(4);
  });

  test('selecting correct answer shows positive feedback', async ({ page }) => {
    // The correct answer for Q1 is index 1 (50% needs, 30% wants, 20% savings)
    const options = page.locator('.quiz-option');
    await options.nth(1).click();

    const feedback = page.locator('#quizFeedback');
    await expect(feedback).toBeVisible();
    await expect(feedback).toHaveClass(/correct-fb/);
    await expect(feedback).toContainText('Correct');
  });

  test('selecting wrong answer shows negative feedback and highlights correct', async ({ page }) => {
    const options = page.locator('.quiz-option');
    await options.nth(0).click();

    const feedback = page.locator('#quizFeedback');
    await expect(feedback).toBeVisible();
    await expect(feedback).toHaveClass(/wrong-fb/);
    await expect(feedback).toContainText('Not quite');

    // Correct answer should be highlighted
    await expect(options.nth(1)).toHaveClass(/correct/);
    // Wrong answer should be highlighted
    await expect(options.nth(0)).toHaveClass(/wrong/);
  });

  test('next button appears after answering (not on last question)', async ({ page }) => {
    const options = page.locator('.quiz-option');
    await options.nth(1).click();

    const nextBtn = page.locator('#quizNext');
    await expect(nextBtn).toBeVisible();
  });

  test('clicking next advances to question 2', async ({ page }) => {
    const options = page.locator('.quiz-option');
    await options.nth(1).click();
    await page.locator('#quizNext').click();

    await expect(page.locator('#quizProgress')).toHaveText('Question 2 of 5');
  });

  test('completing all questions shows score screen', async ({ page }) => {
    // Answer all 5 questions (correct answers: 1, 2, 1, 2, 1)
    const correctAnswers = [1, 2, 1, 2, 1];

    for (let i = 0; i < correctAnswers.length; i++) {
      await page.locator('.quiz-option').nth(correctAnswers[i]).click();
      if (i < correctAnswers.length - 1) {
        await page.locator('#quizNext').click();
      }
    }

    // Wait for score screen
    await expect(page.locator('#quizScore')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#scoreValue')).toHaveText('5/5');
    await expect(page.locator('#scoreHeading')).toHaveText('Perfect Score!');
  });

  test('try again button resets quiz', async ({ page }) => {
    // Answer all questions quickly
    const correctAnswers = [1, 2, 1, 2, 1];
    for (let i = 0; i < correctAnswers.length; i++) {
      await page.locator('.quiz-option').nth(correctAnswers[i]).click();
      if (i < correctAnswers.length - 1) {
        await page.locator('#quizNext').click();
      }
    }

    await expect(page.locator('#quizScore')).toBeVisible({ timeout: 5000 });
    await page.locator('#quizScore .btn-primary').click();

    await expect(page.locator('#quizProgress')).toHaveText('Question 1 of 5');
    await expect(page.locator('#quizContent')).toBeVisible();
  });

  test('options are disabled after selecting an answer', async ({ page }) => {
    const options = page.locator('.quiz-option');
    await options.nth(0).click();

    for (let i = 0; i < 4; i++) {
      await expect(options.nth(i)).toBeDisabled();
    }
  });
});

test.describe('Community Form', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
  });

  test('email input and join button are visible', async ({ page }) => {
    await expect(page.locator('#emailInput')).toBeVisible();
    await expect(page.locator('.join-btn')).toHaveText('Join the Community');
  });

  test('submitting valid email shows success message', async ({ page }) => {
    await page.fill('#emailInput', 'student@school.edu');
    await page.locator('.join-btn').click();

    await expect(page.locator('#joinSuccess')).toBeVisible();
    await expect(page.locator('#joinSuccess')).toContainText('Welcome aboard');
  });

  test('form hides after successful submission', async ({ page }) => {
    await page.fill('#emailInput', 'student@school.edu');
    await page.locator('.join-btn').click();

    await expect(page.locator('#joinForm')).not.toBeVisible();
  });
});

test.describe('Mobile Navigation', () => {

  test('hamburger menu toggles nav on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/index.html');

    const navLinks = page.locator('.nav-links');
    const hamburger = page.locator('#hamburger');

    // Nav should be hidden on mobile by default
    await expect(navLinks).not.toBeVisible();

    // Click hamburger to open
    await hamburger.click();
    await expect(navLinks).toBeVisible();

    // Click hamburger to close
    await hamburger.click();
    await expect(navLinks).not.toBeVisible();
  });

  test('clicking a nav link closes mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/index.html');

    await page.locator('#hamburger').click();
    const navLinks = page.locator('.nav-links');
    await expect(navLinks).toBeVisible();

    // Click a section link
    await navLinks.locator('a[href="#topics"]').click();
    await expect(navLinks).not.toBeVisible();
  });
});

test.describe('Footer', () => {

  test('footer contains About link and copyright', async ({ page }) => {
    await page.goto('/index.html');

    await expect(page.locator('footer')).toContainText('2026 MoneyWise');
    await expect(page.locator('.footer-links a[href="about.html"]')).toBeVisible();
  });
});
