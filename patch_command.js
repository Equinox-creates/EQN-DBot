const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const newCommand = `
            new SlashCommandBuilder()
              .setName("set-welcomer")
              .setDescription("Set the channel for welcome messages")
              .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
              .addChannelOption((option) => option.setName("channel").setDescription("The channel").setRequired(true)),
`;

code = code.replace(
  '            setEmojiQuizCommand',
  newCommand + '            setEmojiQuizCommand'
);

fs.writeFileSync('server.ts', code);
