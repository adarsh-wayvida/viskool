const sharp = require('sharp');

const svg = `
<svg width="220" height="160" viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg">
    <!-- Red Crown -->
    <path d="M 60 110 Q 70 30 130 20 Q 180 30 180 110 Z" fill="#e63946" />
    <path d="M 130 20 Q 80 10 40 60 Q 30 70 40 80" fill="none" stroke="#e63946" stroke-width="35" stroke-linecap="round"/>
    
    <!-- Pom-Pom -->
    <circle cx="35" cy="85" r="22" fill="#f8f9fa" />
    
    <!-- Brim -->
    <rect x="45" y="105" width="145" height="35" rx="17.5" fill="#f8f9fa" />
</svg>
`;

sharp(Buffer.from(svg))
    .png()
    .toFile('santa-cap-wide.png')
    .then(() => console.log('Created santa-cap-wide.png'))
    .catch(console.error);
