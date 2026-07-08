import { expect, test } from '@playwright/test';

test.describe('Birthday journey', () => {
  test('walks through every step to the gift', async ({ page }) => {
    await page.goto('/');

    // Welcome
    await expect(
      page.getByRole('heading', { name: /happy birthday/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /begin/i }).click();

    // Quiz — answer each question (pick the first option, then continue).
    await expect(page.getByRole('heading', { name: /a quick quiz/i })).toBeVisible();
    for (let i = 0; i < 5; i += 1) {
      await page.getByRole('radio').first().check();
      await page.getByRole('button', { name: /check answer/i }).click();
      await page
        .getByRole('button', { name: /next question|see my score/i })
        .click();
    }
    await page.getByRole('button', { name: /continue/i }).click();

    // Memories
    await expect(page.getByRole('heading', { name: /our stories/i })).toBeVisible();
    await page.getByRole('button', { name: /continue/i }).click();

    // Game — blow out all candles via the shortcut.
    await expect(page.getByRole('heading', { name: /make a wish/i })).toBeVisible();
    await page.getByRole('button', { name: /blow them all/i }).click();
    await page.getByRole('button', { name: /continue/i }).click();

    // Wish
    await page.getByRole('button', { name: /one more thing/i }).click();

    // Gift
    await expect(page.getByRole('heading', { name: /the finale/i })).toBeVisible();
    await page.getByRole('button', { name: /open the gift/i }).click();
    await expect(
      page.getByRole('heading', { name: /your secret gift/i }),
    ).toBeVisible();
  });
});
