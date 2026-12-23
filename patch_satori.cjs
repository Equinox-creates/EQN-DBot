const fs = require('fs');
let code = fs.readFileSync('src/emojiQuiz.ts', 'utf8');

code = code.replace(
  /background-image: radial-gradient\(circle at center, rgba\(255,255,255,0\.1\) 0%, transparent 70%\);"><\/div>/,
  `background-image: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%); display: flex;"></div>`
);
code = code.replace(
  /background-image: radial-gradient\(circle at center, rgba\(255,255,255,0\.2\) 0%, transparent 60%\);"><\/div>/,
  `background-image: radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 60%); display: flex;"></div>`
);
code = code.replace(/z-index: 10;/g, '');

fs.writeFileSync('src/emojiQuiz.ts', code);
console.log("Patched Satori templates!");
