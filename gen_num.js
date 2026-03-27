const fs = require('fs');
const numbers = {
  0: ['###', '# #', '# #', '# #', '###'],
  1: [' ##', '  #', '  #', '  #', '  #'],
  2: ['###', '  #', '###', '#  ', '###'],
  3: ['###', '  #', '###', '  #', '###'],
  4: ['# #', '# #', '###', '  #', '  #'],
  5: ['###', '#  ', '###', '  #', '###'],
  6: ['###', '#  ', '###', '# #', '###'],
  7: ['###', '  #', '  #', '  #', '  #'],
  8: ['###', '# #', '###', '# #', '###'],
  9: ['###', '# #', '###', '  #', '###']
};

for (let n = 0; n <= 9; n++) {
  let grid = numbers[n];
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 40">\n';
  let path = '';
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      if (grid[y][x] === '#') {
        let px = 3 + x * 8;
        let py = 0 + y * 8;
        path += `M${px},${py} h8 v8 h-8 Z `;
      }
    }
  }
  svg += `  <path d="${path}" fill="white" stroke="black" stroke-width="2" shape-rendering="crispEdges" />\n`;
  svg += '</svg>';
  fs.writeFileSync(`resources/${n}.svg`, svg);
}
console.log('Done generating pixel numbers');
