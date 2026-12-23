import React, { useState } from 'react';
import { 
  Shield, 
  UserPlus, 
  Coins, 
  Music, 
  Sparkles, 
  ChevronRight, 
  Info, 
  Save, 
  CheckCircle, 
  Square, 
  CheckSquare, 
  Menu, 
  Smartphone, 
  Monitor, 
  Sliders, 
  ArrowLeft,
  Zap,
  FileText,
  Ticket,
  Lightbulb,
  FileCheck,
  Fingerprint,
  Plus,
  Trash2,
  HelpCircle,
  Code,
  Copy,
  Users,
  MessageSquare,
  Eye,
  Settings,
  ShieldCheck
} from 'lucide-react';
import { BotConfig } from '../types';
import { WelcomerCustomizer } from './WelcomerCustomizer';

interface ModulesPanelProps {
  config: BotConfig | null;
  onSave: (updatedConfig: BotConfig) => Promise<void>;
  isSaving: boolean;
}

type ModuleKey = 'moderation' | 'welcomer' | 'economy' | 'music' | 'aiChat' | 'reactionRoles' | 'autoLogging' | 'tickets' | 'suggestions' | 'applicationSystem' | 'serverVerification';

interface ModuleMetadata {
  key: ModuleKey;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  accentColor: string;
  bgGlow: string;
}

const MODULES_META: ModuleMetadata[] = [
  {
    key: 'moderation',
    name: 'Moderation Sentinel',
    description: 'Protect your guilds with anti-link filters, profanity detection, dynamic action triggers, and moderation alert log channels.',
    icon: Shield,
    accentColor: 'text-red-400 border-red-500/20 bg-red-500/5',
    bgGlow: 'from-red-500/10 to-transparent'
  },
  {
    key: 'welcomer',
    name: 'Dynamic Welcomer',
    description: 'Greet new server members with custom welcome cards, background presets, hex embed coloring, and automated direct messages.',
    icon: UserPlus,
    accentColor: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    bgGlow: 'from-blue-500/10 to-transparent'
  },
  {
    key: 'economy',
    name: 'Guild Economy Eng',
    description: 'Enable mini-game elements, customize daily allowances, starting balances, coin-cooldown timers, and custom casino win rates.',
    icon: Coins,
    accentColor: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
    bgGlow: 'from-amber-500/10 to-transparent'
  },
  {
    key: 'music',
    name: 'Music Station Pro',
    description: 'Stream audio requests into voice channels with DJ Role priority exclusions, autoplay features, and default acoustic levels.',
    icon: Music,
    accentColor: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
    bgGlow: 'from-purple-500/10 to-transparent'
  },
  {
    key: 'aiChat',
    name: 'Gemini AI Companion',
    description: 'Respond dynamically using the server-side integrated Google Gemini model on designated chat channels with temperature controls and keyword rules.',
    icon: Sparkles,
    accentColor: 'text-teal-400 border-teal-500/20 bg-teal-500/5',
    bgGlow: 'from-teal-500/10 to-transparent'
  },
  {
    key: 'reactionRoles',
    name: 'Reaction Role Assigner',
    description: 'Permit users to self-assign server privileges or cosmetic roles by simply tapping custom message reactions.',
    icon: Zap,
    accentColor: 'text-pink-400 border-pink-500/20 bg-pink-500/5',
    bgGlow: 'from-pink-500/10 to-transparent'
  },
  {
    key: 'autoLogging',
    name: 'Action Auditor Logs',
    description: 'Inspect precise server-side audit events, deleted logs, voice channel changes, and moderator commands in audit feeds.',
    icon: FileText,
    accentColor: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5',
    bgGlow: 'from-indigo-500/10 to-transparent'
  },
  {
    key: 'tickets',
    name: 'Advanced Ticket Deck',
    description: 'Provide pristine individual guild member private support channels, complete with chat transcripts, dedicated departments, and automated staff alerts.',
    icon: Ticket,
    accentColor: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    bgGlow: 'from-emerald-500/10 to-transparent'
  },
  {
    key: 'suggestions',
    name: 'Feedback & Suggestions',
    description: 'Harness group insight with full community voting boxes, customizable emoji reactions, thread creation, and dedicated moderator feedback feeds.',
    icon: Lightbulb,
    accentColor: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5',
    bgGlow: 'from-yellow-500/10 to-transparent'
  },
  {
    key: 'applicationSystem',
    name: 'Guild Recruit & App Form',
    description: 'Deploy fully customizable application forms with questionnaire fields, staff approval controls, and automated applicant direct messages.',
    icon: FileCheck,
    accentColor: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
    bgGlow: 'from-cyan-500/10 to-transparent'
  },
  {
    key: 'serverVerification',
    name: 'Gatekeeper Verification',
    description: 'Secure your community from coordinate raids and automated spam scrapers with customizable button agreements or integrated captcha challenges.',
    icon: Fingerprint,
    accentColor: 'text-orange-400 border-orange-500/20 bg-orange-500/5',
    bgGlow: 'from-orange-500/10 to-transparent'
  }
];

export default function ModulesPanel({ config, onSave, isSaving }: ModulesPanelProps) {
  const defaultModules = {
    moderation: { 
      enabled: false, 
      antiLink: false, 
      swearFilter: false, 
      warnLimit: 3,
      warnAction: 'none' as const,
      logChannelName: 'mod-logs',
      ignoredRoles: 'Moderator, Admin'
    },
    welcomer: { 
      enabled: false, 
      channelName: 'welcomes', 
      messageTemplate: 'Welcome {user} to our cozy space!', 
      sendDm: false,
      embedColor: '#3b82f6',
      welcomeCardEnabled: false,
      welcomeCardBackground: 'cosmic',
      
      joinEvent: {
        enabled: true,
        channelName: 'welcomes',
        sendChannel: true,
        sendDm: false,
        messages: [
          {
            id: 'j1',
            type: 'text',
            text: 'Hey {user.mention}! Welcome to **{server.name}**! You are our member #{server.member_count}. 👋'
          }
        ]
      },
      leaveEvent: {
        enabled: true,
        channelName: 'goodbyes',
        sendChannel: true,
        sendDm: false,
        messages: [
          {
            id: 'l1',
            type: 'text',
            text: 'Oh no! **{user.username}** has left the guild. We hope they return soon! 😢'
          }
        ]
      },
      boostEvent: {
        enabled: true,
        channelName: 'boosts-feed',
        sendChannel: true,
        sendDm: true,
        messages: [
          {
            id: 'b1',
            type: 'embed',
            embed: {
              title: '🚀 Server Power-Up Boost!',
              description: 'Huge thanks to {user.mention} for boosting **{server.name}**! We are now at Level {server.boost_level}! Thank you so much for your support! ❤️',
              color: '#f47fff',
              thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120'
            }
          }
        ]
      },
      unboostEvent: {
        enabled: true,
        channelName: 'boosts-feed',
        sendChannel: true,
        sendDm: false,
        messages: [
          {
            id: 'u1',
            type: 'text',
            text: 'Oh snap! We lost a booster. {user.username} is no longer boosting. Current Boost level: {server.boost_level}.'
          }
        ]
      },
      retention: {
        cleanupOnLeave: true,
        gracePeriodDays: 7
      },
      welcomeButton: {
        enabled: true,
        label: 'Say Hello 👋',
        style: 'success',
        prefilledResponse: 'Welcome to the server! Glad to have you here.'
      },
      autoRoles: {
        joinRoles: 'Member, Verified Member',
        gateType: 'screening',
        gateDelayMinutes: 5,
        enforcement: true,
        recoverySweep: true,
        boostRoles: 'Premium Booster, Nitro Lounge'
      }
    },
    economy: { 
      enabled: false, 
      currencyName: 'Coins', 
      dailyAmount: 100, 
      allowTransfer: true,
      startingBalance: 250,
      cooldownMinutes: 1440,
      gambleWinRate: 48
    },
    music: { 
      enabled: false, 
      defaultVolume: 70, 
      djOnlyMode: false, 
      maxQueueSize: 20,
      autoPlay: false,
      djRoleName: 'DJ',
      karaokeMode: false
    },
    aiChat: { 
      enabled: false, 
      systemPrompt: 'You are a friendly and helpful guide named EQNS Sentinel.', 
      allowedChannels: 'ai-chat', 
      modelAlias: 'gemini-2.5-flash',
      temperature: 0.7,
      responseMaxTokens: 400,
      triggerKeyword: 'eqns',
      userQuotaLimit: 50
    },
    reactionRoles: {
      enabled: false,
      channelName: 'self-roles',
      messageId: '123456789012345678',
      rolesMap: '🚀:Premium Member, 👍:Verified'
    },
    autoLogging: {
      enabled: false,
      logChannelName: 'audit-logs',
      logMessageEdits: true,
      logMessageDeletions: true,
      logMemberJoins: true,
      logVoiceState: false
    },
    tickets: {
      enabled: false,
      categoryName: 'Support Tickets',
      supportRoleName: 'Administrator, Support Staff',
      welcomeMessageTemplate: 'Thank you for reaching out {user}. Our staff members will assist you shortly! Under what category does your issue fall?',
      logChannelName: 'ticket-transcripts',
      transcriptsEnabled: true,
      buttonLabel: '📩 Open support Ticket'
    },
    suggestions: {
      enabled: false,
      channelName: 'suggestions',
      voteEmojis: '👍,👎',
      anonymousAllowed: false,
      autoCreateThreads: true,
      resultsChannelName: 'suggestion-logs'
    },
    applicationSystem: {
      enabled: false,
      applyChannelName: 'apply-here',
      reviewChannelName: 'staff-apps',
      customQuestions: 'Why do you want to join our team?,How much active server hours can you chip in?,Write a brief background experience.',
      acceptedRoleName: 'Staff Intern',
      requireVerification: true
    },
    serverVerification: {
      enabled: false,
      verificationType: 'button' as const,
      channelName: 'verify',
      roleToGive: 'Verified Guildie',
      welcomeMessage: 'Review our standard chat rules and verify below to proceed into the lobby channels.'
    }
  };

  const getInitialModules = () => {
    const dbModules = config?.modules || {};
    return {
      moderation: { ...defaultModules.moderation, ...dbModules.moderation },
      welcomer: { ...defaultModules.welcomer, ...dbModules.welcomer },
      economy: { ...defaultModules.economy, ...dbModules.economy },
      music: { ...defaultModules.music, ...dbModules.music },
      aiChat: { ...defaultModules.aiChat, ...dbModules.aiChat },
      reactionRoles: { ...defaultModules.reactionRoles, ...dbModules.reactionRoles },
      autoLogging: { ...defaultModules.autoLogging, ...dbModules.autoLogging },
      tickets: { ...defaultModules.tickets, ...dbModules.tickets },
      suggestions: { ...defaultModules.suggestions, ...dbModules.suggestions },
      applicationSystem: { ...defaultModules.applicationSystem, ...dbModules.applicationSystem },
      serverVerification: { ...defaultModules.serverVerification, ...dbModules.serverVerification }
    } as any;
  };

  const [localModules, setLocalModules] = useState<any>(getInitialModules);
  const [activeEditingModule, setActiveEditingModule] = useState<ModuleKey | null>(null);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [layoutMode, setLayoutMode] = useState<'bento' | 'focus'>('bento');

  // Advanced Welcomer premium states
  const [welcomerSection, setWelcomerSection] = useState<'overview' | 'messaging' | 'roles_gates' | 'developer'>('overview');
  const [welcomerSubTab, setWelcomerSubTab] = useState<'join' | 'leave' | 'boost' | 'unboost' | 'roles_button' | 'developer_hub'>('join');
  const [welcomerPreviewIndex, setWelcomerPreviewIndex] = useState<{ [key: string]: number }>({
    join: 0,
    leave: 0,
    boost: 0,
    unboost: 0
  });

  const updateLocalField = (module: ModuleKey, field: string, value: any) => {
    setLocalModules((prev: any) => {
      const targetModule = prev[module] || {};
      return {
        ...prev,
        [module]: {
          ...targetModule,
          [field]: value
        }
      };
    });
  };

  const handleSaveModules = async () => {
    if (!config) return;
    const updatedConfig: BotConfig = {
      ...config,
      modules: localModules
    };
    await onSave(updatedConfig);
    setSuccessMsg('All custom modules configuration saved successfully!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const applyPresetTemplate = (type: string) => {
    setLocalModules((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      // Reset all enabled states to false
      Object.keys(copy).forEach(k => {
        if (copy[k]) copy[k].enabled = false;
      });

      if (type === 'community') {
        copy.welcomer = {
          ...copy.welcomer,
          enabled: true,
          channelName: 'welcome-gate',
          messageTemplate: 'Welcome {user} to our cozy member zone! Grab your roles at #roles.'
        };
        copy.moderation = {
          ...copy.moderation,
          enabled: true,
          antiLink: true,
          swearFilter: true,
          warnLimit: 3
        };
        copy.suggestions = {
          ...copy.suggestions,
          enabled: true,
          channelName: 'suggestions-feed',
          voteEmojis: '👍,👎',
          autoCreateThreads: true
        };
        copy.reactionRoles = {
          ...copy.reactionRoles,
          enabled: true,
          channelName: 'roles-junction'
        };
      } else if (type === 'support') {
        copy.autoLogging = {
          ...copy.autoLogging,
          enabled: true,
          logChannelName: 'audit-vault',
          logMessageEdits: true,
          logMessageDeletions: true
        };
        copy.tickets = {
          ...copy.tickets,
          enabled: true,
          categoryName: 'Support Desks',
          buttonLabel: '📩 Submit Staff Ticket',
          welcomeMessageTemplate: 'Thank you for calling. Support assistants are notified. Please specify your account type while you wait.'
        };
        copy.applicationSystem = {
          ...copy.applicationSystem,
          enabled: true,
          applyChannelName: 'moderator-apply',
          customQuestions: 'What timezone are you located in?,Detail your experience as a Discord Mod,How many hours per week can you moderate?'
        };
      } else if (type === 'gaming') {
        copy.economy = {
          ...copy.economy,
          enabled: true,
          currencyName: 'Credits',
          startingBalance: 500,
          dailyAmount: 150
        };
        copy.moderation = {
          ...copy.moderation,
          enabled: true,
          antiLink: true
        };
        copy.suggestions = {
          ...copy.suggestions,
          enabled: true,
          channelName: 'gaming-suggestions'
        };
      } else if (type === 'ai_streamer') {
        copy.aiChat = {
          ...copy.aiChat,
          enabled: true,
          systemPrompt: 'You are our custom Discord AI Host bot, friendly and enthusiastic.',
          allowedChannels: 'ai-bot-lounge'
        };
        copy.welcomer = {
          ...copy.welcomer,
          enabled: true,
          welcomeCardEnabled: true
        };
        copy.autoLogging = {
          ...copy.autoLogging,
          enabled: true
        };
      }

      return copy;
    });

    setSuccessMsg(`SCNX Custom Template: loaded "${type.toUpperCase().replace('_', ' ')}"! Press "Save All Modules" at page bottom to sync.`);
    setTimeout(() => setSuccessMsg(''), 5500);
  };

  const activeMeta = activeEditingModule ? MODULES_META.find(m => m.key === activeEditingModule) : null;

  return (
    <div className="space-y-6" id="modules-panel-container">
      {/* Alert banner */}
      {successMsg && (
        <div className="bg-green-950/40 border border-green-500/30 text-green-300 px-4 py-3.5 rounded-2xl flex items-center gap-3 animate-fadeIn" id="modules-success-banner">
          <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider">{successMsg}</span>
        </div>
      )}

      {/* Comfort Strategy Selector */}
      <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-5.5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl" id="comfort-mode-bar">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-zinc-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Screen Comfort Protocol</h4>
          </div>
          <p className="text-[11px] text-zinc-500 leading-normal max-w-xl">
            Squeezed on mobile? Switch to <strong className="text-zinc-400">Deep Focus (Separated Page)</strong> layout to manage individual module parameters on completely isolated screens tailored for comfort and thumb reach.
          </p>
        </div>

        <div className="flex bg-zinc-900 p-1 rounded-xl self-start md:self-auto border border-zinc-800" id="layout-toggle-grp">
          <button
            onClick={() => {
              setLayoutMode('bento');
              setActiveEditingModule(null);
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition ${
              layoutMode === 'bento' && !activeEditingModule
                ? 'bg-white text-black'
                : 'text-zinc-400 hover:text-white'
            }`}
            id="layout-btn-bento"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Grid Dashboard</span>
          </button>
          <button
            onClick={() => {
              setLayoutMode('focus');
              setActiveEditingModule('moderation'); // Default to first
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition ${
              layoutMode === 'focus' || activeEditingModule
                ? 'bg-white text-black'
                : 'text-zinc-400 hover:text-white'
            }`}
            id="layout-btn-focus"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Isolated Page Info</span>
          </button>
        </div>
      </div>

      {layoutMode === 'bento' && !activeEditingModule ? (
        /* ================= BENTO GRID DASHBOARD WORKSPACE ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="bento-modules-view">
          {/* Modules Listing Left (lg:col-span-12) */}
          <div className="lg:col-span-12 space-y-6">
            
            {/* SCNX.xyz Style Preset Selector */}
            <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 border border-zinc-900 rounded-3xl p-6 shadow-xl space-y-4" id="scnx-presets-box">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="px-2 py-0.5 bg-zinc-850 border border-zinc-800 text-[9px] text-zinc-400 font-bold uppercase rounded-md font-mono tracking-widest inline-block mb-1">SCNX Platform Helpers</span>
                  <h4 className="text-sm font-bold text-white uppercase tracking-tight">One-Click Server Template Bundles</h4>
                  <p className="text-xs text-zinc-500">Pick an industry-grade template. SCNX will instantly toggle on and pre-configure the appropriate modules, channel namespaces, and features!</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('community')}
                  className="bg-zinc-900 hover:bg-zinc-850 hover:border-zinc-700 border border-zinc-850 p-4.5 rounded-2xl text-left transition duration-200 select-none cursor-pointer"
                >
                  <span className="text-xs font-bold text-blue-400 block font-mono uppercase tracking-wider">🌟 Community Hub</span>
                  <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed">Welcomer greeting gates, link protections, and community suggestions voting boxes.</p>
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('support')}
                  className="bg-zinc-900 hover:bg-zinc-850 hover:border-zinc-700 border border-zinc-850 p-4.5 rounded-2xl text-left transition duration-200 select-none cursor-pointer"
                >
                  <span className="text-xs font-bold text-emerald-400 block font-mono uppercase tracking-wider">🛠️ Staff Support Desk</span>
                  <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed">Custom recruiting forms, Private support tickets with transcriber audit logging.</p>
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('gaming')}
                  className="bg-zinc-900 hover:bg-zinc-850 hover:border-zinc-700 border border-zinc-850 p-4.5 rounded-2xl text-left transition duration-200 select-none cursor-pointer"
                >
                  <span className="text-xs font-bold text-amber-400 block font-mono uppercase tracking-wider">🎮 Arcade & Economy</span>
                  <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed">Server shop with custom currency, daily coin allowances, and fun casino coin games.</p>
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('ai_streamer')}
                  className="bg-zinc-900 hover:bg-zinc-850 hover:border-zinc-700 border border-zinc-850 p-4.5 rounded-2xl text-left transition duration-200 select-none cursor-pointer"
                >
                  <span className="text-xs font-bold text-purple-400 block font-mono uppercase tracking-wider">🚀 AI Creator & Tech</span>
                  <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed">Designated chatbot sentinels powered by Gemini AI with custom prompt templates.</p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MODULES_META.map((meta) => {
                const IconComponent = meta.icon;
                const moduleState = localModules[meta.key];
                const isEnabled = moduleState?.enabled || false;

                return (
                  <div 
                    key={meta.key}
                    onClick={() => {
                      // Automatically zoom to dedicated configuration page for comfortable reach, especially on mobile!
                      setActiveEditingModule(meta.key);
                    }}
                    className={`group bg-zinc-950 border ${
                      isEnabled ? 'border-zinc-750' : 'border-zinc-900'
                    } hover:border-zinc-500 rounded-3xl p-6 relative overflow-hidden transition-all duration-300 cursor-pointer shadow-lg`}
                    id={`module-card-${meta.key}`}
                  >
                    {/* Ambient Glow */}
                    <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${meta.bgGlow} filter blur-2xl opacity-40 pointer-events-none`} />

                    <div className="flex items-start justify-between relative z-10 mb-5">
                      <div className={`p-3 rounded-xl border ${meta.accentColor}`}>
                        <IconComponent className="w-5 h-5 shrink-0" />
                      </div>

                      {/* Enabled Status Pillow */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateLocalField(meta.key, 'enabled', !isEnabled);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-widest transition-all ${
                          isEnabled
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-zinc-900 text-zinc-500 border border-zinc-850'
                        }`}
                        id={`module-toggle-${meta.key}`}
                      >
                        {isEnabled ? 'Active' : 'Disabled'}
                      </button>
                    </div>

                    <div className="space-y-1.5 relative z-10">
                      <h3 className="text-sm font-bold text-white uppercase tracking-tight group-hover:text-zinc-300 transition">
                        {meta.name}
                      </h3>
                      <p className="text-[11px] text-zinc-500 leading-normal line-clamp-2">
                        {meta.description}
                      </p>
                    </div>

                    <div className="border-t border-zinc-900/80 mt-5 pt-4 flex items-center justify-between text-xs font-mono font-semibold text-zinc-400 relative z-10 group-hover:text-white transition">
                      <span>Modify parameters</span>
                      <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 transition" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-900" id="modules-bar-actions">
              <div className="flex items-center gap-2.5 text-zinc-500 bg-zinc-950/40 px-4 py-2 border border-zinc-900 rounded-xl max-w-sm">
                <Info className="w-4.5 h-4.5 text-zinc-500 shrink-0 mt-0.5" />
                <span className="text-[10px] font-mono leading-normal">
                  Toggle key switches directly on card headers or click the card body to drill down to specific parameters.
                </span>
              </div>

              <button
                onClick={handleSaveModules}
                disabled={isSaving}
                className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 shadowactive:scale-[0.98] transition disabled:opacity-50"
                id="modules-btn-global-save"
              >
                <Save className="w-4 h-4 shrink-0" />
                <span>{isSaving ? 'Synchronizing...' : 'Save All Modules'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ================= DEEP FOCUS / ISOLATED CONFIG PAGES (100% Mobile Optimized) ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="focus-isolated-workspace">
          {/* Sidebar selector - hidden on mobile during active editing, shown cleanly as a separate controller */}
          <div className={`lg:col-span-4 space-y-2.5 ${activeEditingModule ? 'hidden lg:block' : 'block'}`} id="focus-meta-sidebar">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono pl-2 mb-3">Modular Hub Selection</h4>
            {MODULES_META.map((meta) => {
              const IconComponent = meta.icon;
              const isSelected = activeEditingModule === meta.key;
              const isEnabled = localModules[meta.key]?.enabled || false;

              return (
                <button
                  key={meta.key}
                  onClick={() => setActiveEditingModule(meta.key)}
                  className={`w-full flex items-center justify-between p-4.5 rounded-2xl text-left border transition-all duration-300 ${
                    isSelected
                      ? 'bg-zinc-950 text-white border-zinc-500 shadow-lg'
                      : 'bg-zinc-950/20 text-zinc-400 border-zinc-900/60 hover:border-zinc-800'
                  }`}
                  id={`focus-selector-${meta.key}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2 rounded-xl border ${meta.accentColor}`}>
                      <IconComponent className="w-4.5 h-4.5 shrink-0" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-tight">{meta.name}</h5>
                      <span className="text-[9px] font-mono text-zinc-600 block leading-tight mt-0.5">Parameters list</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-green-500' : 'bg-zinc-800'}`} />
                    <ChevronRight className="w-4 h-4 text-zinc-600" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Configurator Form Sheet */}
          <div className="lg:col-span-8 bg-zinc-950 border border-zinc-900 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden" id="focus-active-form-sheet">
            {activeMeta && (
              <>
                {/* Back Link Row specifically for mobile width so they can go back to selection view instantly */}
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-zinc-900">
                  <button
                    onClick={() => {
                      if (layoutMode === 'bento') {
                        setActiveEditingModule(null);
                      } else {
                        // In isolated list, we go back to selection list if on mobile
                        setActiveEditingModule(null);
                      }
                    }}
                    className="flex items-center gap-2 text-zinc-400 hover:text-white border border-zinc-900 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold hover:bg-zinc-900/50 transition"
                    id="focus-btn-back"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to View</span>
                  </button>
                  <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest font-bold">Interactive Engine Config</span>
                </div>

                {/* Card Title Info */}
                <div className="flex items-start gap-4 mb-7 relative z-10" id="focus-meta-heading">
                  <div className={`p-3.5 rounded-2xl border ${activeMeta.accentColor}`}>
                    {React.createElement(activeMeta.icon, { className: 'w-6 h-6' })}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white uppercase tracking-tight">{activeMeta.name}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeMeta.description}</p>
                  </div>
                </div>

                {/* Switch for Module Status (Large touch targets for supreme console comfort!) */}
                <div className="bg-zinc-900/45 border border-zinc-900 p-5 rounded-2xl mb-7 flex items-center justify-between" id="focus-status-toggler">
                  <div>
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Module Status Check</span>
                    <p className="text-[10px] text-zinc-500 mt-1">Activate or silence this group of commands in real-time.</p>
                  </div>
                  <button
                    onClick={() => updateLocalField(activeMeta.key, 'enabled', !localModules[activeMeta.key]?.enabled)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-mono font-black uppercase tracking-widest border transition-all ${
                      localModules[activeMeta.key]?.enabled
                        ? 'bg-green-500 text-black border-green-400 font-extrabold shadow-md shadow-green-500/10'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}
                    id="focus-status-switch-trigger"
                  >
                    {localModules[activeMeta.key]?.enabled ? '● ONLINE' : '○ OFFLINE'}
                  </button>
                </div>

                {/* Sub-fields depending on key */}
                <div className="space-y-6 relative z-10" id="focus-form-inputs text-zinc-300">
                  {activeMeta.key === 'moderation' && (
                    <div className="space-y-4">
                      {/* Anti link */}
                      <label 
                        onClick={() => updateLocalField('moderation', 'antiLink', !localModules.moderation?.antiLink)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4.5 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.moderation?.antiLink ? (
                          <CheckSquare className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">Anti-Link Ingress Block</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Delete generic client server invite links automatically from channels.</span>
                        </div>
                      </label>

                      {/* Swear filter */}
                      <label 
                        onClick={() => updateLocalField('moderation', 'swearFilter', !localModules.moderation?.swearFilter)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4.5 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.moderation?.swearFilter ? (
                          <CheckSquare className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">Profanity Censorship Filter</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Inspect bad language in custom texts, replacing messages with safe warnings.</span>
                        </div>
                      </label>

                      {/* Limits input */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Warn Action Limit Threshold</label>
                          <input
                            type="number"
                            value={localModules.moderation?.warnLimit || 0}
                            onChange={(e) => updateLocalField('moderation', 'warnLimit', parseInt(e.target.value) || 3)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Automatic Strike action</label>
                          <select
                            value={localModules.moderation?.warnAction || 'none'}
                            onChange={(e) => updateLocalField('moderation', 'warnAction', e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white font-mono focus:outline-none focus:border-zinc-500"
                          >
                            <option value="none">No Punishment (Alert Only)</option>
                            <option value="mute">Mute Member (Timeout)</option>
                            <option value="kick">Kick from Guild</option>
                            <option value="ban">Ban Permanently</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Mod Alert Channel Name</label>
                          <input
                            type="text"
                            value={localModules.moderation?.logChannelName || ''}
                            onChange={(e) => updateLocalField('moderation', 'logChannelName', e.target.value)}
                            placeholder="e.g. mod-alerts"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Whitelisted Roles (Ignore filters)</label>
                          <input
                            type="text"
                            value={localModules.moderation?.ignoredRoles || ''}
                            onChange={(e) => updateLocalField('moderation', 'ignoredRoles', e.target.value)}
                            placeholder="Comma separated roles"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'welcomer' && (
                    <WelcomerCustomizer
                      localModules={localModules}
                      updateLocalField={updateLocalField}
                    />
                  )}

                  {(activeMeta.key as any) === 'welcomer-bloat' && (
                    <div className="space-y-6" id="advanced-welcomer-component">
                      
                      {/* Subtabs Toolbar - Match Premium Discord Customizer systems like SCNX */}
                      <div className="flex flex-wrap gap-2 bg-zinc-950 p-2.5 rounded-2xl border border-zinc-900" id="welcomer-tabs-bar">
                        <button
                          type="button"
                          onClick={() => setWelcomerSubTab('join')}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition ${
                            welcomerSubTab === 'join'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold'
                              : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                          }`}
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>On Join (Welcome)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWelcomerSubTab('leave')}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition ${
                            welcomerSubTab === 'leave'
                              ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20 font-semibold'
                              : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                          }`}
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>On Leave (Goodbye)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWelcomerSubTab('boost')}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition ${
                            welcomerSubTab === 'boost'
                              ? 'bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20 font-semibold'
                              : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                          }`}
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>On Server Boost</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWelcomerSubTab('unboost')}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition ${
                            welcomerSubTab === 'unboost'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold'
                              : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                          }`}
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          <span>On Loss (Unboost)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWelcomerSubTab('roles_button')}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition ${
                            welcomerSubTab === 'roles_button'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold'
                              : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                          }`}
                        >
                          <FileCheck className="w-3.5 h-3.5" />
                          <span>Auto-Roles & Buttons</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWelcomerSubTab('developer_hub')}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition ml-auto ${
                            welcomerSubTab === 'developer_hub'
                              ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30'
                              : 'bg-zinc-900 border border-zinc-850 text-zinc-300 hover:bg-zinc-850'
                          }`}
                        >
                          <Code className="w-3.5 h-3.5" />
                          <span>Developer SDK & Schema</span>
                        </button>
                      </div>

                      {/* Dynamic Content Grid Layout */}
                      {welcomerSubTab !== 'developer_hub' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                          
                          {/* Left Panel: Editing Controls */}
                          <div className="lg:col-span-7 space-y-6">
                            
                            {/* Standard SubTab: Join / Leave / Boost / Unboost Events */}
                            {(welcomerSubTab === 'join' || welcomerSubTab === 'leave' || welcomerSubTab === 'boost' || welcomerSubTab === 'unboost') && (() => {
                              const eventKey = welcomerSubTab === 'join' ? 'joinEvent' : welcomerSubTab === 'leave' ? 'leaveEvent' : welcomerSubTab === 'boost' ? 'boostEvent' : 'unboostEvent';
                              const eventConfig = localModules.welcomer?.[eventKey] || {
                                enabled: true,
                                channelName: welcomerSubTab === 'join' ? 'welcomes' : welcomerSubTab === 'leave' ? 'goodbyes' : 'boosts-feed',
                                sendChannel: true,
                                sendDm: false,
                                messages: []
                              };
                              const previewIdx = welcomerPreviewIndex[welcomerSubTab] ?? 0;
                              const currentMessages = eventConfig.messages || [];
                              const activeMsg = currentMessages[previewIdx] || null;

                              const updateEventField = (field: string, val: any) => {
                                updateLocalField('welcomer', eventKey, {
                                  ...eventConfig,
                                  [field]: val
                                });
                              };

                              const handleAddMessage = (msgType: 'text' | 'embed') => {
                                const newId = Date.now().toString();
                                const newMsg = msgType === 'text' 
                                  ? { id: newId, type: 'text' as const, text: `Hey {user.mention}! Welcome aboard! 🎉` }
                                  : { 
                                      id: newId, 
                                      type: 'embed' as const, 
                                      embed: { 
                                        title: '🌟 New Event Broadcast!', 
                                        description: 'Customize this beautiful rich embed frame for {server.name}.', 
                                        color: '#3b82f6' 
                                      } 
                                    };
                                const updated = [...currentMessages, newMsg];
                                updateEventField('messages', updated);
                                setWelcomerPreviewIndex(prev => ({ ...prev, [welcomerSubTab]: updated.length - 1 }));
                              };

                              const handleUpdateMessage = (fields: any) => {
                                if (previewIdx < 0 || previewIdx >= currentMessages.length) return;
                                const updated = [...currentMessages];
                                updated[previewIdx] = { ...updated[previewIdx], ...fields };
                                updateEventField('messages', updated);
                              };

                              const handleUpdateEmbed = (embedFields: any) => {
                                if (!activeMsg || activeMsg.type !== 'embed') return;
                                const updatedEmbed = { ...(activeMsg.embed || {}), ...embedFields };
                                handleUpdateMessage({ embed: updatedEmbed });
                              };

                              const handleDeleteMessage = () => {
                                if (currentMessages.length <= 1) return; // Must keep at least one
                                const updated = currentMessages.filter((_: any, i: number) => i !== previewIdx);
                                updateEventField('messages', updated);
                                setWelcomerPreviewIndex(prev => ({ ...prev, [welcomerSubTab]: Math.max(0, previewIdx - 1) }));
                              };

                              return (
                                <div className="space-y-5 animate-fadeIn">
                                  
                                  {/* Enable switch & Channel / DM toggle */}
                                  <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-900 space-y-4">
                                    <div className="flex items-center justify-between">
                                      <div className="space-y-0.5">
                                        <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Event Status</h5>
                                        <p className="text-[10px] text-zinc-500">Toggle this server event listener</p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => updateEventField('enabled', !eventConfig.enabled)}
                                        className={`px-4 py-2 text-xs font-bold rounded-xl font-mono transition ${
                                          eventConfig.enabled
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                            : 'bg-zinc-900 text-zinc-500 border border-zinc-850'
                                        }`}
                                      >
                                        {eventConfig.enabled ? '● ACTIVE & READY' : '○ DISABLED'}
                                      </button>
                                    </div>

                                    {eventConfig.enabled && (
                                      <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-900">
                                        <label 
                                          onClick={() => updateEventField('sendChannel', !eventConfig.sendChannel)}
                                          className="flex items-start gap-3 p-3 bg-zinc-900/30 hover:bg-zinc-900/60 rounded-xl cursor-pointer transition select-none border border-zinc-900"
                                        >
                                          {eventConfig.sendChannel ? (
                                            <CheckSquare className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                                          ) : (
                                            <Square className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                                          )}
                                          <div>
                                            <span className="text-[11px] font-bold text-white block">Send to Text Channel</span>
                                            <span className="text-[9px] text-zinc-500 leading-normal block">Announce publicly in chats</span>
                                          </div>
                                        </label>

                                        <label 
                                          onClick={() => updateEventField('sendDm', !eventConfig.sendDm)}
                                          className="flex items-start gap-3 p-3 bg-zinc-900/30 hover:bg-zinc-900/60 rounded-xl cursor-pointer transition select-none border border-zinc-900"
                                        >
                                          {eventConfig.sendDm ? (
                                            <CheckSquare className="w-4 h-4 text-fuchsia-400 mt-0.5 shrink-0" />
                                          ) : (
                                            <Square className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                                          )}
                                          <div>
                                            <span className="text-[11px] font-bold text-white block">Send Secure Direct DM</span>
                                            <span className="text-[9px] text-zinc-500 leading-normal block">Deliver privately direct to user inbox</span>
                                          </div>
                                        </label>
                                      </div>
                                    )}

                                    {eventConfig.enabled && eventConfig.sendChannel && (
                                      <div className="space-y-1.5 pt-1 animate-slideDown">
                                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Guild Channel Target Namespace</label>
                                        <input
                                          type="text"
                                          value={eventConfig.channelName || ''}
                                          onChange={(e) => updateEventField('channelName', e.target.value)}
                                          placeholder="e.g. general-lobby, welcome-gate"
                                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-zinc-500 placeholder-zinc-600"
                                        />
                                      </div>
                                    )}
                                  </div>

                                  {/* Dynamic randomized message manager with preview selector */}
                                  {eventConfig.enabled && (
                                    <div className="bg-zinc-950 p-5 rounded-3xl border border-zinc-900 space-y-4">
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                                            Randomized Message Suite
                                            <span className="px-1.5 py-0.5 bg-blue-500/10 border border-blue-500/20 text-[8px] text-blue-400 rounded">MEE6 Standard</span>
                                          </h5>
                                          <p className="text-[10px] text-zinc-500 leading-relaxed">Add multiple entries. The bot selects one at random on every join to prevent welcoming fatigue!</p>
                                        </div>
                                      </div>

                                      {/* Messages selector indicators */}
                                      <div className="flex items-center gap-2 overflow-x-auto py-1">
                                        {currentMessages.map((msg: any, i: number) => (
                                          <button
                                            key={msg.id}
                                            type="button"
                                            onClick={() => setWelcomerPreviewIndex(prev => ({ ...prev, [welcomerSubTab]: i }))}
                                            className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border flex items-center gap-1 shrink-0 ${
                                              previewIdx === i
                                                ? 'bg-blue-500/15 border-blue-500/35 text-white'
                                                : 'bg-zinc-900 border-zinc-850 text-zinc-500 hover:text-zinc-300'
                                            }`}
                                          >
                                            <span>Variant #{i + 1}</span>
                                            <span className="text-[8px] uppercase px-1 rounded bg-zinc-950/60 font-medium">
                                              {msg.type}
                                            </span>
                                          </button>
                                        ))}

                                        <div className="flex gap-1.5 pl-2 border-l border-zinc-850 shrink-0">
                                          <button
                                            type="button"
                                            onClick={() => handleAddMessage('text')}
                                            className="px-2 py-1 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 rounded text-[9px] font-mono font-bold flex items-center gap-1"
                                          >
                                            <Plus className="w-2.5 h-2.5" /> Text
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleAddMessage('embed')}
                                            className="px-2 py-1 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 rounded text-[9px] font-mono font-bold flex items-center gap-1"
                                          >
                                            <Plus className="w-2.5 h-2.5" /> Embed
                                          </button>
                                        </div>
                                      </div>

                                      {/* Active message configurations details panel */}
                                      {activeMsg && (
                                        <div className="p-4 bg-zinc-900/40 rounded-2xl border border-zinc-900/80 space-y-4 pt-4 relative">
                                          <div className="flex items-center justify-between pointer-events-none">
                                            <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono">Editing Variant {previewIdx + 1} ({activeMsg.type})</span>
                                            {currentMessages.length > 1 && (
                                              <button
                                                type="button"
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleDeleteMessage();
                                                }}
                                                className="pointer-events-auto p-1.5 bg-red-950/40 hover:bg-red-900/40 border border-red-900/30 text-red-400 rounded-lg transition"
                                                title="Delete greeting alternative"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            )}
                                          </div>

                                          {activeMsg.type === 'text' ? (
                                            <div className="space-y-1.5">
                                              <label className="block text-[10px] font-bold text-zinc-400 font-mono">Plain Text Markdown Content</label>
                                              <p className="text-[9px] text-zinc-500">Supports normal markdown formatting like bold `**bold**`, italics `*emphasis*`, blockquotes and paragraphs.</p>
                                              <textarea
                                                rows={5}
                                                value={activeMsg.text || ''}
                                                onChange={(e) => handleUpdateMessage({ text: e.target.value })}
                                                placeholder="Put greeting here! e.g. Hey {user.mention}, welcome to {server.name}!"
                                                className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-zinc-500"
                                              />
                                            </div>
                                          ) : (
                                            <div className="space-y-3.5">
                                              <div className="grid grid-cols-2 gap-3">
                                                <div className="space-y-1">
                                                  <label className="block text-[9px] font-bold text-zinc-500 font-mono">Embed Title</label>
                                                  <input
                                                    type="text"
                                                    value={activeMsg.embed?.title || ''}
                                                    onChange={(e) => handleUpdateEmbed({ title: e.target.value })}
                                                    placeholder="Welcome Aboard!"
                                                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-zinc-500 placeholder-zinc-700"
                                                  />
                                                </div>
                                                <div className="space-y-1">
                                                  <label className="block text-[9px] font-bold text-zinc-500 font-mono">Accent Hex Color</label>
                                                  <div className="flex gap-1.5">
                                                    <input
                                                      type="color"
                                                      value={activeMsg.embed?.color || '#3b82f6'}
                                                      onChange={(e) => handleUpdateEmbed({ color: e.target.value })}
                                                      className="w-8 h-8 rounded bg-transparent border-0 cursor-pointer"
                                                    />
                                                    <input
                                                      type="text"
                                                      value={activeMsg.embed?.color || ''}
                                                      onChange={(e) => handleUpdateEmbed({ color: e.target.value })}
                                                      placeholder="#3b82f6"
                                                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-2.5 py-1 text-xs text-white font-mono focus:outline-none focus:border-zinc-500 placeholder-zinc-700"
                                                    />
                                                  </div>
                                                </div>
                                              </div>

                                              <div className="space-y-1">
                                                <label className="block text-[9px] font-bold text-zinc-500 font-mono">Author Node Name</label>
                                                <input
                                                  type="text"
                                                  value={activeMsg.embed?.author || ''}
                                                  onChange={(e) => handleUpdateEmbed({ author: e.target.value })}
                                                  placeholder="SYSTEM LOGIC CENTER"
                                                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                                                />
                                              </div>

                                              <div className="space-y-1">
                                                <label className="block text-[9px] font-bold text-zinc-500 font-mono">Description Markdown Text</label>
                                                <textarea
                                                  rows={4}
                                                  value={activeMsg.embed?.description || ''}
                                                  onChange={(e) => handleUpdateEmbed({ description: e.target.value })}
                                                  placeholder="E.g. Glad to see you here {user.username}! Let's make this server a friendly place!"
                                                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-xs text-white font-mono focus:outline-none"
                                                />
                                              </div>

                                              <div className="grid grid-cols-2 gap-3">
                                                <div className="space-y-1">
                                                  <label className="block text-[9px] font-bold text-zinc-500 font-mono">Thumbnail URL</label>
                                                  <input
                                                    type="text"
                                                    value={activeMsg.embed?.thumbnail || ''}
                                                    onChange={(e) => handleUpdateEmbed({ thumbnail: e.target.value })}
                                                    placeholder="https://..."
                                                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-mono"
                                                  />
                                                </div>
                                                <div className="space-y-1">
                                                  <label className="block text-[9px] font-bold text-zinc-500 font-mono">Banner Image URL</label>
                                                  <input
                                                    type="text"
                                                    value={activeMsg.embed?.image || ''}
                                                    onChange={(e) => handleUpdateEmbed({ image: e.target.value })}
                                                    placeholder="https://..."
                                                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-mono"
                                                  />
                                                </div>
                                              </div>

                                              <div className="space-y-1">
                                                <label className="block text-[9px] font-bold text-zinc-500 font-mono">Footer Text</label>
                                                <input
                                                  type="text"
                                                  value={activeMsg.embed?.footer || ''}
                                                  onChange={(e) => handleUpdateEmbed({ footer: e.target.value })}
                                                  placeholder="The Lounge Security System"
                                                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                                                />
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  {/* Quick formatting dynamic guidebook */}
                                  {eventConfig.enabled && (
                                    <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-900">
                                      <span className="text-[10px] font-semibold text-zinc-400 block font-mono mb-1">Dynamic Formatting Reference Tokens:</span>
                                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                                          <code className="text-blue-400 text-[10px] font-mono font-bold block">{`{user.mention}`}</code>
                                          <span className="text-[8px] text-zinc-500 leading-none mt-1 block">Renders user mention link code</span>
                                        </div>
                                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                                          <code className="text-blue-400 text-[10px] font-mono font-bold block">{`{user.username}`}</code>
                                          <span className="text-[8px] text-zinc-500 leading-none mt-1 block">Renders simple display text username</span>
                                        </div>
                                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                                          <code className="text-blue-400 text-[10px] font-mono font-bold block">{`{server.name}`}</code>
                                          <span className="text-[8px] text-zinc-500 leading-none mt-1 block">Prints full server name dynamically</span>
                                        </div>
                                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                                          <code className="text-blue-400 text-[10px] font-mono font-bold block">{`{server.member_count}`}</code>
                                          <span className="text-[8px] text-zinc-500 leading-none mt-1 block">Returns parsed total guilds count count</span>
                                        </div>
                                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                                          <code className="text-blue-400 text-[10px] font-mono font-bold block">{`{server.boost_count}`}</code>
                                          <span className="text-[8px] text-zinc-500 leading-none mt-1 block">Current total boost power count</span>
                                        </div>
                                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                                          <code className="text-blue-400 text-[10px] font-mono font-bold block">{`{server.boost_level}`}</code>
                                          <span className="text-[8px] text-zinc-500 leading-none mt-1 block">Nitro levels reached (0 - 3)</span>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })()}

                            {/* Standard SubTab: Roles, Buttons & Retention Configs */}
                            {welcomerSubTab === 'roles_button' && (() => {
                              const welcomeButton = localModules.welcomer?.welcomeButton || { enabled: true, label: 'Say Hello 👋', style: 'success', prefilledResponse: 'Hey welcome!' };
                              const autoRoles = localModules.welcomer?.autoRoles || { joinRoles: '', gateType: 'none', gateDelayMinutes: 0, enforcement: true, recoverySweep: true, boostRoles: '' };
                              const retention = localModules.welcomer?.retention || { cleanupOnLeave: true, gracePeriodDays: 7 };

                              const updateFieldGroup = (groupKey: 'welcomeButton' | 'autoRoles' | 'retention', field: string, value: any) => {
                                const currentObj = localModules.welcomer?.[groupKey] || {};
                                updateLocalField('welcomer', groupKey, {
                                  ...currentObj,
                                  [field]: value
                                });
                              };

                              return (
                                <div className="space-y-6 animate-fadeIn">
                                  
                                  {/* Join Roles & Boost Roles Setup */}
                                  <div className="bg-zinc-950 p-5 rounded-3xl border border-zinc-900 space-y-4">
                                    <div className="flex items-center gap-2 pb-1 border-b border-zinc-900">
                                      <Zap className="w-4 h-4 text-emerald-400" />
                                      <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Premium Automated Role Engine</h5>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div className="space-y-1.5">
                                        <div className="flex items-center gap-1">
                                          <label className="block text-[10px] font-bold text-zinc-300 uppercase font-mono">On Join Auto-Roles</label>
                                          <HelpCircle className="w-3 h-3 text-zinc-600" title="Granted immediately representation list" />
                                        </div>
                                        <input
                                          type="text"
                                          value={autoRoles.joinRoles || ''}
                                          onChange={(e) => updateFieldGroup('autoRoles', 'joinRoles', e.target.value)}
                                          placeholder="e.g. Member, Verified, Explorer"
                                          className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                                        />
                                        <span className="text-[9px] text-zinc-500 block leading-tight">Separate roles using commas. Bot allocates these instantly on member server joins.</span>
                                      </div>

                                      <div className="space-y-1.5">
                                        <div className="flex items-center gap-1">
                                          <label className="block text-[10px] font-bold text-zinc-300 uppercase font-mono">On Server Boost Auto-Roles</label>
                                          <HelpCircle className="w-3 h-3 text-zinc-600" title="Given when user boosts and automatically stripped on unboosting status" />
                                        </div>
                                        <input
                                          type="text"
                                          value={autoRoles.boostRoles || ''}
                                          onChange={(e) => updateFieldGroup('autoRoles', 'boostRoles', e.target.value)}
                                          placeholder="e.g. Server Backer, Booster Club"
                                          className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                                        />
                                        <span className="text-[9px] text-zinc-500 block leading-tight">Allocated when a member starts boosting server, and auto-purged on unboost!</span>
                                      </div>
                                    </div>

                                    {/* Gate Screening & Delay Timer Options */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                      <div className="space-y-1.5">
                                        <label className="block text-[10px] font-bold text-zinc-300 uppercase font-mono">Role Allocator Gate</label>
                                        <select
                                          value={autoRoles.gateType || 'none'}
                                          onChange={(e) => updateFieldGroup('autoRoles', 'gateType', e.target.value)}
                                          className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none cursor-pointer"
                                        >
                                          <option value="none">Grant Roles Instantly (Fast-Join)</option>
                                          <option value="screening">Wait for Discord's Member Screening Gate</option>
                                          <option value="delay">Wait for X-Minute Delayed Timer</option>
                                        </select>
                                      </div>

                                      {autoRoles.gateType === 'delay' && (
                                        <div className="space-y-1.5 animate-slideDown">
                                          <label className="block text-[10px] font-bold text-zinc-300 uppercase font-mono">Role Dispatch Delay Interval</label>
                                          <div className="flex items-center gap-2">
                                            <input
                                              type="number"
                                              min={1}
                                              max={1440}
                                              value={autoRoles.gateDelayMinutes || 5}
                                              onChange={(e) => updateFieldGroup('autoRoles', 'gateDelayMinutes', parseInt(e.target.value) || 5)}
                                              className="w-20 bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white text-center font-mono focus:outline-none"
                                            />
                                            <span className="text-xs text-zinc-400">minutes after joining.</span>
                                          </div>
                                        </div>
                                      )}
                                    </div>

                                    {/* Persistence enforcement & recovery sweep */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-zinc-900">
                                      <label 
                                        onClick={() => updateFieldGroup('autoRoles', 'enforcement', !autoRoles.enforcement)}
                                        className="flex items-start gap-3 p-3 bg-zinc-900/40 rounded-xl cursor-pointer select-none border border-zinc-900/60"
                                      >
                                        {autoRoles.enforcement ? (
                                          <CheckSquare className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                        ) : (
                                          <Square className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                                        )}
                                        <div>
                                          <span className="text-[11px] font-bold text-white block">Strict Role Enforcement</span>
                                          <span className="text-[9px] text-zinc-500 leading-normal block">Automatically re-adds base roles if admin manually deletes from members</span>
                                        </div>
                                      </label>

                                      <label 
                                        onClick={() => updateFieldGroup('autoRoles', 'recoverySweep', !autoRoles.recoverySweep)}
                                        className="flex items-start gap-3 p-3 bg-zinc-900/40 rounded-xl cursor-pointer select-none border border-zinc-900/60"
                                      >
                                        {autoRoles.recoverySweep ? (
                                          <CheckSquare className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                        ) : (
                                          <Square className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                                        )}
                                        <div>
                                          <span className="text-[11px] font-bold text-white block">Downtime Recovery Sweep</span>
                                          <span className="text-[9px] text-zinc-500 leading-normal block">Enforces role grants on bot boot for members who joined during backend outages</span>
                                        </div>
                                      </label>
                                    </div>
                                  </div>

                                  {/* Say Hello Button Attachment Config */}
                                  <div className="bg-zinc-950 p-5 rounded-3xl border border-zinc-900 space-y-4">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <Smartphone className="w-4 h-4 text-blue-400" />
                                        <span className="text-xs font-bold uppercase text-white font-mono">Interactive Welcome Buttons</span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => updateFieldGroup('welcomeButton', 'enabled', !welcomeButton.enabled)}
                                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition ${
                                          welcomeButton.enabled
                                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                                            : 'bg-zinc-900 text-zinc-500 border border-zinc-850'
                                        }`}
                                      >
                                        {welcomeButton.enabled ? 'ACTIVE' : 'INACTIVE'}
                                      </button>
                                    </div>
                                    <p className="text-[10px] text-zinc-500 leading-relaxed">Attaches custom button link loops below text announcements, letting older community members click to cast pre-rendered welcomes in server lounges easily!</p>

                                    {welcomeButton.enabled && (
                                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 animate-slideDown">
                                        <div className="space-y-1">
                                          <label className="block text-[9px] font-bold text-zinc-400 font-mono">Button Text Label</label>
                                          <input
                                            type="text"
                                            value={welcomeButton.label || ''}
                                            onChange={(e) => updateFieldGroup('welcomeButton', 'label', e.target.value)}
                                            placeholder="Say Hello 👋"
                                            className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                                          />
                                        </div>
                                        <div className="space-y-1">
                                          <label className="block text-[9px] font-bold text-zinc-400 font-mono">Preassembled Phrase</label>
                                          <input
                                            type="text"
                                            value={welcomeButton.prefilledResponse || ''}
                                            onChange={(e) => updateFieldGroup('welcomeButton', 'prefilledResponse', e.target.value)}
                                            placeholder="Glad to have you here buddy!"
                                            className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                                          />
                                        </div>
                                        <div className="space-y-1">
                                          <label className="block text-[9px] font-bold text-zinc-400 font-mono">Platform Color Styling</label>
                                          <select
                                            value={welcomeButton.style || 'success'}
                                            onChange={(e) => updateFieldGroup('welcomeButton', 'style', e.target.value)}
                                            className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer capitalize"
                                          >
                                            <option value="primary">Blurple (Primary)</option>
                                            <option value="secondary">Gray (Secondary)</option>
                                            <option value="success">Green (Success)</option>
                                            <option value="danger">Red (Danger)</option>
                                          </select>
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  {/* Grace Period Retention auto clean-ups */}
                                  <div className="bg-zinc-950 p-5 rounded-3xl border border-zinc-900 space-y-4">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <Trash2 className="w-4 h-4 text-orange-400" />
                                        <span className="text-xs font-bold uppercase text-white font-mono">Smart Message Retention Cleanups</span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => updateFieldGroup('retention', 'cleanupOnLeave', !retention.cleanupOnLeave)}
                                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition ${
                                          retention.cleanupOnLeave
                                            ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30'
                                            : 'bg-zinc-900 text-zinc-500 border border-zinc-850'
                                        }`}
                                      >
                                        {retention.cleanupOnLeave ? 'ACTIVE' : 'INACTIVE'}
                                      </button>
                                    </div>
                                    <p className="text-[10px] text-zinc-500 leading-relaxed">Keeps the lobby and welcome channels spotless! If a member leaves within a specified grace period, public welcome log items will be auto-purged from standard archives.</p>

                                    {retention.cleanupOnLeave && (
                                      <div className="space-y-2 pt-2 border-t border-zinc-900/80 animate-slideDown">
                                        <div className="flex items-center justify-between text-[11px] font-mono">
                                          <span className="text-zinc-400">Grace Verification Period:</span>
                                          <span className="text-orange-400 font-bold">{retention.gracePeriodDays || 7} Days Limit</span>
                                        </div>
                                        <input
                                          type="range"
                                          min={1}
                                          max={30}
                                          value={retention.gracePeriodDays || 7}
                                          onChange={(e) => updateFieldGroup('retention', 'gracePeriodDays', parseInt(e.target.value) || 7)}
                                          className="w-full accent-orange-500 h-1.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                                        />
                                        <span className="text-[9px] text-zinc-600 block">Messages logged more than {retention.gracePeriodDays} days ago will be retained forever.</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })()}

                          </div>

                          {/* Right Panel: High-Fidelity Discord Channel Mockup Layout Sandbox */}
                          <div className="lg:col-span-5 space-y-6">
                            <div className="bg-zinc-950 rounded-3xl border border-zinc-900 p-5 space-y-4 shadow-xl select-none" id="fidelity-lounge-mock">
                              
                              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                                <div className="space-y-0.5">
                                  <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 text-[8px] text-blue-400 font-bold uppercase rounded font-mono tracking-wider">Lounge Mock Sandbox</span>
                                  <h6 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">Discord Screen Viewer</h6>
                                </div>
                                <span className="text-[9px] text-zinc-500 font-mono flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span> Live Link
                                </span>
                              </div>

                              {/* Simulated Discord Core frame */}
                              <div className="bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden font-sans">
                                
                                {/* Discord Window Header Channel Bar */}
                                <div className="bg-[#2f3136] px-4 py-2 border-b border-[#202225] flex items-center gap-2">
                                  <span className="text-zinc-400 text-lg">#</span>
                                  <span className="text-xs font-bold text-white tracking-wide">
                                    {welcomerSubTab === 'join' 
                                      ? (localModules.welcomer?.joinEvent?.channelName || 'welcomes') 
                                      : welcomerSubTab === 'leave' 
                                      ? (localModules.welcomer?.leaveEvent?.channelName || 'goodbyes') 
                                      : welcomerSubTab === 'boost'
                                      ? (localModules.welcomer?.boostEvent?.channelName || 'boosts-feed') 
                                      : welcomerSubTab === 'unboost'
                                      ? (localModules.welcomer?.unboostEvent?.channelName || 'boosts-feed') 
                                      : 'welcome-lobby'
                                    }
                                  </span>
                                  <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full mx-1.5"></span>
                                  <p className="text-[9px] text-zinc-400 line-clamp-1">SCNX Automated Live Feed</p>
                                </div>

                                {/* Discord Chat Stream container */}
                                <div className="p-4 bg-[#36393f] min-h-[220px] space-y-4">
                                  
                                  {/* Channel Start Indicator */}
                                  <div className="space-y-1">
                                    <div className="w-8 h-8 rounded-full bg-[#4f545c] flex items-center justify-center text-white font-bold text-sm">#</div>
                                    <h4 className="text-white text-xs font-bold pt-1">Welcome to #{welcomerSubTab === 'join' ? 'welcomes' : welcomerSubTab === 'leave' ? 'goodbyes' : 'boosts-feed'}!</h4>
                                    <p className="text-[10px] text-zinc-400">This is the start of the #{welcomerSubTab === 'join' ? 'welcomes' : welcomerSubTab === 'leave' ? 'goodbyes' : 'boosts-feed'} channel history feed.</p>
                                  </div>

                                  {/* Simulated Bot Welcome greeting */}
                                  <div className="pt-3 border-t border-[#40444b] flex gap-3 items-start animate-fadeIn">
                                    <img 
                                      src="https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=100" 
                                      alt="Bot" 
                                      className="w-8 h-8 rounded-full shrink-0 object-cover" 
                                    />
                                    <div className="space-y-2 w-full text-zinc-300">
                                      <div className="flex items-center gap-1.5">
                                        <span className="text-xs font-bold text-white hover:underline cursor-pointer">SCNX Sentinel</span>
                                        <span className="bg-[#5865f2] text-white text-[8px] font-bold px-1 py-0.5 rounded font-mono">BOT</span>
                                        <span className="text-[9px] text-zinc-400">Today at 12:44 PM</span>
                                      </div>

                                      {/* Mock Rendered Output of active alternate greeting variant */}
                                      {(() => {
                                        const eventKey = welcomerSubTab === 'join' ? 'joinEvent' : welcomerSubTab === 'leave' ? 'leaveEvent' : welcomerSubTab === 'boost' ? 'boostEvent' : 'unboostEvent';
                                        const eventConfig = localModules.welcomer?.[eventKey] || { enabled: true, messages: [] };
                                        const messages = eventConfig.messages || [];
                                        const idx = welcomerPreviewIndex[welcomerSubTab] ?? 0;
                                        const currentMsg = messages[idx] || null;

                                        const parsePlaceholders = (text: string) => {
                                          if (!text) return '';
                                          return text
                                            .replace(/{user\.mention}/g, '@Claudio_VIP')
                                            .replace(/{user\.username}/g, 'Claudio_VIP')
                                            .replace(/{user}/g, '@Claudio_VIP')
                                            .replace(/{server\.name}/g, 'The SCNX Syndicate')
                                            .replace(/{guild}/g, 'The SCNX Syndicate')
                                            .replace(/{server\.member_count}/g, '4,289')
                                            .replace(/{memberCount}/g, '4,289')
                                            .replace(/{server\.boost_level}/g, '3');
                                        };

                                        if (!eventConfig.enabled) {
                                          return <p className="text-[10px] italic text-zinc-500">Event disabled. Toggle above to see logs.</p>;
                                        }

                                        if (!currentMsg) {
                                          return <p className="text-[10px] italic text-zinc-500">No variant greetings added. Click Add Variant above!</p>;
                                        }

                                        return (
                                          <div className="space-y-2 pointer-events-none">
                                            {currentMsg.type === 'text' ? (
                                              <p className="text-xs text-[#dcddde] whitespace-pre-wrap leading-relaxed">
                                                {parsePlaceholders(currentMsg.text || '')}
                                              </p>
                                            ) : (
                                              /* Simulated discord embed look */
                                              <div 
                                                className="bg-[#2f3136] rounded border-l-4 max-w-sm p-3.5 space-y-2 text-xs"
                                                style={{ borderLeftColor: currentMsg.embed?.color || '#3b82f6' }}
                                              >
                                                {currentMsg.embed?.author && (
                                                  <span className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider block">
                                                    {parsePlaceholders(currentMsg.embed.author)}
                                                  </span>
                                                )}
                                                
                                                {currentMsg.embed?.title && (
                                                  <h5 className="font-bold text-white text-[11px] block text-wrap">
                                                    {parsePlaceholders(currentMsg.embed.title)}
                                                  </h5>
                                                )}

                                                {currentMsg.embed?.description && (
                                                  <p className="text-[10px] text-[#dcddde] leading-relaxed whitespace-pre-wrap">
                                                    {parsePlaceholders(currentMsg.embed.description)}
                                                  </p>
                                                )}

                                                {currentMsg.embed?.thumbnail && (
                                                  <div className="flex justify-end pt-1">
                                                    <img src={currentMsg.embed.thumbnail} alt="Thumbnail preview" className="w-12 h-12 rounded object-cover max-h-12 border border-zinc-800" setError={(e:any) => e.target.style.display='none'} />
                                                  </div>
                                                )}

                                                {currentMsg.embed?.image && (
                                                  <img src={currentMsg.embed.image} alt="Banner preview" className="w-full rounded mt-2 max-h-24 object-cover border border-zinc-850" />
                                                )}

                                                {currentMsg.embed?.footer && (
                                                  <span className="text-[8px] text-zinc-500 block pt-1 border-t border-[#40444b]/40">
                                                    {parsePlaceholders(currentMsg.embed.footer)}
                                                  </span>
                                                )}
                                              </div>
                                            )}

                                            {/* Button component simulator below message if join event and buttons are enabled */}
                                            {welcomerSubTab === 'join' && localModules.welcomer?.welcomeButton?.enabled && (
                                              <div className="pt-1 flex">
                                                <button
                                                  type="button"
                                                  className={`px-3 py-1.5 text-[9px] font-bold rounded flex items-center gap-1 shadow-sm text-white ${
                                                    localModules.welcomer.welcomeButton.style === 'success' 
                                                      ? 'bg-[#248046] hover:bg-[#1a6535]' 
                                                      : localModules.welcomer.welcomeButton.style === 'primary'
                                                      ? 'bg-[#5865f2] hover:bg-[#4752c4]'
                                                      : localModules.welcomer.welcomeButton.style === 'danger'
                                                      ? 'bg-[#da373c] hover:bg-[#a92b2f]'
                                                      : 'bg-[#4f545c] hover:bg-[#686d73]'
                                                  }`}
                                                >
                                                  <span>{localModules.welcomer.welcomeButton.label || 'Say Hello 👋'}</span>
                                                </button>
                                              </div>
                                            )}
                                          </div>
                                        );
                                      })()}

                                    </div>
                                  </div>

                                </div>
                              </div>

                              {/* Auto roles status card list */}
                              <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-900 space-y-2">
                                <span className="text-[9px] font-bold uppercase text-zinc-500 font-mono block">Mock System Processing Pipeline</span>
                                <div className="space-y-1.5 text-[10px] font-mono leading-none">
                                  {localModules.welcomer?.autoRoles?.joinRoles ? (
                                    <div className="flex items-center gap-2 text-emerald-400">
                                      <CheckCircle className="w-3 h-3 shrink-0" />
                                      <span>On entry, grant: <b className="text-zinc-200">{localModules.welcomer.autoRoles.joinRoles}</b></span>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-2 text-zinc-500">
                                      <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full shrink-0"></div>
                                      <span>No instant join roles configured</span>
                                    </div>
                                  )}

                                  {localModules.welcomer?.autoRoles?.gateType === 'screening' && (
                                    <div className="flex items-center gap-2 text-cyan-400">
                                      <CheckCircle className="w-3 h-3 shrink-0" />
                                      <span>Screening Enforcement active (Gate delay hold)</span>
                                    </div>
                                  )}
                                  
                                  {localModules.welcomer?.autoRoles?.gateType === 'delay' && (
                                    <div className="flex items-center gap-2 text-cyan-400">
                                      <CheckCircle className="w-3 h-3 shrink-0" />
                                      <span>Post-join timer delay active ({localModules.welcomer.autoRoles.gateDelayMinutes || 5} min check)</span>
                                    </div>
                                  )}

                                  {localModules.welcomer?.retention?.cleanupOnLeave && (
                                    <div className="flex items-center gap-2 text-orange-400">
                                      <CheckCircle className="w-3 h-3 shrink-0" />
                                      <span>Grace cleanup guard active ({localModules.welcomer.retention.gracePeriodDays || 7}d auto-clean)</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                            </div>
                          </div>

                        </div>
                      ) : (
                        /* developer_hub SubTab: Database JSON Schema & Discord.js v14 Implementation code block */
                        <div className="space-y-6 animate-fadeIn font-mono" id="scnx-custom-development-hub">
                          
                          <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 p-6 rounded-3xl border border-zinc-900 space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                <span className="px-2 py-0.5 bg-zinc-850 text-emerald-400 border border-zinc-800 text-[8px] font-bold rounded">SCNX SDK Premium API</span>
                                <h5 className="text-xs font-bold text-white uppercase tracking-tight">Enterprise Database Schema Definition</h5>
                                <p className="text-[10px] text-zinc-500 font-sans">Optimal Mongo / Postgres JSON struct schema saved inside of Firestore/SQL configs for your backend process daemon matching exact user dashboard criteria.</p>
                              </div>
                            </div>

                            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 relative">
                              <pre className="text-[10px] text-zinc-300 leading-normal font-mono overflow-x-auto whitespace-pre">
{JSON.stringify({
  welcomer: {
    enabled: localModules.welcomer?.enabled || false,
    joinEvent: localModules.welcomer?.joinEvent || {},
    leaveEvent: localModules.welcomer?.leaveEvent || {},
    boostEvent: localModules.welcomer?.boostEvent || {},
    unboostEvent: localModules.welcomer?.unboostEvent || {},
    retention: localModules.welcomer?.retention || {},
    welcomeButton: localModules.welcomer?.welcomeButton || {},
    autoRoles: localModules.welcomer?.autoRoles || {}
  }
}, null, 2)}
                              </pre>
                            </div>
                          </div>

                          <div className="bg-[#18181b] p-6 rounded-3xl border border-zinc-900 space-y-4">
                            <div className="space-y-1">
                              <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[8px] font-bold rounded">discord.js v14 Gateway</span>
                              <h5 className="text-xs font-bold text-white uppercase tracking-tight">Production bot handler listener node (.js / .ts)</h5>
                              <p className="text-[10px] text-zinc-500 font-sans">Full pipeline event logic demonstrating intents, guildMemberUpdate, members screening verification, randomized selection, button interact loops, and database cleaning.</p>
                            </div>

                            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 overflow-x-auto text-[10px] leading-relaxed text-zinc-400 space-y-3">
                              <div>
                                <span className="text-[#f47fff] font-bold">// 1. MANDATORY REQUIRED BOT GATEWAY INTENTS</span>
                                <pre className="text-emerald-400 text-[9px] mt-1">
{`const { Client, GatewayIntentBits, Partials, EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } = require('discord.js');

const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers, // CRITICAL: Required for joins, leaves and boost checks!
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.GuildMember, Partials.User]
});`}
                                </pre>
                              </div>

                              <div className="pt-2 border-t border-zinc-900">
                                <span className="text-[#f47fff] font-bold">// 2. DYNAMIC RANDOMIZED ALTERNATIVE COMPILER PIPELINE</span>
                                <pre className="text-blue-300 text-[9px] mt-1">
{`function compileMessage(member, rawText, schema) {
  if (!rawText) return '';
  return rawText
    .replace(/{user\\.mention}/g, member.toString())
    .replace(/{user\\.username}/g, member.user.username)
    .replace(/{user}/g, member.toString())
    .replace(/{server\\.name}/g, member.guild.name)
    .replace(/{guild}/g, member.guild.name)
    .replace(/{server\\.member_count}/g, member.guild.memberCount.toString())
    .replace(/{memberCount}/g, member.guild.memberCount.toString())
    .replace(/{server\\.boost_count}/g, member.guild.premiumSubscriptionCount?.toString() || '0')
    .replace(/{server\\.boost_level}/g, member.guild.premiumTier?.toString() || '0');
}`}
                                </pre>
                              </div>

                              <div className="pt-2 border-t border-zinc-900">
                                <span className="text-[#f47fff] font-bold">// 3. MEMBER JOIN (WELCOME), AUTO-ROLE GATES, AND DELAYS HANDLER</span>
                                <pre className="text-zinc-300 text-[9px] mt-1">
{`bot.on('guildMemberAdd', async (member) => {
  const config = await db.getGuildConfig(member.guild.id);
  if (!config?.welcomer?.enabled || !config.welcomer.joinEvent?.enabled) return;

  const joinCfg = config.welcomer.joinEvent;
  
  // A. Dispatch message announcements (Channel or DM)
  if (joinCfg.messages?.length > 0) {
    // 4. RANDOMIZED VARIETY SELECTION
    const randomMsg = joinCfg.messages[Math.floor(Math.random() * joinCfg.messages.length)];
    const payload = {};
    
    if (randomMsg.type === 'text') {
      payload.content = compileMessage(member, randomMsg.text, config);
    } else if (randomMsg.type === 'embed' && randomMsg.embed) {
      const embed = new EmbedBuilder()
        .setColor(randomMsg.embed.color || '#3b82f6');
      if (randomMsg.embed.title) embed.setTitle(compileMessage(member, randomMsg.embed.title, config));
      if (randomMsg.embed.description) embed.setDescription(compileMessage(member, randomMsg.embed.description, config));
      if (randomMsg.embed.author) embed.setAuthor({ name: compileMessage(member, randomMsg.embed.author, config) });
      if (randomMsg.embed.thumbnail) embed.setThumbnail(randomMsg.embed.thumbnail);
      if (randomMsg.embed.image) embed.setImage(randomMsg.embed.image);
      if (randomMsg.embed.footer) embed.setFooter({ text: compileMessage(member, randomMsg.embed.footer, config) });
      payload.embeds = [embed];
    }

    // 6. INTERACTIVE WELCOME BUTTON INJECTION
    if (config.welcomer.welcomeButton?.enabled) {
      const button = new ButtonBuilder()
        .setCustomId(\`say_hello_\${member.id}\`)
        .setLabel(config.welcomer.welcomeButton.label || 'Say Hello 👋')
        .setStyle(ButtonStyle.Success);
      const row = new ActionRowBuilder().addComponents(button);
      payload.components = [row];
    }

    if (joinCfg.sendChannel && joinCfg.channelName) {
      const channel = member.guild.channels.cache.find(c => c.name === joinCfg.channelName && c.isTextBased());
      if (channel) {
        const sent = await channel.send(payload);
        // Track for 5. RETENTION & CLEANUP grace deletions
        await db.saveWelcomeLog(member.guild.id, member.id, sent.id, channel.id);
      }
    }

    if (joinCfg.sendDm) {
      try { await member.send(payload); } catch (e) { console.log('Member DM is locked.'); }
    }
  }

  // B. 7. INITIATE AUTOMATED MULTI-STAGE ROLE ENGINE
  const roleCfg = config.welcomer.autoRoles;
  if (roleCfg?.joinRoles) {
    const rolesToGive = roleCfg.joinRoles.split(',').map(r => r.trim());
    const resolveRoles = rolesToGive.map(name => member.guild.roles.cache.find(r => r.name === name)).filter(Boolean);

    if (resolveRoles.length > 0) {
      if (roleCfg.gateType === 'screening' && member.pending) {
        // Hold. Roles will be granted later via guildMemberUpdate (Gate Check passed)!
      } else if (roleCfg.gateType === 'delay' && roleCfg.gateDelayMinutes > 0) {
        setTimeout(async () => {
          try {
            await member.roles.add(resolveRoles);
          } catch (e) { console.error('Delayed assignment error', e); }
        }, roleCfg.gateDelayMinutes * 60000);
      } else {
        await member.roles.add(resolveRoles);
      }
    }
  }
});`}
                                </pre>
                              </div>

                              <div className="pt-2 border-t border-zinc-900">
                                <span className="text-[#f47fff] font-bold">// 4. GUILD MEMBER UPDATE (MEMBERSHIP SCREENING PASS) LOGIC FILTER</span>
                                <pre className="text-zinc-300 text-[9px] mt-1">
{`bot.on('guildMemberUpdate', async (oldMember, newMember) => {
  // Catch membership screening verification pass
  if (oldMember.pending && !newMember.pending) {
    const config = await db.getGuildConfig(newMember.guild.id);
    const roleCfg = config?.welcomer?.autoRoles;
    if (roleCfg?.gateType === 'screening' && roleCfg.joinRoles) {
      const roles = roleCfg.joinRoles.split(',').map(r => r.trim());
      const roleObjects = roles.map(name => newMember.guild.roles.cache.find(r => r.name === name)).filter(Boolean);
      if (roleObjects.length > 0) {
        await newMember.roles.add(roleObjects);
      }
    }
  }

  // C. SERVER BOOST AND UNBOOST LISTENERS
  const oldPremium = oldMember.premiumSince;
  const newPremium = newMember.premiumSince;
  const config = await db.getGuildConfig(newMember.guild.id);
  const boostRoles = config?.welcomer?.autoRoles?.boostRoles?.split(',').map(r => r.trim()).filter(Boolean);

  if (!oldPremium && newPremium) {
    // Member newly boosted! Give Boost roles
    if (boostRoles?.length > 0) {
      const roleObjects = boostRoles.map(name => newMember.guild.roles.cache.find(r => r.name === name)).filter(Boolean);
      await newMember.roles.add(roleObjects);
    }
    // Dispatch on Server Boost custom embeds
    if (config?.welcomer?.boostEvent?.enabled) {
      // (Similar random message payload compiler compiled and dispatched to targets)
    }
  } else if (oldPremium && !newPremium) {
    // Boost lost (unboosted)! Remove boost roles
    if (boostRoles?.length > 0) {
      const roleObjects = boostRoles.map(name => newMember.guild.roles.cache.find(r => r.name === name)).filter(Boolean);
      await newMember.roles.remove(roleObjects);
    }
    // Dispatch lost boost notification embeds
    if (config?.welcomer?.unboostEvent?.enabled) {
      // (Compile and dispatch to target channels)
    }
  }
});`}
                                </pre>
                              </div>

                              <div className="pt-2 border-t border-[#313135]">
                                <span className="text-[#f47fff] font-bold">// 5. MEMBER LEAVE (DELETION DEPART & CLEANUP) GRACE CONTROL PIPELINE</span>
                                <pre className="text-zinc-300 text-[9px] mt-1">
{`bot.on('guildMemberRemove', async (member) => {
  const config = await db.getGuildConfig(member.guild.id);
  if (!config?.welcomer?.enabled) return;

  // A. Dispatch goodbye messages
  if (config.welcomer.leaveEvent?.enabled) {
    // (Compilers and dispatch messages arrays at random)
  }

  // B. Retention grace period cleanups
  if (config.welcomer.retention?.cleanupOnLeave) {
    const log = await db.getWelcomeLog(member.guild.id, member.id);
    if (log) {
      const ageMs = Date.now() - log.createdAt;
      const gracePeriodMs = (config.welcomer.retention.gracePeriodDays || 7) * 24 * 60 * 60 * 1000;
      
      if (ageMs < gracePeriodMs) {
        // Grace period validation checker passed! Spotlessly purge
        const channel = member.guild.channels.cache.get(log.channelId);
        if (channel) {
          try {
            const msg = await channel.messages.fetch(log.messageId);
            if (msg) await msg.delete();
          } catch (e) { console.error('Grace deletion failed (message already removed or missing edit perm)', e); }
        }
      }
    }
  }
});`}
                                </pre>
                              </div>
                            </div>

                          </div>
                        </div>
                      )}

                    </div>
                  )}

                  {activeMeta.key === 'economy' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Currency Emblem Name</label>
                          <input
                            type="text"
                            value={localModules.economy?.currencyName || ''}
                            onChange={(e) => updateLocalField('economy', 'currencyName', e.target.value)}
                            placeholder="e.g. Coins, Rubies, Gold"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Daily reward credit allowance</label>
                          <input
                            type="number"
                            value={localModules.economy?.dailyAmount || 0}
                            onChange={(e) => updateLocalField('economy', 'dailyAmount', parseInt(e.target.value) || 100)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Starting balance</label>
                          <input
                            type="number"
                            value={localModules.economy?.startingBalance || 0}
                            onChange={(e) => updateLocalField('economy', 'startingBalance', parseInt(e.target.value) || 250)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Daily Cooldown (Minutes)</label>
                          <input
                            type="number"
                            value={localModules.economy?.cooldownMinutes || 0}
                            onChange={(e) => updateLocalField('economy', 'cooldownMinutes', parseInt(e.target.value) || 1440)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Casino Gambling Win Rate (%)</label>
                          <input
                            type="number"
                            min="1"
                            max="99"
                            value={localModules.economy?.gambleWinRate || 48}
                            onChange={(e) => updateLocalField('economy', 'gambleWinRate', parseInt(e.target.value) || 48)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      {/* Currency trading */}
                      <label 
                        onClick={() => updateLocalField('economy', 'allowTransfer', !localModules.economy?.allowTransfer)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4.5 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.economy?.allowTransfer ? (
                          <CheckSquare className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">Enable Currency Trading</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Allow users to pay or transfer coin credits between each other inside server guilds.</span>
                        </div>
                      </label>
                    </div>
                  )}

                  {activeMeta.key === 'music' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider font-mono">Default Auditory Level (0 - 100)</label>
                        <input
                          type="range"
                          min="1"
                          max="100"
                          value={localModules.music?.defaultVolume || 70}
                          onChange={(e) => updateLocalField('music', 'defaultVolume', parseInt(e.target.value) || 70)}
                          className="w-full accent-white"
                        />
                        <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1">
                          <span>Whisper (1%)</span>
                          <span className="text-white font-bold">{localModules.music?.defaultVolume}% Amplitude</span>
                          <span>Max volume (100%)</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Maximum Track Queue Limits</label>
                          <input
                            type="number"
                            value={localModules.music?.maxQueueSize || 0}
                            onChange={(e) => updateLocalField('music', 'maxQueueSize', parseInt(e.target.value) || 20)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Designated DJ Role Name</label>
                          <input
                            type="text"
                            value={localModules.music?.djRoleName || ''}
                            onChange={(e) => updateLocalField('music', 'djRoleName', e.target.value)}
                            placeholder="e.g. DJ, Audio Controller"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      {/* DJ restrict */}
                      <label 
                        onClick={() => updateLocalField('music', 'djOnlyMode', !localModules.music?.djOnlyMode)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4.5 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.music?.djOnlyMode ? (
                          <CheckSquare className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">DJ Role Priority Control</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Only users possessing custom designated DJ roles are permitted to rearrange, flush, or delete active tracks.</span>
                        </div>
                      </label>

                      {/* Music Autoplay */}
                      <label 
                        onClick={() => updateLocalField('music', 'autoPlay', !localModules.music?.autoPlay)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4.5 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.music?.autoPlay ? (
                          <CheckSquare className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">Intelligent Queue Autoplay</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Play related acoustic tracks automatically using YouTube/Spotify matches when the bot queue runs empty.</span>
                        </div>
                      </label>

                      {/* Karaoke Mode */}
                      <label 
                        onClick={() => updateLocalField('music', 'karaokeMode', !localModules.music?.karaokeMode)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4.5 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.music?.karaokeMode ? (
                          <CheckSquare className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">Karaoke Acoustic Filter</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Enable real-time high-pass vocal suppression filters so users can sing along.</span>
                        </div>
                      </label>
                    </div>
                  )}

                  {activeMeta.key === 'aiChat' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">System Prime Directive Prompt</label>
                        <p className="text-[10px] text-zinc-500 mb-2">Configure the personal identity, behavioral boundaries, and tone of the Gemini voice responder.</p>
                        <textarea
                          rows={3}
                          value={localModules.aiChat?.systemPrompt || ''}
                          onChange={(e) => updateLocalField('aiChat', 'systemPrompt', e.target.value)}
                          placeholder="You are an artificial bot sentinel..."
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Allowed Channels</label>
                          <input
                            type="text"
                            value={localModules.aiChat?.allowedChannels || ''}
                            onChange={(e) => updateLocalField('aiChat', 'allowedChannels', e.target.value)}
                            placeholder="e.g. general, ai-chat"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Gemini Model Preset</label>
                          <select
                            value={localModules.aiChat?.modelAlias || 'gemini-2.5-flash'}
                            onChange={(e) => updateLocalField('aiChat', 'modelAlias', e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white font-mono focus:outline-none focus:border-zinc-500"
                          >
                            <option value="gemini-2.5-flash">Gemini 2.5 Flash (Ultra-Fast)</option>
                            <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep reasoning)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Creativity Temp ({localModules.aiChat?.temperature || 0.7})</label>
                          <input
                            type="range"
                            min="0.1"
                            max="1.5"
                            step="0.05"
                            value={localModules.aiChat?.temperature || 0.7}
                            onChange={(e) => updateLocalField('aiChat', 'temperature', parseFloat(e.target.value) || 0.7)}
                            className="w-full accent-white"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Max token response limits</label>
                          <input
                            type="number"
                            value={localModules.aiChat?.responseMaxTokens || 400}
                            onChange={(e) => updateLocalField('aiChat', 'responseMaxTokens', parseInt(e.target.value) || 400)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Chat Trigger Command Prefix</label>
                          <input
                            type="text"
                            value={localModules.aiChat?.triggerKeyword || ''}
                            onChange={(e) => updateLocalField('aiChat', 'triggerKeyword', e.target.value)}
                            placeholder="e.g. eqns, ask, gemini"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                        
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Daily Quota Per User</label>
                          <input
                            type="number"
                            value={localModules.aiChat?.userQuotaLimit ?? 50}
                            onChange={(e) => updateLocalField('aiChat', 'userQuotaLimit', parseInt(e.target.value) || 0)}
                            placeholder="e.g. 50 (0 for unlimited)"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'reactionRoles' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Channel Selector</label>
                          <input
                            type="text"
                            value={localModules.reactionRoles?.channelName || ''}
                            onChange={(e) => updateLocalField('reactionRoles', 'channelName', e.target.value)}
                            placeholder="e.g. self-roles, choose-roles"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Message ID Reference</label>
                          <input
                            type="text"
                            value={localModules.reactionRoles?.messageId || ''}
                            onChange={(e) => updateLocalField('reactionRoles', 'messageId', e.target.value)}
                            placeholder="e.g. 112233445566778899"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Reaction Emoji Role Mappings</label>
                        <p className="text-[10px] text-zinc-500 mb-2">Configure mapping rules separated by commas in <code className="text-zinc-300 font-mono">emoji:RoleName</code> syntax.</p>
                        <textarea
                          rows={3}
                          value={localModules.reactionRoles?.rolesMap || ''}
                          onChange={(e) => updateLocalField('reactionRoles', 'rolesMap', e.target.value)}
                          placeholder="🚀:Premium Member, 👍:Verified Member, 🎮:Gamer, 📢:Announcements"
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'autoLogging' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Audit Log Feed Channel Name</label>
                        <input
                          type="text"
                          value={localModules.autoLogging?.logChannelName || ''}
                          onChange={(e) => updateLocalField('autoLogging', 'logChannelName', e.target.value)}
                          placeholder="e.g. audit-logs, mod-feed"
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* message edits */}
                        <label 
                          onClick={() => updateLocalField('autoLogging', 'logMessageEdits', !localModules.autoLogging?.logMessageEdits)}
                          className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                        >
                          {localModules.autoLogging?.logMessageEdits ? (
                            <CheckSquare className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <span className="text-xs font-bold uppercase text-white block font-mono">Log Message Edits</span>
                            <span className="text-[9px] text-zinc-500 mt-0.5 block">Log updated speech texts.</span>
                          </div>
                        </label>

                        {/* message deletes */}
                        <label 
                          onClick={() => updateLocalField('autoLogging', 'logMessageDeletions', !localModules.autoLogging?.logMessageDeletions)}
                          className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                        >
                          {localModules.autoLogging?.logMessageDeletions ? (
                            <CheckSquare className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <span className="text-xs font-bold uppercase text-white block font-mono">Log Message Deletions</span>
                            <span className="text-[9px] text-zinc-500 mt-0.5 block">Log deleted materials.</span>
                          </div>
                        </label>

                        {/* joins leaves */}
                        <label 
                          onClick={() => updateLocalField('autoLogging', 'logMemberJoins', !localModules.autoLogging?.logMemberJoins)}
                          className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                        >
                          {localModules.autoLogging?.logMemberJoins ? (
                            <CheckSquare className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <span className="text-xs font-bold uppercase text-white block font-mono">Log Member Transitions</span>
                            <span className="text-[9px] text-zinc-500 mt-0.5 block">Log leaves and entry audits.</span>
                          </div>
                        </label>

                        {/* voice update */}
                        <label 
                          onClick={() => updateLocalField('autoLogging', 'logVoiceState', !localModules.autoLogging?.logVoiceState)}
                          className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                        >
                          {localModules.autoLogging?.logVoiceState ? (
                            <CheckSquare className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <span className="text-xs font-bold uppercase text-white block font-mono">Log Voice Activity</span>
                            <span className="text-[9px] text-zinc-500 mt-0.5 block">Log users entering voice corridors.</span>
                          </div>
                        </label>
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'tickets' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Guild Channel Category</label>
                          <input
                            type="text"
                            value={localModules.tickets?.categoryName || ''}
                            onChange={(e) => updateLocalField('tickets', 'categoryName', e.target.value)}
                            placeholder="e.g. Support Tickets"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Interactive Button Caption</label>
                          <input
                            type="text"
                            value={localModules.tickets?.buttonLabel || ''}
                            onChange={(e) => updateLocalField('tickets', 'buttonLabel', e.target.value)}
                            placeholder="e.g. 📩 Open Support Ticket"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Whitelisted Support Staff Roles</label>
                          <input
                            type="text"
                            value={localModules.tickets?.supportRoleName || ''}
                            onChange={(e) => updateLocalField('tickets', 'supportRoleName', e.target.value)}
                            placeholder="Comma-separated e.g. Support, Moderator"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Transcript Feed Log Channel</label>
                          <input
                            type="text"
                            value={localModules.tickets?.logChannelName || ''}
                            onChange={(e) => updateLocalField('tickets', 'logChannelName', e.target.value)}
                            placeholder="e.g. ticket-logs"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Welcome Embed Greeting Template</label>
                        <p className="text-[10px] text-zinc-500 mb-2">Automated instructions printed inside the ticket room on initialization. Support <code className="text-zinc-300 font-mono">{`{user}`}</code> variable.</p>
                        <textarea
                          rows={3}
                          value={localModules.tickets?.welcomeMessageTemplate || ''}
                          onChange={(e) => updateLocalField('tickets', 'welcomeMessageTemplate', e.target.value)}
                          placeholder="Thank you for reaching out {user}. Our staff members will assist you shortly!"
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      {/* Transcripts toggle */}
                      <label 
                        onClick={() => updateLocalField('tickets', 'transcriptsEnabled', !localModules.tickets?.transcriptsEnabled)}
                        className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                      >
                        {localModules.tickets?.transcriptsEnabled ? (
                          <CheckSquare className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className="text-xs font-bold uppercase text-white block font-mono">Generate HTML Transcripts on Close</span>
                          <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Instantly compile and log a searchable chat visual log after tickets are purged by assistants.</span>
                        </div>
                      </label>

                      {/* Discord Mock render preview */}
                      <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl space-y-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Visual Dashboard Live Preview</span>
                          <span className="px-2 py-0.5 text-[8px] uppercase tracking-wider bg-zinc-900 text-zinc-500 font-bold rounded-md">Live Render</span>
                        </div>
                        <div className="bg-[#2f3136] p-4.5 rounded-xl border-l-[4px] border-emerald-500 relative shadow-sm">
                          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-zinc-200">
                            <span className="w-5 h-5 border border-emerald-500 bg-emerald-500/10 rounded-full flex items-center justify-center text-[9px] text-emerald-300 font-bold">BOT</span>
                            <span>Guild Support Sentinel</span>
                          </div>
                          <p className="text-sm font-semibold text-white/95 leading-relaxed">{localModules.tickets?.welcomeMessageTemplate?.replace('{user}', '@Requester')}</p>
                          <div className="mt-4 flex gap-2">
                            <button className="px-3.5 py-1.5 bg-[#4f545c]/50 hover:bg-[#4f545c] text-xs font-bold text-white rounded flex items-center gap-1.5 transition">
                              🔒 Close Issue
                            </button>
                            <button className="px-3.5 py-1.5 bg-[#4f545c]/50 hover:bg-[#4f545c] text-xs font-bold text-white rounded flex items-center gap-1.5 transition">
                              📄 Transcript
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'suggestions' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Ideas Output Channel</label>
                          <input
                            type="text"
                            value={localModules.suggestions?.channelName || ''}
                            onChange={(e) => updateLocalField('suggestions', 'channelName', e.target.value)}
                            placeholder="e.g. suggestions"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Results Log Channel</label>
                          <input
                            type="text"
                            value={localModules.suggestions?.resultsChannelName || ''}
                            onChange={(e) => updateLocalField('suggestions', 'resultsChannelName', e.target.value)}
                            placeholder="e.g. suggestion-logs"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Upvote & Downvote Emojis</label>
                        <p className="text-[10px] text-zinc-500 mb-2">Configure custom reaction buttons for voting. SCNX defaults are Upvote: 👍, Downvote: 👎</p>
                        <input
                          type="text"
                          value={localModules.suggestions?.voteEmojis || '👍,👎'}
                          onChange={(e) => updateLocalField('suggestions', 'voteEmojis', e.target.value)}
                          placeholder="e.g. 👍,👎 or 🔺,🔻"
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Thread creation */}
                        <label 
                          onClick={() => updateLocalField('suggestions', 'autoCreateThreads', !localModules.suggestions?.autoCreateThreads)}
                          className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                        >
                          {localModules.suggestions?.autoCreateThreads ? (
                            <CheckSquare className="w-5 h-5 text-yellow-400 mt-0.5 shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <span className="text-xs font-bold uppercase text-white block font-mono">Auto Create Forum Threads</span>
                            <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Initialize custom discussion lobbies below every idea automatically to keep clean logs.</span>
                          </div>
                        </label>

                        {/* Anonymous trigger */}
                        <label 
                          onClick={() => updateLocalField('suggestions', 'anonymousAllowed', !localModules.suggestions?.anonymousAllowed)}
                          className="flex items-start gap-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer transition select-none"
                        >
                          {localModules.suggestions?.anonymousAllowed ? (
                            <CheckSquare className="w-5 h-5 text-yellow-400 mt-0.5 shrink-0" />
                          ) : (
                            <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <span className="text-xs font-bold uppercase text-white block font-mono">Allow Anonymous submissions</span>
                            <span className="text-[10px] text-zinc-500 leading-normal mt-1 block">Permit shy users to provide server ideas anonymously through modals.</span>
                          </div>
                        </label>
                      </div>

                      {/* Discord Mock render preview */}
                      <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl space-y-3.5" id="suggest-preview">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Interactive Member Voting Preview</span>
                          <span className="px-2 py-0.5 text-[8px] uppercase tracking-wider bg-zinc-900 text-zinc-500 font-bold rounded-md">Live Render</span>
                        </div>
                        <div className="bg-[#2f3136] p-4.5 rounded-xl border-l-[4px] border-yellow-400 relative shadow-sm">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold text-zinc-200">💡 Suggestion #204</span>
                            <span className="px-1.5 py-0.5 bg-[#4f545c]/30 text-[9px] text-[#b9bbbe] uppercase rounded font-bold">Pending Review</span>
                          </div>
                          <div className="space-y-1 mb-4">
                            <span className="text-[10px] font-bold text-[#b9bbbe] uppercase font-mono tracking-wider block font-semibold">Submitted By</span>
                            <span className="text-xs text-white block select-none">@GamerBoyX69 (Or Anonymous)</span>
                            <span className="text-[10px] font-bold text-[#b9bbbe] uppercase font-mono tracking-wider block mt-3 font-semibold">Proposal</span>
                            <p className="text-sm font-semibold text-white/95 leading-relaxed">Add a dynamic coin reward boost in our server economy whenever users win server-wide trivia gaming events!</p>
                          </div>
                          <div className="flex gap-2">
                            {localModules.suggestions?.voteEmojis?.split(',').map((emoji: string, idx: number) => (
                              <button key={idx} type="button" className="px-3.5 py-1.5 bg-[#36393f] hover:bg-[#32353b] text-xs font-bold text-white rounded-lg flex items-center gap-1.5 border border-[#202225] transition select-none">
                                <span>{emoji}</span>
                                <span className="font-mono text-zinc-400">12</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'applicationSystem' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Apply channel room name</label>
                          <input
                            type="text"
                            value={localModules.applicationSystem?.applyChannelName || ''}
                            onChange={(e) => updateLocalField('applicationSystem', 'applyChannelName', e.target.value)}
                            placeholder="e.g. apply-here"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Staff Review channel Feed</label>
                          <input
                            type="text"
                            value={localModules.applicationSystem?.reviewChannelName || ''}
                            onChange={(e) => updateLocalField('applicationSystem', 'reviewChannelName', e.target.value)}
                            placeholder="e.g. staff-applications"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Accepted Auto-Role Assignment</label>
                          <input
                            type="text"
                            value={localModules.applicationSystem?.acceptedRoleName || ''}
                            onChange={(e) => updateLocalField('applicationSystem', 'acceptedRoleName', e.target.value)}
                            placeholder="e.g. Moderator Support"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        {/* Verification bypass lock */}
                        <div className="space-y-1.5 pt-4">
                          <label 
                            onClick={() => updateLocalField('applicationSystem', 'requireVerification', !localModules.applicationSystem?.requireVerification)}
                            className="flex items-start gap-3 bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-3 rounded-xl cursor-pointer transition select-none"
                          >
                            {localModules.applicationSystem?.requireVerification ? (
                              <CheckSquare className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                            ) : (
                              <Square className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />
                            )}
                            <div>
                              <span className="text-xs font-bold uppercase text-white block font-mono">Require Verified role to Apply</span>
                              <span className="text-[10px] text-zinc-500 block mt-0.5">Applicant must proceed captcha checks first.</span>
                            </div>
                          </label>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Custom Application form questions (Comma separated)</label>
                        <p className="text-[10px] text-zinc-500 mb-2">Separate your entry questions using commas. Members will be asked these via interactive modals inside Discord.</p>
                        <textarea
                          rows={3}
                          value={localModules.applicationSystem?.customQuestions || ''}
                          onChange={(e) => updateLocalField('applicationSystem', 'customQuestions', e.target.value)}
                          placeholder="e.g. Why participate?,How active can you be?,Write previous background history."
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      {/* Interactive form preview fields */}
                      <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl space-y-3">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Custom Application Questionnaire Preview</span>
                        <div className="grid grid-cols-1 gap-2.5">
                          {localModules.applicationSystem?.customQuestions?.split(',').map((q: string, idx: number) => (
                            <div key={idx} className="bg-zinc-900/80 p-3 rounded-xl border border-zinc-850">
                              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Question #{idx + 1}</span>
                              <p className="text-xs text-white font-semibold mt-1">{q.trim() || 'Untitled Question'}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMeta.key === 'serverVerification' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Verification Gate Channel</label>
                          <input
                            type="text"
                            value={localModules.serverVerification?.channelName || ''}
                            onChange={(e) => updateLocalField('serverVerification', 'channelName', e.target.value)}
                            placeholder="e.g. verify-here"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Verified Role Granted</label>
                          <input
                            type="text"
                            value={localModules.serverVerification?.roleToGive || ''}
                            onChange={(e) => updateLocalField('serverVerification', 'roleToGive', e.target.value)}
                            placeholder="e.g. Member, Verified"
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Gatekeeper Security Level</label>
                          <select
                            value={localModules.serverVerification?.verificationType || 'button'}
                            onChange={(e) => updateLocalField('serverVerification', 'verificationType', e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white font-mono focus:outline-none focus:border-zinc-500"
                          >
                            <option value="button">Standard Interaction Button (Fastest)</option>
                            <option value="captcha">Interactive DM-Captcha verification challenge</option>
                          </select>
                        </div>
                        
                        <div className="space-y-1 text-xs text-zinc-500 md:pt-4">
                          <span className="font-bold text-zinc-400 block font-mono">SECURITY ASSURANCE</span>
                          <p className="text-[10px] leading-relaxed">Integrated captcha blocks raid attacks. Real-time temporary restrictions apply until users bypass.</p>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Verification Welcome Embed Instructions</label>
                        <p className="text-[10px] text-zinc-500 mb-2">Instructions printed at the gate greeting newcomers prior to verification checks.</p>
                        <textarea
                          rows={3}
                          value={localModules.serverVerification?.welcomeMessage || ''}
                          onChange={(e) => updateLocalField('serverVerification', 'welcomeMessage', e.target.value)}
                          placeholder="Welcome! Review our general rules and tap verify below to spawn into general discord channels."
                          className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      {/* Discord Mock render preview */}
                      <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl space-y-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono text-xs">Security Verification Mockup Block</span>
                          <span className="px-2 py-0.5 text-[8px] uppercase tracking-wider bg-zinc-900 text-zinc-500 font-bold rounded-md">Live Render</span>
                        </div>
                        <div className="bg-[#2f3136] p-4.5 rounded-xl border-l-[4px] border-orange-500 relative shadow-sm">
                          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-zinc-200">
                            <span className="px-1.5 py-0.5 bg-orange-500/20 text-[9px] text-orange-400 font-black rounded uppercase">Gatekeeper</span>
                            <span>Rules Warden Bot</span>
                          </div>
                          <p className="text-sm font-semibold text-white/95 leading-relaxed mb-4">{localModules.serverVerification?.welcomeMessage}</p>
                          <button type="button" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-xs font-black uppercase text-white rounded flex items-center gap-1.5 shadow transition select-none">
                            🛡️ Complete Verification
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row justify-end gap-3.5" id="focus-actions-row">
                  <button
                    onClick={() => {
                      if (layoutMode === 'bento') {
                        setActiveEditingModule(null);
                      } else {
                        setActiveEditingModule(null);
                      }
                    }}
                    className="w-full sm:w-auto px-5 py-3 border border-zinc-850 hover:bg-zinc-900 hover:text-white rounded-xl text-xs font-semibold text-zinc-400 transition"
                  >
                    Discard Changes
                  </button>
                  <button
                    onClick={handleSaveModules}
                    disabled={isSaving}
                    className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-2.5 shadow transition disabled:opacity-50"
                  >
                    <Save className="w-4 h-4 shrink-0" />
                    <span>{isSaving ? 'Saving...' : 'Save Configuration'}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
