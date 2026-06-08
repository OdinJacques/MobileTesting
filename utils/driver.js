/**
 * Driver utility — creates and tears down WebdriverIO sessions.
 * Usage:
 *   const { createDriver, quitDriver } = require('./utils/driver');
 *   const driver = await createDriver(wdOpts);
 *   await quitDriver(driver);
 */

const { remote } = require('webdriverio');

async function createDriver(options) {
  const driver = await remote(options);
  console.log('🚀 Appium session started');
  return driver;
}

async function quitDriver(driver) {
  if (driver) {
    await driver.deleteSession();
    console.log('🛑 Appium session ended');
  }
}

module.exports = { createDriver, quitDriver };
