import fs from "fs";
let file = fs.readFileSync("server.ts", "utf8");
file = file.replace(
  'discordClient.on("guildMemberUpdate", async (oldMember, newMember) => {',
  'discordClient.on("guildMemberUpdate", async (oldMember, newMember) => {\n      if (oldMember.partial) return;'
);
fs.writeFileSync("server.ts", file);
