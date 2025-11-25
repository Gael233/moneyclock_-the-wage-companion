import React, { useState } from 'react';
import { UserSettings } from '../types';
import { X, Save, DollarSign, Calendar, Clock, PlayCircle } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSave: (newSettings: UserSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const [localSettings, setLocalSettings] = useState<UserSettings>(settings);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl p-8 border-4 border-[#FFFDF6] transform transition-all scale-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-slate-800">Wage Calibration</h3>
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Salary Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Monthly Salary</label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="number"
                value={localSettings.monthlySalary}
                onChange={(e) => setLocalSettings({...localSettings, monthlySalary: Number(e.target.value)})}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-[#FFD768] focus:outline-none transition-colors text-lg font-semibold text-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             {/* Working Days */}
             <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Days / Month</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    value={localSettings.workingDaysPerMonth}
                    onChange={(e) => setLocalSettings({...localSettings, workingDaysPerMonth: Number(e.target.value)})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-[#FFD768] focus:outline-none transition-colors font-semibold text-slate-700"
                  />
                </div>
            </div>

            {/* Working Hours */}
             <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Hours / Day</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    value={localSettings.workingHoursPerDay}
                    onChange={(e) => setLocalSettings({...localSettings, workingHoursPerDay: Number(e.target.value)})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-[#FFD768] focus:outline-none transition-colors font-semibold text-slate-700"
                  />
                </div>
            </div>
          </div>

           {/* Start Time */}
           <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Work Start Time</label>
                <div className="relative flex gap-2">
                    <div className="relative flex-1">
                        <PlayCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                         <select 
                            value={localSettings.startHour}
                            onChange={(e) => setLocalSettings({...localSettings, startHour: Number(e.target.value)})}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-[#FFD768] focus:outline-none transition-colors font-semibold text-slate-700 appearance-none"
                         >
                            {[...Array(24)].map((_, i) => (
                                <option key={i} value={i}>{i.toString().padStart(2, '0')}</option>
                            ))}
                         </select>
                    </div>
                    <span className="self-center font-bold text-slate-300">:</span>
                    <div className="relative flex-1">
                         <select 
                            value={localSettings.startMinute}
                            onChange={(e) => setLocalSettings({...localSettings, startMinute: Number(e.target.value)})}
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-[#FFD768] focus:outline-none transition-colors font-semibold text-slate-700 appearance-none text-center"
                         >
                            {[0, 15, 30, 45].map((val) => (
                                <option key={val} value={val}>{val.toString().padStart(2, '0')}</option>
                            ))}
                         </select>
                    </div>
                </div>
            </div>

        </div>

        <button
            onClick={handleSave}
            className="w-full mt-8 bg-slate-900 text-white rounded-xl py-4 font-bold text-lg flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-95 transition-all shadow-lg"
        >
            <Save className="w-5 h-5" />
            Apply Settings
        </button>
      </div>
    </div>
  );
};