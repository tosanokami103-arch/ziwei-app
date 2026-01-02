
export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

export interface BirthInfo {
  year: number;
  month: number;
  day: number;
  hour: string;
  gender: Gender;
}

export interface PalaceData {
  name: string;
  earthlyBranch: string;
  mainStars: string[];
  minorStars: string[];
  isLifePalace: boolean;
}

export interface ChartData {
  palaces: PalaceData[];
  lunarDate: string;
  fiveElements: string;
  lifeMaster: string;
  bodyMaster: string;
}

export interface ReadingResponse {
  summary: string;
  palaceReadings: {
    palace: string;
    reading: string;
  }[];
  advice: string;
}
