import {
  Calendar,
  AlertTriangle,
  TrendingUp,
  Clock
} from 'lucide-react';

function SettlementCard() {
  const topAgents = [
    { name: 'SHARK21', weekly: 4250 },
    { name: 'ACEPICKS', weekly: 3180 },
    { name: 'BIGMIKE', weekly: -2840 },
  ];

  return (
    <div className="card" style={{ padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'rgba(139, 92, 246, 0.1)' }}>
          <Calendar size={14} className="text-violet-400" />
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Settlement</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: '#71717a' }}>
            <Clock size={10} className="text-violet-400" />
            <span>Tuesday</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {topAgents.map((agent, i) => (
          <div key={i} style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '6px', backgroundColor: '#18181b', border: '1px solid #27272a' }}>
            <span style={{ fontSize: '11px', color: '#d4d4d8' }}>{agent.name}</span>
            <span style={{ fontSize: '11px', fontWeight: 500, color: agent.weekly >= 0 ? '#34d399' : '#f87171' }}>
              {agent.weekly >= 0 ? '+' : '-'}${Math.abs(agent.weekly).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskCard() {
  return (
    <div className="card" style={{ padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'rgba(251, 191, 36, 0.1)' }}>
          <AlertTriangle size={14} className="text-amber-400" />
        </div>
        <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Risk Tracker</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '6px', backgroundColor: '#18181b', border: '1px solid #27272a', cursor: 'pointer' }}>
          <span style={{ fontSize: '11px', color: '#d4d4d8' }}>Loss Streaks</span>
          <span style={{ fontSize: '10px', color: '#52525b' }}>0</span>
        </div>
        <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '6px', backgroundColor: '#18181b', border: '1px solid #27272a', cursor: 'pointer' }}>
          <span style={{ fontSize: '11px', color: '#d4d4d8' }}>Players Up Big</span>
          <span style={{ fontSize: '10px', color: '#fbbf24' }}>2</span>
        </div>
        <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '6px', backgroundColor: '#18181b', border: '1px solid #27272a', cursor: 'pointer' }}>
          <span style={{ fontSize: '11px', color: '#d4d4d8' }}>Lines Beat</span>
          <span style={{ fontSize: '10px', color: '#52525b' }}>0</span>
        </div>
      </div>
    </div>
  );
}

function ExposureCard() {
  const games = [
    { teams: 'Chiefs @ Bills', exposure: '$12.4k', risk: 'high' },
    { teams: 'Lakers vs Celtics', exposure: '$8.2k', risk: 'low' },
    { teams: '49ers @ Cowboys', exposure: '$6.8k', risk: 'medium' },
  ];

  return (
    <div className="card" style={{ padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'rgba(34, 211, 238, 0.1)' }}>
          <TrendingUp size={14} className="text-cyan-400" />
        </div>
        <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Exposure</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {games.map((game, i) => (
          <div key={i} style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '6px', backgroundColor: '#18181b', border: '1px solid #27272a' }}>
            <span style={{ fontSize: '11px', color: '#d4d4d8' }}>{game.teams}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 500, color: 'white' }}>{game.exposure}</span>
              <div style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: game.risk === 'high' ? '#f87171' : game.risk === 'medium' ? '#fbbf24' : '#34d399'
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RiskWidgets() {
  return (
    <div style={{ marginBottom: '10px' }}>
      <h2 style={{ fontSize: '10px', fontWeight: 500, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Risk Management</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
        <ExposureCard />
        <RiskCard />
      </div>
    </div>
  );
}
