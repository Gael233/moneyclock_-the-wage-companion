import React, { useState, useEffect, useMemo } from 'react';
import { UserSettings } from '../types';
import { Briefcase, Clock } from 'lucide-react';

interface WageTickerProps {
  settings: UserSettings;
  onEarningsUpdate: (amount: number) => void;
}

export const WageTicker: React.FC<WageTickerProps> = ({ settings, onEarningsUpdate }) => {
  const [currentEarnings, setCurrentEarnings] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<string>("00:00:00");

  // Calculate earnings per second
  const wagePerSecond = useMemo(() => {
    const totalSeconds = settings.workingDaysPerMonth * settings.workingHoursPerDay * 3600;
    if (totalSeconds === 0) return 0;
    return settings.monthlySalary / totalSeconds;
  }, [settings]);

  useEffect(() => {
    const updateTicker = () => {
      const now = new Date();
      const startTime = new Date();
      startTime.setHours(settings.startHour, settings.startMinute, 0, 0);

      let diffInSeconds = (now.getTime() - startTime.getTime()) / 1000;

      // If before start time, 0
      if (diffInSeconds < 0) diffInSeconds = 0;

      // Cap at working hours (optional, but realistic to stop calculating after work)
      const maxSeconds = settings.workingHoursPerDay * 3600;
      if (diffInSeconds > maxSeconds) diffInSeconds = maxSeconds;

      const earnings = diffInSeconds * wagePerSecond;
      setCurrentEarnings(earnings);
      onEarningsUpdate(earnings);

      // Format time
      const hours = Math.floor(diffInSeconds / 3600);
      const minutes = Math.floor((diffInSeconds % 3600) / 60);
      const seconds = Math.floor(diffInSeconds % 60);
      setElapsedTime(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    const intervalId = setInterval(updateTicker, 100); // Update frequently for smooth visual
    updateTicker(); // Initial call

    return () => clearInterval(intervalId);
  }, [settings, wagePerSecond, onEarningsUpdate]);

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border-b-4 border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FFD768] rounded-full opacity-20 blur-2xl"></div>
      
      <div className="flex items-center space-x-2 text-slate-400 mb-2 uppercase tracking-wider text-xs font-bold">
        <Briefcase className="w-4 h-4" />
        <span>Today's Harvest</span>
      </div>

      <div className="text-6xl font-black text-slate-800 tracking-tighter tabular-nums mb-4 transition-all duration-300">
        <span className="text-4xl text-slate-400 mr-2 font-bold align-top mt-2 inline-block">
            {settings.currencySymbol}
        </span>
        {currentEarnings.toFixed(4)}
      </div>

      <div className="flex items-center bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
        <Clock className="w-4 h-4 text-[#FFD768] mr-2" />
        <span className="text-slate-500 font-mono text-sm">
          Active: {elapsedTime}
        </span>
      </div>
    </div>
  );
};