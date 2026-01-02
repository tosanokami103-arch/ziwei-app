
import { GoogleGenAI, Type } from "@google/genai";
import { BirthInfo, ChartData, ReadingResponse } from "../types";

export const getAstrologyReading = async (birthInfo: BirthInfo, chart: ChartData): Promise<ReadingResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const chartDescription = chart.palaces.map(p => 
    `${p.name}(${p.earthlyBranch}): 主星[${p.mainStars.join(',')}], 副星[${p.minorStars.join(',')}]`
  ).join('\n');

  const prompt = `
    あなたは紫微斗数の大家（マスター）です。以下の鑑定依頼者の情報を元に、詳細な運勢鑑定を行ってください。
    
    【依頼者情報】
    生年月日: ${birthInfo.year}年${birthInfo.month}月${birthInfo.day}日
    性別: ${birthInfo.gender === 'MALE' ? '男性' : '女性'}
    算定された旧暦: ${chart.lunarDate}
    五行局: ${chart.fiveElements}
    命主: ${chart.lifeMaster}, 身主: ${chart.bodyMaster}
    
    【命盤（12宮の配置）】
    ${chartDescription}
    
    鑑定は日本語で、格式高く、かつ親しみやすい言葉遣いで行ってください。
    特に「命宮」「夫妻宮」「財帛宮」「官禄宮」に重点を置いてください。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "全体運の要約" },
          palaceReadings: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                palace: { type: Type.STRING, description: "宮の名前" },
                reading: { type: Type.STRING, description: "その宮の鑑定結果" }
              },
              required: ["palace", "reading"]
            }
          },
          advice: { type: Type.STRING, description: "開運へのアドバイス" }
        },
        required: ["summary", "palaceReadings", "advice"]
      }
    }
  });

  return JSON.parse(response.text);
};
