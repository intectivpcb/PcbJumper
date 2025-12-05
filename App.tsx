import React from 'react';
import GameCanvas from './components/GameCanvas';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-black overflow-hidden relative">
       {/* Background Image Container */}
       <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://www.intectiv.si/wp-content/uploads/2023/11/3d-model-zacasna-slika-tiskano-vezje.jpg')`, 
        }}
      >
        {/* Fallback pattern if image fails to load or for visual texture */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900"></div>
      </div>

      <div className="z-10 w-full max-w-5xl h-full max-h-[800px] relative flex flex-col">
        <header className="p-4 flex justify-between items-center bg-slate-900/50 backdrop-blur-sm border-b border-slate-700">
          <div className="flex items-center gap-3">
             {/* Logo */}
            <img 
              src="https://www.intectiv.si/wp-content/uploads/2024/04/favicon.png" 
              alt="Intectiv Logo" 
              className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
            />
            <div>
              <h1 className="text-2xl font-bold font-tech tracking-wider text-white">INTECTIV</h1>
              <p className="text-xs text-blue-300 tracking-[0.3em] uppercase">masters of microns</p>
            </div>
          </div>
        </header>

        <main className="flex-grow relative overflow-hidden flex items-center justify-center p-4">
          <GameCanvas />
        </main>
        
        <footer className="p-2 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} Intectiv Game Challenge
        </footer>
      </div>

      {/* AI Chatbot Overlay */}
      <ChatInterface />
    </div>
  );
};

export default App;