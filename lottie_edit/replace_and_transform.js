const fs = require('fs');
const JSZip = require('jszip');

async function updateCap() {
    const lottiePath = '../public/lottie/viskool-christmas.lottie';
    const outPath = '../public/lottie/viskool-christmas-test.lottie';
    const newCapPath = 'santa-cap-wide.png';

    console.log(`Reading from ${lottiePath}...`);
    const data = fs.readFileSync(lottiePath);
    const zip = await JSZip.loadAsync(data);
    
    // Replace the image
    console.log(`Replacing image asset...`);
    const newImgData = fs.readFileSync(newCapPath);
    zip.file('i/santa-cap.png', newImgData);
    
    // Update transform
    const jsonFile = zip.file('a/Main Scene.json');
    if (!jsonFile) {
        throw new Error('a/Main Scene.json not found');
    }
    
    const jsonStr = await jsonFile.async('string');
    const lottieJson = JSON.parse(jsonStr);
    
    let capLayer = null;
    if (lottieJson.layers) {
        capLayer = lottieJson.layers.find(l => l.nm === 'viskool-v-santa-cap');
    }
    if (!capLayer && lottieJson.assets) {
        for (const asset of lottieJson.assets) {
            if (asset.layers) {
                capLayer = asset.layers.find(l => l.nm === 'viskool-v-santa-cap');
                if (capLayer) break;
            }
        }
    }
    
    if (!capLayer) {
        throw new Error('viskool-v-santa-cap layer not found');
    }
    
    console.log('Found layer. Current transform:', JSON.stringify(capLayer.ks));
    
    // Default starting point for new image:
    if (capLayer.ks && capLayer.ks.s && capLayer.ks.s.k) {
        capLayer.ks.s.k = [40, 40]; // Will likely need tuning depending on base size
    }
    if (capLayer.ks && capLayer.ks.r && capLayer.ks.r.k !== undefined) {
        capLayer.ks.r.k = 0; // Rotate to 0
    }
    if (capLayer.ks && capLayer.ks.p && capLayer.ks.p.k) {
        // Shift a bit right to center on V better
        capLayer.ks.p.k = [265, 290, 0];
    }
    
    console.log('New transform:', JSON.stringify(capLayer.ks));
    
    zip.file('a/Main Scene.json', JSON.stringify(lottieJson));
    
    const content = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 }
    });
    
    fs.writeFileSync(outPath, content);
    console.log(`Saved to ${outPath}`);
}

updateCap().catch(console.error);