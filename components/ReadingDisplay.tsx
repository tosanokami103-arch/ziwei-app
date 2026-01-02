
import React from 'react';
import { ReadingResponse } from '../types';

interface ReadingDisplayProps {
  reading: ReadingResponse;
  onReset: () => void;
}

export const ReadingDisplay: React.FC<ReadingDisplayProps> = ({ reading, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overall Summary */}
      <section className="bg-slate-900/60 border-l-4 border-yellow-500 p-8 rounded-r-xl shadow-xl">
        <h3 className="text-2xl font-serif-jp text-yellow-500 mb-4 flex items-center gap-3">
          <i className="fa-solid fa-star-and-crescent"></i> 全体運の鑑定結果
        </h3>
        <p className="text-lg leading-relaxed text-slate-200 whitespace-pre-wrap">
          {reading.summary}
        </p>
      </section>

      {/* Detail Palaces */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reading.palaceReadings.map((pr, idx) => (
          <div key={idx} className="bg-slate-800/40 p-6 rounded-xl border border-slate-700 hover:border-yellow-500/50 transition-all">
            <h4 className="text-xl font-bold text-amber-400 mb-2 pb-2 border-b border-slate-700">
              {pr.palace}
            </h4>
            <p className="text-slate-300 leading-relaxed text-sm">
              {pr.reading}
            </p>
          </div>
        ))}
      </div>

      {/* Advice Section */}
      <section className="bg-gradient-to-br from-indigo-900/40 to-slate-900/60 border border-indigo-500/30 p-8 rounded-xl">
        <h3 className="text-2xl font-serif-jp text-indigo-400 mb-4 flex items-center gap-3">
          <i className="fa-solid fa-compass"></i> 開運への導き
        </h3>
        <div className="text-indigo-100 italic leading-relaxed whitespace-pre-wrap">
          "{reading.advice}"
        </div>
      </section>

      <div className="text-center py-8">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full border border-slate-600 transition-all flex items-center gap-2 mx-auto"
        >
          <i className="fa-solid fa-rotate-left"></i> 別の鑑定を行う
        </button>
      </div>
    </div>
  );
};
