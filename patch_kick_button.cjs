const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  /            await member\.kick\("Kicked via logs by " \+ interaction\.user\.tag\);\n            await interaction\.reply\(\{/,
  `            await member.kick("Kicked via logs by " + interaction.user.tag);
            // Delete their XP
            try {
              const { doc, deleteDoc } = await import("firebase/firestore");
              const userRef = doc(db, "levels", \`\${interaction.guild.id}_\${userId}\`);
              await deleteDoc(userRef);
            } catch(e) { console.error("Could not delete user level doc from logs", e); }
            await interaction.reply({`
);

fs.writeFileSync('server.ts', code);
console.log("Patched kick button!");
