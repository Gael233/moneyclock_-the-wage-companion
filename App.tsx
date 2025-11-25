import React, { useState, useEffect } from 'react';
import { WageTicker } from './components/WageTicker';
import { TaskBoard } from './components/TaskBoard';
import { SettingsModal } from './components/SettingsModal';
import { UserSettings, DEFAULT_SETTINGS, Task } from './types';
import { generateMotivation } from './services/geminiService';
import { Settings, Sparkles, Coffee, Download } from 'lucide-react';

export default function App() {
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('moneyclock_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('moneyclock_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentEarnings, setCurrentEarnings] = useState(0);
  const [aiMessage, setAiMessage] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);
  
  // PWA Install State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('moneyclock_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('moneyclock_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Capture install prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handleMotivation = async () => {
    setLoadingAi(true);
    const msg = await generateMotivation(currentEarnings, tasks, settings);
    setAiMessage(msg);
    setLoadingAi(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF6] p-4 md:p-10 font-sans text-slate-800 pb-20 md:pb-10">
      
      {/* Top Bar */}
      <div className="max-w-5xl mx-auto flex justify-between items-center mb-6 md:mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-[#FFD768] p-2 md:p-3 rounded-2xl shadow-sm rotate-3">
            <Coffee className="w-5 h-5 md:w-6 md:h-6 text-slate-900" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">MoneyClock</h1>
            <p className="hidden md:block text-xs text-slate-500 font-bold uppercase tracking-widest">Wage Companion</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          {deferredPrompt && (
            <button
              onClick={handleInstallClick}
              className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-2xl shadow-md hover:bg-indigo-700 active:scale-95 transition-all text-sm font-bold"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Install App</span>
            </button>
          )}

          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-3 bg-white border-2 border-slate-100 rounded-2xl hover:border-[#FFD768] transition-colors shadow-sm text-slate-600"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        
        {/* Left Column: Ticker & Motivation (4 cols) */}
        <div className="md:col-span-5 space-y-6 flex flex-col">
          <WageTicker settings={settings} onEarningsUpdate={setCurrentEarnings} />
          
          {/* AI Motivation Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex-1 min-h-[200px] flex flex-col justify-between">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div>
              <div className="flex items-center gap-2 mb-4 opacity-80">
                <Sparkles className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Morning Briefing</span>
              </div>
              <p className="text-xl font-medium leading-relaxed italic">
                "{aiMessage || "Work hard, dream big, and watch the numbers grow!"}"
              </p>
            </div>

            <button
              onClick={handleMotivation}
              disabled={loadingAi}
              className="mt-6 w-full py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-sm font-bold transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loadingAi ? (
                <span className="animate-pulse">Consulting the oracle...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Boost Morale
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Task Board (8 cols) */}
        <div className="md:col-span-7 h-[600px] md:h-auto">
          <TaskBoard tasks={tasks} setTasks={setTasks} />
        </div>

      </div>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onSave={setSettings}
      />
    </div>
  );
}