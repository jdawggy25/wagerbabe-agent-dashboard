import {
  BarChart3,
  CalendarClock,
  Mail,
  Gamepad2,
  Users,
  Banknote,
  UserPlus,
  Monitor,
  TrendingUp,
  LineChart,
  Globe,
  History,
  Clock,
  Trash2,
  FileText,
  Timer,
  PenLine,
  Trophy,
  Building2,
  DollarSign,
  Settings,
  FileCheck,
  Wrench,
  HelpCircle,
  BookOpen
} from 'lucide-react';

interface NavCardProps {
  icon: React.ReactNode;
  title: string;
}

function NavCard({ icon, title }: NavCardProps) {
  return (
    <button className="card p-3 md:p-5 flex flex-col items-center justify-center gap-2 md:gap-3 hover:border-zinc-600 transition-all group cursor-pointer min-h-[80px] md:min-h-[100px]">
      <div className="text-zinc-500 group-hover:text-white transition-colors">
        {icon}
      </div>
      <span className="text-xs md:text-sm text-zinc-500 group-hover:text-zinc-300 transition-colors text-center leading-tight">
        {title}
      </span>
    </button>
  );
}

export function NavGrid() {
  const navItems = [
    { icon: <BarChart3 size={24} />, title: 'Weekly Figures' },
    { icon: <CalendarClock size={24} />, title: 'Pending' },
    { icon: <Mail size={24} />, title: 'Messaging' },
    { icon: <Gamepad2 size={24} />, title: 'Game Admin' },
    { icon: <Users size={24} />, title: 'Customer Admin' },
    { icon: <Banknote size={24} />, title: 'Cashier' },
    { icon: <UserPlus size={24} />, title: 'Add Customer' },
    { icon: <Monitor size={24} />, title: '3rd Party Limits' },
    { icon: <TrendingUp size={24} />, title: 'Agent Performance' },
    { icon: <LineChart size={24} />, title: 'Analysis' },
    { icon: <Globe size={24} />, title: 'IP Tracker' },
    { icon: <History size={24} />, title: 'Transactions' },
    { icon: <Clock size={24} />, title: 'Collections' },
    { icon: <Trash2 size={24} />, title: 'Deleted Wagers' },
    { icon: <FileText size={24} />, title: 'Sportsbook Lines' },
    { icon: <Timer size={24} />, title: 'Bet Ticker' },
    { icon: <PenLine size={24} />, title: 'Ticketwriter' },
    { icon: <Trophy size={24} />, title: 'Scores' },
    { icon: <Building2 size={24} />, title: 'Agent Admin' },
    { icon: <DollarSign size={24} />, title: 'Billing' },
    { icon: <Settings size={24} />, title: 'Settings' },
    { icon: <FileCheck size={24} />, title: 'Rules' },
    { icon: <Wrench size={24} />, title: 'Feedback' },
    { icon: <HelpCircle size={24} />, title: 'F.A.Q.' },
    { icon: <BookOpen size={24} />, title: 'User Manual' },
  ];

  return (
    <div>
      <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wide mb-4">Quick Actions</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
        {navItems.map((item, index) => (
          <NavCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
