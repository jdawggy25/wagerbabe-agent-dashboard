import { TrendingDown, TrendingUp, Wallet, Users } from 'lucide-react';

interface SparklineProps {
  data: number[];
  color: string;
}

function Sparkline({ data, color }: SparklineProps) {
  const height = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = height - ((value - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg className="w-full" style={{ height: '18px' }} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`spark-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${points} 100,${height}`}
        fill={`url(#spark-${color})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniGraph({ data, color, gradientId }: { data: number[]; color: string; gradientId: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  return (
    <svg className="w-full" style={{ height: '32px' }} viewBox="0 0 100 60" preserveAspectRatio="none">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,60 ${data.map((value, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 60 - ((value - min) / range) * 60;
          return `${x},${y}`;
        }).join(' ')} 100,60`}
        fill={`url(#${gradientId})`}
      />
      <polyline
        points={data.map((value, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 60 - ((value - min) / range) * 60;
          return `${x},${y}`;
        }).join(' ')}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroStats() {
  const weekValue = -14851;
  const isPositive = weekValue >= 0;
  const netBalance = -12703;
  const netIsPositive = netBalance >= 0;

  const weekData = [2000, -1500, 3200, -800, -2100, -4500, -3200, -5800, -8200, -14851];
  const netData = [1800, -1200, 2800, -600, -1800, -3800, -2700, -4900, -7000, -12703];
  const todayData = [0, 1200, 800, 2400, 3100, 4500, 5200, 6800, 7400, 8207];
  const activeData = [340, 342, 345, 348, 350, 352, 354, 355, 357, 358];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px', marginBottom: '10px' }}>
      {/* Week */}
      <div className="card" style={{ padding: '8px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1px' }}>
          <span style={{ fontSize: '8px', fontWeight: 500, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>This Week</span>
          {isPositive ? <TrendingUp size={9} className="text-emerald-400" /> : <TrendingDown size={9} className="text-red-400" />}
        </div>
        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '2px', color: isPositive ? '#34d399' : '#f87171' }}>
          {isPositive ? '+' : '-'}${Math.abs(weekValue).toLocaleString()}
        </div>
        <MiniGraph data={weekData} color={isPositive ? '#34d399' : '#f87171'} gradientId="spark-week" />
      </div>

      {/* Net Profit */}
      <div className="card" style={{ padding: '8px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1px' }}>
          <span style={{ fontSize: '8px', fontWeight: 500, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Net Profit</span>
          {netIsPositive ? <TrendingUp size={9} className="text-emerald-400" /> : <TrendingDown size={9} className="text-red-400" />}
        </div>
        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '2px', color: netIsPositive ? '#34d399' : '#f87171' }}>
          {netIsPositive ? '+' : '-'}${Math.abs(netBalance).toLocaleString()}
        </div>
        <MiniGraph data={netData} color={netIsPositive ? '#34d399' : '#f87171'} gradientId="spark-net" />
        <p style={{ fontSize: '7px', color: '#52525b', marginTop: '1px' }}>After fees</p>
      </div>

      {/* Today */}
      <div className="card" style={{ padding: '8px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1px' }}>
          <span style={{ fontSize: '8px', fontWeight: 500, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Today</span>
          <TrendingUp size={9} className="text-emerald-400" />
        </div>
        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '2px', color: '#34d399' }}>+$8,207</div>
        <MiniGraph data={todayData} color="#34d399" gradientId="spark-today" />
      </div>

      {/* Balance + Active */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div className="card" style={{ padding: '8px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div>
              <div style={{ fontSize: '7px', fontWeight: 500, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1px' }}>Balance</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'white' }}>$0</div>
            </div>
            <Wallet size={10} className="text-zinc-600" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', paddingTop: '4px', borderTop: '1px solid #27272a' }}>
            <span style={{ color: '#71717a' }}>PPH Owed</span>
            <span style={{ color: '#a78bfa', fontWeight: 500 }}>$2,148</span>
          </div>
        </div>
        <div className="card" style={{ padding: '8px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
            <div>
              <div style={{ fontSize: '7px', fontWeight: 500, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1px' }}>Active</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'white' }}>358</div>
            </div>
            <Users size={10} className="text-zinc-600" />
          </div>
          <Sparkline data={activeData} color="#a78bfa" />
        </div>
      </div>
    </div>
  );
}
