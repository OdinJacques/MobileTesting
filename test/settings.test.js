/**
 * settings.test.js
 * 3 test scenarios for the Android Settings app on Android 13 emulator.
 *
 * Scenarios:
 *  1. Navigation  — open Battery screen, assert header, go back
 *  2. Search      — use search bar, type "Wi-Fi", assert result
 *  3. Assertions  — verify key menu items are present (with scroll)
 */

const { createDriver, quitDriver } = require('../utils/driver');
const SettingsScreen = require('../pages/SettingsScreen');
const BatteryScreen  = require('../pages/BatteryScreen');

let passed = 0;
let failed = 0;

async function test(name, fn) {
  let driver = null;
  let screen = null;

  console.log(`${name}`);
  try {
    driver = await createDriver();
    screen = new SettingsScreen(driver);
    await fn(driver, screen);
    console.log(`PASSED`);
    passed++;
  } catch (err) {
    console.error(`FAILED: ${err.message}`);
    if (screen) await screen.captureFailure(name);
    failed++;
  } finally {
    await quitDriver(driver);
  }
}

// ─── Scenario 1: Navigation ───────────────────────────────────────────────────

async function scenario1_navigation(driver, settings) {
  await settings.scrollToText('Battery');
  await settings.openMenuItem('Battery');
  console.log('    → Tapped Battery');

  const battery = new BatteryScreen(driver);
  await battery.waitForLoad();
  await battery.assertHeaderVisible();
  console.log('    → Battery screen loaded ✓');

  await battery.goBack();
  await settings.assertMenuItemVisible('Network & internet');
  console.log('    → Back on Settings home');
}

// ─── Scenario 2: Search ───────────────────────────────────────────────────────

async function scenario2_search(driver, settings) {
  await settings.searchFor('Wi-Fi');
  console.log('    → Typed "Wi-Fi" in search');

  await settings.assertSearchResultContains('Wi-Fi');
  console.log('    → Search result visible');
}

// ─── Scenario 3: Assertions ───────────────────────────────────────────────────

async function scenario3_assertions(driver, settings) {
  const expectedItems = [
    'Network & internet',
    'Connected devices',
    'Apps',
    'Notifications',
    'Battery',
    'Storage',
  ];

  for (const item of expectedItems) {
    await settings.assertMenuItemVisible(item);
    console.log(`    → "${item}" visible`);
  }
}

// ─── Run ──────────────────────────────────────────────────────────────────────

(async () => {
  await test('Scenario 1: Navigation — Settings → Battery → Back', scenario1_navigation);
  await test('Scenario 2: Search — type "Wi-Fi", assert result', scenario2_search);
  await test('Scenario 3: Assertions — verify home screen items', scenario3_assertions);

  console.log('\n─────────────────────────────────────');
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log('─────────────────────────────────────\n');

  if (failed > 0) process.exit(1);
})();