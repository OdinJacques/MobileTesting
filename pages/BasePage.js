/**
 * BasePage.js
 * Base class for all screen objects.
 * Provides shared helpers: tap, typeText, waitFor, assertions,
 * and automatic screenshot + page-source capture on failure.
 */

const fs = require('fs');
const path = require('path');

const REPORTS_DIR = path.resolve(__dirname, '../reports');

class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  // ─── Element helpers ──────────────────────────────────────────────────────

  async $(selector) {
    return this.driver.$(selector);
  }

  async $$(selector) {
    return this.driver.$$(selector);
  }

  async tap(selector) {
    const el = await this.driver.$(selector);
    await el.click();
  }

  async typeText(selector, text) {
    const el = await this.driver.$(selector);
    await el.setValue(text);
  }

  async getText(selector) {
    const el = await this.driver.$(selector);
    return el.getText();
  }

  async isDisplayed(selector) {
    try {
      const el = await this.driver.$(selector);
      return el.isDisplayed();
    } catch {
      return false;
    }
  }

  async waitForElement(selector, timeout = 8000) {
    const el = await this.driver.$(selector);
    await el.waitForDisplayed({ timeout });
    return el;
  }

  async waitForText(text, timeout = 8000) {
    return this.waitForElement(`//*[@text="${text}"]`, timeout);
  }

  async scrollDown() {
    const { width, height } = await this.driver.getWindowSize();
    await this.driver.touchAction([
      { action: 'press',  x: width / 2, y: height * 0.8 },
      { action: 'wait',   ms: 500 },
      { action: 'moveTo', x: width / 2, y: height * 0.2 },
      { action: 'release' },
    ]);
  }

  // ─── Assertions ───────────────────────────────────────────────────────────

  async assertTextVisible(text) {
    const el = await this.waitForText(text);
    const visible = await el.isDisplayed();
    if (!visible) throw new Error(`Expected text "${text}" to be visible`);
  }

  async assertElementExists(selector) {
    const el = await this.driver.$(selector);
    const exists = await el.isExisting();
    if (!exists) throw new Error(`Expected element "${selector}" to exist`);
  }

  // ─── Failure capture ──────────────────────────────────────────────────────

  /**
   * Call this in a catch block to save a screenshot and page source.
   * Files are written to /reports/ with a timestamp + test name.
   */
  async captureFailure(testName) {
    if (!fs.existsSync(REPORTS_DIR)) {
      fs.mkdirSync(REPORTS_DIR, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const slug = testName.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
    const base = path.join(REPORTS_DIR, `FAIL_${slug}_${timestamp}`);

    try {
      await this.driver.saveScreenshot(`${base}.png`);
      console.error(`  📸 Screenshot saved: ${base}.png`);
    } catch (e) {
      console.error(`  ⚠️  Could not save screenshot: ${e.message}`);
    }

    try {
      const source = await this.driver.getPageSource();
      fs.writeFileSync(`${base}.xml`, source, 'utf8');
      console.error(`  📄 Page source saved: ${base}.xml`);
    } catch (e) {
      console.error(`  ⚠️  Could not save page source: ${e.message}`);
    }
  }
}

module.exports = BasePage;