const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "xejgtn",
  defaultCommandTimeout: 6000,
  env: {
    url: "https://rahulshettyacademy.com/loginpagePractise/",
  },
  retries: {
    runMode: 1, //30 failed tests
    
  },
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "custom-title",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    videoOnFailOnly: true,
  },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require("cypress-mochawesome-reporter/plugin")(on);
    },
    specPattern: "cypress/intergration/example/*.js",
    chromeWebSecurity: false,
  },
});
