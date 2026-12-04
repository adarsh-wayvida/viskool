const fs = require('fs');
let content = fs.readFileSync('src/components/Header.jsx', 'utf8');

const target = `  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      
      // Hide header if scrolling down past 200px. Show if scrolling up.
      // EXCEPTION: If hideOnDeepScroll is true (like on the course page), hide it permanently past a threshold, even when scrolling up.
      if (hideOnDeepScroll && currentScrollY > 200) {
        setIsHidden(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hideOnDeepScroll]);`;

const replacement = `  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      
      const isCoursePage = typeof window !== 'undefined' && window.location.pathname.includes('/courses/');
      
      // Hide header if scrolling down past 200px. Show if scrolling up.
      // EXCEPTION: If we are on a course page, hide it permanently past a threshold, even when scrolling up.
      if (isCoursePage && currentScrollY > 200) {
        setIsHidden(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);`;

const targetNormalized = target.replace(/\r\n/g, '\n');
const targetWindows = target.replace(/\n/g, '\r\n');

if (content.includes(targetNormalized)) {
  content = content.replace(targetNormalized, replacement);
  fs.writeFileSync('src/components/Header.jsx', content);
  console.log('Replaced Unix endings');
} else if (content.includes(targetWindows)) {
  content = content.replace(targetWindows, replacement);
  fs.writeFileSync('src/components/Header.jsx', content);
  console.log('Replaced Windows endings');
} else {
  console.log('Not found');
}
