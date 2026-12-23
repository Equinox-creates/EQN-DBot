const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  /               \/\/ Delete their XP\n               try \{\n                 const \{ doc, deleteDoc \} = await import\("firebase\/firestore"\);\n                 const userRef = doc\(db, "levels", `\$\{interaction\.guild\.id\}_\$\{target\.id\}`\);\n                 await deleteDoc\(userRef\);\n               \} catch\(e\) \{ console\.error\("Could not delete user level doc", e\); \}/,
  `               // Delete their XP and warnings
               try {
                 const { doc, deleteDoc } = await import("firebase/firestore");
                 const userRef = doc(db, "levels", \`\${interaction.guild.id}_\${target.id}\`);
                 await deleteDoc(userRef);
                 const warnRef = doc(db, "bots", interaction.client.user.id, "warnings", target.id);
                 await deleteDoc(warnRef);
               } catch(e) { console.error("Could not delete user data", e); }`
);

fs.writeFileSync('server.ts', code);
console.log("Patched kick command 3!");
