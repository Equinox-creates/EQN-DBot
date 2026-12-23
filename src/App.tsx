// Triggering standard sync
import React, { useState, useEffect } from 'react';
import { Bot, ShieldAlert, LogIn, Disc, AlertCircle, Info, Send, Terminal, Key, Menu, X, LogOut, Cpu, Layers, Link2, Sliders } from 'lucide-react';
import { db, auth } from './lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { DiscordUser, BotConfig, CustomCommand } from './types';

// Import components
import Sidebar from './components/Sidebar';
import DashboardStats from './components/DashboardStats';
import CredentialsPanel from './components/CredentialsPanel';
import CustomCommands from './components/CustomCommands';
import ModulesPanel from './components/ModulesPanel';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function App() {
  const [user, setUser] = useState<DiscordUser | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [botConfig, setBotConfig] = useState<BotConfig | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Persist session locally on startup
  useEffect(() => {
    const cachedUser = localStorage.getItem('aegis_session_user') || localStorage.getItem('eqns_session_user');
    if (cachedUser) {
      try {
        const parsed = JSON.parse(cachedUser);
        setUser(parsed);
      } catch (e) {
        console.error("Failed to parse cached session:", e);
      }
    }
  }, []);

  // Scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Fetch or construct default Bot Configuration from Firestore
  useEffect(() => {
    if (!user) {
      setBotConfig(null);
      return;
    }

    const loadBotConfig = async () => {
      setLoadingConfig(true);
      try {
        const configDocRef = doc(db, 'bots', user.id);
        const docSnap = await getDoc(configDocRef);

        if (docSnap.exists()) {
          setBotConfig(docSnap.data() as BotConfig);
        } else {
          // Construct default bot configuration template
          const defaultConfig: BotConfig = {
            botToken: '',
            clientId: '',
            prefix: '/',
            botName: 'Equinox Studios Bot',
            status: 'offline',
            guildCount: 0,
            customCommands: [],
            invitePermissions: '8',
            uptimeStart: null,
          };
          await setDoc(configDocRef, defaultConfig);
          setBotConfig(defaultConfig);
        }
      } catch (error) {
        console.error("Error loading bot configuration from Firestore:", error);
        handleFirestoreError(error, OperationType.GET, 'bots/' + user.id);
      } finally {
        setLoadingConfig(false);
      }
    };

    loadBotConfig();
  }, [user]);

  // Handle message listener for popup-based OAuth Callback (Standard AI Studio Guideline!)
  useEffect(() => {
    const handleAuthMessage = (event: MessageEvent) => {
      const origin = event.origin;
      // Validate secure local or container URL origin
      if (!origin.endsWith('.run.app') && !origin.includes('localhost') && !origin.includes('127.0.0.1')) {
        return;
      }

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        const authUser = event.data.user as DiscordUser;

        setUser(authUser);
        localStorage.setItem('eqns_session_user', JSON.stringify(authUser));
        localStorage.setItem('aegis_session_user', JSON.stringify(authUser));
        setAuthError('');
      }
    };

    window.addEventListener('message', handleAuthMessage);
    return () => window.removeEventListener('message', handleAuthMessage);
  }, []);

  // Connect Discord Account using standard popup flow
  const handleDiscordConnect = async () => {
    setAuthError('');
    try {
      // 1. Fetch OAuth URL from server API
      let urlEndpoint = '/api/auth/url';

      const response = await fetch(urlEndpoint);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch oauth initialization url from server');
      }

      const { url } = await response.json();

      // 2. Open standard popup window directed to Discord Authorization URL
      const popupWidth = 580;
      const popupHeight = 720;
      const left = window.screen.width / 2 - popupWidth / 2;
      const top = window.screen.height / 2 - popupHeight / 2;

      const authWindow = window.open(
        url,
        'discord_oauth_popup',
        `width=${popupWidth},height=${popupHeight},top=${top},left=${left},scrollbars=yes,resizable=yes`
      );

      if (!authWindow) {
        setAuthError('Popup was blocked by your browser! Please enable popup windows for this site.');
      }
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Connecting with Discord failed.');
    }
  };

  // Sign out
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aegis_session_user');
    localStorage.removeItem('eqns_session_user');
  };

  // Update Bot Configuration Secrets and Options
  const handleSaveConfig = async (updatedConfig: BotConfig) => {
    if (!user) return;
    setSavingConfig(true);
    try {
      const configDocRef = doc(db, 'bots', user.id);
      await setDoc(configDocRef, updatedConfig, { merge: true });
      setBotConfig(updatedConfig);
    } catch (error) {
      console.error("Error saving bot configuration to Firestore:", error);
      handleFirestoreError(error, OperationType.UPDATE, 'bots/' + user.id);
    } finally {
      setSavingConfig(false);
    }
  };

  // Update Custom commands on Firestore
  const handleUpdateCommands = async (newCommands: CustomCommand[]) => {
    if (!user || !botConfig) return;
    const updatedConfig: BotConfig = {
      ...botConfig,
      customCommands: newCommands
    };
    await handleSaveConfig(updatedConfig);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col font-sans" id="app-root">
      {/* If not logged in, render beautiful futuristic landing/login page */}
      {!user ? (
        <main className="flex-1 flex flex-col justify-center items-center p-6 relative overflow-hidden" id="login-container">
          {/* Subtle Ambient Glow Effects */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />
          
          <div className="w-full max-w-md space-y-8 relative z-10">
            {/* Brand Logo and Title */}
            <div className="text-center space-y-4" id="login-header">
              <div className="inline-flex p-4.5 bg-zinc-950 border border-zinc-850 rounded-2xl shadow-2xl mb-1 flex-col items-center">
                <Disc className="w-9 h-9 text-white animate-spin [animation-duration:8s]" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight uppercase text-white font-sans">
                Equinox Studios Bot Engine
              </h1>
              <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
                Configure, trigger, and deploy Discord bots on Render.com free plan with live 24/7 uptime keep-awake.
              </p>
            </div>

            {/* Error notifications */}
            {authError && (
              <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl flex items-start gap-3 text-xs text-red-300" id="auth-error">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{authError}</p>
              </div>
            )}

            {/* Main authentication block card */}
            <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6.5 shadow-2xl" id="auth-options-card">
              <button
                onClick={handleDiscordConnect}
                id="btn-discord-login"
                className="w-full py-4 bg-white text-black hover:bg-zinc-200 transition duration-300 font-bold text-sm tracking-wide rounded-xl flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>Sign in with Discord</span>
              </button>
            </div>

            {/* Quick guide and details footer */}
            <div className="flex justify-center items-center gap-1.5 text-[10px] text-zinc-600 font-mono uppercase tracking-widest text-center" id="login-footer">
              <span>Cloud Engine Secures Auth</span>
            </div>
          </div>
        </main>
      ) : (
        /* Render Dashboard if logged in successfully */
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-screen relative" id="dashboard-layout">
          {/* Mobile Header Bar */}
          <header className="flex md:hidden items-center justify-between bg-zinc-950 border-b border-zinc-900 px-4 py-4 sticky top-0 z-40 shrink-0" id="mobile-header">
            <div className="flex items-center gap-2.5">
              <div className="bg-white p-1.5 rounded-lg shadow border border-white/20">
                <Bot className="h-4.5 w-4.5 text-black" />
              </div>
              <span className="text-sm font-extrabold uppercase tracking-wider text-white font-sans">Equinox Studios Console</span>
            </div>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </header>

          {/* Mobile Navigation Drawer Overlay */}
          {isMobileMenuOpen && (
            <div className="md:hidden fixed inset-x-0 bottom-0 top-[57px] bg-black/95 backdrop-blur-md z-50 flex flex-col justify-between animate-fadeIn" id="mobile-menu-drawer">
              <div className="p-6 space-y-8">
                <nav className="flex flex-col gap-2">
                  {[
                    { id: 'overview', name: 'Dashboard Stats', icon: Cpu },
                    { id: 'credentials', name: 'Invite & Connect', icon: Terminal },
                    { id: 'commands', name: 'Custom Commands', icon: Layers },
                    { id: 'modules', name: 'Bot Modules', icon: Sliders },
                  ].map((item) => {
                    const IconComponent = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3.5 px-4.5 py-3.5 rounded-xl text-sm font-medium transition ${
                          isActive
                            ? 'bg-white text-black shadow font-bold'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* User Footer Profile in Mobile Menu */}
              {user && (
                <div className="p-6 border-t border-zinc-900 bg-zinc-950/80">
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={user.avatar || "https://cdn.discordapp.com/embed/avatars/0.png"}
                      alt={user.username}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg border border-zinc-800 object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate leading-snug">{user.globalName}</p>
                      <p className="text-xs text-zinc-500 truncate font-mono">@{user.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-400 hover:text-white hover:bg-red-950/20 hover:border-red-500/20 border border-zinc-850 transition"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <Sidebar
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />

          {/* Core workspace panel */}
          <main className="flex-grow bg-zinc-950 overflow-y-auto h-screen p-4 sm:p-6 lg:p-12" id="workspace-main">
            {/* Header / Tab Identifier */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-900 pb-6 mb-8 gap-4" id="workspace-header">
              <div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight font-sans">
                  {activeTab === 'overview' && 'Status Overview'}
                  {activeTab === 'credentials' && 'Invite & Server Guilds'}
                  {activeTab === 'commands' && 'Auto-response Triggers'}
                  {activeTab === 'modules' && 'Bot Modules & Settings'}
                </h2>
                <p className="text-xs text-zinc-500 font-mono mt-1">
                  {activeTab === 'overview' && 'Live stats, heartbeats, and terminal requests.'}
                  {activeTab === 'credentials' && 'Connect the Equinox Studios bot to your Discord servers.'}
                  {activeTab === 'commands' && 'Manage command keywords, reactions, and counts.'}
                  {activeTab === 'modules' && 'Enable or configure advanced moderation, welcoming message rules, economy, and Gemini AI.'}
                </p>
              </div>

              {/* Server connection indicator */}
              <div className="flex items-center gap-2 bg-zinc-900 px-4 py-2.5 rounded-xl border border-zinc-850" id="sync-status">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-mono font-bold text-zinc-300 uppercase tracking-wider">Cloud Synchronized</span>
              </div>
            </div>

            {/* Render selected Tabs with flawless layouts */}
            {loadingConfig ? (
              <div className="flex items-center justify-center py-24" id="config-loader">
                <div className="flex flex-col items-center gap-4">
                  <Disc className="w-8 h-8 text-zinc-400 animate-spin" />
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Loading configuration from database...</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6" id="workspace-tab-content">
                {activeTab === 'overview' && <DashboardStats config={botConfig} />}
                {activeTab === 'credentials' && (
                  <CredentialsPanel
                    config={botConfig}
                    onSave={handleSaveConfig}
                    isSaving={savingConfig}
                    user={user}
                  />
                )}
                {activeTab === 'commands' && (
                  <CustomCommands
                    config={botConfig}
                    onUpdateCommands={handleUpdateCommands}
                  />
                )}
                {activeTab === 'modules' && (
                  <ModulesPanel
                    config={botConfig}
                    onSave={handleSaveConfig}
                    isSaving={savingConfig}
                  />
                )}
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
}
