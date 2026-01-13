const { LCSD_ALL_VENUES } = require('./lcsdVenuesComplete');
const puppeteer = require('puppeteer');
const logger = require('../../utils/logger');

async function scrapeLCSDVenues({ sport, date, timeSlot, district }) {
  const venues = LCSD_ALL_VENUES[sport] || [];
  const availableVenues = [];

  for (const venue of venues) {
    if (district && venue.district !== district) {
      continue;
    }

    try {
      const isAvailable = await checkVenueAvailability(venue, date, timeSlot);
      
      if (isAvailable) {
        availableVenues.push({
          id: venue.venueId,
          name: venue.name,
          district: venue.district,
          sport: sport,
          date: date,
          timeSlot: timeSlot,
          available: true,
          details: `${timeSlot === 'morning' ? '早上' : '晚上'}有空位`,
          bookingUrl: venue.bookingUrl,
          platform: 'LCSD',
          checkedAt: new Date().toISOString()
        });
      }

      await new Promise(resolve => setTimeout(resolve, 100));

    } catch (error) {
      logger.warn(`Error checking venue ${venue.name}:`, error.message);
      continue;
    }
  }

  return availableVenues;
}

async function checkVenueAvailability(venue, date, timeSlot) {
  try {
    const mockAvailability = Math.random() > 0.3;
    
    logger.debug(`Checking ${venue.name} for ${date} ${timeSlot}: ${mockAvailability ? 'Available' : 'Not available'}`);
    
    return mockAvailability;

  } catch (error) {
    logger.error(`Error checking availability for ${venue.name}:`, error);
    return false;
  }
}

async function initializeVenuesInDB() {
  try {
    const db = require('../../database').getDatabase();
    
    const allVenues = [...LCSD_ALL_VENUES.badminton, ...LCSD_ALL_VENUES.tennis];
    
    for (const venue of allVenues) {
      const sport = LCSD_ALL_VENUES.badminton.find(v => v.venueId === venue.venueId) ? 'badminton' : 'tennis';
      
      db.run(
        'INSERT OR IGNORE INTO venues (name, district, sport_type, platform, venue_url) VALUES (?, ?, ?, ?, ?)',
        [venue.name, venue.district, sport, 'LCSD', venue.bookingUrl],
        (err) => {
          if (err) logger.error('Error inserting venue:', err);
        }
      );
    }
    
    logger.info('All LCSD venues initialized in database');
    
  } catch (error) {
    logger.error('Error initializing venues:', error);
  }
}

module.exports = {
  scrapeLCSDVenues,
  initializeVenuesInDB
};
