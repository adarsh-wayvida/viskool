const fs = require('fs');
let content = fs.readFileSync('src/components/Header.jsx', 'utf8');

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

// find the exact index of useEffect up to the closing brace and array
const startStr = "  useEffect(() => {\n    let lastScrollY";
const startIndex = content.indexOf(startStr);
if (startIndex !== -1) {
  const endStr = "  }, [hideOnDeepScroll]);";
  const endIndex = content.indexOf(endStr, startIndex);
  if (endIndex !== -1) {
     const before = content.substring(0, startIndex);
     const after = content.substring(endIndex + endStr.length);
     content = before + replacement + after;
     
     // also update pointer-events-none
     content = content.replace(
       "transition-transform duration-300 ${isHidden ? '-translate-y-full' : 'translate-y-0'}",
       "transition-transform duration-300 ${isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'}"
     );
     
     fs.writeFileSync('src/components/Header.jsx', content);
     console.log('Replaced Unix endings');
  } else {
     // Check for windows endings
     const startStrWin = "  useEffect(() => {\r\n    let lastScrollY";
     const startIndexWin = content.indexOf(startStrWin);
     if (startIndexWin !== -1) {
        const endStrWin = "  }, [hideOnDeepScroll]);";
        const endIndexWin = content.indexOf(endStrWin, startIndexWin);
        if (endIndexWin !== -1) {
           const before = content.substring(0, startIndexWin);
           const after = content.substring(endIndexWin + endStrWin.length);
           content = before + replacement + after;
           
           content = content.replace(
             "transition-transform duration-300 ${isHidden ? '-translate-y-full' : 'translate-y-0'}",
             "transition-transform duration-300 ${isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'}"
           );

           fs.writeFileSync('src/components/Header.jsx', content);
           console.log('Replaced Windows endings');
        } else {
           console.log('End win not found');
        }
     } else {
        console.log('Start win not found');
     }
  }
} else {
  // Check for windows endings
  const startStrWin = "  useEffect(() => {\r\n    let lastScrollY";
  const startIndexWin = content.indexOf(startStrWin);
  if (startIndexWin !== -1) {
     const endStrWin = "  }, [hideOnDeepScroll]);";
     const endIndexWin = content.indexOf(endStrWin, startIndexWin);
     if (endIndexWin !== -1) {
        const before = content.substring(0, startIndexWin);
        const after = content.substring(endIndexWin + endStrWin.length);
        content = before + replacement + after;
        
        content = content.replace(
          "transition-transform duration-300 ${isHidden ? '-translate-y-full' : 'translate-y-0'}",
          "transition-transform duration-300 ${isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'}"
        );

        fs.writeFileSync('src/components/Header.jsx', content);
        console.log('Replaced Windows endings');
     } else {
        console.log('End win not found');
     }
  } else {
     console.log('Start win not found');
  }
}
