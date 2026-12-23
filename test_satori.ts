import satori from 'satori';
import { html } from 'satori-html';
import { Resvg } from '@resvg/resvg-js';

async function main() {
  const res = await fetch('https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf');
  const _fontBuffer = await res.arrayBuffer();

  const markup = html`<div style="display: flex; background-color: #23272A; color: white; width: 800px; height: 250px; padding: 20px; border-radius: 10px; font-family: Roboto; flex-direction: row; align-items: center;">
    <img src="https://cdn.discordapp.com/embed/avatars/0.png" style="width: 150px; height: 150px; border-radius: 50%; border: 5px solid #7289DA;" />
  </div>`;
  try {
      const svg = await satori(markup, {
        width: 800,
        height: 250,
        fonts: [{ name: 'Roboto', data: _fontBuffer, weight: 400, style: 'normal' }],
      });
      console.log("Success with image style!");
  } catch(e: any) {
      console.error("Error with image:", e.message);
  }
}
main();
