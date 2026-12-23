import React, { useState, useEffect } from 'react';
import { Bot, ShieldCheck, HelpCircle, ArrowRight, CheckCircle2, ChevronDown, RefreshCw, Sparkles, ExternalLink, ShieldAlert, Key } from 'lucide-react';
import { BotConfig, DiscordUser } from '../types';

interface CredentialsProps {
  config: BotConfig | null;
  onSave: (config: BotConfig) => Promise<void>;
  isSaving: boolean;
  user?: DiscordUser | null;
}

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  hasBot: boolean;
}

interface BotInfo {
  clientId: string;
  botName: string;
  botAvatar: string;
  isOnline: boolean;
  guildsConnected: number;
}

export default function CredentialsPanel({ config, onSave, isSaving, user }: CredentialsProps) {
  const [botInfo, setBotInfo] = useState<BotInfo | null>(null);
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [selectedGuild, setSelectedGuild] = useState<Guild | null>(null);
  const [loadingBot, setLoadingBot] = useState(false);
  const [loadingGuilds, setLoadingGuilds] = useState(false);
  const [errorWord, setErrorWord] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [botPrefix, setBotPrefix] = useState('!');

  const fetchBotInfo = async () => {
    setLoadingBot(true);
    try {
      const res = await fetch('/api/bot/info');
      if (res.ok) {
        const data = await res.json();
        setBotInfo(data);
      }
    } catch (err) {
      console.error("Error fetching bot info:", err);
    } finally {
      setLoadingBot(false);
    }
  };

  const fetchUserGuilds = async () => {
    if (!user || !user.accessToken) return;
    setLoadingGuilds(true);
    setErrorWord('');
    try {
      const res = await fetch('/api/user/guilds', {
        headers: {
          'Authorization': `Bearer ${user.accessToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setGuilds(data.guilds || []);
        // Automatically pre-select first guild or keep active if exists
        if (data.guilds?.length > 0) {
          setSelectedGuild(data.guilds[0]);
        }
      } else {
        const errData = await res.json();
        setErrorWord(errData.error || 'Failed to authenticate and fetch Discord servers.');
      }
    } catch (err) {
      setErrorWord('Failed to load user guilds. Please try reconnecting Discord.');
    } finally {
      setLoadingGuilds(false);
    }
  };

  useEffect(() => {
    fetchBotInfo();
    fetchUserGuilds();
  }, [user]);

  useEffect(() => {
    if (config) {
      setBotPrefix(config.prefix || '!');
    }
  }, [config]);

  const handleSavePrefix = async () => {
    if (!config) return;
    const updated: BotConfig = {
      ...config,
      prefix: botPrefix,
    };
    await onSave(updated);
  };

  // Generate invite links
  const baseInviteUrl = botInfo?.clientId
    ? `https://discord.com/oauth2/authorize?client_id=${botInfo.clientId}&permissions=8&scope=bot%20applications.commands`
    : '';

  const getGuildInviteUrl = (guildId: string) => {
    if (!botInfo?.clientId) return '';
    return `https://discord.com/oauth2/authorize?client_id=${botInfo.clientId}&permissions=8&scope=bot%20applications.commands&guild_id=${guildId}&disable_guild_select=true`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="invitation-system-root">
      {/* Primary Server Connector Panel */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6.5 sm:p-8 shadow-2xl relative overflow-hidden" id="guild-selector-card">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-2.5 text-zinc-500 text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
            <span>Interactive Installation Engine</span>
          </div>
          
          <h2 className="text-2xl font-extrabold text-white tracking-tight leading-tight mb-2">Connect Equinox Studios to Discord Servers</h2>
          <p className="text-sm text-zinc-400 leading-normal max-w-2xl mb-8">
            Select an authorized Discord server you manage below to check if the bot is present, or invite it instantly with pre-configured parameters.
          </p>

          {!user?.accessToken ? (
            <div className="p-5.5 bg-red-950/20 border border-red-900/30 rounded-2xl flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <ShieldAlert className="w-8 h-8 text-red-500 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wide">Incomplete Authentication Scopes</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Your current session is missing server list access scopes. Please sign out and sign in with Discord again to authenticate.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-7">
              {/* Guild Dropdown block */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest font-mono">Select target Discord Server</label>
                
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between px-5 py-4 bg-zinc-900 hover:bg-zinc-850/80 border border-zinc-800 rounded-2xl text-left transition duration-300 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-zinc-700"
                    id="guild-dropdown-trigger"
                  >
                    {selectedGuild ? (
                      <div className="flex items-center gap-3">
                        {selectedGuild.icon ? (
                          <img
                            src={selectedGuild.icon}
                            alt=""
                            className="w-8 h-8 rounded-xl object-cover border border-zinc-800 shadow"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-350 border border-zinc-700">
                            {selectedGuild.name.split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <span className="block text-sm font-bold text-white">{selectedGuild.name}</span>
                          <span className="block text-[10px] font-mono text-zinc-500 uppercase mt-0.5 font-semibold">
                            {selectedGuild.hasBot ? '● Active in Server' : '○ Not connected'}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-zinc-500">
                        {loadingGuilds ? 'Fetching Discord servers...' : 'No manageable servers found'}
                      </span>
                    )}
                    <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown entries */}
                  {isDropdownOpen && (
                    <div className="absolute left-0 right-0 mt-2 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl max-h-60 overflow-y-auto z-50 py-1" id="guild-dropdown-menu">
                      {guilds.length === 0 ? (
                        <div className="p-4 text-xs text-zinc-500 text-center font-mono">
                          {loadingGuilds ? 'Loading...' : 'No server with manage rights found.'}
                        </div>
                      ) : (
                        guilds.map((guild) => (
                          <button
                            key={guild.id}
                            type="button"
                            onClick={() => {
                              setSelectedGuild(guild);
                              setIsDropdownOpen(false);
                            }}
                            className="w-full flex items-center justify-between px-4.5 py-3 hover:bg-zinc-850 transition text-left"
                          >
                            <div className="flex items-center gap-3">
                              {guild.icon ? (
                                <img
                                  src={guild.icon}
                                  alt=""
                                  className="w-7 h-7 rounded-lg object-cover border border-zinc-800"
                                />
                              ) : (
                                <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center font-bold text-[10px] text-zinc-400 border border-zinc-750">
                                  {guild.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                              )}
                              <span className="text-xs font-semibold text-white truncate max-w-[200px] sm:max-w-xs">{guild.name}</span>
                            </div>

                            <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${
                              guild.hasBot 
                                ? 'bg-green-950/40 text-green-400 border border-green-500/15' 
                                : 'bg-zinc-950 text-zinc-500 border border-zinc-850'
                            }`}>
                              {guild.hasBot ? 'ACTIVE' : 'OFFLINE'}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Connected states cards */}
              {selectedGuild && (
                <div className="animate-fadeIn" id="guild-connector-state">
                  {selectedGuild.hasBot ? (
                    /* Active Connection Badge Card */
                    <div className="bg-green-950/15 border border-green-800/15 rounded-2xl p-5.5 sm:p-6 space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center text-green-400 shrink-0 shadow-inner">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-base font-bold text-green-300">Equinox Studios Server Active</h4>
                          <p className="text-xs text-zinc-400 leading-normal">
                            Equinox Studios bot is fully integrated and online in <strong className="text-white">{selectedGuild.name}</strong>. It is actively checking user phrases and custom commands in real-time.
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-green-500/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
                        <div className="flex items-center gap-1.5 text-zinc-400">
                          <span>Listening Prefix:</span>
                          <span className="text-white bg-zinc-900 px-2 py-0.5 rounded text-xs font-bold border border-zinc-800">{botPrefix}</span>
                        </div>
                        <span className="text-[10px] text-green-400 uppercase font-semibold">● Receiving live statistics</span>
                      </div>
                    </div>
                  ) : (
                    /* Offline Invitation Card */
                    <div className="bg-zinc-900/60 border border-zinc-850 rounded-2xl p-6.5 space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 shrink-0">
                          <Bot className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-base font-bold text-white">Bot Invitation Pending</h4>
                          <p className="text-xs text-zinc-400 leading-normal">
                            Equinox Studios is not connected in this guild yet. Click the buttons below to authorize bot access scopes, roles, and configure the bot command listeners.
                          </p>
                        </div>
                      </div>

                      {botInfo?.clientId ? (
                        <div className="pt-2">
                          <a
                            href={getGuildInviteUrl(selectedGuild.id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-bold text-sm rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-white/5 active:scale-[0.98] transition"
                            id="guild-invite-btn"
                          >
                            <span>Add Equinox Studios to {selectedGuild.name}</span>
                            <ExternalLink className="w-4 h-4 shrink-0" />
                          </a>
                          <p className="text-[10px] text-zinc-500 font-mono mt-3 leading-normal text-center">
                            * Pre-configured invite parameters locks roles, permissions, and directs automatically to the selected server.
                          </p>
                        </div>
                      ) : (
                        <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl text-center">
                          <p className="text-xs text-zinc-500 font-mono">No active Bot Client ID detected on backend.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* General details / reload footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-zinc-900 gap-4">
                <button
                  type="button"
                  onClick={fetchUserGuilds}
                  disabled={loadingGuilds}
                  className="flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-850 text-xs font-semibold text-zinc-300 rounded-lg border border-zinc-800 transition disabled:opacity-50 select-none cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingGuilds ? 'animate-spin' : ''}`} />
                  <span>Sync Discord Servers</span>
                </button>
                <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-mono">
                  <span>Authorized Account:</span>
                  <span className="text-zinc-300 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 font-semibold">@{user?.username}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global prefix editor panel */}
        {user?.accessToken && (
          <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6.5 shadow-xl" id="prefix-setting-card">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-1.5">Prefix Configurator</h3>
            <p className="text-xs text-zinc-500 mb-4 font-mono">Configure the word modifier prefix which directs Equinox Studios commands inside messages.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={botPrefix}
                maxLength={5}
                onChange={(e) => setBotPrefix(e.target.value)}
                className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-mono font-bold text-white placeholder-zinc-500 text-center sm:w-28 focus:outline-none focus:ring-2 focus:ring-zinc-650"
              />
              <button
                onClick={handleSavePrefix}
                disabled={isSaving}
                className="flex-grow px-5 py-3 bg-zinc-900 hover:bg-zinc-850 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-zinc-800 transition focus:outline-none"
              >
                {isSaving ? 'Saving Prefix...' : 'Apply Prefix Updates'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Side Status Drawer and General Invitation Panel */}
      <div className="lg:col-span-4 space-y-6">
        {/* Dynamic Bot Status Widget */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden" id="guild-bot-status-panel">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 bg-zinc-900 border border-zinc-850 rounded-2xl flex items-center justify-center shadow-inner relative">
                {botInfo?.botAvatar ? (
                  <img
                    src={botInfo.botAvatar}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full rounded-2xl object-cover"
                  />
                ) : (
                  <Bot className="w-6.5 h-6.5 text-zinc-400" />
                )}
                {botInfo?.isOnline && (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-450 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border border-zinc-950"></span>
                  </span>
                )}
              </div>
              <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${
                botInfo?.isOnline 
                  ? 'bg-green-950/20 text-green-400 border border-green-500/15' 
                  : 'bg-zinc-900 text-zinc-500 border border-zinc-800/15'
              }`}>
                {botInfo?.isOnline ? 'RUNNING' : 'OFFLINE'}
              </span>
            </div>

            <h3 className="text-lg font-extrabold text-white leading-snug tracking-tight mb-1">{botInfo?.botName || 'Equinox Studios Bot'}</h3>
            <p className="text-xs text-zinc-500 font-mono tracking-wider mb-5">
              {botInfo?.clientId ? `Client ID: ${botInfo.clientId.slice(0, 5)}...${botInfo.clientId.slice(-4)}` : 'Client state missing'}
            </p>

            <div className="space-y-4 border-t border-zinc-900 pt-5 mt-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500 font-semibold uppercase text-[10px]">Active Guilds:</span>
                <span className="text-zinc-200 font-bold">{botInfo?.guildsConnected || 0} Servers</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500 font-semibold uppercase text-[10px]">Engine Status:</span>
                <span className={`font-bold ${botInfo?.isOnline ? 'text-green-400' : 'text-zinc-400'}`}>
                  {botInfo?.isOnline ? 'Online 24/7' : 'Offline / Setup Needed'}
                </span>
              </div>
            </div>
          </div>

          {baseInviteUrl && (
            <div className="mt-8 pt-5 border-t border-zinc-900">
              <a
                href={baseInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-zinc-900 hover:bg-zinc-850 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-zinc-800 flex items-center justify-center gap-2 transition"
                id="general-invite-sidebar"
              >
                <span>General Invite Link</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            </div>
          )}
        </div>

        {/* Informational Guidelines Card */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-5 shadow flex items-start gap-3 relative overflow-hidden" id="docs-sidebar">
          <HelpCircle className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Managed Engine</h4>
            <p className="text-[11px] text-zinc-500 leading-normal">
              Equinox Studios is fully configured and managed centrally by this dashboard's cloud system. All command updates and prefix customizations are synced globally in real-time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
