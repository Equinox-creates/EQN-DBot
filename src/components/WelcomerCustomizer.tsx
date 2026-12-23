import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Trash2, 
  Plus, 
  Settings, 
  Zap, 
  UserPlus, 
  ArrowLeft, 
  Sliders, 
  ShieldCheck, 
  Eye, 
  Code, 
  Shield, 
  Sparkles, 
  Bell,
  MessageSquare,
  HelpCircle,
  Hash,
  ArrowRight,
  Monitor,
  Info
} from 'lucide-react';

interface TriggerConfig {
  id: string;
  triggerEvent: 'join' | 'leave' | 'boost' | 'unboost';
  enabled: boolean;
  isCollapsed?: boolean;
  destination: 'channel' | 'dm';
  channelName: string;
  contentType: 'text' | 'embed';
  // Content values
  text: string;
  embedTitle: string;
  embedDescription: string;
  embedColor: string;
  embedAuthor?: string;
  embedThumbnail?: string;
  embedImage?: string;
  embedFooter?: string;
  // Advanced Rules
  cleanupDelayEnabled: boolean;
  cleanupDelaySeconds: number;
  autoRolesEnabled?: boolean;
  autoRoles?: string;
  welcomeButtonEnabled?: boolean;
  welcomeButtonLabel?: string;
  welcomeButtonStyle?: 'success' | 'primary' | 'danger' | 'secondary';
  welcomeButtonResponse?: string;
  // Welcome Image Canvas Settings
  welcomeImageEnabled?: boolean;
  welcomeBgUrl?: string;
  welcomeTextColor?: string;
  welcomeAccentColor?: string;
  welcomeText?: string;
  welcomeAvatarEnabled?: boolean;
}

interface WelcomeCanvasPreviewProps {
  bgUrl: string;
  textColor: string;
  accentColor: string;
  welcomeText: string;
  avatarEnabled: boolean;
  serverName?: string;
}

export const WelcomeCanvasPreview: React.FC<WelcomeCanvasPreviewProps> = ({
  bgUrl,
  textColor,
  accentColor,
  welcomeText,
  avatarEnabled,
  serverName = "SCNX Syndicate"
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas size
    canvas.width = 800;
    canvas.height = 450;

    const draw = (bgImage?: HTMLImageElement) => {
      // 1. Draw Background
      if (bgImage) {
        ctx.drawImage(bgImage, 0, 0, 800, 450);
      } else {
        // Fallback gorgeous gradient
        const grad = ctx.createLinearGradient(0, 0, 800, 450);
        grad.addColorStop(0, '#111218');
        grad.addColorStop(1, '#1e2030');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 800, 450);

        // Grid/Accent lines
        ctx.strokeStyle = accentColor + '33'; // 20% opacity hex
        ctx.lineWidth = 1;
        for (let i = 0; i < 800; i += 40) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, 450);
          ctx.stroke();
        }
        for (let j = 0; j < 450; j += 40) {
          ctx.beginPath();
          ctx.moveTo(0, j);
          ctx.lineTo(800, j);
          ctx.stroke();
        }
      }

      // Add a dark semi-transparent overlay to ensure text contrast
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(0, 0, 800, 450);

      // 2. Accent circular elements/borders
      if (avatarEnabled) {
        // Outer glow/ring
        ctx.beginPath();
        ctx.arc(400, 140, 75, 0, Math.PI * 2);
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(400, 140, 70, 0, Math.PI * 2);
        ctx.fillStyle = '#0c0d12';
        ctx.fill();

        // Let's draw placeholder avatar logo or a mock silhouette
        ctx.save();
        ctx.beginPath();
        ctx.arc(400, 140, 70, 0, Math.PI * 2);
        ctx.clip();

        // Paint Discord Blue background
        ctx.fillStyle = '#5865F2';
        ctx.fillRect(330, 70, 140, 140);

        // Draw Discord Controller/Smile silhouette face
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        // Face circular segment
        ctx.arc(400, 135, 30, 0, Math.PI, false);
        ctx.fill();
        // Eyes
        ctx.fillStyle = '#5865F2';
        ctx.beginPath();
        ctx.arc(385, 125, 6, 0, Math.PI * 2);
        ctx.arc(415, 125, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // 3. Welcome texts
      ctx.textAlign = 'center';
      
      // Welcome text (capitalized or styled)
      ctx.fillStyle = accentColor;
      ctx.font = '700 20px "Inter", sans-serif';
      ctx.fillText(welcomeText.replace(/{server\.name}/g, serverName).toUpperCase(), 400, 260);

      // Username tag
      ctx.fillStyle = textColor;
      ctx.font = '800 42px "Inter", sans-serif';
      ctx.fillText("ALEXBOST#2026", 400, 320);

      // Member counter text
      ctx.fillStyle = textColor + 'b3'; // 70% opacity
      ctx.font = '500 18px "JetBrains Mono", Courier, monospace';
      ctx.fillText("MEMBER #1,234", 400, 370);

      // Accent visual highlight line
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(350, 400);
      ctx.lineTo(450, 400);
      ctx.stroke();
    };

    // First draw fallback gradient
    draw();

    if (bgUrl && bgUrl.trim() !== '') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = bgUrl;
      img.onload = () => {
        draw(img);
      };
      img.onerror = () => {
        // Fail silently and keep fallback
        draw();
      };
    }
  }, [bgUrl, textColor, accentColor, welcomeText, avatarEnabled, serverName]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">Live Generator Canvas Preview</span>
        <span className="text-[9px] text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded font-mono">800 x 450 HQ PX</span>
      </div>
      <div className="border border-zinc-850 bg-zinc-950 p-2 rounded-2xl flex items-center justify-center overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="w-full h-auto aspect-[16/9] max-w-sm rounded-xl border border-zinc-900 shadow-lg bg-zinc-950"
        />
      </div>
    </div>
  );
};

interface WelcomerCustomizerProps {
  localModules: any;
  updateLocalField: (module: string, field: string, value: any) => void;
}

export const WelcomerCustomizer: React.FC<WelcomerCustomizerProps> = ({
  localModules,
  updateLocalField
}) => {
  // Sync core status toggled in the parent
  const isEngineActive = localModules.welcomer?.enabled ?? true;

  // Initialize triggers state
  const [triggers, setTriggers] = useState<TriggerConfig[]>(() => {
    if (Array.isArray(localModules.welcomer?.triggers) && localModules.welcomer.triggers.length > 0) {
      return localModules.welcomer.triggers;
    }
    // High-fidelity fallback / startup state matching SCNX defaults
    return [
      {
        id: 'default-join',
        triggerEvent: 'join',
        enabled: true,
        isCollapsed: false,
        destination: 'channel',
        channelName: 'welcomes',
        contentType: 'embed',
        text: 'Hey {user.mention}! Welcome to {server.name}! 🎉',
        embedTitle: '🌟 Welcome to our community!',
        embedDescription: 'We are absolutely thrilled to have you here! Be sure to read through rules, claim some roles, and enjoy your stay!',
        embedColor: '#5865F2',
        embedAuthor: 'Gatekeeper System',
        embedFooter: 'Secure onboarding • {server.name}',
        cleanupDelayEnabled: false,
        cleanupDelaySeconds: 15,
        autoRolesEnabled: true,
        autoRoles: 'Verified Member',
        welcomeButtonEnabled: true,
        welcomeButtonLabel: 'Wave Welcome Back! 👋',
        welcomeButtonStyle: 'success',
        welcomeButtonResponse: 'Welcome aboard! Happy to connect.',
        welcomeImageEnabled: true,
        welcomeBgUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
        welcomeTextColor: "#FFFFFF",
        welcomeAccentColor: "#5865F2",
        welcomeText: "Welcome to {server.name}",
        welcomeAvatarEnabled: true
      },
      {
        id: 'default-leave',
        triggerEvent: 'leave',
        enabled: true,
        isCollapsed: true,
        destination: 'channel',
        channelName: 'goodbyes',
        contentType: 'text',
        text: 'Goodbye {user.username}, safe travels! We hope you enjoyed your time with us.',
        embedTitle: '',
        embedDescription: '',
        embedColor: '#ef4444',
        cleanupDelayEnabled: true,
        cleanupDelaySeconds: 60
      }
    ];
  });

  // Track active trigger for the side-by-side simulator view
  const [activePreviewId, setActivePreviewId] = useState<string>(() => {
    if (triggers.length > 0) return triggers[0].id;
    return 'default-join';
  });

  // Simulator premium view preferences
  const [simulatorTheme, setSimulatorTheme] = useState<'dark' | 'light'>('dark');

  // Propagate state down to ModulesPanel config
  const saveTriggers = (nextTriggers: TriggerConfig[]) => {
    setTriggers(nextTriggers);
    updateLocalField('welcomer', 'triggers', nextTriggers);
    
    // Also backward sync old join/leave keys so any original handlers function seamlessly!
    const testJoin = nextTriggers.find(t => t.triggerEvent === 'join' && t.enabled);
    if (testJoin) {
      updateLocalField('welcomer', 'joinEvent', {
        enabled: testJoin.enabled,
        channelName: testJoin.channelName,
        sendChannel: testJoin.destination === 'channel',
        sendDm: testJoin.destination === 'dm',
        messages: [{
          id: 'v1',
          type: testJoin.contentType,
          text: testJoin.text,
          embed: {
            title: testJoin.embedTitle,
            description: testJoin.embedDescription,
            color: testJoin.embedColor
          }
        }]
      });
    }
  };

  // 1. ADD MESSAGE TRIGGER
  const addTrigger = () => {
    const newId = 'trg-' + Math.random().toString(36).substring(2, 9);
    const newTrigger: TriggerConfig = {
      id: newId,
      triggerEvent: 'join',
      enabled: true,
      isCollapsed: false, // Default is expanded when newly created
      destination: 'channel',
      channelName: 'general',
      contentType: 'text',
      text: 'Hey {user.mention}! Welcome to {server.name}! 🎉',
      embedTitle: 'Welcome Aboard!',
      embedDescription: 'Customize this beautiful rich embed frame for {server.name}.',
      embedColor: '#5865F2',
      cleanupDelayEnabled: false,
      cleanupDelaySeconds: 30,
      autoRolesEnabled: false,
      autoRoles: 'Member',
      welcomeButtonEnabled: false,
      welcomeButtonLabel: 'Say Hello 👋',
      welcomeButtonStyle: 'primary',
      welcomeButtonResponse: 'Hello! Welcome to our server.',
      welcomeImageEnabled: false,
      welcomeBgUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
      welcomeTextColor: "#FFFFFF",
      welcomeAccentColor: "#5865F2",
      welcomeText: "Welcome to {server.name}",
      welcomeAvatarEnabled: true
    };
    
    const updated = [...triggers, newTrigger];
    saveTriggers(updated);
    setActivePreviewId(newId);
  };

  // 2. DELETE PROCESSOR
  const deleteTrigger = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation(); // Prevent card collapse action trigger
    const updated = triggers.filter(t => t.id !== id);
    saveTriggers(updated);
    
    if (activePreviewId === id && updated.length > 0) {
      setActivePreviewId(updated[0].id);
    }
  };

  // 3. EDIT PROP FIELD
  const updateTriggerField = (id: string, field: keyof TriggerConfig, value: any) => {
    const updated = triggers.map(t => {
      if (t.id === id) {
        return { ...t, [field]: value };
      }
      return t;
    });
    saveTriggers(updated);
  };

  // 4. TOGGLE COLLAPSIBILITY
  const toggleCollapse = (id: string) => {
    const updated = triggers.map(t => {
      if (t.id === id) {
        return { ...t, isCollapsed: !t.isCollapsed };
      }
      return t;
    });
    saveTriggers(updated);
  };

  // Helper placeholder parser for simulator preview
  const parsePlaceholders = (text: string, eventType: string) => {
    if (!text) return '';
    return text
      .replace(/{user\.mention}/g, '@AlexBOST')
      .replace(/{user\.username}/g, 'AlexBOST')
      .replace(/{user}/g, '@AlexBOST')
      .replace(/{server\.name}/g, 'SCNX Syndicate')
      .replace(/{guild}/g, 'SCNX Syndicate')
      .replace(/{server\.member_count}/g, '3,158')
      .replace(/{memberCount}/g, '3,158')
      .replace(/{server\.boost_count}/g, '18')
      .replace(/{server\.boost_level}/g, '2');
  };

  const activeTrigger = triggers.find(t => t.id === activePreviewId) || triggers[0];
  const previewSupportsInteractives = activeTrigger?.triggerEvent === 'join' || activeTrigger?.triggerEvent === 'boost';
  const previewSupportsAutoRoles = activeTrigger?.triggerEvent === 'join';

  return (
    <div className="space-y-6" id="scnx-triggers-customizer-component">
      
      {/* SCNX SUB HEADER BANNER */}
      <div className="bg-gradient-to-r from-[#2c2f35]/90 to-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="text-left space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-[#5864F2]/10 border border-[#5864F2]/25 text-[10px] text-[#5864F2] font-semibold font-mono rounded-full uppercase">
              SCNX Advanced System
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">Onboarding & Event Automation</h3>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Configure dynamic notifications based on active guild events. Target custom channels, dispatch rich embeds, execute automatic administrative roles, or attach custom interaction triggers.
          </p>
        </div>

        {/* Global On/Off Status Switcher */}
        <button
          type="button"
          onClick={() => updateLocalField('welcomer', 'enabled', !isEngineActive)}
          className={`px-5 py-3 rounded-2xl text-xs font-bold font-mono transition-all flex items-center gap-3 border shadow-md shrink-0 ${
            isEngineActive
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/15'
              : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-zinc-750'
          }`}
        >
          <div className={`w-2.5 h-2.5 rounded-full ${isEngineActive ? 'bg-emerald-400' : 'bg-zinc-650'}`} />
          <span>MODULE: {isEngineActive ? 'ONLINE' : 'OFFLINE'}</span>
        </button>
      </div>

      {isEngineActive ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="scnx-triggers-grid">
          
          {/* LEFT 7 PANELS: TRIGGERS TRIGGER CONFIGS */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono block">Custom Engine Event Flows</span>
                <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                  <span>Triggers Configured ({triggers.length})</span>
                </h4>
              </div>
              
              {/* + ADD TRIGGER BUTTON */}
              <button
                type="button"
                onClick={addTrigger}
                className="px-4 py-2.5 bg-[#5865F2] hover:bg-[#4752C4] font-semibold text-white text-xs rounded-xl transition flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                <Plus className="w-4 h-4" />
                <span>Add Message Trigger</span>
              </button>
            </div>

            {/* List Containers */}
            <div className="space-y-4">
              {triggers.length === 0 ? (
                <div className="p-8 bg-zinc-950/40 rounded-3xl border border-dashed border-zinc-800 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-900/80 flex items-center justify-center text-zinc-500 mx-auto">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-zinc-300">No events defined yet</h5>
                    <p className="text-xs text-zinc-500 mt-1">Create rules to greet new guild members or monitor Nitro boosts.</p>
                  </div>
                  <button
                    type="button"
                    onClick={addTrigger}
                    className="px-3 py-1.5 bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-750 text-xs font-semibold rounded-lg transition"
                  >
                    Create Default Trigger
                  </button>
                </div>
              ) : (
                  triggers.map((trigger, index) => {
                    const isCollapsed = trigger.isCollapsed ?? false;
                    const isActivePreview = trigger.id === activePreviewId;
                    
                    // Determine icons & tags based on Event selector
                    let EventIcon = UserPlus;
                    let eventLabel = "Welcome Event";
                    let accentTheme = "border-l-[#5865F2]";
                    let tagBg = "bg-[#5865F2]/10 text-[#5865F2]";

                    if (trigger.triggerEvent === 'leave') {
                      EventIcon = ArrowLeft;
                      eventLabel = "Goodbye Event";
                      accentTheme = "border-l-rose-500";
                      tagBg = "bg-rose-500/10 text-rose-400";
                    } else if (trigger.triggerEvent === 'boost') {
                      EventIcon = Zap;
                      eventLabel = "Server Boosted";
                      accentTheme = "border-l-fuchsia-500";
                      tagBg = "bg-fuchsia-500/10 text-fuchsia-400";
                    } else if (trigger.triggerEvent === 'unboost') {
                      EventIcon = Sliders;
                      eventLabel = "Server Unboosted";
                      accentTheme = "border-l-teal-500";
                      tagBg = "bg-teal-500/10 text-teal-400";
                    }

                    // For conditional fields validation
                    const supportsInteractives = trigger.triggerEvent === 'join' || trigger.triggerEvent === 'boost';
                    const supportsAutoRoles = trigger.triggerEvent === 'join';

                    return (
                      <div
                        key={trigger.id}
                        className={`bg-zinc-950/80 rounded-2.5xl rounded-3xl border transition-all duration-200 ${
                          isActivePreview ? 'border-zinc-700 shadow-xl' : 'border-zinc-850 hover:border-zinc-800'
                        } border-l-4 ${accentTheme} overflow-hidden`}
                        onClick={() => setActivePreviewId(trigger.id)}
                      >
                        {/* CARD HEADER BAR */}
                        <div 
                          className="px-5 py-4 flex items-center justify-between cursor-pointer select-none"
                          onClick={() => toggleCollapse(trigger.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl shrink-0 ${tagBg}`}>
                              <EventIcon className="w-4 h-4" />
                            </div>
                            <div className="text-left">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-white font-mono">
                                  Rule #{index + 1}: {eventLabel}
                                </span>
                                {trigger.enabled ? (
                                  <span className="text-[8px] tracking-wider px-1.5 py-0.5 font-bold font-mono rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                                    ACTIVE
                                  </span>
                                ) : (
                                  <span className="text-[8px] tracking-wider px-1.5 py-0.5 font-bold font-mono rounded bg-zinc-900 text-zinc-500 border border-zinc-850">
                                    DISABLED
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-zinc-400 block font-mono mt-0.5 leading-none">
                                {trigger.destination === 'channel' ? `Post to #${trigger.channelName}` : 'Send via Secure DM'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            {/* Toggle active / inactive switch */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateTriggerField(trigger.id, 'enabled', !trigger.enabled);
                              }}
                              className={`p-1.5 rounded-lg border text-[10px] font-mono leading-none transition ${
                                trigger.enabled 
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                              }`}
                            >
                              {trigger.enabled ? 'On' : 'Off'}
                            </button>

                            {/* Collapse/Expand chevron */}
                            <div className="p-1.5 hover:bg-zinc-900 rounded-lg text-zinc-400">
                              {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                            </div>

                            {/* Delete Button */}
                            <button
                              type="button"
                              onClick={(e) => deleteTrigger(trigger.id, e)}
                              className="p-1.5 hover:bg-red-950/35 hover:text-red-400 rounded-lg text-zinc-500 transition"
                              title="Delete Event Rule"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* CARD BODY CONTENT */}
                        {!isCollapsed && (
                          <div className="px-5 pb-5 border-t border-zinc-900/60 bg-zinc-950/20 pt-4 space-y-4">
                            
                            {/* CORE event selector & destination */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              
                              {/* Event Event Switcher Dropdown */}
                              <div className="space-y-1.5 text-left">
                                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
                                  Trigger Event Selector
                                </label>
                                <select
                                  value={trigger.triggerEvent}
                                  onChange={(e) => updateTriggerField(trigger.id, 'triggerEvent', e.target.value)}
                                  className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white"
                                >
                                  <option value="join">On Member Join (Welcome)</option>
                                  <option value="leave">On Member Leave (Goodbye)</option>
                                  <option value="boost">On Server Boost</option>
                                  <option value="unboost">On Server Unboost</option>
                                </select>
                              </div>

                              {/* Destination destination dropdown */}
                              <div className="space-y-1.5 text-left">
                                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
                                  Target Destination
                                </label>
                                <select
                                  value={trigger.destination}
                                  onChange={(e) => updateTriggerField(trigger.id, 'destination', e.target.value)}
                                  className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white"
                                >
                                  <option value="channel">Send to Text Channel</option>
                                  <option value="dm">Send via Direct Message (DM)</option>
                                </select>
                              </div>
                            </div>

                            {/* Conditionally reveal dynamic text input if destination is channel */}
                            {trigger.destination === 'channel' && (
                              <div className="space-y-1.5 text-left animate-slideDown">
                                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
                                  Discord Channel Name
                                </label>
                                <div className="relative">
                                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">#</span>
                                  <input
                                    type="text"
                                    value={trigger.channelName}
                                    onChange={(e) => updateTriggerField(trigger.id, 'channelName', e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                                    placeholder="e.g. welcomes"
                                    className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl pl-8 pr-4 py-2.5 text-xs text-white uppercase font-mono placeholder-zinc-700"
                                  />
                                </div>
                              </div>
                            )}

                            {/* Format type toggler */}
                            <div className="space-y-2 text-left">
                              <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
                                Message Format Content Type
                              </label>
                              <div className="flex bg-[#1b1c1e] p-1 rounded-xl border border-zinc-800 max-w-sm">
                                <button
                                  type="button"
                                  onClick={() => updateTriggerField(trigger.id, 'contentType', 'text')}
                                  className={`w-1/2 py-2 text-[10px] font-bold font-mono rounded-lg transition ${
                                    trigger.contentType === 'text' 
                                      ? 'bg-zinc-800 text-white border border-zinc-700 shadow-inner' 
                                      : 'text-zinc-500 hover:text-zinc-350'
                                  }`}
                                >
                                  Plain markdown Text
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateTriggerField(trigger.id, 'contentType', 'embed')}
                                  className={`w-1/2 py-2 text-[10px] font-bold font-mono rounded-lg transition ${
                                    trigger.contentType === 'embed' 
                                      ? 'bg-zinc-800 text-white border border-zinc-700 shadow-inner' 
                                      : 'text-zinc-500 hover:text-zinc-350'
                                  }`}
                                >
                                  Rich Embed Builder
                                </button>
                              </div>
                            </div>

                            {/* Optional custom welcome image toggle */}
                            <div className="flex items-center justify-between bg-zinc-900/30 p-3.5 rounded-2xl border border-zinc-850/80 mt-1">
                              <div className="text-left">
                                <span className="text-xs font-bold text-zinc-200 block">Attach Custom Welcome Image</span>
                                <p className="text-[10px] text-zinc-500 max-w-xs md:max-w-md leading-relaxed mt-0.5">
                                  Dynamically render professional welcome banners with custom backgrounds, text, colors, and user avatars as a PNG attachment.
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => updateTriggerField(trigger.id, 'welcomeImageEnabled', !trigger.welcomeImageEnabled)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold tracking-wide transition font-mono border cursor-pointer ${
                                  trigger.welcomeImageEnabled
                                    ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 shadow'
                                    : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:bg-zinc-850'
                                }`}
                              >
                                {trigger.welcomeImageEnabled ? 'ENABLED' : 'DISABLED'}
                              </button>
                            </div>

                            {/* WELCOME IMAGE CANVAS SETTINGS PANEL */}
                            {(trigger.contentType === 'embed' || trigger.welcomeImageEnabled) && (
                              <div className="mt-4 p-4.5 bg-zinc-950/65 rounded-3xl border border-zinc-850 space-y-4 text-left animate-slideDown">
                                <div className="border-b border-zinc-900 pb-2 flex items-center justify-between">
                                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold font-mono uppercase">
                                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                                    <span>Welcome Image Canvas Settings</span>
                                  </div>
                                  <span className="text-[9px] text-[#5864F2] font-mono bg-[#5864F2]/10 px-2 py-0.5 rounded border border-[#5864F2]/20">BOT-GENERATED ATTACHMENT</span>
                                </div>

                                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                                  {/* Inputs block */}
                                  <div className="xl:col-span-7 space-y-3.5">
                                    {/* Background Image URL */}
                                    <div className="space-y-1.5">
                                      <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-wilder font-mono">
                                        Background Image URL
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.welcomeBgUrl ?? ''}
                                        onChange={(e) => updateTriggerField(trigger.id, 'welcomeBgUrl', e.target.value)}
                                        placeholder="https://images.unsplash.com/... or direct link"
                                        className="w-full bg-[#1b1c1e] border border-zinc-850 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-700 font-mono"
                                      />
                                    </div>

                                    {/* Colors split row */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                      {/* Text Color Picker */}
                                      <div className="space-y-1.5">
                                        <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-wilder font-mono">
                                          Text Color
                                        </label>
                                        <div className="flex gap-2">
                                          <input
                                            type="color"
                                            value={trigger.welcomeTextColor ?? '#FFFFFF'}
                                            onChange={(e) => updateTriggerField(trigger.id, 'welcomeTextColor', e.target.value)}
                                            className="w-9 h-9 rounded-xl border border-zinc-800 cursor-pointer bg-transparent shrink-0"
                                          />
                                          <input
                                            type="text"
                                            value={trigger.welcomeTextColor ?? '#FFFFFF'}
                                            onChange={(e) => updateTriggerField(trigger.id, 'welcomeTextColor', e.target.value)}
                                            placeholder="#FFFFFF"
                                            className="w-full bg-[#1b1c1e] border border-zinc-850 rounded-xl px-3 py-1.5 text-xs text-white font-mono"
                                          />
                                        </div>
                                      </div>

                                      {/* Accent Color Picker */}
                                      <div className="space-y-1.5">
                                        <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-wilder font-mono">
                                          Circle & Line Accent Color
                                        </label>
                                        <div className="flex gap-2">
                                          <input
                                            type="color"
                                            value={trigger.welcomeAccentColor ?? '#5865F2'}
                                            onChange={(e) => updateTriggerField(trigger.id, 'welcomeAccentColor', e.target.value)}
                                            className="w-9 h-9 rounded-xl border border-zinc-800 cursor-pointer bg-transparent shrink-0"
                                          />
                                          <input
                                            type="text"
                                            value={trigger.welcomeAccentColor ?? '#5865F2'}
                                            onChange={(e) => updateTriggerField(trigger.id, 'welcomeAccentColor', e.target.value)}
                                            placeholder="#5865F2"
                                            className="w-full bg-[#1b1c1e] border border-zinc-850 rounded-xl px-3 py-1.5 text-xs text-white font-mono"
                                          />
                                        </div>
                                      </div>
                                    </div>

                                    {/* Welcome Text input */}
                                    <div className="space-y-1.5">
                                      <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-wilder font-mono">
                                        Custom Welcome Text Pattern
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.welcomeText ?? 'Welcome to {server.name}'}
                                        onChange={(e) => updateTriggerField(trigger.id, 'welcomeText', e.target.value)}
                                        placeholder="Welcome to {server.name}"
                                        className="w-full bg-[#1b1c1e] border border-zinc-850 rounded-xl px-3.5 py-2 text-xs text-white"
                                      />
                                    </div>

                                    {/* Avatar Toggle */}
                                    <div className="flex items-center justify-between bg-[#111214] p-3 rounded-2xl border border-zinc-850">
                                      <div className="text-left">
                                        <span className="text-[10px] font-bold text-zinc-300 block">Stamp Member Discord Avatar</span>
                                        <p className="text-[8px] text-zinc-500 leading-none mt-0.5">Render the joining user's profile icon dynamically.</p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => updateTriggerField(trigger.id, 'welcomeAvatarEnabled', trigger.welcomeAvatarEnabled !== false ? false : true)}
                                        className={`px-3 py-1 rounded-lg text-[9px] font-extrabold font-mono transition border cursor-pointer ${
                                          trigger.welcomeAvatarEnabled !== false
                                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                            : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                                        }`}
                                      >
                                        {trigger.welcomeAvatarEnabled !== false ? 'RENDERED' : 'HIDDEN'}
                                      </button>
                                    </div>
                                  </div>

                                  {/* Canvas live preview block */}
                                  <div className="xl:col-span-5 flex flex-col justify-center">
                                    <WelcomeCanvasPreview
                                      bgUrl={trigger.welcomeBgUrl ?? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80"}
                                      textColor={trigger.welcomeTextColor ?? "#FFFFFF"}
                                      accentColor={trigger.welcomeAccentColor ?? "#5865F2"}
                                      welcomeText={trigger.welcomeText ?? "Welcome to {server.name}"}
                                      avatarEnabled={trigger.welcomeAvatarEnabled !== false}
                                    />
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* CONTENT EDITORS */}
                            <div className="pt-2 border-t border-zinc-900/45">
                              {trigger.contentType === 'text' ? (
                                <div className="space-y-1.5 text-left animate-fadeIn">
                                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                                    Message Body (Plain Markdown)
                                  </label>
                                  <textarea
                                    rows={4}
                                    value={trigger.text}
                                    onChange={(e) => updateTriggerField(trigger.id, 'text', e.target.value)}
                                    placeholder="Welcome {user.mention} to {server.name}! Glad to have you here!"
                                    className="w-full bg-[#111214] border border-[#232428] rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-zinc-650"
                                  />
                                </div>
                              ) : (
                                <div className="space-y-4 text-left animate-fadeIn">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                      <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                        Embed Header Title
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.embedTitle}
                                        onChange={(e) => updateTriggerField(trigger.id, 'embedTitle', e.target.value)}
                                        placeholder="🌟 Welcome aboard!"
                                        className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                                      />
                                    </div>

                                    <div className="space-y-1">
                                      <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                        Side Accent Border
                                      </label>
                                      <div className="flex gap-2">
                                        <input
                                          type="color"
                                          value={trigger.embedColor || '#5865F2'}
                                          onChange={(e) => updateTriggerField(trigger.id, 'embedColor', e.target.value)}
                                          className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent shrink-0"
                                        />
                                        <input
                                          type="text"
                                          value={trigger.embedColor || '#5865F2'}
                                          onChange={(e) => updateTriggerField(trigger.id, 'embedColor', e.target.value)}
                                          placeholder="#5865F2"
                                          className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white font-mono"
                                        />
                                      </div>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                      <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                        Author Field
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.embedAuthor || ''}
                                        onChange={(e) => updateTriggerField(trigger.id, 'embedAuthor', e.target.value)}
                                        placeholder="SCNX Onboarding Bot"
                                        className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-sans"
                                      />
                                    </div>

                                    <div className="space-y-1">
                                      <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                        Footer Field
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.embedFooter || ''}
                                        onChange={(e) => updateTriggerField(trigger.id, 'embedFooter', e.target.value)}
                                        placeholder="Thanks for joining!"
                                        className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-sans"
                                      />
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                      <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                        Thumbnail Image URL
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.embedThumbnail || ''}
                                        onChange={(e) => updateTriggerField(trigger.id, 'embedThumbnail', e.target.value)}
                                        placeholder="https://i.imgur.com/image.png"
                                        className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                                      />
                                    </div>

                                    <div className="space-y-1">
                                      <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                        Large Banner Banner URL
                                      </label>
                                      <input
                                        type="text"
                                        value={trigger.embedImage || ''}
                                        onChange={(e) => updateTriggerField(trigger.id, 'embedImage', e.target.value)}
                                        placeholder="https://i.imgur.com/banner.png"
                                        className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                                      />
                                    </div>
                                  </div>

                                  <div className="space-y-1">
                                    <label className="block text-[9px] font-bold text-zinc-500 uppercase font-mono">
                                      Embed Description (Body)
                                    </label>
                                    <textarea
                                      rows={4}
                                      value={trigger.embedDescription}
                                      onChange={(e) => updateTriggerField(trigger.id, 'embedDescription', e.target.value)}
                                      placeholder="Write markdown message contents here..."
                                      className="w-full bg-[#111214] border border-[#232428] rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-zinc-650"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* ADVANCED COLLAPSIBLE DRAWER */}
                            <div className="mt-2 text-left pt-2.5 border-t border-zinc-900">
                              <details className="group">
                                <summary className="flex items-center justify-between text-[11px] font-bold text-zinc-400 font-mono cursor-pointer select-none py-1.5 hover:text-white transition">
                                  <span className="flex items-center gap-1.5 text-blue-400">
                                    <Settings className="w-3.5 h-3.5" />
                                    <span>Advanced Integration Rules</span>
                                  </span>
                                  <ChevronDown className="w-3.5 h-3.5 group-open:rotate-180 transition-transform text-zinc-550" />
                                </summary>
                                
                                <div className="mt-3 bg-[#111214]/60 border border-zinc-900 rounded-2xl p-4 space-y-4 animate-slideDown">
                                  
                                  {/* Auto-cleanup setting */}
                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                      <div className="text-left">
                                        <span className="text-xs font-bold text-white block">Auto Cleanup Trigger</span>
                                        <p className="text-[9px] text-zinc-500 leading-normal">Automatically purge this message from channel after brief duration.</p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => updateTriggerField(trigger.id, 'cleanupDelayEnabled', !trigger.cleanupDelayEnabled)}
                                        className={`px-2.5 py-1 rounded-lg text-[9px] font-bold font-mono transition border ${
                                          trigger.cleanupDelayEnabled
                                            ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                            : 'bg-zinc-900 text-zinc-500 border-zinc-850'
                                        }`}
                                      >
                                        {trigger.cleanupDelayEnabled ? 'ENABLED' : 'DISABLED'}
                                      </button>
                                    </div>
                                    {trigger.cleanupDelayEnabled && (
                                      <div className="flex items-center gap-3 pt-1.5 animate-fadeIn">
                                        <input
                                          type="range"
                                          min="5"
                                          max="600"
                                          value={trigger.cleanupDelaySeconds}
                                          onChange={(e) => updateTriggerField(trigger.id, 'cleanupDelaySeconds', parseInt(e.target.value))}
                                          className="flex-1 accent-[#5865F2]"
                                        />
                                        <span className="text-[10px] font-mono bg-zinc-900 text-zinc-300 font-bold px-2 py-1 rounded border border-zinc-800 w-16 text-center">
                                          {trigger.cleanupDelaySeconds}s
                                        </span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Welcome custom interactive buttons (CONDITIONAL: joins / boosts only) */}
                                  {supportsInteractives && (
                                    <div className="border-t border-zinc-900/80 pt-3 space-y-3.5">
                                      <div className="flex items-center justify-between">
                                        <div className="text-left">
                                          <span className="text-xs font-bold text-white block">Interactive Welcome Button</span>
                                          <p className="text-[9px] text-zinc-500">Attach click-based responder components directly on bottom of message frame.</p>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => updateTriggerField(trigger.id, 'welcomeButtonEnabled', !trigger.welcomeButtonEnabled)}
                                          className={`px-2.5 py-1 rounded-lg text-[9px] font-bold font-mono transition border ${
                                            trigger.welcomeButtonEnabled
                                              ? 'bg-blue-500/10 text-blue-405 text-blue-400 border-blue-500/30'
                                              : 'bg-zinc-900 text-zinc-500 border-zinc-850'
                                          }`}
                                        >
                                          {trigger.welcomeButtonEnabled ? 'ENABLED' : 'DISABLED'}
                                        </button>
                                      </div>

                                      {trigger.welcomeButtonEnabled && (
                                        <div className="space-y-3 pt-1 animate-slideDown">
                                          <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                              <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono block">Button Content text</span>
                                              <input
                                                type="text"
                                                value={trigger.welcomeButtonLabel || 'Wave Welcome! 👋'}
                                                onChange={(e) => updateTriggerField(trigger.id, 'welcomeButtonLabel', e.target.value)}
                                                className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white"
                                              />
                                            </div>
                                            <div className="space-y-1">
                                              <span className="text-[9px] font-bold text-zinc-550 text-zinc-500 uppercase font-mono block">Button Style variant</span>
                                              <select
                                                value={trigger.welcomeButtonStyle || 'success'}
                                                onChange={(e) => updateTriggerField(trigger.id, 'welcomeButtonStyle', e.target.value)}
                                                className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white"
                                              >
                                                <option value="success">Success (Green)</option>
                                                <option value="primary">Primary (Blurple)</option>
                                                <option value="secondary">Secondary (Gray)</option>
                                                <option value="danger">Danger (Red)</option>
                                              </select>
                                            </div>
                                          </div>
                                          <div className="space-y-1">
                                            <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono block font-semibold">Ephemeral Reply message</span>
                                            <input
                                              type="text"
                                              value={trigger.welcomeButtonResponse || ''}
                                              onChange={(e) => updateTriggerField(trigger.id, 'welcomeButtonResponse', e.target.value)}
                                              placeholder="E.g. Thanks for the quick greeting back! Enjoy your stay."
                                              className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-300"
                                            />
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  {/* Auto roles integration (CONDITIONAL: joins only) */}
                                  {supportsAutoRoles && (
                                    <div className="border-t border-zinc-900/80 pt-3 space-y-3.5">
                                      <div className="flex items-center justify-between">
                                        <div className="text-left">
                                          <span className="text-xs font-bold text-white block">Auto-Roles Assignment</span>
                                          <p className="text-[9px] text-zinc-500">Automatically bundle roles when client executes trigger.</p>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => updateTriggerField(trigger.id, 'autoRolesEnabled', !trigger.autoRolesEnabled)}
                                          className={`px-2.5 py-1 rounded-lg text-[9px] font-bold font-mono transition border ${
                                            trigger.autoRolesEnabled
                                              ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                              : 'bg-zinc-900 text-zinc-500 border-zinc-850'
                                          }`}
                                        >
                                          {trigger.autoRolesEnabled ? 'ENABLED' : 'DISABLED'}
                                        </button>
                                      </div>

                                      {trigger.autoRolesEnabled && (
                                        <div className="space-y-1 pt-1 animate-slideDown">
                                          <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono block">Assign Roles (comma separated)</span>
                                          <input
                                            type="text"
                                            value={trigger.autoRoles || ''}
                                            onChange={(e) => updateTriggerField(trigger.id, 'autoRoles', e.target.value)}
                                            placeholder="Member, Verified Guest, SCNX Community"
                                            className="w-full bg-[#1b1c1e] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                                          />
                                        </div>
                                      )}
                                    </div>
                                  )}

                                </div>
                              </details>
                            </div>

                          </div>
                        )}
                      </div>
                    );
                  })
                )}
            </div>

            {/* Quick tokens helper card */}
            <div className="p-4 bg-[#1e1f22]/50 border border-zinc-800 rounded-2xl flex items-start gap-3.5 text-left">
              <Info className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <span className="text-xs font-bold font-mono text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Dynamic Format Tokens Resolver</span>
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  In Plain Text or Embed Rich editors, use these variables as auto-tokens: <code className="text-blue-300 font-mono font-semibold">{`{user}`}</code>, <code className="text-blue-300 font-mono font-semibold">{`{user.mention}`}</code>, <code className="text-blue-300 font-mono font-semibold">{`{server.name}`}</code>, and <code className="text-blue-300 font-mono font-semibold">{`{server.member_count}`}</code>.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: PREMIUM INTERACTIVE DISCORD CHAT CLIENT SIMULATOR */}
          <div className="lg:col-span-5 lg:sticky lg:top-5 space-y-4">
            
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">Real-time Sandbox Renderer</span>
              <div className="flex items-center gap-1.5 p-1 bg-zinc-950 rounded-xl border border-zinc-900">
                <button
                  type="button"
                  onClick={() => setSimulatorTheme('dark')}
                  className={`px-2 py-1 text-[9px] font-mono font-bold rounded-lg transition ${
                    simulatorTheme === 'dark' ? 'bg-[#313338] text-white' : 'text-zinc-500'
                  }`}
                >
                  Dark Client
                </button>
                <button
                  type="button"
                  onClick={() => setSimulatorTheme('light')}
                  className={`px-2 py-1 text-[9px] font-mono font-bold rounded-lg transition ${
                    simulatorTheme === 'light' ? 'bg-zinc-100 text-zinc-800 border' : 'text-zinc-500'
                  }`}
                >
                  Light Client
                </button>
              </div>
            </div>

            {/* PREVIEW FRAME */}
            <div className={`rounded-3xl border border-zinc-900 shadow-2xl overflow-hidden transition-all duration-300 ${
              simulatorTheme === 'dark' ? 'bg-[#313338]' : 'bg-[#f2f3f5]'
            }`}>
              
              {/* Window Header bar */}
              <div className={`px-4 py-3.5 border-b flex items-center justify-between select-none ${
                simulatorTheme === 'dark' ? 'bg-[#2b2d31]/95 border-[#1e1f22]' : 'bg-[#e3e5e8]/95 border-[#e3e5e8]'
              }`}>
                <div className="flex items-center gap-2">
                  <Hash className={`w-4 h-4 ${simulatorTheme === 'dark' ? 'text-[#949ba4]' : 'text-[#4e5058]'}`} />
                  <span className={`text-[13px] font-sans font-bold leading-none ${
                    simulatorTheme === 'dark' ? 'text-white' : 'text-[#060607]'
                  }`}>
                    {activeTrigger?.destination === 'channel' 
                      ? (activeTrigger?.channelName || 'general-chats') 
                      : 'direct-message-bot'
                    }
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[9px] tracking-wider px-1.5 py-0.5 rounded font-bold font-mono uppercase bg-[#5865F2] text-white">
                    LIVE PREVIEW
                  </span>
                </div>
              </div>

              {/* Chat flow Container */}
              <div className="p-5 space-y-4">
                
                {/* Channel Header Node (Visible ONLY if channel destination) */}
                {activeTrigger?.destination === 'channel' && (
                  <div className={`p-4 rounded-2xl text-left space-y-1 transition ${
                    simulatorTheme === 'dark' ? 'bg-[#2b2d31]/30' : 'bg-[#e3e5e8]/40'
                  }`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-md font-bold ${
                      simulatorTheme === 'dark' ? 'bg-[#35363c]' : 'bg-[#ccd0d4]'
                    }`}>
                      <Hash className="w-5 h-5 text-white" />
                    </div>
                    <h4 className={`text-sm font-sans font-bold pt-1 ${
                      simulatorTheme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      Welcome to #{activeTrigger?.channelName || 'general-lobby'}!
                    </h4>
                    <p className={`text-[10px] font-sans ${
                      simulatorTheme === 'dark' ? 'text-[#949ba4]' : 'text-zinc-550'
                    }`}>
                      This is the direct rendering of SCNX dynamic trigger messages in the container history logs.
                    </p>
                  </div>
                )}

                {/* Simulated Message bubble */}
                <div className={`flex gap-3 text-left items-start p-2 rounded-2xl transition duration-200 ${
                  simulatorTheme === 'dark' ? 'hover:bg-[#2e3035]/50' : 'hover:bg-[#e3e5e8]/30'
                }`}>
                  
                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-[#5865f2] flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold shadow">
                    SCNX
                  </div>

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 leading-none flex-wrap">
                      <span className={`text-xs font-bold font-sans hover:underline cursor-pointer ${
                        simulatorTheme === 'dark' ? 'text-white' : 'text-[#060607]'
                      }`}>
                        SCNX Advanced Bot
                      </span>
                      <span className="bg-[#5865f2] text-white text-[8px] font-extrabold px-1 py-0.5 rounded leading-none shrink-0">
                        BOT
                      </span>
                      <span className={`text-[9px] font-mono leading-none ${
                        simulatorTheme === 'dark' ? 'text-[#949ba4]' : 'text-[#4e5058]'
                      }`}>
                        Today at 3:14 PM
                      </span>
                    </div>

                    {/* RENDER DYNAMIC TRIGGER PREVIEW BODY */}
                    {activeTrigger ? (
                      <div className="space-y-2.5">
                        
                        {/* 1. PLAIN TEXT MODE */}
                        {activeTrigger.contentType === 'text' && (
                          <div className={`text-xs font-sans font-normal leading-relaxed break-words whitespace-pre-wrap ${
                            simulatorTheme === 'dark' ? 'text-[#dbdee1]' : 'text-[#313338]'
                          }`}>
                            {parsePlaceholders(activeTrigger.text || 'Hey welcome!', activeTrigger.triggerEvent)}
                          </div>
                        )}

                        {/* 2. RICH EMBED BUILDER MODE */}
                        {activeTrigger.contentType === 'embed' && (
                          <div 
                            className="border-l-4 rounded bg-[#1e1f22] p-4 text-left max-w-md shadow-md animate-fadeIn flex flex-col gap-2 relative"
                            style={{ 
                              borderColor: activeTrigger.embedColor || '#5865F2', 
                              backgroundColor: simulatorTheme === 'dark' ? '#1e1f22' : '#f8f9fa',
                              borderWidth: '0 0 0 4px',
                              borderRadius: '4px'
                            }}
                          >
                            {/* Author */}
                            {activeTrigger.embedAuthor && (
                              <div className={`text-[10px] font-semibold tracking-wide ${
                                simulatorTheme === 'dark' ? 'text-[#dbdee1]' : 'text-zinc-650'
                              }`}>
                                {parsePlaceholders(activeTrigger.embedAuthor, activeTrigger.triggerEvent)}
                              </div>
                            )}

                            {/* Embed Thumbnail if defined */}
                            {activeTrigger.embedThumbnail && (
                              <img 
                                src={activeTrigger.embedThumbnail} 
                                alt="" 
                                referrerPolicy="no-referrer"
                                className="absolute right-3.5 top-3.5 w-10 h-10 rounded object-cover border border-zinc-800"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              />
                            )}

                            {/* Title */}
                            {activeTrigger.embedTitle && (
                              <h5 className={`text-sm font-bold tracking-tight leading-snug font-sans ${
                                simulatorTheme === 'dark' ? 'text-white' : 'text-gray-900'
                              }`}>
                                {parsePlaceholders(activeTrigger.embedTitle, activeTrigger.triggerEvent)}
                              </h5>
                            )}

                            {/* Description */}
                            {activeTrigger.embedDescription && (
                              <div className={`text-xs whitespace-pre-wrap leading-relaxed ${
                                simulatorTheme === 'dark' ? 'text-[#dbdee1]' : 'text-gray-755 text-zinc-700'
                              }`}>
                                {parsePlaceholders(activeTrigger.embedDescription, activeTrigger.triggerEvent)}
                              </div>
                            )}

                            {/* Main Image if defined */}
                            {activeTrigger.embedImage && (
                              <div className="mt-1 rounded-xl overflow-hidden max-h-48 border border-zinc-900 shadow-sm flex items-center justify-center bg-black/20">
                                <img 
                                  src={activeTrigger.embedImage} 
                                  alt="" 
                                  referrerPolicy="no-referrer"
                                  className="w-full object-cover max-h-48"
                                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />
                              </div>
                            )}

                            {/* Footer */}
                            {activeTrigger.embedFooter && (
                              <div className={`text-[9px] font-semibold border-t pt-1.5 ${
                                simulatorTheme === 'dark' ? 'text-[#949ba4] border-zinc-800/40' : 'text-zinc-500 border-zinc-200'
                              }`}>
                                {parsePlaceholders(activeTrigger.embedFooter, activeTrigger.triggerEvent)}
                              </div>
                            )}
                          </div>
                        )}

                        {/* 2.5 ATTACHED DYNAMIC WELCOME IMAGE */}
                        {((activeTrigger.contentType === 'embed' && activeTrigger.welcomeBgUrl) || activeTrigger.welcomeImageEnabled) && (
                          <div className="mt-2 text-left max-w-md animate-fadeIn">
                            <WelcomeCanvasPreview
                              bgUrl={activeTrigger.welcomeBgUrl ?? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80"}
                              textColor={activeTrigger.welcomeTextColor ?? "#FFFFFF"}
                              accentColor={activeTrigger.welcomeAccentColor ?? "#5865F2"}
                              welcomeText={activeTrigger.welcomeText ?? "Welcome to {server.name}"}
                              avatarEnabled={activeTrigger.welcomeAvatarEnabled !== false}
                            />
                          </div>
                        )}

                        {/* 3. SIMULATED INTERACTIVE COMPONENT BUTTONS */}
                        {activeTrigger.welcomeButtonEnabled && previewSupportsInteractives && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              className={`px-3 py-1.5 rounded text-[11px] font-sans font-bold text-white transition flex items-center gap-1.5 shadow ${
                                activeTrigger.welcomeButtonStyle === 'success' ? 'bg-[#248046] hover:bg-[#1a5c32]' :
                                activeTrigger.welcomeButtonStyle === 'primary' ? 'bg-[#5865F2] hover:bg-[#4752C4]' :
                                activeTrigger.welcomeButtonStyle === 'danger' ? 'bg-[#da373c] hover:bg-[#a92b2f]' :
                                'bg-[#4e5058] hover:bg-[#35363c]'
                              }`}
                            >
                              <span>{activeTrigger.welcomeButtonLabel || 'Wave Welcome! 👋'}</span>
                            </button>
                          </div>
                        )}

                        {/* Auto assign roles tag warning identifier */}
                        {activeTrigger.autoRolesEnabled && previewSupportsAutoRoles && activeTrigger.autoRoles && (
                          <div className={`mt-2 flex items-center gap-1.5 leading-none px-2.5 py-1.5 rounded-lg border ${
                            simulatorTheme === 'dark' 
                              ? 'bg-[#2b2d31]/80 border-[#1e1f22] text-[#949ba4]' 
                              : 'bg-zinc-150 border-zinc-250 bg-zinc-200/40 text-zinc-600'
                          } text-[9px] font-mono`}>
                            <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Assigns roles: <strong className="text-white bg-zinc-950 border border-zinc-750 px-1 py-0.5 rounded">{activeTrigger.autoRoles}</strong></span>
                          </div>
                        )}

                        {/* Ephemeral click simulator help for buttons */}
                        {activeTrigger.welcomeButtonEnabled && activeTrigger.welcomeButtonResponse && previewSupportsInteractives && (
                          <div className={`mt-1 flex items-start gap-2 border-l-2 border-zinc-500 pl-3 leading-relaxed py-1 ${
                            simulatorTheme === 'dark' ? 'text-[#949ba4]' : 'text-zinc-550'
                          } text-[10px]`}>
                            <div className="space-y-0.5 text-left">
                              <span className="font-bold block text-[9px] text-[#5865F2] uppercase font-mono">On Click Ephemeral Preview:</span>
                              <p className="italic">"{parsePlaceholders(activeTrigger.welcomeButtonResponse, activeTrigger.triggerEvent)}"</p>
                            </div>
                          </div>
                        )}

                        {/* Custom Cleanup delay countdown */}
                        {activeTrigger.cleanupDelayEnabled && (
                          <div className="flex items-center gap-1.5 text-[9px] font-mono text-rose-400 mt-1">
                            <Sliders className="w-3 h-3 animate-spin" />
                            <span>SCNX scheduled message deletion: active (purges in {activeTrigger.cleanupDelaySeconds} seconds)</span>
                          </div>
                        )}

                      </div>
                    ) : (
                      <p className="text-xs text-zinc-500 italic">No triggers defined. Add one above to review preview renderers.</p>
                    )}

                  </div>
                </div>

              </div>

            </div>

            {/* Quick SCNX Integration helper specs card */}
            <div className="bg-[#1e1f22]/30 border border-zinc-900 p-4 rounded-2xl text-left space-y-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono block">Custom Engine Sandbox Status</span>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-zinc-950 px-3 py-1.5 rounded border border-zinc-900">
                  <span className="text-zinc-500 block">Total Active:</span>
                  <span className="text-white font-bold">{triggers.filter(t => t.enabled).length} triggers</span>
                </div>
                <div className="bg-zinc-950 px-3 py-1.5 rounded border border-zinc-900">
                  <span className="text-zinc-500 block">Target Deliveries:</span>
                  <span className="text-blue-400 font-bold">100% Realtime</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* Disabled module card state placeholder */
        <div className="p-12 bg-zinc-950/40 rounded-3xl border border-dashed border-zinc-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-zinc-900/60 flex items-center justify-center text-zinc-500 mx-auto border border-zinc-850">
            <Shield className="w-8 h-8 text-zinc-650" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-zinc-400">Welcomer Engine is Currently Disabled</h4>
            <p className="text-xs text-zinc-550 max-w-md mx-auto">
              Please click the "ONLINE" switch in the header banner to wake the server container daemon and start creating custom event triggers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateLocalField('welcomer', 'enabled', true)}
            className="px-4 py-2 bg-[#5864F2] hover:bg-[#4752C4] text-[#fff] hover:text-white transition font-semibold text-xs rounded-xl"
          >
            Wake Up Engine
          </button>
        </div>
      )}

    </div>
  );
};
