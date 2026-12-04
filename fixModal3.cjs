const fs = require('fs');
let f = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', 'utf8');

// 1. Update phone number placeholder
f = f.replace('placeholder="Your phone number"', 'placeholder="phone number"');

// 2. Update courseOptions using regex
f = f.replace(
  /const courseOptions = \[\s*\{ value: 'digital-marketing', label: 'Digital Marketing' \},\s*\{ value: 'high-court', label: 'High Court of Kerala' \},\s*\{ value: 'jee', label: 'JEE' \},\s*\{ value: 'kerala-psc', label: 'Kerala PSC' \}\s*\];/,
  `const courseOptions = [
    { value: 'digital-marketing', label: 'Digital Marketing' },
    { value: 'high-court', label: 'High Court of Kerala' },
    { value: 'jee', label: 'JEE' },
    { value: 'kerala-psc', label: 'Kerala PSC' },
    { value: 'language-skill', label: 'Language Skill' },
    { value: 'neet', label: 'NEET' },
    { value: 'school-tuitions', label: 'School Tuitions' },
    { value: 'upskill-courses', label: 'Upskill courses' }
  ];`
);

// 3. Update CustomSelect Return
f = f.replace(
  /<button\s+type="button"\s+onClick=\{\(\) => setIsOpen\(!isOpen\)\}\s+className=\{`w-full text-left text-\[14px\] px-3.5 py-2.5 rounded-lg border focus:border-\[\#8B1538\] focus:ring-1 focus:ring-\[\#8B1538\] outline-none transition-all flex items-center justify-between bg-white \$\{isOpen \? 'border-\[\#8B1538\] ring-1 ring-\[\#8B1538\]' : 'border-gray-300'\} \$\{value \? 'text-gray-800' : 'text-gray-500'\}`\}\s*>\s*<span className="truncate">\{selectedOption \? selectedOption.label : placeholder\}<\/span>\s*<svg className=\{`w-2.5 h-2.5 text-gray-400 transition-transform duration-200 \$\{isOpen \? 'rotate-180' : ''\}`\} fill="currentColor" viewBox="0 0 320 512"><path d="M137.4 374.6c12.5 12.5 32.8 12.5 45.3 0l128-128c9.2-9.2 11.9-22.9 6.9-34.9s-16.6-19.8-29.6-19.8L32 192c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l128 128z"\/><\/svg>\s*<\/button>/,
  `<div
        className={\`w-full text-left text-[14px] px-3.5 py-2.5 rounded-lg border focus-within:border-[#8B1538] focus-within:ring-1 focus-within:ring-[#8B1538] outline-none transition-all flex items-center justify-between bg-white \${isOpen ? 'border-[#8B1538] ring-1 ring-[#8B1538]' : 'border-gray-300'} \${value ? 'text-gray-800' : 'text-gray-500'}\`}
      >
        <button type="button" className="flex-1 text-left truncate outline-none" onClick={() => setIsOpen(!isOpen)}>
          {selectedOption ? selectedOption.label : placeholder}
        </button>
        <div className="flex items-center gap-2 ml-2">
          {value && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
                setIsOpen(false);
              }}
              className="text-gray-400 hover:text-gray-600 focus:outline-none flex items-center justify-center"
              aria-label="Clear selection"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          )}
          <button type="button" onClick={() => setIsOpen(!isOpen)} className="focus:outline-none flex items-center justify-center">
            <svg className={\`w-2.5 h-2.5 text-gray-400 transition-transform duration-200 \${isOpen ? 'rotate-180' : ''}\`} fill="currentColor" viewBox="0 0 320 512"><path d="M137.4 374.6c12.5 12.5 32.8 12.5 45.3 0l128-128c9.2-9.2 11.9-22.9 6.9-34.9s-16.6-19.8-29.6-19.8L32 192c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l128 128z"/></svg>
          </button>
        </div>
      </div>`
);

fs.writeFileSync('C:/Users/Lenovo/.gemini/antigravity/scratch/viskool-version2/src/components/AutoPopupModal.jsx', f);
