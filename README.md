# Appium Android Tests

Mobile test automation for the Android Settings app using **Appium 2 + WebdriverIO**.  
Tested and verified on a real Android 13 emulator (Pixel 6 via Android Studio).

---

## Project Structure

```
MobileTesting/
├── config/
│   └── android.config.js        # Device capabilities & Appium connection
├── pages/
│   ├── BasePage.js              # Base class: helpers, assertions, failure capture
│   ├── SettingsScreen.js        # Settings home screen object
│   └── BatteryScreen.js        # Battery screen object
├── test/
│   └── settings.test.js         # 3 test scenarios
├── utils/
│   └── driver.js                # Session factory (createDriver / quitDriver)
├── reports/                     # Auto-created on failure — screenshots + page sources
├── node_modules/                # Created after npm install
├── .env.example
├── .gitignore
└── package.json
```

---

## Prerequisites

### 1. Node.js
Download and install from https://nodejs.org (LTS version).  
Verify:
```powershell
node -v
npm -v
```

### 2. Android Platform Tools (ADB)
Download from https://developer.android.com/tools/releases/platform-tools  
Unzip to a stable path e.g. `C:\platform-tools` and add it to your system PATH.  
Verify:
```powershell
adb version
```

### 3. Android Studio + SDK
Download from https://developer.android.com/studio  
Install with default settings — it will auto-download the Android SDK.  
Default SDK location:
```
C:\Users\<you>\AppData\Local\Android\Sdk
```

### 4. Appium 2 + UiAutomator2 driver
```powershell
npm install -g appium
appium driver install uiautomator2
```
Verify:
```powershell
appium -v
appium driver list
```

---

## Environment Variables

These must be set before running Appium. Set them permanently or at the start of each terminal session:

```powershell
# Permanent (run once, then restart PowerShell)
[System.Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\<you>\AppData\Local\Android\Sdk", "User")
[System.Environment]::SetEnvironmentVariable("ANDROID_SDK_ROOT", "C:\Users\<you>\AppData\Local\Android\Sdk", "User")

# Or temporary (current session only)
$env:ANDROID_HOME = "C:\Users\<you>\AppData\Local\Android\Sdk"
$env:ANDROID_SDK_ROOT = "C:\Users\<you>\AppData\Local\Android\Sdk"
```

---

## Device Setup

### Option A — Android Studio Emulator (recommended)
1. Open Android Studio → **Virtual Device Manager**
2. Click **Create Device** → choose **Pixel 6** → select **API 33 (Android 13)**
3. Click **Finish**, then press ▶ to start the emulator
4. Wait for it to fully boot, then verify:
```powershell
adb devices
# emulator-5554   device
```

### Option B — Real Physical Device via USB
1. On your phone: **Settings → About Phone** → tap **Build Number** 7 times
2. Go to **Developer Options** → enable **USB Debugging**
3. Connect via USB → tap **Allow** on the trust prompt
4. Verify:
```powershell
adb devices
# C0C4c200   device
```
Then update `config/android.config.js`:
```js
'appium:udid': 'C0C4c200',
'appium:deviceName': 'C0C4c200',
```

---

## Setup

```powershell
cd C:\Users\<you>\Documents\GitHub\MobileTesting
npm install
```

---

## Running the Tests

**Terminal 1 — set env vars and start Appium:**
```powershell
$env:ANDROID_HOME = "C:\Users\<you>\AppData\Local\Android\Sdk"
$env:ANDROID_SDK_ROOT = "C:\Users\<you>\AppData\Local\Android\Sdk"
appium --base-path /wd/hub
```

Look for:
```
[Appium] Appium REST http interface listener started on http://0.0.0.0:4723/wd/hub
```

**Terminal 2 — run the tests:**
```powershell
cd C:\Users\<you>\Documents\GitHub\MobileTesting
npm test
```

---

## Test Scenarios

| # | Name | What it does |
|---|------|-------------|
| 1 | Navigation | Opens Settings → scrolls to Battery → taps it → asserts "Battery usage" visible → goes back |
| 2 | Search | Taps search bar → types "Wi-Fi" → asserts result appears |
| 3 | Assertions | Verifies 6 top-level menu items are visible (with auto-scroll) |

Expected output when all pass:
```
▶  Scenario 1: Navigation — Settings → Battery → Back
  🚀 Session started
    → Tapped Battery ✓
    → Battery screen confirmed via "Battery usage" element ✓
    → Back on Settings home ✓
  ✅ PASSED

▶  Scenario 2: Search — type "Wi-Fi", assert result
  🚀 Session started
    → Typed "Wi-Fi" in search ✓
    → Search result visible ✓
  ✅ PASSED

▶  Scenario 3: Assertions — verify home screen items
  🚀 Session started
    → "Network & internet" visible ✓
    → "Connected devices" visible ✓
    → "Apps" visible ✓
    → "Notifications" visible ✓
    → "Battery" visible ✓
    → "Storage" visible ✓
  ✅ PASSED

─────────────────────────────────────
Results: 3 passed, 0 failed
─────────────────────────────────────
```

---

## On Failure

When a test fails, two files are automatically saved to `reports/`:

| File | Description |
|------|-------------|
| `FAIL_<test>_<timestamp>.png` | Screenshot of the screen at the moment of failure |
| `FAIL_<test>_<timestamp>.xml` | Full XML page source for element inspection |

Use the `.xml` file to find the correct selectors when updating tests.

---

## Selector Notes (Android 13 Emulator)

| Element | Selector used | Why |
|---------|--------------|-----|
| Settings menu items | `android:id/title` + `@text` | Items don't expose text at root level |
| Search bar | `resource-id="com.android.settings:id/search_action_bar"` | No `content-desc` on this emulator |
| Battery screen header | `//android.widget.TextView[@text="Battery usage"]` | Title is a `FrameLayout` with `content-desc`, not a `TextView` |

---

## Verify Setup

```powershell
npx appium-doctor --android
```

Fix anything flagged as **required**. Warnings are optional.

---

## Resources

- [Appium 2 Docs](https://appium.io/docs/en/2.0/)
- [WebdriverIO Docs](https://webdriver.io/docs/gettingstarted)
- [UiAutomator2 Driver](https://github.com/appium/appium-uiautomator2-driver)
- [Android Debug Bridge (ADB)](https://developer.android.com/tools/adb)
- [Android Studio Download](https://developer.android.com/studio)
- [Platform Tools Download](https://developer.android.com/tools/releases/platform-tools)