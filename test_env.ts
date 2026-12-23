console.log("Token exists:", !!process.env.DISCORD_BOT_TOKEN);
console.log("Is placeholder?", process.env.DISCORD_BOT_TOKEN === "MY_DISCORD_BOT_TOKEN");
console.log("Length:", process.env.DISCORD_BOT_TOKEN ? process.env.DISCORD_BOT_TOKEN.length : 0);

