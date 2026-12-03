async page => {
  const base = 'https://templates-preview.com/dashboard/avava-studioos/bootstrap/';
  const result = {};
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const html = page.locator('html');
  const themeControl = page.locator('.theme-btn');

  async function theme(target) {
    if (await html.getAttribute('data-bs-theme') === target) return;
    await themeControl.click();
    await page.waitForFunction(value => document.documentElement.dataset.bsTheme === value, target);
    await settle();
  }

  async function settle() {
    // Allow the reference to finish transitions before sampling computed values.
    await new Promise(resolve => setTimeout(resolve, 420));
  }

  const sampleControl = element => {
    const style = getComputedStyle(element);
    const bounds = element.getBoundingClientRect();
    return {
      tag: element.localName, width: bounds.width, height: bounds.height,
      color: style.color, background: style.backgroundColor, border: style.borderColor,
      outline: style.outline, shadow: style.boxShadow, radius: style.borderRadius,
      padding: style.padding, fontFamily: style.fontFamily, fontSize: style.fontSize,
      fontWeight: style.fontWeight, lineHeight: style.lineHeight,
    };
  };

  await page.goto(base);
  await theme('light');
  const lightBody = await page.locator('body').evaluate(sampleControl);
  await page.reload({ waitUntil: 'domcontentloaded' });
  const themeAfterReload = await html.getAttribute('data-bs-theme');
  const directionControl = page.locator('.dir-btn');
  await directionControl.click();
  const directionAfterClick = await html.getAttribute('dir');
  await directionControl.click();
  await theme('dark');
  const darkBody = await page.locator('body').evaluate(sampleControl);

  const menu = [];
  for (const control of await page.locator('#sidebar button[aria-controls]').all()) {
    if (!await control.isVisible()) continue;
    const initial = await control.getAttribute('aria-expanded');
    await control.click();
    const afterClick = await control.getAttribute('aria-expanded');
    if (afterClick === 'false') await control.click();
    menu.push({ id: await control.getAttribute('aria-controls'), initial, afterClick });
  }

  await page.getByRole('button', { name: 'Search pages' }).click();
  const searchFocused = await page.evaluate(() => document.activeElement?.tagName === 'INPUT');
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await settle();
  const mobileMenuBounds = await page.locator('#sidebar').boundingBox();
  result.shell = {
    lightBody, darkBody, themeAfterReload, directionAfterClick, menu, searchFocused, mobileMenuBounds,
  };

  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto(base + 'ui-buttons.html');
  result.buttons = {};
  const button = page.locator('main button.btn-primary:visible:not(:disabled)').first();
  for (const mode of ['dark', 'light']) {
    await theme(mode);
    await page.mouse.move(0, 0);
    await button.evaluate(element => element.blur());
    await settle();
    const resting = await button.evaluate(sampleControl);
    await button.hover();
    await settle();
    const hover = await button.evaluate(sampleControl);
    await page.mouse.move(0, 0);
    await page.keyboard.press('Tab');
    await button.focus();
    await settle();
    const focusVisible = await button.evaluate(element => element.matches(':focus-visible'));
    const focus = await button.evaluate(sampleControl);
    const disabled = page.locator('main button.btn-primary:disabled:visible').first();
    result.buttons[mode] = { resting, hover, focus, focusVisible, disabled: await disabled.count() ? await disabled.evaluate(sampleControl) : null };
  }

  await page.goto(base + 'form-inputs.html');
  result.field = {};
  const input = page.locator('main input.form-control:visible:not(:disabled):not([readonly])').first();
  for (const mode of ['dark', 'light']) {
    await theme(mode);
    await input.evaluate(element => element.blur());
    await settle();
    const resting = await input.evaluate(sampleControl);
    await input.focus();
    await settle();
    const focus = await input.evaluate(sampleControl);
    result.field[mode] = { resting, focus };
  }
  return result;
}
