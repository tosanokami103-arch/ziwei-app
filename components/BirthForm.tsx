
import React, { useState } from 'react';
import { BirthInfo, Gender } from '../types';
import { HOURS } from '../constants';

interface BirthFormProps {
  onSubmit: (info: BirthInfo) => void;
  isLoading: boolean;
}

export const BirthForm: React.FC<BirthFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<BirthInfo>({
    year: 1990,
    month: 1,
    day: 1,
    hour: '0',
    gender: Gender.MALE
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-xl mx-auto p-8 rounded-2xl chinese-border shadow-2xl bg-slate-900/50 backdrop-blur-sm">
      <h2 className="text-3xl font-serif-jp text-yellow-500 mb-6 text-center border-b border-yellow-500/30 pb-4">
        運命鑑定・情報入力
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">年</label>
            <input
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
              min="1900"
              max="2100"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">月</label>
            <input
              type="number"
              value={formData.month}
              onChange={(e) => setFormData({ ...formData, month: parseInt(e.target.value) })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
              min="1"
              max="12"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">日</label>
            <input
              type="number"
              value={formData.day}
              onChange={(e) => setFormData({ ...formData, day: parseInt(e.target.value) })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
              min="1"
              max="31"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">生まれた時間</label>
          <select
            value={formData.hour}
            onChange={(e) => setFormData({ ...formData, hour: e.target.value })}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
            required
          >
            {HOURS.map(h => (
              <option key={h.value} value={h.value}>{h.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">性別</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, gender: Gender.MALE })}
              className={`flex-1 py-3 px-4 rounded-lg border transition-all flex items-center justify-center gap-2 ${
                formData.gender === Gender.MALE 
                ? 'bg-blue-600/30 border-blue-500 text-blue-200' 
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              <i className="fa-solid fa-mars"></i> 男性
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, gender: Gender.FEMALE })}
              className={`flex-1 py-3 px-4 rounded-lg border transition-all flex items-center justify-center gap-2 ${
                formData.gender === Gender.FEMALE 
                ? 'bg-pink-600/30 border-pink-500 text-pink-200' 
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              <i className="fa-solid fa-venus"></i> 女性
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-lg font-bold text-lg shadow-lg transition-all ${
            isLoading 
            ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
            : 'bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white transform active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-3">
              <i className="fa-solid fa-spinner fa-spin"></i> 宿命を読み解き中...
            </span>
          ) : '鑑定を開始する'}
        </button>
      </form>
    </div>
  );
};
