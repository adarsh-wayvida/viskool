const fs = require('fs');
const https = require('https');
const sharp = require('sharp');

const svgUrl = 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Santa_hat_flat.svg';

https.get(svgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
        console.log('SVG fetched, length:', data.length);
        if (!data.includes('<svg')) {
            console.error('Invalid SVG:', data.substring(0, 100));
            return;
        }
        await sharp(Buffer.from(data))
            .resize(200, 200, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .png()
            .toFile('santa-cap-valid.png');
        console.log('Valid PNG generated!');
    });
});
