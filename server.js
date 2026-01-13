require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const cron = require('node-cron');
const logger = require('./utils/logger');
const { initializeDatabase } = require('./database');
const venueRoutes = require('./routes/venues');
const watchRoutes = require('./routes/watch');
const notificationRoutes = require('./routes/notifications');
const { checkVenuesAndNotify } = require('./services/venueChecker');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/venues', venueRoutes);
app.use('/api/watch', watchRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

async function startServer() {
  try {
    await initializeDatabase();
    logger.info('Database initialized successfully');

    cron.schedule('*/5 * * * *', async () => {
      logger.info('Running venue check...');
      await checkVenuesAndNotify();
    });

    cron.schedule('0 6 * * *', async () => {
      logger.info('Running morning venue check...');
      await checkVenuesAndNotify({ timeSlot: 'morning' });
    });

    cron.schedule('0 18 * * *', async () => {
      logger.info('Running evening venue check...');
      await checkVenuesAndNotify({ timeSlot: 'evening' });
    });

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
