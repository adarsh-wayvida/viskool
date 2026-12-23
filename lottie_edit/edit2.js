const fs = require('fs');
const https = require('https');
const path = require('path');
const JSZip = require('jszip');

const url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Santa_hat_flat.svg/200px-Santa_hat_flat.svg.png';
const sourceLottie = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas.lottie';
const testLottie = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie/viskool-christmas-test.lottie';

async function fetchCap() {
    return new Promise((resolve, reject) => {
        const options = {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
        };
        https.get(url, options, (res) => {
            if (res.statusCode === 301 || res.statusCode === 302) {
                https.get(res.headers.location, options, (res2) => {
                    const data = [];
                    res2.on('data', chunk => data.push(chunk));
                    res2.on('end', () => resolve(Buffer.concat(data)));
                });
                return;
            }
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
        
        const zipData = fs.readFileSync(sourceLottie);
        const zip = await JSZip.loadAsync(zipData);
        const sceneText = await zip.file('a/Main Scene.json').async('string');
        const scene = JSON.parse(sceneText);

        zip.file('i/santa-cap.png', capBuffer);
        
        // Remove previous asset and layer if it exists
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
                p: { a: 0, k: [90, 240] },
                a: { a: 0, k: [100, 100] },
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
