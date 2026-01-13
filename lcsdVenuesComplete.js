const LCSD_ALL_VENUES = {
  badminton: [
    // 港島區
    { name: '港島東體育館', district: '東區', venueId: 'HKE', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '小西灣體育館', district: '東區', venueId: 'SXW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '西灣河體育館', district: '東區', venueId: 'SWH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '鰂魚涌體育館', district: '東區', venueId: 'QTH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '柴灣體育館', district: '東區', venueId: 'CHW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '渣華道體育館', district: '東區', venueId: 'JWH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '駱克道體育館', district: '灣仔', venueId: 'LKR', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '修頓球場', district: '灣仔', venueId: 'SRT', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '灣仔體育館', district: '灣仔', venueId: 'WCH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '香港公園體育館', district: '中西區', venueId: 'HKP', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '香港動植物公園體育館', district: '中西區', venueId: 'HZB', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '中山紀念公園體育館', district: '中西區', venueId: 'DMP', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '水街體育館', district: '中西區', venueId: 'WST', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '香港仔體育館', district: '南區', venueId: 'ABR', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '黃竹坑體育館', district: '南區', venueId: 'WZC', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '鴨脷洲體育館', district: '南區', venueId: 'ALC', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    // 九龍區
    { name: '九龍灣公園體育館', district: '觀塘', venueId: 'KLB', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '順利邨體育館', district: '觀塘', venueId: 'SLE', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '曉光街體育館', district: '觀塘', venueId: 'HKG', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '瑞和街體育館', district: '觀塘', venueId: 'YWO', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '牛頭角道體育館', district: '觀塘', venueId: 'NTK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '彩榮路體育館', district: '觀塘', venueId: 'CYR', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '佐敦谷公園體育館', district: '觀塘', venueId: 'JVK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '藍田(南)體育館', district: '觀塘', venueId: 'LTS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '振華道體育館', district: '觀塘', venueId: 'CWH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '觀塘體育館', district: '觀塘', venueId: 'KTN', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '荔枝角公園體育館', district: '深水埗', venueId: 'LKS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '深水埗體育館', district: '深水埗', venueId: 'SSP', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '長沙灣體育館', district: '深水埗', venueId: 'CSW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '麗閣體育館', district: '深水埗', venueId: 'LKK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '北河街體育館', district: '深水埗', venueId: 'PRS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '歌和老街體育館', district: '深水埗', venueId: 'KWS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '東京街體育館', district: '深水埗', venueId: 'TKS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '白田體育館', district: '深水埗', venueId: 'PTN', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '黃大仙摩公園體育館', district: '黃大仙', venueId: 'WTS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '摩士公園體育館', district: '黃大仙', venueId: 'MOS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '彩虹道體育館', district: '黃大仙', venueId: 'CHO', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '顯徑體育館', district: '黃大仙', venueId: 'HKK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '竹園體育館', district: '黃大仙', venueId: 'CHY', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '東九龍體育館', district: '黃大仙', venueId: 'EKL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '蒲崗村道體育館', district: '黃大仙', venueId: 'PKV', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '斧山道游泳場', district: '黃大仙', venueId: 'HFS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '九龍城體育館', district: '九龍城', venueId: 'KCS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '士瓜灣體育館', district: '九龍城', venueId: 'SKW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '馬頭圍體育館', district: '九龍城', venueId: 'MTW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '海心體育館', district: '九龍城', venueId: 'HSH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '旺角體育館', district: '油尖旺', venueId: 'MKK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '大角咀體育館', district: '油尖旺', venueId: 'TKT', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '官涌體育館', district: '油尖旺', venueId: 'KON', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '花園街體育館', district: '油尖旺', venueId: 'FGS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '梁顯利社區中心', district: '油尖旺', venueId: 'LCC', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '油麻地體育館', district: '油尖旺', venueId: 'YMT', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    // 新界區
    { name: '荃景圍體育館', district: '荃灣', venueId: 'TKW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '蕙荃體育館', district: '荃灣', venueId: 'WTC', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '楊屋道體育館', district: '荃灣', venueId: 'YWR', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '城門谷體育館', district: '荃灣', venueId: 'SMV', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '荃灣西約體育館', district: '荃灣', venueId: 'TWL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '福來邨體育館', district: '荃灣', venueId: 'FLL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '屯門體育館', district: '屯門', venueId: 'TMT', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '大興體育館', district: '屯門', venueId: 'THK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '安定體育館', district: '屯門', venueId: 'ONT', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '友愛體育館', district: '屯門', venueId: 'YOL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '湖山體育館', district: '屯門', venueId: 'WUS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '元朗體育館', district: '元朗', venueId: 'YLL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '天水圍體育館', district: '元朗', venueId: 'TSH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '天瑞體育館', district: '元朗', venueId: 'TSL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '屏山天水圍體育館', district: '元朗', venueId: 'PTS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '朗屏體育館', district: '元朗', venueId: 'LPN', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '大埔體育館', district: '大埔', venueId: 'TPP', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '富善體育館', district: '大埔', venueId: 'FSH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '廣福球場', district: '大埔', venueId: 'KFC', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '林村河畔公園', district: '大埔', venueId: 'LVR', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '北區體育館', district: '北區', venueId: 'NDS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '粉嶺體育館', district: '北區', venueId: 'FLN', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '祥華體育館', district: '北區', venueId: 'CHH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '聯和墟體育館', district: '北區', venueId: 'LTH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '沙田體育館', district: '沙田', venueId: 'STN', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '馬鞍山體育館', district: '沙田', venueId: 'MOS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '顯徑體育館', district: '沙田', venueId: 'HKS', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '禾輋邨體育館', district: '沙田', venueId: 'WTC', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '瀝源體育館', district: '沙田', venueId: 'LYY', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '源禾路體育館', district: '沙田', venueId: 'YWH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '水泉澳體育館', district: '沙田', venueId: 'SQA', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '西貢體育館', district: '西貢', venueId: 'SKP', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '將軍澳體育館', district: '西貢', venueId: 'TKO', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '調景嶺體育館', district: '西貢', venueId: 'TKL', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '明愛白英奇賓館', district: '西貢', venueId: 'CPB', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '青衣體育館', district: '葵青', venueId: 'TYI', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '長發體育館', district: '葵青', venueId: 'CFA', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '荔景體育館', district: '葵青', venueId: 'LKG', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '北葵涌體育館', district: '葵青', venueId: 'NKW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '南葵涌體育館', district: '葵青', venueId: 'SKW', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '大窩口體育館', district: '葵青', venueId: 'THK', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    { name: '東涌體育館', district: '離島', venueId: 'TCH', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '梅窩體育館', district: '離島', venueId: 'MWO', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '坪洲體育館', district: '離島', venueId: 'PCU', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '長洲體育館', district: '離島', venueId: 'CCU', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '南丫體育館', district: '離島', venueId: 'LAM', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' }
  ],
  
  tennis: [
    // 港島區
    { name: '維多利亞公園網球場', district: '灣仔', venueId: 'VP', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '香港公園網球場', district: '中西區', venueId: 'HKP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '香港動植物公園網球場', district: '中西區', venueId: 'HZB_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '中山紀念公園網球場', district: '中西區', venueId: 'DMP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '黃竹坑網球場', district: '南區', venueId: 'WZC_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '香港仔網球場', district: '南區', venueId: 'ABR_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    // 九龍區
    { name: '摩士公園網球場', district: '黃大仙', venueId: 'MOS_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '九龍仔網球場', district: '九龍城', venueId: 'KCC_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '京士柏網球場', district: '油尖旺', venueId: 'KBP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '旺角網球場', district: '油尖旺', venueId: 'MKK_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '佐敦谷公園網球場', district: '觀塘', venueId: 'JVK_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '九龍灣公園網球場', district: '觀塘', venueId: 'KLB_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '啟業遊樂場網球場', district: '觀塘', venueId: 'KYP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '順利邨網球場', district: '觀塘', venueId: 'SLE_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '麗港城網球場', district: '觀塘', venueId: 'LGC_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '藍田網球場', district: '觀塘', venueId: 'LTS_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '啟德體育園網球場', district: '九龍城', venueId: 'KTP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    
    // 新界區
    { name: '荃灣公園網球場', district: '荃灣', venueId: 'TWP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '城門谷公園網球場', district: '荃灣', venueId: 'SMV_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '屯門公園網球場', district: '屯門', venueId: 'TMP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '大興網球場', district: '屯門', venueId: 'THK_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '元朗公園網球場', district: '元朗', venueId: 'YLP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '天水圍公園網球場', district: '元朗', venueId: 'TSP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '大埔公園網球場', district: '大埔', venueId: 'TPP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '北區公園網球場', district: '北區', venueId: 'NDP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '粉嶺遊樂場網球場', district: '北區', venueId: 'FLP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '沙田網球場', district: '沙田', venueId: 'STN_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '馬鞍山網球場', district: '沙田', venueId: 'MOS_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '西貢戶外網球場', district: '西貢', venueId: 'SKP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '將軍澳中央公園網球場', district: '西貢', venueId: 'TKO_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '青衣公園網球場', district: '葵青', venueId: 'TYI_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '葵涌公園網球場', district: '葵青', venueId: 'KWP_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '東涌網球場', district: '離島', venueId: 'TCH_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '長洲網球場', district: '離島', venueId: 'CCU_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' },
    { name: '梅窩網球場', district: '離島', venueId: 'MWO_T', bookingUrl: 'https://www.smartplay.lcsd.gov.hk/programme/home' }
  ]
};

module.exports = { LCSD_ALL_VENUES };
