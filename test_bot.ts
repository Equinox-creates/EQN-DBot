import { Client, GatewayIntentBits, Partials } from 'discord.js';

const discordClient = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.DirectMessages,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.GuildMember],
});

discordClient.on('ready', () => {
  console.log('Logged in as', discordClient.user?.tag);
  process.exit(0);
});

discordClient.login(process.env.DISCORD_BOT_TOKEN).catch((err) => {
  console.error("Login Error:", err);
  process.exit(1);
});
