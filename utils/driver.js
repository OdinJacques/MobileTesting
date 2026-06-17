/**
 * driver.js
 * Creates and tears down a WebdriverIO Appium session.
 */

const { remote } = require('webdriverio');
const { wdOpts } = require('../config/android.config');

async function createDriver() {
  const driver = await remote(wdOpts);
  console.log('Session started');
  return driver;
}

async function quitDriver(driver) {
  if (driver) {
    try {
      await driver.deleteSession();
      console.log('Session ended\n');
    } catch {
      // already closed
    }
  }
}

module.exports = { createDriver, quitDriver };
