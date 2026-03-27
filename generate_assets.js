const fs = require('fs');
const path = require('path');

const resourcesDir = path.join(__dirname, 'resources');

const svgs = {
  'bird1.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 35"><ellipse cx="25" cy="17.5" rx="20" ry="15" fill="#f4c824"/><circle cx="35" cy="12" r="4" fill="white"/><circle cx="36" cy="12" r="1.5" fill="black"/><path d="M 40 18 Q 50 18 48 23 Q 40 25 38 23 Z" fill="#e76b39"/><path d="M 5 15 Q 15 5 20 15 Z" fill="white" opacity="0.8"/></svg>`,
  'bird1_blink.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 35"><ellipse cx="25" cy="17.5" rx="20" ry="15" fill="#f4c824"/><path d="M 31 12 Q 35 15 39 12" fill="none" stroke="black" stroke-width="2"/><path d="M 40 18 Q 50 18 48 23 Q 40 25 38 23 Z" fill="#e76b39"/><path d="M 5 15 Q 15 5 20 15 Z" fill="white" opacity="0.8"/></svg>`,
  'bird2.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 35"><ellipse cx="25" cy="17.5" rx="20" ry="15" fill="#24c8f4"/><circle cx="35" cy="12" r="4" fill="white"/><circle cx="36" cy="12" r="1.5" fill="black"/><path d="M 40 18 Q 50 18 48 23 Q 40 25 38 23 Z" fill="#e76b39"/><path d="M 5 15 Q 15 5 20 15 Z" fill="white" opacity="0.8"/></svg>`,
  'bird2_blink.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 35"><ellipse cx="25" cy="17.5" rx="20" ry="15" fill="#24c8f4"/><path d="M 31 12 Q 35 15 39 12" fill="none" stroke="black" stroke-width="2"/><path d="M 40 18 Q 50 18 48 23 Q 40 25 38 23 Z" fill="#e76b39"/><path d="M 5 15 Q 15 5 20 15 Z" fill="white" opacity="0.8"/></svg>`,
  'pipe_top.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 400"><rect x="5" y="0" width="50" height="370" fill="#73bf2e" stroke="#558022" stroke-width="2"/><rect x="0" y="370" width="60" height="30" fill="#73bf2e" stroke="#558022" stroke-width="2"/></svg>`,
  'pipe_bottom.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 400"><rect x="0" y="0" width="60" height="30" fill="#73bf2e" stroke="#558022" stroke-width="2"/><rect x="5" y="30" width="50" height="370" fill="#73bf2e" stroke="#558022" stroke-width="2"/></svg>`,
  'bg.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 500"><rect width="300" height="500" fill="#70c5ce"/><path d="M 50 400 Q 50 380 70 380 Q 80 360 100 360 Q 120 360 130 380 Q 150 380 150 400 Z" fill="white" opacity="0.8"/><path d="M 200 350 Q 200 330 220 330 Q 230 310 250 310 Q 270 310 280 330 Q 300 330 300 350 Z" fill="white" opacity="0.8"/></svg>`,
  'ground.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 100"><rect width="300" height="100" fill="#ded895"/><rect y="0" width="300" height="10" fill="#73bf2e"/><path d="M 0 10 L 20 100 M 30 10 L 50 100 M 60 10 L 80 100 M 90 10 L 110 100 M 120 10 L 140 100 M 150 10 L 170 100 M 180 10 L 200 100 M 210 10 L 230 100 M 240 10 L 260 100 M 270 10 L 290 100 M 300 10 L 320 100" stroke="#c5b967" stroke-width="4"/></svg>`,
  'start.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><rect x="10" y="10" width="180" height="80" rx="10" fill="#e76b39" stroke="white" stroke-width="4"/><text x="100" y="45" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">GET READY</text><text x="100" y="70" font-family="Arial, sans-serif" font-size="12" fill="white" text-anchor="middle">Click or Space to flap</text></svg>`,
  'gameover.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><rect x="10" y="10" width="180" height="80" rx="10" fill="#e76b39" stroke="white" stroke-width="4"/><text x="100" y="45" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">GAME OVER</text><text x="100" y="70" font-family="Arial, sans-serif" font-size="12" fill="white" text-anchor="middle">Click or Space to restart</text></svg>`
};

for (const [filename, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(resourcesDir, filename), content);
}

// Generate number SVGs 0-9
for (let i = 0; i <= 9; i++) {
  const numSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 40"><text x="15" y="30" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="white" stroke="black" stroke-width="2" text-anchor="middle">${i}</text></svg>`;
  fs.writeFileSync(path.join(resourcesDir, `${i}.svg`), numSvg);
}

console.log('SVGs generated successfully!');
