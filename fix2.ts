import fs from "fs";
let file = fs.readFileSync("server.ts", "utf8");
file = file.replace(
  '      discordClient.user?.setActivity("Made in India 🇮🇳", { type: ActivityType.Custom });',
  '      discordClient.user?.setActivity("Made in India 🇮🇳", { type: ActivityType.Custom });\n\n      // Fetch all members to avoid partial member bugs for role updates\n      discordClient.guilds.cache.forEach((guild) => {\n        guild.members.fetch().catch(e => console.error("Could not fetch members for guild", guild.id, e));\n      });'
);
fs.writeFileSync("server.ts", file);
