/**
 * BatteryScreen.js
 * Screen object for the Battery details screen.
 * Selectors verified against Android 13 emulator page source.
 * Note: The Battery title is a FrameLayout with content-desc="Battery",
 * not a TextView with text="Battery".
 */

const BasePage = require('./BasePage');

const SELECTORS = {
  // The collapsing toolbar has content-desc="Battery" — use this to confirm we're on Battery screen
  batteryToolbar: '//android.widget.FrameLayout[@content-desc="Battery"]',
  // A unique element visible only on the Battery screen
  batteryUsage:   '//android.widget.TextView[@text="Battery usage"]',
  backButton:     '//android.widget.ImageButton[@content-desc="Navigate up"]',
};

class BatteryScreen extends BasePage {
  constructor(driver) {
    super(driver);
  }

  async waitForLoad() {
    await this.waitForElement(SELECTORS.batteryUsage, 10000);
  }

  async goBack() {
    await this.driver.back();
  }

  async assertHeaderVisible() {
    const el = await this.waitForElement(SELECTORS.batteryUsage, 10000);
    const visible = await el.isDisplayed();
    if (!visible) throw new Error('Battery screen not loaded — "Battery usage" not visible');
    console.log('    → Battery screen confirmed via "Battery usage" element ✓');
  }
}

module.exports = BatteryScreen;