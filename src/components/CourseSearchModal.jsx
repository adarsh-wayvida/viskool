import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const RECENT_KEY = 'viskool_recent_course_searches';
const MAX_RECENT = 5;

const POPULAR_COURSE_NAMES = [
  'AI Integrated Digital Marketing',
  'NEET UG 1-Year Master Batch',
  'Kerala PSC LDC / UDC Coaching',
  'Full Stack Web Development (React & Node)',
  'AI-Integrated Data Analytics Course in India – Live Online Training',
];

const readRecentNames = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : [];
  } catch {
    return [];
  }
};

const writeRecentNames = (names) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(names.slice(0, MAX_RECENT)));
  } catch {
    // Ignore storage errors (private mode/quota).
  }
};

const SearchIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m1.6-5.15a6.75 6.75 0 11-13.5 0 6.75 6.75 0 0113.5 0z" />
  </svg>
);

const ArrowIcon = () => (
  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
  </svg>
);

const CourseRow = ({ course, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(course)}
    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F9F4F6] transition-colors text-left group"
  >
    <img
      src={course.image}
      alt=""
      loading="lazy"
      className="w-[56px] h-[40px] sm:w-[64px] sm:h-[44px] rounded-lg object-cover bg-gray-100 border border-gray-100 flex-shrink-0"
    />
    <div className="min-w-0 flex-1">
      <p className="text-[14px] sm:text-[15px] font-medium text-[#1F2937] leading-snug truncate group-hover:text-[#8B1538] transition-colors">
        {course.name}
      </p>
      <p className="text-[12px] text-gray-500 mt-0.5 truncate">{course.category}</p>
    </div>
    <span className="flex-shrink-0 ml-2 text-gray-300 group-hover:text-[#8B1538] transition-colors">
      <ArrowIcon />
    </span>
  </button>
);

export const CourseSearchModal = ({ isOpen, onClose, courses, onSelectCourse }) => {
  const [query, setQuery] = useState('');
  const [recentNames, setRecentNames] = useState([]);
  const inputRef = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  const handleEscape = useCallback((e) => {
    if (e.key === 'Escape') closeRef.current();
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setRecentNames(readRecentNames());
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, handleEscape]);

  const courseByName = useMemo(() => {
    const map = new Map();
    courses.forEach((c) => map.set(c.name, c));
    return map;
  }, [courses]);

  const popularCourses = useMemo(() => {
    const picked = POPULAR_COURSE_NAMES.map((name) => courseByName.get(name)).filter(Boolean);
    // Fallback: if names don't match, show first few courses.
    if (picked.length > 0) return picked;
    return courses.slice(0, 4);
  }, [courses, courseByName]);

  const recentCourses = useMemo(() => {
    const seen = new Set();
    const items = [];
    for (const name of recentNames) {
      const course = courseByName.get(name);
      if (course && !seen.has(course.name)) {
        seen.add(course.name);
        items.push(course);
      }
      if (items.length >= MAX_RECENT) break;
    }
    return items;
  }, [recentNames, courseByName]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const seen = new Set();
    return courses.filter((course) => {
      const nameMatch = course.name.toLowerCase().includes(q);
      const categoryMatch = course.category.toLowerCase().includes(q);
      if (!(nameMatch || categoryMatch)) return false;
      if (seen.has(course.name)) return false;
      seen.add(course.name);
      return true;
    });
  }, [courses, query]);

  const handleSelect = (course) => {
    const next = [course.name, ...recentNames.filter((n) => n !== course.name)].slice(0, MAX_RECENT);
    setRecentNames(next);
    writeRecentNames(next);
    onSelectCourse(course);
    onClose();
  };

  const clearRecent = () => {
    setRecentNames([]);
    writeRecentNames([]);
  };

  if (!isOpen || typeof document === 'undefined') return null;

  const hasQuery = query.trim().length > 0;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Courses"
    >
      <div
        className="bg-white w-full sm:max-w-[640px] rounded-t-[24px] sm:rounded-[24px] shadow-2xl border border-gray-100 flex flex-col max-h-[92vh] sm:max-h-[85vh] overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-gray-100">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#102A43] tracking-tight">Search Courses</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors flex-shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Search input */}
        <div className="px-5 sm:px-6 pt-4 pb-3 border-b border-gray-100">
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <SearchIcon className="w-5 h-5" />
            </span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by course name"
              aria-label="Search by course name"
              className="w-full h-12 pl-11 pr-10 rounded-xl border border-gray-200 bg-white text-[14px] sm:text-[15px] text-[#1F2937] placeholder:text-gray-400 outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#8B1538]/10 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Results area */}
        <div className="overflow-y-auto px-3 sm:px-4 py-4 min-h-0">
          {!hasQuery ? (
            <div className="space-y-5">
              {recentCourses.length > 0 && (
                <div>
                  <div className="flex items-center justify-between px-3 mb-2">
                    <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-gray-500">Recent Searches</h3>
                    <button
                      type="button"
                      onClick={clearRecent}
                      className="text-[12px] font-medium text-[#8B1538] hover:text-[#73152C] transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1">
                    {recentCourses.map((course) => (
                      <CourseRow key={`recent-${course.name}`} course={course} onSelect={handleSelect} />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="px-3 mb-2">
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-gray-500">Popular Courses</h3>
                </div>
                <div className="space-y-1">
                  {popularCourses.map((course) => (
                    <CourseRow key={`popular-${course.name}`} course={course} onSelect={handleSelect} />
                  ))}
                </div>
              </div>
            </div>
          ) : filteredCourses.length > 0 ? (
            <div>
              <div className="px-3 mb-2">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-gray-500">
                  {filteredCourses.length} {filteredCourses.length === 1 ? 'Result' : 'Results'}
                </h3>
              </div>
              <div className="space-y-1">
                {filteredCourses.map((course) => (
                  <CourseRow key={`result-${course.name}`} course={course} onSelect={handleSelect} />
                ))}
              </div>
            </div>
          ) : (
            <div className="px-4 py-10 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#F9F4F6] flex items-center justify-center text-[#8B1538] mb-4">
                <SearchIcon className="w-5 h-5" />
              </div>
              <p className="text-[16px] font-semibold text-[#102A43]">No matching courses found</p>
              <p className="mt-1 text-[14px] text-gray-500">Try another course name</p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
