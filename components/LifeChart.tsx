
import React from 'react';
import { ChartData } from '../types';

interface LifeChartProps {
  chart: ChartData;
}

export const LifeChart: React.FC<LifeChartProps> = ({ chart }) => {
  // Grid Indices (standard clockwise starting from bottom left)
  // [5, 6, 7, 8]
  // [4,      , 9]
  // [3,      , 10]
  // [2, 1, 0, 11]
  const gridPositions = [
    { idx: 5, pos: "row-start-1 col-start-1" },
    { idx: 6, pos: "row-start-1 col-start-2" },
    { idx: 7, pos: "row-start-1 col-start-3" },
    { idx: 8, pos: "row-start-1 col-start-4" },
    { idx: 9, pos: "row-start-2 col-start-4" },
    { idx: 10, pos: "row-start-3 col-start-4" },
    { idx: 11, pos: "row-start-4 col-start-4" },
    { idx: 0, pos: "row-start-4 col-start-3" },
    { idx: 1, pos: "row-start-4 col-start-2" },
    { idx: 2, pos: "row-start-4 col-start-1" },
    { idx: 3, pos: "row-start-3 col-start-1" },
    { idx: 4, pos: "row-start-2 col-start-1" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-4 grid-rows-4 gap-1 border-2 border-yellow-600 bg-yellow-900/20 p-1">
        
        {/* Central Summary Area */}
        <div className="col-start-2 col-span-2 row-start-2 row-span-2 bg-slate-900 flex flex-col items-center justify-center p-4 border border-yellow-600/30">
          <h3 className="text-xl md:text-2xl font-serif-jp text-yellow-500 mb-2">紫微命盤</h3>
          <div className="text-xs md:text-sm text-slate-400 text-center space-y-1">
            <p>{chart.lunarDate}</p>
            <p className="text-amber-200">{chart.fiveElements}</p>
            <div className="flex justify-center gap-4 pt-2">
              <div>
                <span className="block text-[10px] opacity-50">命主</span>
                <span className="text-sm font-bold text-white">{chart.lifeMaster}</span>
              </div>
              <div>
                <span className="block text-[10px] opacity-50">身主</span>
                <span className="text-sm font-bold text-white">{chart.bodyMaster}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 12 Palaces */}
        {gridPositions.map(({ idx, pos }) => {
          const palace = chart.palaces[idx];
          return (
            <div 
              key={idx} 
              className={`${pos} min-h-[100px] md:min-h-[140px] bg-slate-800 border border-slate-700/50 p-1 md:p-2 flex flex-col justify-between hover:bg-slate-700/50 transition-colors group cursor-default`}
            >
              {/* Stars */}
              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap gap-1">
                  {palace.mainStars.map(star => (
                    <span key={star} className="text-xs md:text-sm font-bold text-red-400 writing-vertical-lr leading-none">
                      {star}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {palace.minorStars.map(star => (
                    <span key={star} className="text-[10px] md:text-xs text-blue-300 opacity-80">
                      {star}
                    </span>
                  ))}
                </div>
              </div>

              {/* Palace Info Footer */}
              <div className="mt-auto border-t border-slate-700/30 pt-1 flex justify-between items-end">
                <span className={`text-[10px] md:text-xs font-bold px-1 rounded ${palace.isLifePalace ? 'bg-yellow-600 text-white' : 'text-yellow-500/80'}`}>
                  {palace.name}
                </span>
                <span className="text-[10px] text-slate-500 font-serif-jp">{palace.earthlyBranch}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
