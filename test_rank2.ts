import satori from 'satori';
import { html } from 'satori-html';
import { Resvg } from '@resvg/resvg-js';
import fs from 'fs';

let _fontBuffer: ArrayBuffer | null = null;
async function getFontBuffer() {
  if (_fontBuffer) return _fontBuffer;
  try {
    const res = await fetch('https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf');
    _fontBuffer = await res.arrayBuffer();
    return _fontBuffer;
  } catch (e) {
    console.error("Failed to load font:", e);
    throw e;
  }
}

async function generateRankCardImage(
  username: string, 
  avatarUrl: string, 
  level: number, 
  xp: number, 
  nextLevelXp: number,
  gainedXp: number
) {
  const fontBuffer = await getFontBuffer();
  const percentage = Math.max(0, Math.min(100, (xp / nextLevelXp) * 100));
  
  const markup = html`<div style="display: flex; background-color: #23272A; color: white; width: 800px; height: 250px; padding: 20px; border-radius: 10px; font-family: Roboto; flex-direction: row; align-items: center;">
    <img src="${avatarUrl}" style="width: 150px; height: 150px; border-radius: 50%; border: 5px solid #7289DA;" />
    <div style="display: flex; flex-direction: column; margin-left: 30px; flex: 1;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; width: 100%;">
        <div style="display: flex; font-size: 40px; font-weight: bold;">${username}</div>
        <div style="display: flex; font-size: 24px; color: #99AAB5;">Stage <span style="font-size: 40px; color: white; margin-left: 10px;">${level}</span></div>
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 10px; font-size: 20px;">
        <div style="color: #43B581; font-weight: bold;">+${gainedXp} XP</div>
        <div style="display: flex;">${xp} / ${nextLevelXp} XP</div>
      </div>
      <div style="display: flex; width: 100%; height: 30px; background-color: #484B52; border-radius: 15px; margin-top: 10px; overflow: hidden;">
        <div style="display: flex; width: ${percentage}%; height: 100%; background-color: #7289DA; border-radius: 15px;"></div>
      </div>
    </div>
  </div>`;

  const svg = await satori(markup, {
    width: 800,
    height: 250,
    fonts: [{ name: 'Roboto', data: fontBuffer, weight: 400, style: 'normal' }],
  });

  const resvg = new Resvg(svg);
  return resvg.render().asPng();
}
async function main() {
    const png = await generateRankCardImage("Test User", "https://cdn.discordapp.com/embed/avatars/0.png", 5, 1200, 2500, 25);
    fs.writeFileSync('test2.png', png);
    console.log("Done");
}
main();
