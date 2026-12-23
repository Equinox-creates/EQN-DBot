const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  /               await member\.kick\(reason\);\n               await interaction\.editReply\(\{ content: `✅ Successfully kicked \*\*\$\{target\.tag\}\*\* for: \$\{reason\}` \}\);/g,
  `               await member.kick(reason);
               
               // Delete their XP
               try {
                 const { doc, deleteDoc } = await import("firebase/firestore");
                 const userRef = doc(db, "levels", \`\${interaction.guild.id}_\${target.id}\`);
                 await deleteDoc(userRef);
               } catch(e) { console.error("Could not delete user level doc", e); }
               
               await interaction.editReply({ content: \`✅ Successfully kicked **\${target.tag}** for: \${reason}. Their XP and Level have been reset.\` });`
);

fs.writeFileSync('server.ts', code);
console.log("Patched kick command 2!");
