/**
 * iOS Sample Test
 * Based on Appium 2 quickstart with XCUITest driver.
 * Requires macOS + Xcode.
 *
 * What this test does:
 * 1. Opens the iOS Settings app
 * 2. Finds and logs the first visible element
 * 3. Ends the session
 */

const { remote } = require('webdriverio');
const { wdOpts } = require('../../config/ios.config');

async function runTest() {
  const driver = await remote(wdOpts);
  try {
    const firstEl = await driver.$('~Settings');
    console.log('✅ Found Settings element');
    await firstEl.click();
  } finally {
    await driver.pause(1000);
    await driver.deleteSession();
    console.log('✅ Session ended');
  }
}

runTest().catch(console.error);
