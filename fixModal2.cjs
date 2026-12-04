const fs = require('fs');
let f = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', 'utf8');

// 1. Remove the subtitle (handles variations of indentation just in case)
f = f.replace(
  /<div className="mb-6">\s*<h2 className="text-2xl sm:text-\[28px\] font-bold text-\[\#102A43\] tracking-tight mb-1\">\s*Start Your Learning Journey\s*<\/h2>\s*<p className="text-\[14px\] text-gray-500 font-medium\">\s*Please fill in your details below and our academic counselors will guide you\.\s*<\/p>\s*<\/div>/,
  '<h2 className="text-2xl sm:text-[28px] font-bold text-[#102A43] tracking-tight mb-6">\n            Start Your Learning Journey\n          </h2>'
);

// 2. Remove the overflow-y-auto from right column to stop the form from scrolling/shaking
f = f.replace(
  'w-full md:w-[55%] p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white overflow-y-auto',
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white rounded-r-[24px]'
);
f = f.replace(
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white overflow-y-auto',
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white rounded-r-[24px]'
);

// Make sure the width matches exactly
f = f.replace('md:w-[45%]', 'md:w-5/12');

fs.writeFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', f);
