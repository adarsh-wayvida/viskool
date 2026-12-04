const fs = require('fs');
const path = 'src/components/Header.jsx';
let content = fs.readFileSync(path, 'utf8');

const target = `      // Hide header if scrolling down past 200px. Show if scrolling up.
      if (hideOnDeepScroll && currentScrollY > 600) {
        setIsHidden(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }`;

const replacement = `      // Hide header if scrolling down past 200px. Show if scrolling up.
      // EXCEPTION: If hideOnDeepScroll is true (like on the course page), hide it permanently past a threshold, even when scrolling up.
      if (hideOnDeepScroll && currentScrollY > 200) {
        setIsHidden(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Update successful (LF)');
} else {
  // try replacing with CRLF
  const targetCRLF = target.replace(/\n/g, '\r\n');
  if (content.includes(targetCRLF)) {
    content = content.replace(targetCRLF, replacement.replace(/\n/g, '\r\n'));
    fs.writeFileSync(path, content, 'utf8');
    console.log('Update successful (CRLF)');
  } else {
    console.log('Target string not found');
  }
}
