const fs = require('fs');
const path = 'C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/public/lottie-extract/animations/04c2ed54-c305-45d1-a4be-2c5cf736b75c.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

function replaceText(obj) {
  if (!obj) return;
  if (obj.ty === 5 && obj.t && obj.t.d && obj.t.d.k) {
    obj.t.d.k.forEach(k => {
      if (k.s && k.s.t) {
        if (k.s.t === 'presents') k.s.t = 'Presents';
        else if (k.s.t === 'Kerala PSC') k.s.t = 'Wait for it... 🚀';
        else if (k.s.t === 'Meta Ads') k.s.t = 'Kerala PSC';
      }
    });
  }
  for (let key in obj) {
    if (typeof obj[key] === 'object') replaceText(obj[key]);
  }
}

replaceText(data);
fs.writeFileSync(path, JSON.stringify(data));
console.log('Texts replaced successfully!');
