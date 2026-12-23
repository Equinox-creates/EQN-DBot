const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const welcomeImageFunc = `
async function generateWelcomeImage(
  username: string,
  avatarUrl: string,
  memberCount: number,
  joinTime: string
) {
  const fontBuffer = await getFontBuffer();
  const bgDataUrl = await getBgDataUrl();
  const isTransparent = await checkAvatarTransparency(avatarUrl);
  
  const displayUsername = username.length > 15 ? username.substring(0, 15) + "..." : username;

  const avatarStyle = isTransparent 
    ? \`display: flex; width: 168px; height: 168px; justify-content: center; align-items: center;\`
    : \`display: flex; width: 168px; height: 168px; border-radius: 50%; background-color: white; justify-content: center; align-items: center;\`;

  const imgStyle = isTransparent
    ? \`width: 160px; height: 160px; border-radius: 50%;\`
    : \`width: 160px; height: 160px; border-radius: 50%; background-color: #313338;\`;

  const markup = html\`<div style="display: flex; width: 800px; height: 250px; border-radius: 10px; font-family: Roboto; flex-direction: row; align-items: center; overflow: hidden; position: relative;">
    <img src="\${bgDataUrl}" width="800" height="250" style="position: absolute; top: 0; left: 0; width: 800px; height: 250px; object-fit: cover;" />
    
    <div style="display: flex; width: 100%; height: 100%; padding: 20px; flex-direction: column; align-items: center; justify-content: center; background-color: rgba(0,0,0,0.45);">
      <div style="display: flex; flex-direction: row; align-items: center; justify-content: center; width: 100%;">
        <div style="\${avatarStyle}">
           <img src="\${avatarUrl}" width="160" height="160" style="\${imgStyle}" />
        </div>
        <div style="display: flex; flex-direction: column; margin-left: 40px; justify-content: center; align-items: flex-start;">
          <div style="display: flex; font-size: 48px; font-weight: bold; color: white; margin-bottom: 12px; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">\${displayUsername}</div>
          <div style="display: flex; flex-direction: row; align-items: center; background-color: rgba(0, 0, 0, 0.65); border-radius: 36px; padding: 8px 24px; border: 1px solid rgba(255, 255, 255, 0.15); box-sizing: border-box;">
            <span style="display: flex; color: white; font-size: 24px;">Members <span style="display: flex; color: #43B581; font-weight: bold; font-size: 24px; margin-left: 5px;">#\${memberCount}</span></span>
            <span style="display: flex; color: rgba(255, 255, 255, 0.4); margin-left: 15px; margin-right: 15px; font-size: 24px; font-weight: 300;">|</span>
            <span style="display: flex; color: white; font-size: 24px;">Joined <span style="display: flex; color: #7289DA; font-weight: bold; font-size: 24px; margin-left: 5px;">\${joinTime}</span></span>
          </div>
        </div>
      </div>
    </div>
  </div>\`;

  const svg = await satori(markup, {
    width: 800,
    height: 250,
    fonts: [{ name: 'Roboto', data: fontBuffer, weight: 400, style: 'normal' }],
  });
  const resvg = new Resvg(svg);
  return resvg.render().asPng();
}
`;

code = code.replace(
  'async function sendAwardMessage(',
  welcomeImageFunc + '\nasync function sendAwardMessage('
);

fs.writeFileSync('server.ts', code);
