const fs = require('fs');
let f = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', 'utf8');

f = f.replace(
  "style={{ width: '100%', height: '100%', objectFit: 'contain' }}",
  "style={{ width: '100%', height: '100%', objectFit: 'contain', transform: 'scale(1.45)', transformOrigin: 'center center' }}"
);

fs.writeFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', f);
