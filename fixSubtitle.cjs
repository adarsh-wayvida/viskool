const fs = require('fs');
let f = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', 'utf8');

// Subtitle fixes
f = f.replace(
  /<h2 className="text-2xl sm:text-\[28px\] font-bold text-\[\#102A43\] tracking-tight mb-6\">[\s\S]*?<\/h2>/,
  '<div className="mb-6">\n            <h2 className="text-2xl sm:text-[28px] font-bold text-[#102A43] tracking-tight mb-1">\n              Start Your Learning Journey\n            </h2>\n            <p className="text-[14px] text-gray-500 font-medium">\n              Please fill in your details below and our academic counselors will guide you.\n            </p>\n          </div>'
);

// Dropdown styles fixes
f = f.replace(/appearance-none bg-transparent relative z-10/g, 'appearance-none bg-white relative z-10');
f = f.replace(/pr-3\.5 pointer-events-none z-0/g, 'pr-4 pointer-events-none z-20');

// Replace standard chevron with solid filled triangle
const oldSvg = '<svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>';
const newSvg = '<svg className="w-2.5 h-2.5 text-gray-400" fill="currentColor" viewBox="0 0 320 512"><path d="M137.4 374.6c12.5 12.5 32.8 12.5 45.3 0l128-128c9.2-9.2 11.9-22.9 6.9-34.9s-16.6-19.8-29.6-19.8L32 192c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l128 128z"/></svg>';

f = f.split(oldSvg).join(newSvg);

fs.writeFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', f);
