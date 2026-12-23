const fs = require('fs');
const JSZip = require('jszip');

const sourceLottie = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas.lottie';
const testLottie = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas-test.lottie';
const capImage = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/lottie_edit/santa-cap-valid.png';

async function modifyLottie() {
    try {
        const capBuffer = fs.readFileSync(capImage);
        console.log('Cap loaded, size:', capBuffer.length);
        
        const zipData = fs.readFileSync(sourceLottie);
        const zip = await JSZip.loadAsync(zipData);
        const sceneText = await zip.file('a/Main Scene.json').async('string');
        const scene = JSON.parse(sceneText);

        zip.file('i/santa-cap.png', capBuffer);
        
        scene.assets = scene.assets.filter(a => a.id !== 'santa-cap');
        scene.layers = scene.layers.filter(l => l.nm !== 'viskool-v-santa-cap');

        scene.assets.push({ id: 'santa-cap', w: 200, h: 200, p: 'santa-cap.png', u: 'i/', e: 0 });

        scene.layers.unshift({
            ty: 2,
            nm: 'viskool-v-santa-cap',
            refId: 'santa-cap',
            ind: 998,
            sr: 1, st: 0, op: 391, ip: 0, hd: false, ddd: 0, bm: 0, hasMask: false, ao: 0,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 0, k: -15 },
                p: { a: 0, k: [415, 305] }, // Relative to logo position (logo is ~562, 323). V is on the left.
                a: { a: 0, k: [100, 150] },
                s: { a: 0, k: [35, 35] }
            }
        });

        zip.file('a/Main Scene.json', JSON.stringify(scene));
        const content = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
        fs.writeFileSync(testLottie, content);
        console.log('Test Lottie generated successfully!');

    } catch (e) {
        console.error('Error:', e.message);
    }
}

modifyLottie();
