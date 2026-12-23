const fs = require('fs');
const sharp = require('sharp');

const svg = '<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
  '<path d="M 30 150 Q 100 20, 180 80 Q 150 20, 90 20 Q 20 50, 30 150 Z" fill="#D50000"/>' +
  '<circle cx="180" cy="80" r="18" fill="#FFFFFF" stroke="#EEEEEE" stroke-width="2"/>' +
  '<path d="M 10 140 L 110 140 Q 120 140, 120 155 Q 120 170, 110 170 L 10 170 Q 0 170, 0 155 Q 0 140, 10 140 Z" fill="#FFFFFF" stroke="#EEEEEE" stroke-width="2"/>' +
'</svg>';

async function build() {
    await sharp(Buffer.from(svg))
        .png()
        .toFile('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/lottie_edit/santa-cap-valid.png');
    console.log('Valid PNG created from SVG!');
}
build();
