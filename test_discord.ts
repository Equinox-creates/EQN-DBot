import { Client, GatewayIntentBits } from 'discord.js';
import { config } from 'dotenv';
config();

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });
client.once('ready', async () => {
    try {
        const user = await client.users.fetch('1046067756187766865').catch(() => null);
        if (!user) {
            console.log("Could not find user.");
        } else {
            console.log(user.displayAvatarURL({ extension: 'png', size: 256 }));
        }
    } catch(e) {}
    client.destroy();
});
client.login(process.env.DISCORD_BOT_TOKEN);
