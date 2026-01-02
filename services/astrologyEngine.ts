
import { BirthInfo, ChartData, PalaceData } from '../types';
import { EARTHLY_BRANCHES, PALACE_NAMES, MAIN_STARS, MINOR_STARS } from '../constants';

/**
 * A simplified Zi Wei Dou Shu calculation engine for demonstration.
 * In a production app, this would use a complex astronomical library for precise Lunar conversion.
 */
export const calculateChart = (info: BirthInfo): ChartData => {
  // Logic to determine palace placement (Simplified formula for demo)
  // Zi Wei Dou Shu uses the birth month and hour to find the "Life Palace"
  const month = info.month;
  const hourIndex = parseInt(info.hour);
  
  // Starting from Yin (index 2), go forward by month, backward by hour
  const lifePalaceIndex = (2 + (month - 1) - hourIndex + 12) % 12;

  const palaces: PalaceData[] = [];
  
  for (let i = 0; i < 12; i++) {
    // Palace sequence is counter-clockwise
    const palaceNameIndex = (i - lifePalaceIndex + 12) % 12;
    const branchIndex = i; // Grid matches earthly branches fixed positions
    
    // Distribute stars somewhat randomly for demo based on hash of birth date
    // Real calculation is much more complex
    const seed = info.year + info.month + info.day + hourIndex + i;
    const mainStarCount = (seed % 2) + 1;
    const minorStarCount = (seed % 3);
    
    const palaceMainStars: string[] = [];
    for (let j = 0; j < mainStarCount; j++) {
      const star = MAIN_STARS[(seed + j * 7) % MAIN_STARS.length];
      if (!palaceMainStars.includes(star)) palaceMainStars.push(star);
    }

    const palaceMinorStars: string[] = [];
    for (let j = 0; j < minorStarCount; j++) {
      const star = MINOR_STARS[(seed + j * 3) % MINOR_STARS.length];
      if (!palaceMinorStars.includes(star)) palaceMinorStars.push(star);
    }

    palaces.push({
      name: PALACE_NAMES[palaceNameIndex],
      earthlyBranch: EARTHLY_BRANCHES[branchIndex],
      mainStars: palaceMainStars,
      minorStars: palaceMinorStars,
      isLifePalace: PALACE_NAMES[palaceNameIndex] === '命宮'
    });
  }

  // Rearrange palaces to match the 4x4 standard grid display order:
  // Usually: 
  // [5, 6, 7, 8]  (巳, 午, 未, 申)
  // [4,      , 9]  (辰,      , 酉)
  // [3,      , 10] (卯,      , 戌)
  // [2, 1, 0, 11] (寅, 丑, 子, 亥)
  
  return {
    palaces,
    lunarDate: `旧暦 ${info.year}年 ${info.month}月 ${info.day}日`,
    fiveElements: ['金', '木', '水', '火', '土'][info.year % 5] + '局',
    lifeMaster: MAIN_STARS[info.month % MAIN_STARS.length],
    bodyMaster: MAIN_STARS[hourIndex % MAIN_STARS.length],
  };
};
