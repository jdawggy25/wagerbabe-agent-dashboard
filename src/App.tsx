import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { HeroStats } from './components/HeroStats';
import { RiskWidgets } from './components/RiskWidgets';
import { NavGrid } from './components/NavGrid';
import './index.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - hidden on mobile, shown on desktop */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <div className="flex-1 flex flex-col min-h-screen w-full">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />

        <main style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '16px', paddingRight: '16px' }} className="flex-1 overflow-y-auto">
          <HeroStats />
          <RiskWidgets />
          <NavGrid />
        </main>

        <footer className="px-4 md:px-6 py-3 border-t border-zinc-900 flex justify-between text-xs text-zinc-700">
          <span>v43.0.27</span>
          <span>Wagerbabe 2025</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
