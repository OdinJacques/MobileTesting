/**
 * Android Sample Test
 * Based on Appium 2 official quickstart:
 * https://appium.io/docs/en/2.0/quickstart/test-js/
 *
 * What this test does:
 * 1. Opens the Android Settings app
 * 2. Finds and clicks the "Battery" item
 * 3. Pauses briefly for visual confirmation
 * 4. Ends the session
 */

const { remote } = require('webdriverio');
const { wdOpts } = require('../../config/android.config');

async function runTest() {
  const driver = await remote(wdOpts);
  try {
    const batteryItem = await driver.$('//*[@text="Battery"]');
    await batteryItem.click();
    console.log('✅ Tapped "Battery" successfully');
  } finally {
    await driver.pause(1000);
    await driver.deleteSession();
    console.log('✅ Session ended');
  }
}

runTest().catch(console.error);
