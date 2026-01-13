const fs = require('fs');
const path = require('path');
const logger = require('../src/utils/logger');

async function setup() {
  try {
    logger.info('Setting up HK Sports Venue Bot...');

    const dirs = [
      'logs',
      'data'
    ];

    dirs.forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        logger.info(`Created directory: ${dir}`);
      }
    });

    const envExample = path.join(__dirname, '../.env.example');
    const envFile = path.join(__dirname, '../.env');

    if (!fs.existsSync(envFile)) {
      fs.copyFileSync(envExample, envFile);
      logger.info('Created .env file from .env.example');
      logger.warn('Please update .env file with your configuration');
    }

    const { initializeDatabase } = require('../src/database');
    await initializeDatabase();

    const { initializeVenuesInDB } = require('../src/services/scrapers/lcsdScraper');
    await initializeVenuesInDB();

    logger.info('✅ Setup completed successfully!');
    logger.info('Next steps:');
    logger.info('1. Update .env file with your email configuration');
    logger.info('2. Run "npm run dev" to start the development server');
    logger.info('3. Open http://localhost:3000 to access the web interface');

  } catch (error) {
    logger.error('Setup failed:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  setup();
}

module.exports = { setup };
