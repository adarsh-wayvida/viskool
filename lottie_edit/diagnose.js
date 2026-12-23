const fs = require('fs');
const JSZip = require('jszip');

async function check() {
    const zipData = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas-test.lottie');
    const zip = await JSZip.loadAsync(zipData);
    
    // Check PNG bytes
    const capFile = zip.file('i/santa-cap.png');
    if (!capFile) {
        console.log('Cap file not found in ZIP!');
        return;
    }
    const capBuffer = await capFile.async('nodebuffer');
    const hex = capBuffer.subarray(0, 8).toString('hex');
    console.log('PNG Magic Bytes (expected 89504e470d0a1a0a):', hex);

    // Check JSON
    const sceneText = await zip.file('a/Main Scene.json').async('string');
    const scene = JSON.parse(sceneText);
    const logoAsset = scene.assets.find(a => a.id === 'viskool-logo (1)');
    const capAsset = scene.assets.find(a => a.id === 'santa-cap');
    
    console.log('Logo Asset:', JSON.stringify(logoAsset));
    console.log('Cap Asset:', JSON.stringify(capAsset));
}
check();
