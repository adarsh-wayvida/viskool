const fs = require('fs');
const https = require('https');
const path = require('path');
const JSZip = require('jszip');

const url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Santa_hat_flat.svg/200px-Santa_hat_flat.svg.png';
const sourceLottie = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas.lottie';
const testLottie = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas-test.lottie';

async function fetchCap() {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            const data = [];
            res.on('data', chunk => data.push(chunk));
            res.on('end', () => resolve(Buffer.concat(data)));
        }).on('error', reject);
    });
}

async function modifyLottie() {
    try {
        console.log('Fetching cap...');
        const capBuffer = await fetchCap();
        console.log('Cap fetched, size:', capBuffer.length);

        console.log('Reading Lottie...');
        const zipData = fs.readFileSync(sourceLottie);
        const zip = await JSZip.loadAsync(zipData);

        const manifestFile = zip.file('manifest.json');
        if (!manifestFile) throw new Error('manifest.json not found at root!');
        
        const mainSceneFile = zip.file('a/Main Scene.json');
        if (!mainSceneFile) throw new Error('Main Scene.json not found!');

        const sceneText = await mainSceneFile.async('string');
        const scene = JSON.parse(sceneText);

        // Add cap image
        zip.file('i/santa-cap.png', capBuffer);

        // Add to assets
        scene.assets.push({
            id: 'santa-cap',
            w: 200,
            h: 200,
            p: 'santa-cap.png',
            u: 'i/',
            e: 0
        });

        // Add layer
        scene.layers.unshift({
            ty: 2,
            nm: 'viskool-v-santa-cap',
            refId: 'santa-cap',
            ind: 998,
            sr: 1,
            st: 0,
            op: 391,
            ip: 0,
            hd: false,
            ddd: 0,
            bm: 0,
            hasMask: false,
            ao: 0,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 0, k: -15 },
                p: { a: 0, k: [90, 240] },
                a: { a: 0, k: [100, 100] },
                s: { a: 0, k: [25, 25] }
            }
        });

        // Save back
        zip.file('a/Main Scene.json', JSON.stringify(scene));

        console.log('Generating modified archive...');
        const content = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
        fs.writeFileSync(testLottie, content);
        console.log('Test Lottie generated successfully!');

    } catch (e) {
        console.error('Error:', e.message);
    }
}

modifyLottie();
