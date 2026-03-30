const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
    specPattern: "cypress/e2e/**/*.cy.js", // Sadece bu uzantılı dosyaları gör dedik
    baseUrl: "https://www.kitapsepeti.com",
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000
  },
});