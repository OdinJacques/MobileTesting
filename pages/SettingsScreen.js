/**
 * SettingsScreen.js
 * Screen object for the Android Settings home screen.
 * Selectors verified against real page source from emulator (Android 13).
 */

const BasePage = require('./BasePage');

const SELECTORS = {
  // Search bar — tap the ViewGroup that wraps the search bar (has no content-desc on this emulator)
  searchBar:    'com.android.settings:id/search_action_bar',
  searchInput:  '//android.widget.EditText',
  searchResult: (text) => `//*[contains(@text, "${text}")]`,

  // Menu items use android:id/title, not bare @text
  menuItem:     (text) => `//android.widget.TextView[@resource-id="android:id/title"][@text="${text}"]`,

  // Scrollable list container
  scrollView:   'com.android.settings:id/main_content_scrollable_container',
};

class SettingsScreen extends BasePage {
  constructor(driver) {
    super(driver);
  }

  // ─── Actions ──────────────────────────────────────────────────────────────

  async openMenuItem(label) {
    // Scroll down until the item is visible, then tap it
    await this.scrollToText(label);
    await this.tap(SELECTORS.menuItem(label));
  }

  async searchFor(query) {
    // Tap the search action bar ViewGroup
    const searchBar = await this.driver.$(`[resource-id="${SELECTORS.searchBar}"]`);
    await searchBar.click();
    await this.waitForElement(SELECTORS.searchInput);
    await this.typeText(SELECTORS.searchInput, query);
  }

  async goBack() {
    await this.driver.back();
  }

  // Scroll down the settings list until text is found (max 5 swipes)
  async scrollToText(text, maxSwipes = 5) {
    for (let i = 0; i < maxSwipes; i++) {
      const visible = await this.isDisplayed(SELECTORS.menuItem(text));
      if (visible) return;
      await this.swipeUp();
    }
  }

  async swipeUp() {
    const { width, height } = await this.driver.getWindowSize();
    await this.driver.action('pointer', {
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' }
    })
    .move({ duration: 0, x: width / 2, y: height * 0.75 })
    .down({ button: 0 })
    .move({ duration: 500, x: width / 2, y: height * 0.25 })
    .up({ button: 0 })
    .perform();
    await this.driver.pause(500);
  }

  // ─── Assertions ───────────────────────────────────────────────────────────

  async assertMenuItemVisible(label) {
    await this.scrollToText(label);
    const el = await this.waitForElement(SELECTORS.menuItem(label));
    const visible = await el.isDisplayed();
    if (!visible) throw new Error(`Menu item "${label}" not visible`);
  }

  async assertSearchResultContains(text) {
    const el = await this.waitForElement(SELECTORS.searchResult(text), 10000);
    const visible = await el.isDisplayed();
    if (!visible) throw new Error(`Search result containing "${text}" not visible`);
  }
}

module.exports = SettingsScreen;