import satori from 'satori';
import { html } from 'satori-html';
import { Resvg } from '@resvg/resvg-js';
import fs from 'fs';

async function main() {
  const res = await fetch('https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf');
  const fontBuffer = await res.arrayBuffer();
  
  const markup = html`<div style="display: flex; background-color: #23272A; color: white; width: 800px; height: 250px; padding: 20px; border-radius: 10px; font-family: Roboto; flex-direction: row; align-items: center;">
    <img src="https://cdn.discordapp.com/embed/avatars/0.png" style="width: 150px; height: 150px; border-radius: 50%; border: 5px solid #7289DA;" />
    <div style="display: flex; flex-direction: column; margin-left: 30px; flex: 1;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; width: 100%;">
        <div style="display: flex; font-size: 40px; font-weight: bold;">User Name</div>
        <div style="display: flex; font-size: 24px; color: #99AAB5;">Level <span style="font-size: 40px; color: white; margin-left: 10px;">5</span></div>
      </div>
      <div style="display: flex; align-items: center; justify-content: flex-end; margin-top: 10px; font-size: 20px;">
        1500 / 2500 XP
      </div>
      <div style="display: flex; width: 100%; height: 30px; background-color: #484B52; border-radius: 15px; margin-top: 10px; overflow: hidden;">
        <div style="display: flex; width: 60%; height: 100%; background-color: #7289DA; border-radius: 15px;"></div>
      </div>
    </div>
  </div>`;
  
  const svg = await satori(markup, {
    width: 800,
    height: 250,
    fonts: [{ name: 'Roboto', data: fontBuffer, weight: 400, style: 'normal' }],
  });
  
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  const buffer = pngData.asPng();
  
  fs.writeFileSync('test.png', buffer);
  console.log("Done");
}
main();
