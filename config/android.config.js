// Android capabilities configuration
// Docs: https://appium.io/docs/en/2.0/guides/caps/

const androidCapabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': 'Android', // or use your device's name from `adb devices`
  // Uncomment one of the following depending on your test target:
  // --- For a pre-installed app ---
  'appium:appPackage': 'com.android.settings',
  'appium:appActivity': '.Settings',
  // --- For a local APK file ---
  // 'appium:app': '/path/to/your/app.apk',
};

const wdOpts = {
  hostname: process.env.APPIUM_HOST || 'localhost',
  port: parseInt(process.env.APPIUM_PORT, 10) || 4723,
  logLevel: 'info',
  capabilities: androidCapabilities,
};

module.exports = { androidCapabilities, wdOpts };
