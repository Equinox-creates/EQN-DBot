export interface DiscordUser {
  id: string;
  username: string;
  globalName: string;
  avatar: string;
  accessToken?: string;
}

export interface CustomCommand {
  trigger: string;
  response: string;
  count: number;
}

export interface AdvancedEmbed {
  title?: string;
  description?: string;
  color?: string;
  thumbnail?: string;
  image?: string;
  footer?: string;
  author?: string;
}

export interface AdvancedWelcomeMessage {
  id: string;
  type: 'text' | 'embed';
  text?: string;
  embed?: AdvancedEmbed;
}

export interface AdvancedEventConfig {
  enabled: boolean;
  channelName: string;
  sendChannel: boolean;
  sendDm: boolean;
  messages: AdvancedWelcomeMessage[];
}

export interface WelcomerModuleConfig {
  enabled: boolean;
  channelName: string;
  messageTemplate: string;
  sendDm: boolean;
  embedColor?: string;
  welcomeCardEnabled?: boolean;
  welcomeCardBackground?: string;

  // Advanced premium subparts
  joinEvent?: AdvancedEventConfig;
  leaveEvent?: AdvancedEventConfig;
  boostEvent?: AdvancedEventConfig;
  unboostEvent?: AdvancedEventConfig;
  
  retention?: {
    cleanupOnLeave: boolean;
    gracePeriodDays: number;
  };
  
  welcomeButton?: {
    enabled: boolean;
    label: string;
    style: 'primary' | 'secondary' | 'success' | 'danger';
    prefilledResponse: string;
  };
  
  autoRoles?: {
    joinRoles: string;
    gateType: 'none' | 'screening' | 'delay';
    gateDelayMinutes: number;
    enforcement: boolean;
    recoverySweep: boolean;
    boostRoles: string;
  };
}

export interface BotModules {
  moderation?: {
    enabled: boolean;
    antiLink: boolean;
    swearFilter: boolean;
    warnLimit: number;
    warnAction?: 'none' | 'kick' | 'ban' | 'mute';
    logChannelName?: string;
    ignoredRoles?: string;
  };
  welcomer?: WelcomerModuleConfig;
  economy?: {
    enabled: boolean;
    currencyName: string;
    dailyAmount: number;
    allowTransfer: boolean;
    startingBalance?: number;
    cooldownMinutes?: number;
    gambleWinRate?: number;
  };
  music?: {
    enabled: boolean;
    defaultVolume: number;
    djOnlyMode: boolean;
    maxQueueSize: number;
    autoPlay?: boolean;
    djRoleName?: string;
    karaokeMode?: boolean;
  };
  aiChat?: {
    enabled: boolean;
    systemPrompt: string;
    allowedChannels: string;
    modelAlias: string;
    temperature?: number;
    responseMaxTokens?: number;
    triggerKeyword?: string;
    userQuotaLimit?: number;
  };
  reactionRoles?: {
    enabled: boolean;
    channelName: string;
    messageId: string;
    rolesMap: string; // Formatting e.g. "🚀:Premium, 👍:Verified"
  };
  autoLogging?: {
    enabled: boolean;
    logChannelName: string;
    logMessageEdits: boolean;
    logMessageDeletions: boolean;
    logMemberJoins: boolean;
    logVoiceState: boolean;
  };
  tickets?: {
    enabled: boolean;
    categoryName: string;
    supportRoleName: string;
    welcomeMessageTemplate: string;
    logChannelName: string;
    transcriptsEnabled: boolean;
    buttonLabel: string;
  };
  suggestions?: {
    enabled: boolean;
    channelName: string;
    voteEmojis: string;
    anonymousAllowed: boolean;
    autoCreateThreads: boolean;
    resultsChannelName: string;
  };
  applicationSystem?: {
    enabled: boolean;
    applyChannelName: string;
    reviewChannelName: string;
    customQuestions: string;
    acceptedRoleName: string;
    requireVerification: boolean;
  };
  serverVerification?: {
    enabled: boolean;
    verificationType: 'button' | 'captcha';
    channelName: string;
    roleToGive: string;
    welcomeMessage: string;
  };
}

export interface BotConfig {
  botToken: string;
  clientId: string;
  clientSecret?: string;
  prefix: string;
  botName: string;
  botAvatar?: string;
  status: 'online' | 'offline' | 'idle' | 'dnd';
  guildCount: number;
  customCommands: CustomCommand[];
  invitePermissions: string;
  uptimeStart: string | null;
  modules?: BotModules;
}


