import { test, expect } from '@playwright/test';

test.describe('Ailox.cloud QA E2E & Regression Suite', () => {
  test('TC-UI-01: Page loads and all anchor navigation sections exist', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('header')).toBeVisible();

    const sectionIds = ['home', 'about', 'product', 'feature', 'client', 'FAQ', 'contact'];
    for (const id of sectionIds) {
      await expect(page.locator(`#${id}`)).toBeAttached();
      await expect(page.locator(`#nav-menu a[href="#${id}"]`)).toBeAttached();
    }
  });

  test('TC-UI-02 & TC-UI-05: Responsive layout without horizontal overflow and mobile menu toggle', async ({ page, isMobile }) => {
    await page.goto('./');

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBeFalsy();

    if (isMobile) {
      const hamburger = page.locator('#hamburger');
      const navMenu = page.locator('#nav-menu');
      await expect(hamburger).toBeVisible();
      await expect(navMenu).toHaveClass(/hidden/);

      await hamburger.click();
      await expect(navMenu).not.toHaveClass(/hidden/);

      await hamburger.click();
      await expect(navMenu).toHaveClass(/hidden/);
    }
  });

  test('TC-UI-06: Core local stylesheet and brand logo load with HTTP 200', async ({ page }) => {
    const failedAssets: string[] = [];
    page.on('response', (res) => {
      const url = res.url();
      if (url.includes('qiii0125.github.io/Ailox.cloud') && res.status() >= 400) {
        failedAssets.push(`${res.status()} ${url}`);
      }
    });

    await page.goto('./', { waitUntil: 'networkidle' });
    expect(failedAssets).toEqual([]);
  });

  // Known Defect Tests (marked test.fail so CI tracks BUG-UI-01 & BUG-UI-02 honestly)
  test('TC-UI-03 [BUG-UI-01]: Language switcher opens dropdown and FAQ link has translation key', async ({ page, isMobile }) => {
    test.fail(true, 'Known defect BUG-UI-01: dropdown toggle commented out in script.js and #FAQ lacks key attr');
    await page.goto('./');

    if (isMobile) {
      await page.locator('#hamburger').click();
    }
    await page.locator('#pilih').click();
    await expect(page.locator('#bahasa')).toBeVisible();
    await expect(page.locator('#nav-menu a[href="#FAQ"]')).toHaveAttribute('key', /.+/);
  });

  test('TC-UI-04 [BUG-UI-02]: Clicking Chat button opens Peekobot main#main panel', async ({ page }) => {
    test.fail(true, 'Known defect BUG-UI-02: dist/js/script.js overrides openForm() targeting non-existent #myForm');
    await page.goto('./');

    await page.locator('button.openChatBtn').click();
    await expect(page.locator('main#main')).toBeVisible();
  });
});
