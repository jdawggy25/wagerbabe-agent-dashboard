import {
  LayoutDashboard,
  Users,
  TrendingUp,
  CalendarClock,
  Wallet,
  BarChart3,
  Settings,
  HelpCircle,
  Gamepad2,
  FileText,
  Globe,
  CreditCard,
  PenLine,
  Trophy,
  MessageSquare,
  Clock,
  Building2,
  X
} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

function NavItem({ icon, label, active }: NavItemProps) {
  return (
    <button style={{ padding: '8px 16px' }} className={`w-full flex items-center gap-4 rounded-lg transition-colors text-sm
      ${active ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white hover:bg-zinc-800/50'}`}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function NavSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '12px', marginTop: '16px' }} className="first:mt-0">
      <p className="text-[11px] text-zinc-500 uppercase tracking-wider px-4 mb-1 font-semibold">{title}</p>
      <div className="space-y-0">{children}</div>
    </div>
  );
}

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  return (
    <aside className="w-64 h-screen flex flex-col bg-zinc-950 border-r border-zinc-900">
      {/* Mobile close button */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-zinc-900">
        <span className="font-semibold text-white">Menu</span>
        <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white">
          <X size={24} />
        </button>
      </div>

      {/* Nav */}
      <nav style={{ paddingTop: '1rem', display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }} className="p-4 overflow-y-auto">
        <div style={{ flex: 1 }}>
          <div className="space-y-1 mb-6">
            <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
            <NavItem icon={<BarChart3 size={20} />} label="Weekly Figures" />
            <NavItem icon={<TrendingUp size={20} />} label="Analytics" />
          </div>

          <NavSection title="Operations">
            <NavItem icon={<CalendarClock size={20} />} label="Pending" />
            <NavItem icon={<Clock size={20} />} label="Bet Ticker" />
            <NavItem icon={<Wallet size={20} />} label="Collections" />
            <NavItem icon={<CreditCard size={20} />} label="Cashier" />
          </NavSection>

          <NavSection title="Customers">
            <NavItem icon={<Users size={20} />} label="Customer Admin" />
            <NavItem icon={<Globe size={20} />} label="IP Tracker" />
            <NavItem icon={<MessageSquare size={20} />} label="Messaging" />
          </NavSection>

          <NavSection title="Sportsbook">
            <NavItem icon={<FileText size={20} />} label="Lines" />
            <NavItem icon={<PenLine size={20} />} label="Ticketwriter" />
            <NavItem icon={<Trophy size={20} />} label="Scores" />
            <NavItem icon={<Gamepad2 size={20} />} label="Game Admin" />
          </NavSection>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <NavSection title="Admin">
            <NavItem icon={<Building2 size={20} />} label="Agent Admin" />
            <NavItem icon={<Settings size={20} />} label="Settings" />
            <NavItem icon={<HelpCircle size={20} />} label="Help" />
          </NavSection>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-zinc-900">
        <p className="text-[10px] text-zinc-700 text-center">v43.0.27</p>
      </div>
    </aside>
  );
}
