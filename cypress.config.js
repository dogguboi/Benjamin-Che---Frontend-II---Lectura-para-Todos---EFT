const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173', // dirección de "npm run dev"
    setupNodeEvents(on, config) {
      // Guarda la cobertura de código de las pruebas E2E (carpeta coverage-e2e)
      require('@cypress/code-coverage/task')(on, config);
      return config;
    },
  },
});
