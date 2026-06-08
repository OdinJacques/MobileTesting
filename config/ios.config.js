// iOS capabilities configuration
// Docs: https://appium.io/docs/en/2.0/guides/caps/

const iosCapabilities = {
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:deviceName': 'iPhone Simulator',
  'appium:platformVersion': '16.0',
  // Uncomment one of the following depending on your test target:
  // --- For a Simulator app (bundle ID) ---
  // 'appium:bundleId': 'com.apple.Preferences',
  // --- For a local .app or .ipa ---
  // 'appium:app': '/path/to/your/app.app',
};

const wdOpts = {
  hostname: process.env.APPIUM_HOST || 'localhost',
  port: parseInt(process.env.APPIUM_PORT, 10) || 4723,
  logLevel: 'info',
  capabilities: iosCapabilities,
};

module.exports = { iosCapabilities, wdOpts };
