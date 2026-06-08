# Appium 2 Project

Mobile test automation using [Appium 2](https://appium.io/docs/en/2.0/) + [WebdriverIO](https://webdriver.io/).

## Project Structure

```
appium-project/
├── config/
│   ├── android.config.js   # Android capabilities
│   └── ios.config.js       # iOS capabilities
├── pages/
│   └── BasePage.js         # Page Object Model base class
├── tests/
│   ├── android/
│   │   └── sample.test.js  # Android sample test
│   └── ios/
│       └── sample.test.js  # iOS sample test
├── utils/
│   └── driver.js           # Driver factory helpers
├── .env.example
├── .gitignore
└── package.json
```

## Prerequisites

- Node.js v14+
- Appium 2: `npm install -g appium`
- UiAutomator2 driver: `appium driver install uiautomator2`
- Android SDK + `ANDROID_HOME` set
- ADB connected device or emulator running

## Setup

```bash
npm install
cp .env.example .env
```

## Run Tests

```bash
# Start Appium server (in a separate terminal)
npm run appium:start

# Run Android sample test
npm test

# Run iOS sample test (macOS only)
npm run test:ios
```

## Verify Setup

```bash
npm run appium:doctor
```

## Resources

- [Appium 2 Docs](https://appium.io/docs/en/2.0/)
- [WebdriverIO Docs](https://webdriver.io/docs/gettingstarted)
- [UiAutomator2 Driver](https://github.com/appium/appium-uiautomator2-driver)
- [Appium Capabilities Guide](https://appium.io/docs/en/2.0/guides/caps/)
