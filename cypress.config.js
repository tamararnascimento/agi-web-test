const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://blog.agibank.com.br',
    allowCypressEnv: false,
    
    setupNodeEvents(on, config) {
 
    },
  },
})