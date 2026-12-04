const fs = require('fs');
let f = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', 'utf8');

// Fix Width issues
f = f.replace('max-w-5xl', 'max-w-4xl');
f = f.replace('md:w-[45%]', 'md:w-5/12');

// We need to fix the dropdown scrolling issue.
// The dropdown menu div needs a max-height and overflow-y-auto so users scroll inside it, not the form.
f = f.replace(
  'absolute top-full left-0 w-full mt-1.5 bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden py-1 animate-fadeIn',
  'absolute top-full left-0 w-full mt-1.5 bg-white border border-gray-100 rounded-lg shadow-2xl z-[150] overflow-y-auto max-h-48 py-1 animate-fadeIn'
);

// We also need to remove overflow-y-auto from the Right Column container if it exists, as it clips absolute children.
f = f.replace(
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white overflow-y-auto',
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white'
);

// The parent modal container needs to allow absolute positioned children to overflow without being clipped by the form's scroll.
// Actually, overflow-hidden on the main rounded div might clip the dropdown if the dropdown reaches the bottom. 
// We will replace overflow-hidden with overflow-visible on the modal wrapper.
f = f.replace(
  'bg-white rounded-[24px] max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row relative animate-scaleUp',
  'bg-white rounded-[24px] max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col md:flex-row relative animate-scaleUp'
);
// We need to re-add rounded corners to the left column since overflow-hidden on parent is removed
f = f.replace(
  'hidden md:flex md:w-5/12 bg-[#F9F4F6] relative overflow-hidden flex-col items-center justify-center min-h-[400px]',
  'hidden md:flex md:w-5/12 bg-[#F9F4F6] relative overflow-hidden flex-col items-center justify-center min-h-[400px] rounded-l-[24px]'
);
// and right column
f = f.replace(
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white',
  'w-full md:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white rounded-r-[24px]'
);

fs.writeFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', f);
