const fs = require('fs');
const JSZip = require('jszip');

async function adjustCap() {
    const lottiePath = '../public/lottie/viskool-christmas.lottie';
    const outPath = '../public/lottie/viskool-christmas-test.lottie';

    console.log(`Reading from ${lottiePath}...`);
    const data = fs.readFileSync(lottiePath);
    const zip = await JSZip.loadAsync(data);
    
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
    
    // Scale: Increase by 20% from [35, 35] -> [42, 42]
    if (capLayer.ks && capLayer.ks.s && capLayer.ks.s.k) {
        capLayer.ks.s.k = [42, 42];
    }
    
    // Rotation: +90 degrees from current (-15 -> 75)
    if (capLayer.ks && capLayer.ks.r && capLayer.ks.r.k !== undefined) {
        capLayer.ks.r.k = 75;
    }
    
    // Position: [415, 305] -> Try moving to overlap top-left of V
    // Let's adjust X to 400 and Y to 290 for a slight top-left overlap
    const newX = parseFloat(process.argv[2]) || 398;
    const newY = parseFloat(process.argv[3]) || 292;
    if (capLayer.ks && capLayer.ks.p && capLayer.ks.p.k) {
        capLayer.ks.p.k = [newX, newY, 0];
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

adjustCap().catch(console.error);
