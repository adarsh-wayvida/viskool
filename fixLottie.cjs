const fs = require('fs');
let f = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', 'utf8');

// Add the import statement
f = "import { DotLottieReact } from '@lottiefiles/dotlottie-react';\n" + f;

// Replace the Image Placeholder
const placeholderHtml = `           {/* Image will go here */}
           <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 font-medium">
             [Image Placeholder]
           </div>`;

const lottieHtml = `           {/* Lottie Animation */}
           <div className="w-full h-full flex items-center justify-center absolute inset-0 mix-blend-multiply opacity-95">
             <DotLottieReact
               src="/learning-journey.lottie"
               loop
               autoplay
               style={{ width: '100%', height: '100%', objectFit: 'contain' }}
             />
           </div>`;

f = f.replace(placeholderHtml, lottieHtml);
f = f.replace('bg-gray-50 relative', 'bg-[#F9F4F6] relative overflow-hidden');

fs.writeFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', f);