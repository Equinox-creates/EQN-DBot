import satori from 'satori';
import { html } from 'satori-html';
import { Resvg } from '@resvg/resvg-js';
import fs from 'fs';

let _fontBuffer: ArrayBuffer | null = null;
async function getFontBuffer() {
  if (_fontBuffer) return _fontBuffer;
  const res = await fetch('https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf');
  _fontBuffer = await res.arrayBuffer();
  return _fontBuffer;
}

interface LeaderboardMember {
  username: string;
  avatarUrl: string;
  xp: number;
  level: number;
}

async function generateLeaderboardImage(members: LeaderboardMember[]) {
  const fontBuffer = await getFontBuffer();
  
  const memberListMarkup = members.map((m, i) => {
    return `<div style="display: flex; flex-direction: row; align-items: center; justify-content: space-between; background-color: #2C2F33; padding: 10px 20px; border-radius: 8px; margin-bottom: 10px; width: 100%;">
        <div style="display: flex; flex-direction: row; align-items: center;">
            <div style="display: flex; font-size: 24px; font-weight: bold; width: 40px; color: ${i === 0 ? '#F1C40F' : i === 1 ? '#95A5A6' : i === 2 ? '#E67E22' : '#99AAB5'};">#${i + 1}</div>
            <img src="${m.avatarUrl}" style="width: 50px; height: 50px; border-radius: 50%; margin-right: 15px;" />
            <div style="display: flex; font-size: 24px; font-weight: bold; color: white;">${m.username}</div>
        </div>
        <div style="display: flex; flex-direction: row; align-items: center;">
            <div style="display: flex; font-size: 20px; color: #99AAB5; margin-right: 20px;">Stage ${m.level}</div>
            <div style="display: flex; font-size: 20px; color: white; font-weight: bold;">${m.xp} XP</div>
        </div>
    </div>`;
  }).join('');

  const markup = html`<div style="display: flex; background-color: #23272A; color: white; width: 800px; padding: 30px; border-radius: 10px; font-family: Roboto; flex-direction: column;">
    <div style="display: flex; justify-content: center; font-size: 36px; font-weight: bold; margin-bottom: 20px; color: #7289DA; width: 100%;">Weekly Highlight Leaderboard</div>
    <div style="display: flex; flex-direction: column; width: 100%;">
        ${memberListMarkup}
    </div>
  </div>`;

  const svg = await satori(markup, {
    width: 800,
    fonts: [{ name: 'Roboto', data: fontBuffer, weight: 400, style: 'normal' }],
  });

  const resvg = new Resvg(svg);
  return resvg.render().asPng();
}

async function main() {
    const png = await generateLeaderboardImage([
        {username: 'User 1', avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png', xp: 5000, level: 7},
        {username: 'User 2', avatarUrl: 'https://cdn.discordapp.com/embed/avatars/1.png', xp: 4500, level: 6},
        {username: 'User 3', avatarUrl: 'https://cdn.discordapp.com/embed/avatars/2.png', xp: 3200, level: 5}
    ]);
    fs.writeFileSync('test_lb.png', png);
    console.log("Done");
}
main();
