
import React, { useState, useCallback } from 'react';
import { BirthForm } from './components/BirthForm';
import { LifeChart } from './components/LifeChart';
import { ReadingDisplay } from './components/ReadingDisplay';
import { calculateChart } from './services/astrologyEngine';
import { getAstrologyReading } from './services/geminiService';
import { BirthInfo, ChartData, ReadingResponse } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [reading, setReading] = useState<ReadingResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartConsultation = useCallback(async (info: BirthInfo) => {
    setIsLoading(true);
    setError(null);
    try {
      const chart = calculateChart(info);
      setChartData(chart);
      
      const res = await getAstrologyReading(info, chart);
      setReading(res);
    } catch (err) {
      console.error("Astrology reading error:", err);
      setError("鑑定中にエラーが発生しました。時間を置いて再度お試しください。");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = () => {
    setChartData(null);
    setReading(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black overflow-x-hidden">
      {/* Header */}
      <header className="pt-12 pb-8 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-serif-jp text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-600 mb-4 drop-shadow-lg">
          紫微斗数・運命鑑定
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          悠久の歴史を持つ東洋占星術「紫微斗数」と最新のAI技術を融合。<br />
          あなたの生年月日時から算出される「命盤」には、一生の宿命と運勢が刻まれています。
        </p>
      </header>

      <main className="container mx-auto px-4 mt-8">
        {!chartData ? (
          <BirthForm onSubmit={handleStartConsultation} isLoading={isLoading} />
        ) : (
          <div className="space-y-12 animate-in fade-in duration-1000">
            {/* Chart Section */}
            <section>
              <h2 className="text-2xl font-serif-jp text-center text-yellow-500/80 mb-6 flex items-center justify-center gap-2">
                <i className="fa-solid fa-table-cells"></i> あなたの命盤
              </h2>
              <LifeChart chart={chartData} />
            </section>

            {/* Error Message */}
            {error && (
              <div className="max-w-md mx-auto p-4 bg-red-900/30 border border-red-500 text-red-200 rounded-lg text-center">
                {error}
              </div>
            )}

            {/* Reading Results */}
            {reading && <ReadingDisplay reading={reading} onReset={reset} />}
            
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-4 py-20">
                <div className="w-16 h-16 border-4 border-yellow-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-yellow-500 animate-pulse text-xl font-serif-jp">AIが運命の糸を読み解いています...</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Support Info for WordPress users */}
      {!chartData && (
        <footer className="fixed bottom-6 right-6 z-50">
          <div className="group relative">
            <div className="absolute bottom-full right-0 mb-4 w-64 bg-slate-800 border border-yellow-500/30 p-4 rounded-xl shadow-2xl scale-0 group-hover:scale-100 transition-all origin-bottom-right opacity-0 group-hover:opacity-100">
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>WordPressへの埋め込み:</strong><br />
                このアプリケーションは、ReactをベースにしたSPAとして設計されています。WordPressの「カスタムHTML」ブロックや、専用のショートコードプラグインを使用してHPに統合可能です。
              </p>
            </div>
            <button className="w-12 h-12 bg-yellow-600 hover:bg-yellow-500 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95">
              <i className="fa-solid fa-circle-info text-white text-xl"></i>
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
