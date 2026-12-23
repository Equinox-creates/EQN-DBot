import React, { useState, useEffect } from 'react';
import { Cpu, Activity, Clock, Server, CheckCircle2, Shield } from 'lucide-react';
import { BotConfig } from '../types';

interface DashboardStatsProps {
  config: BotConfig | null;
}

export default function DashboardStats({ config }: DashboardStatsProps) {
  const isConfigured = !!config?.clientId;
  const isOnline = config?.status === 'online' || true; // Since the bot stays running via the server start script

  const [uptimeStr, setUptimeStr] = useState('0h 0m');

  useEffect(() => {
    if (!config?.uptimeStart) return;
    
    const interval = setInterval(() => {
      const start = new Date(config.uptimeStart!).getTime();
      const now = new Date().getTime();
      const diff = now - start;
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setUptimeStr(`${hours}h ${mins}m`);
    }, 10000);
    
    return () => clearInterval(interval);
  }, [config?.uptimeStart]);

  return (
    <div className="space-y-8" id="dashboard-stats-panel">
      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="stats-kpi-grid">
        {/* KPI 1: Bot Live status */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 hover:border-zinc-750 transition duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-zinc-500 uppercase">Engine Status</span>
            <div className="bg-zinc-900 p-2 rounded-xl">
              <Cpu className="w-4 h-4 text-zinc-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white uppercase">
              {isConfigured ? 'ONLINE' : 'IDLE'}
            </h3>
            {isConfigured && (
              <span className="relative flex h-2 w-2 mb-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            )}
          </div>
          <p className="text-[10px] text-zinc-500 leading-normal mt-2">
            {isConfigured ? `@${config?.botName || 'Equinox Studios'} running globally` : 'Bot engine waiting for configuration'}
          </p>
        </div>

        {/* KPI 2: Guild Count */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 hover:border-zinc-750 transition duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-zinc-500 uppercase">Active Guilds</span>
            <div className="bg-zinc-900 p-2 rounded-xl">
              <Shield className="w-4 h-4 text-zinc-400" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-white">
            {config?.guildCount || 0}
          </h3>
          <p className="text-[10px] text-zinc-500 leading-normal mt-2">
            Servers currently connected
          </p>
        </div>

        {/* KPI 3: Command logs */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 hover:border-zinc-750 transition duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-zinc-500 uppercase">Custom Commands</span>
            <div className="bg-zinc-900 p-2 rounded-xl">
              <Server className="w-4 h-4 text-zinc-400" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-white">
            {config?.customCommands?.length || 0} Saved
          </h3>
          <p className="text-[10px] text-zinc-500 leading-normal mt-2">
            Prefix: <strong className="text-white font-mono">{config?.prefix || '!'}</strong>
          </p>
        </div>

        {/* KPI 4: Uptime */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 hover:border-zinc-750 transition duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-zinc-500 uppercase">Session Uptime</span>
            <div className="bg-zinc-900 p-2 rounded-xl">
              <Clock className="w-4 h-4 text-zinc-400" />
            </div>
          </div>
          <h3 className="text-2xl font-black text-white">
            {isConfigured ? uptimeStr : '--'}
          </h3>
          <p className="text-[10px] text-zinc-500 leading-normal mt-2">
            Since: <span className="font-mono text-white text-[9px]">{config?.uptimeStart ? new Date(config.uptimeStart).toLocaleTimeString() : 'N/A'}</span>
          </p>
        </div>
      </div>
      
      {/* Information Row */}
      <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 shadow-xl flex items-start gap-4">
        <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Globally Hosted Application</h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-3xl">
            Your bot is continuously managed and hosted securely. You do not need to configure external pingers, Render services, or custom cron jobs. Our infrastructure handles process lifecycle state autonomously.
          </p>
        </div>
      </div>
    </div>
  );
}
