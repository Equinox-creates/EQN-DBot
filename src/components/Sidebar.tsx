import React from 'react';
import { Bot, LogOut, Terminal, Layers, RefreshCw, Cpu, Link2, ShieldAlert, Sliders } from 'lucide-react';
import { DiscordUser } from '../types';

interface SidebarProps {
  user: DiscordUser | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ user, activeTab, setActiveTab, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'overview', name: 'Dashboard Stats', icon: Cpu },
    { id: 'credentials', name: 'Invite & Connect', icon: Terminal },
    { id: 'commands', name: 'Custom Commands', icon: Layers },
    { id: 'modules', name: 'Bot Modules', icon: Sliders },
    { id: 'hosting', name: '24/7 Hosting Guide', icon: Link2 },
  ];

  return (
    <aside className="hidden md:flex w-80 bg-zinc-950 border-r border-zinc-800 flex-col justify-between h-screen sticky top-0" id="sidebar-container">
      <div className="p-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-8" id="brand-header">
          <div className="bg-white p-2.5 rounded-xl shadow-lg shadow-white/5 border border-white/20">
            <Bot className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white font-sans uppercase">Equinox Studios Console</h1>
            <p className="text-xs text-zinc-500 font-mono">v1.2.0 • Stable</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="space-y-1.5" id="sidebar-nav">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4.5 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-white text-black shadow-lg shadow-white/5 border-l-4 border-zinc-400'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50 hover:translate-x-1'
                }`}
              >
                <IconComponent className={`h-4.5 w-4.5 ${isActive ? 'text-black' : 'text-zinc-400 group-hover:text-white'}`} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Footer Profile Card */}
      {user && (
        <div className="p-5 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-md" id="sidebar-footer">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <img
                src={user.avatar || "https://cdn.discordapp.com/embed/avatars/0.png"}
                alt={user.username}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-xl border border-zinc-800 object-cover"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-950 rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate leading-snug">{user.globalName}</p>
              <p className="text-xs text-zinc-500 truncate font-mono">@{user.username}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            id="btn-logout"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-400 hover:text-white hover:bg-red-950/20 hover:border-red-500/20 border border-zinc-800 transition-all duration-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      )}
    </aside>
  );
}
