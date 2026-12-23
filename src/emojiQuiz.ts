import { doc, getDoc, setDoc, collection, getDocs } from "firebase/firestore";
import * as fs from "fs";
import * as path from "path";
import { 
  Client, 
  Message, 
  ChatInputCommandInteraction, 
  SlashCommandBuilder, 
  PermissionFlagsBits, 
  TextChannel, 
  EmbedBuilder,
  AttachmentBuilder
} from "discord.js";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { html } from "satori-html";

export interface EmojiQuestion {
  emojis: string;
  answer: string;
  hint: string;
}

let firestoreDb: any = null;
export function setFirestoreDb(db: any) { firestoreDb = db; }

export const emojiQuestions: EmojiQuestion[] = [
  { emojis: "🍎🍌", answer: "fruit salad", hint: "A healthy mix of fruits." },
  { emojis: "🦇👨", answer: "batman", hint: "A superhero who operates in Gotham City." },
  { emojis: "🐱👤", answer: "ninja", hint: "A stealthy warrior from Japan." },
  { emojis: "🕷️👦", answer: "spiderman", hint: "A web-slinging superhero." },
  { emojis: "🍕🐢", answer: "teenage mutant ninja turtles", hint: "Four reptilian brothers who love pizza." },
  { emojis: "🦁👑", answer: "lion king", hint: "A classic Disney movie about a young cub." },
  { emojis: "❄️🏰👸", answer: "frozen", hint: "Let it go!" },
  { emojis: "☕⛰️", answer: "coffee mountain", hint: "A tall pile of morning brew." },
  { emojis: "🔥🦊", answer: "firefox", hint: "A popular web browser." },
  { emojis: "⚡👦🔮", answer: "harry potter", hint: "The boy who lived." },
  { emojis: "🚀⭐⚔️", answer: "star wars", hint: "May the Force be with you." },
  { emojis: "🔍🐠", answer: "finding nemo", hint: "Just keep swimming." },
  { emojis: "🦖🌳🦕", answer: "jurassic park", hint: "A theme park with cloned dinosaurs." },
  { emojis: "🧊👶🚢", answer: "titanic", hint: "A tragic romance on an unsinkable ship." },
  { emojis: "🍬👑", answer: "candy crush", hint: "A popular matching puzzle game." },
  { emojis: "🍩👮", answer: "simpsons", hint: "A famous animated yellow family." },
  { emojis: "💍🌋🚶‍♂️", answer: "lord of the rings", hint: "One ring to rule them all." },
  { emojis: "🎮🕹️👾", answer: "retro gaming", hint: "Old school video games." },
  { emojis: "🔔🐚🥞", answer: "taco bell", hint: "A popular fast-food Mexican chain." },
  { emojis: "👻🚫🏠", answer: "ghostbusters", hint: "Who ya gonna call?" },
  { emojis: "🐍✈️", answer: "snakes on a plane", hint: "I have had it with these..." },
  { emojis: "🎈🤡", answer: "it", hint: "We all float down here." },
  { emojis: "👽🛸🌲", answer: "et", hint: "Phone home." },
  { emojis: "🦈🌊😱", answer: "jaws", hint: "You're gonna need a bigger boat." },
  { emojis: "🍫🏭👦", answer: "charlie and the chocolate factory", hint: "A golden ticket." },
  { emojis: "👑🐝", answer: "queen bee", hint: "Royalty of the hive." },
  { emojis: "🧁🍰🎂", answer: "bakery", hint: "A place that makes sweet treats." },
  { emojis: "🥊🥇🏆", answer: "champion", hint: "The winner of a boxing match." },
  { emojis: "🌍✈️🌴", answer: "travel", hint: "Exploring the world." }
];

const CONFIG_PATH = path.join(process.cwd(), "quiz_config.json");
const SCORES_PATH = path.join(process.cwd(), "quiz_scores.json");

// Active question map (channelId -> EmojiQuestion)
const activeQuestions = new Map<string, EmojiQuestion>();

interface QuizConfig {
  guilds: Record<string, string>; // guildId -> channelId
}

interface QuizScores {
  scores: Record<string, number>; // guildId_userId -> score
}

async function loadConfig(): Promise<QuizConfig> {
  const config: QuizConfig = { guilds: {} };
  if (!firestoreDb) return config;
  try {
    const colRef = collection(firestoreDb, "guild_configs");
    const snapshot = await getDocs(colRef);
    snapshot.forEach(doc => {
      const data = doc.data();
      if (data.emojiQuizChannelId) {
        config.guilds[doc.id] = data.emojiQuizChannelId;
      }
    });
  } catch (e) {
    console.error("Error loading config from Firestore", e);
  }
  return config;
}

async function saveConfig(guildId: string, channelId: string) {
  if (!firestoreDb) return;
  try {
    const docRef = doc(firestoreDb, "guild_configs", guildId);
    await setDoc(docRef, { emojiQuizChannelId: channelId }, { merge: true });
  } catch (e) {
    console.error("Error saving emoji channel to Firestore", e);
  }
}

async function loadScores(): Promise<QuizScores> {
  const scores: QuizScores = { scores: {} };
  if (!firestoreDb) return scores;
  try {
    const colRef = collection(firestoreDb, "emoji_scores");
    const snapshot = await getDocs(colRef);
    snapshot.forEach(doc => {
      const data = doc.data();
      if (data.score !== undefined) {
        scores.scores[doc.id] = data.score;
      }
    });
  } catch (e) {
    console.error("Error loading scores from Firestore", e);
  }
  return scores;
}

async function saveScores(scoreKey: string, score: number) {
  if (!firestoreDb) return;
  try {
    const docRef = doc(firestoreDb, "emoji_scores", scoreKey);
    await setDoc(docRef, { score }, { merge: true });
  } catch (e) {
    console.error("Error saving scores to Firestore", e);
  }
}

// Banner Generation
let fontBuffer: Buffer | null = null;
async function getFontBuffer() {
  if (fontBuffer) return fontBuffer;
  const fontPath = path.join(process.cwd(), "Roboto-Regular.ttf");
  if (fs.existsSync(fontPath)) {
    fontBuffer = fs.readFileSync(fontPath);
  } else {
    const res = await fetch("https://raw.githubusercontent.com/googlefonts/roboto/main/src/hinted/Roboto-Regular.ttf");
    fontBuffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(fontPath, fontBuffer);
  }
  return fontBuffer;
}

async function generateQuizBanner(): Promise<Buffer> {
  const font = await getFontBuffer();
  const markup = html`<div style="display: flex; width: 800px; height: 200px; background-image: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; align-items: center; justify-content: center; font-family: Roboto; overflow: hidden; position: relative;">
    <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-image: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%); display: flex;"></div>
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: rgba(0,0,0,0.25); width: 100%; height: 100%; border-radius: 16px; ">
       <div style="color: white; font-size: 64px; font-weight: bold; letter-spacing: 8px; text-shadow: 0px 4px 15px rgba(0,0,0,0.6);">EMOJI QUIZ</div>
       <div style="color: #FFD700; font-size: 24px; font-weight: bold; letter-spacing: 4px; margin-top: 15px; text-transform: uppercase;">Guess the hidden phrase</div>
    </div>
  </div>`;
  const svg = await satori(markup, {
    width: 800,
    height: 200,
    fonts: [{ name: 'Roboto', data: font, weight: 400, style: 'normal' }]
  });
  const resvg = new Resvg(svg);
  return resvg.render().asPng();
}

async function generateWinnerBanner(winnerName: string, points: number): Promise<Buffer> {
  const font = await getFontBuffer();
  const displayUsername = winnerName.length > 10 ? winnerName.substring(0, 10) + "..." : winnerName;
  const markup = html`<div style="display: flex; width: 800px; height: 150px; background-image: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); border-radius: 12px; align-items: center; justify-content: center; font-family: Roboto; position: relative; overflow: hidden;">
    <div style="position: absolute; top: -50%; left: -50%; right: -50%; bottom: -50%; background-image: radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 60%); display: flex;"></div>
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; background-color: rgba(0,0,0,0.3); width: 100%; height: 100%; border-radius: 12px; ">
       <div style="color: white; font-size: 42px; font-weight: bold; text-shadow: 0px 2px 8px rgba(0,0,0,0.4); text-transform: uppercase;">${displayUsername} WINS!</div>
       <div style="color: #FFF; font-size: 22px; font-weight: bold; margin-top: 10px; background-color: rgba(0,0,0,0.5); padding: 5px 20px; border-radius: 20px;">+1 Quiz Point  •  +10 XP</div>
    </div>
  </div>`;
  const svg = await satori(markup, {
    width: 800,
    height: 150,
    fonts: [{ name: 'Roboto', data: font, weight: 400, style: 'normal' }]
  });
  const resvg = new Resvg(svg);
  return resvg.render().asPng();
}

// Set up the slash command builder
export const setEmojiQuizCommand = new SlashCommandBuilder()
  .setName("set-emoji-quiz")
  .setDescription("Set the channel for the Emoji Quiz game")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addChannelOption((option) =>
    option
      .setName("channel")
      .setDescription("The channel to run the Emoji Quiz in")
      .setRequired(true)
  );

// Handles command execution
export async function handleSetEmojiQuizCommand(interaction: ChatInputCommandInteraction) {
  const guildId = interaction.guildId;
  if (!guildId) {
    return interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
  }

  const channel = interaction.options.getChannel("channel");
  if (!channel) {
    return interaction.reply({ content: "Please select a valid channel.", ephemeral: true });
  }

  await saveConfig(guildId, channel.id);

  await interaction.reply({
    content: `✅ Emoji Quiz channel has been successfully set to <#${channel.id}>!`,
    ephemeral: true,
  });

  // Start a new game in that channel immediately
  const textChannel = await interaction.guild?.channels.fetch(channel.id).catch(() => null);
  if (textChannel && textChannel.isTextBased()) {
    await askNewQuestion(textChannel as TextChannel);
  }
}


import { GoogleGenAI } from "@google/genai";

async function generateAIQuestion(): Promise<EmojiQuestion> {
  const _keys = process.env.GEMINI_API_KEY?.split(',').map(k => k.trim()).filter(Boolean) || [];
  const aiApiKey = _keys.length > 0 ? _keys[Math.floor(Math.random() * _keys.length)] : null;
  if (!aiApiKey) {
    return emojiQuestions[Math.floor(Math.random() * emojiQuestions.length)];
  }
  try {
    const ai = new GoogleGenAI({ apiKey: aiApiKey });
    const prompt = `Generate a single emoji quiz.
Provide the response strictly as a JSON object with this exact structure, nothing else:
{"emojis": "the emojis here", "answer": "the answer here", "hint": "a short hint here"}
Make sure it's fun, unique, and not repetitive. It can be a movie, phrase, object, game, character, etc.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
         responseMimeType: "application/json"
      }
    });
    
    if (response.text) {
      const q = JSON.parse(response.text);
      if (q.emojis && q.answer && q.hint) {
         return q;
      }
    }
  } catch (e) {
    // fallback to static questions
  }
  return emojiQuestions[Math.floor(Math.random() * emojiQuestions.length)];
}

// Ask a new question in a channel
export async function askNewQuestion(channel: TextChannel) {
  const randomQuestion = await generateAIQuestion();
  activeQuestions.set(channel.id, randomQuestion);

  let bannerAttachment: AttachmentBuilder | null = null;
  try {
    const bannerPath = path.join(process.cwd(), "src/assets/images/emoji_quiz_banner.jpg");
    if (fs.existsSync(bannerPath)) {
      bannerAttachment = new AttachmentBuilder(bannerPath, { name: "quiz_banner.jpg" });
    }
  } catch (e) {
    console.error("Error loading quiz banner:", e);
  }

  const embed = new EmbedBuilder()
    .setColor("#FAA81A") // Updated color
    .setTitle("🧩 **EMOJI QUIZ — Guess the Phrase!**")
    .setDescription(
      `**Can you guess the word or phrase represented by these emojis?**\n\n` +
      `# 🔍 **${randomQuestion.emojis}** 🔍\n\n` +
      `💡 **Hint:** *${randomQuestion.hint}*\n\n` +
      `--- \n` +
      `📝 **How to Play:**\n` +
      `• Type your guess directly in this channel.\n` +
      `• The first player with the correct answer wins! 🚀`
    )
    .setFooter({ text: "Emoji Quiz • Play along to earn points and XP!" })
    .setTimestamp();

  if (bannerAttachment) {
    embed.setImage("attachment://quiz_banner.jpg");
    await channel.send({ embeds: [embed], files: [bannerAttachment] });
  } else {
    embed.setImage("https://media.discordapp.net/attachments/1110034484089987093/1110034509180317767/emoji_quiz.png");
    await channel.send({ embeds: [embed] });
  }
}

// Initialize active questions for all configured channels on startup
export async function initializeEmojiQuizzes(client: Client) {
  const config = await loadConfig();
  for (const [guildId, channelId] of Object.entries(config.guilds)) {
    try {
      const guild = client.guilds.cache.get(guildId);
      if (!guild) continue;
      const channel = await guild.channels.fetch(channelId).catch(() => null) as TextChannel;
      if (channel && channel.isTextBased()) {
        // Pick and ask a question if we don't have one active
        if (!activeQuestions.has(channelId)) {
          await askNewQuestion(channel);
        }
      }
    } catch (e) {
      console.error(`Error initializing quiz for guild ${guildId}:`, e);
    }
  }
}

// Listen to message inputs
export async function handleEmojiQuizMessage(message: Message, addXpCallback?: (guildId: string, userId: string, xpAmount: number, fallbackChannel?: any) => Promise<void>): Promise<boolean> {
  const config = await loadConfig();
  const guildId = message.guildId;
  if (!guildId) return false;

  const quizChannelId = config.guilds[guildId];
  if (!quizChannelId || message.channel.id !== quizChannelId) return false;

  const currentQuestion = activeQuestions.get(message.channel.id);
  if (!currentQuestion) {
    // If no active question, ask one
    if (message.channel.isTextBased()) {
      await askNewQuestion(message.channel as any);
    }
    return true;
  }

  const userAnswer = message.content.trim().toLowerCase();
  const correctAnswer = currentQuestion.answer.toLowerCase();

  let isCorrect = userAnswer === correctAnswer;

  if (!isCorrect && userAnswer.length > 2) {
    try {
      const _keys = process.env.GEMINI_API_KEY?.split(',').map(k => k.trim()).filter(Boolean) || [];
  const aiApiKey = _keys.length > 0 ? _keys[Math.floor(Math.random() * _keys.length)] : null;
      if (aiApiKey) {
        const ai = new GoogleGenAI({ apiKey: aiApiKey });
        const prompt = `You are a strict but fair quiz judge. The question is to guess a phrase from these emojis: "${currentQuestion.emojis}".
The exact correct answer is "${currentQuestion.answer}".
The user guessed: "${userAnswer}".
Is the user's guess close enough to be considered correct? Allow for minor typos, missing articles, or slightly different wording, but it MUST mean the same thing.
Answer only with "YES" or "NO".`;
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt
        });
        if (response.text && response.text.trim().toUpperCase() === "YES") {
          isCorrect = true;
        }
      }
    } catch (e) {
      // fallback to exact match
    }
  }

  if (isCorrect) {
    // User guessed correctly!
    const scores = await loadScores();
    const scoreKey = `${guildId}_${message.author.id}`;
    const currentScore = scores.scores[scoreKey] || 0;
    const newScore = currentScore + 1;
    await saveScores(scoreKey, newScore);

    if (addXpCallback) {
       addXpCallback(guildId, message.author.id, 10, message.channel).catch(err => console.error("Error adding XP from Emoji Quiz:", err)); // DO NOT AWAIT
    }

    let winnerImage = null;
    try {
      const buffer = await generateWinnerBanner(message.author.username, newScore);
      winnerImage = new AttachmentBuilder(buffer, { name: "winner.png" });
    } catch (e) {
      console.error("Error generating winner banner:", e);
    }

    const embed = new EmbedBuilder()
      .setColor("#FAA81A") // Updated Color
      .setTitle("🎉 CORRECT ANSWER!")
      .setDescription(
        `🏆 **<@${message.author.id}>** guessed the correct answer!\n\n` +
        `🔑 **The Answer was:** **\`${currentQuestion.answer.toUpperCase()}\`**\n\n` +
        `--- \n` +
        `📊 **Stats & Rewards:**\n` +
        `• **Player:** <@${message.author.id}>\n` +
        `• **Reward:** \`+10 XP\` & \`+1 Quiz Point\`\n` +
        `• **Total Quiz Score:** \`${newScore} Points\`\n\n` +
        `--- \n` +
        `*The next round will begin in 20 seconds... ⏰*`
      )
      .setFooter({ text: "Emoji Quiz • Keep it up!" })
      .setTimestamp()
    .setImage("https://media.discordapp.net/attachments/1110034484089987093/1110034509180317767/emoji_quiz.png");
      
    if (winnerImage) {
      embed.setImage("attachment://winner.png");
      await (message.channel as any).send({ embeds: [embed], files: [winnerImage] });
    } else {
      await (message.channel as any).send({ embeds: [embed] });
    }
    
    // Clear active question so we don't process further answers
    activeQuestions.delete(message.channel.id);

    // Ask a new question after a longer delay
    setTimeout(async () => {
      if (message.channel.isTextBased()) {
        await askNewQuestion(message.channel as any);
      }
    }, 30000);
  } else {
    // Wrong answer - react with ❌ and delete message after 3 seconds to keep chat clean
    try {
      await message.react("❌").catch(() => {});
    } catch (e) {
      console.error("Failed to react with ❌:", e);
    }

    setTimeout(async () => {
      try {
        await message.delete().catch(() => {});
      } catch (e) {
        console.error("Failed to delete incorrect message:", e);
      }
    }, 10000);
  }

  return true;
}
