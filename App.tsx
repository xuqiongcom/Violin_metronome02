
import React from 'react';
import MetronomeUI from './components/MetronomeUI';
import DroneUI from './components/DroneUI';
import { Music2 } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-8">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20 z-0">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-amber-500 rounded-full blur-[160px]" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-rose-500 rounded-full blur-[160px]" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-lg">
        <header className="flex flex-col items-center mb-8">
          <div className="bg-amber-400/10 p-4 rounded-full mb-4 ring-1 ring-amber-400/20">
            <Music2 className="text-amber-400" size={40} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-white tracking-tight">Virtuoso</h1>
          <p className="text-slate-400 text-sm mt-1">Professional Violinist's Toolset</p>
        </header>

        <MetronomeUI />
        
        <DroneUI />

        <footer className="mt-12 text-center">
          <p className="text-slate-600 text-sm flex items-center justify-center gap-2">
            Designed for precise practice & perfect intonation
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
