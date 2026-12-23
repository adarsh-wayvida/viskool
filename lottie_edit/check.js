const fs = require('fs');
const JSZip = require('jszip');

async function check() {
    const zipData = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas-test.lottie');
    const zip = await JSZip.loadAsync(zipData);
    const capFile = zip.file('i/santa-cap.png');
    const capData = await capFile.async('string');
    console.log(capData.substring(0, 100));
}
check();
