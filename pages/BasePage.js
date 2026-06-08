/**
 * BasePage - Page Object Model base class
 * Extend this for each screen/page in your app.
 */

class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async findElement(selector) {
    return this.driver.$(selector);
  }

  async findElements(selector) {
    return this.driver.$$(selector);
  }

  async tap(selector) {
    const el = await this.findElement(selector);
    await el.click();
  }

  async typeText(selector, text) {
    const el = await this.findElement(selector);
    await el.setValue(text);
  }

  async getText(selector) {
    const el = await this.findElement(selector);
    return el.getText();
  }

  async isDisplayed(selector) {
    try {
      const el = await this.findElement(selector);
      return el.isDisplayed();
    } catch {
      return false;
    }
  }

  async waitForElement(selector, timeout = 5000) {
    const el = await this.findElement(selector);
    await el.waitForDisplayed({ timeout });
    return el;
  }
}

module.exports = BasePage;
