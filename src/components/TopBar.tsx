import { Menu } from 'lucide-react';

interface TopBarProps {
  onMenuClick?: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header style={{ paddingLeft: '1.25rem', paddingRight: '1.5rem' }} className="h-14 bg-zinc-950 border-b border-zinc-900 md:px-6 md:pr-8 flex items-center justify-between">
      {/* Left side - Menu button on mobile, Search on desktop */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-zinc-500 hover:text-white transition-colors"
        >
          <Menu size={24} />
        </button>

        {/* Search - hidden on small mobile, visible on larger screens */}
        <div className="hidden sm:block w-48 md:w-72">
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-2 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-700 transition-colors"
          />
        </div>
      </div>

      {/* Right - User profile */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center font-semibold text-white text-xs">
          B
        </div>
        <div>
          <p className="text-sm font-medium text-white leading-none">BEARDOWN</p>
          <p className="text-[10px] text-zinc-500">Master Agent</p>
        </div>
      </div>
    </header>
  );
}
