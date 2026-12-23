import fs from "fs";

let file = fs.readFileSync("server.ts", "utf8");

const replacement = `    discordClient.on("guildMemberRemove", async (member) => {`;

const newCode = `    discordClient.on("guildMemberUpdate", async (oldMember, newMember) => {
      const roleId = "1445840055028547595";
      if (!oldMember.roles.cache.has(roleId) && newMember.roles.cache.has(roleId)) {
        try {
          const dmContent = \`## Congratulations 🎉 <@\${newMember.user.id}> 👏 !!

** Because of Your Actions , We are Officially Taking u in The Modaretor Team of Our Discord Server . **

You just need to Do , Make other people to stay calm in the server If thay say a Bad word Immediately Delete the Massage, Time out The User and Send A Warning DM, If anything happens out of Rules You are Likely a Police To Inform it.

# ⚠️ Do Not Ban or Kick a Member With out Permission:

** We are Currently working on it , so if You Ban or Kick somone from the server without any Critical Reason You will be Flagged \\\`( 3 red flag = Kick , 5 red flag = Ban )\\\` So before doing a Ban or kicking a Member you need to inform to the EQN Support **

Do not Talk with someone Rudely.

** You are Officially a Member of EQN Support Team**

https://discord.gg/SkwbTMHDwX\`;
          await newMember.send(dmContent);
          console.log(\`Sent moderator promotion DM to \${newMember.user.tag}\`);
        } catch (error) {
          console.error(\`Could not send DM to \${newMember.user.tag}:\`, error);
        }
      }
    });

    discordClient.on("guildMemberRemove", async (member) => {`;

if (file.includes(replacement)) {
  file = file.replace(replacement, newCode);
  fs.writeFileSync("server.ts", file);
  console.log("Successfully inserted guildMemberUpdate for moderator promotion.");
} else {
  console.log("Could not find the insertion point.");
}
