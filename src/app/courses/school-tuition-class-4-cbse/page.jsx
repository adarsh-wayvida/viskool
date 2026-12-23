"use client";

import React, { useRef } from "react";
import { IconArrowLeft, IconCrown } from "@tabler/icons-react";
import StickyCourseNav from "../../../components/StickyCourseNav";

const COURSE_DESCRIPTION = "Build a strong foundation for your child with our engaging, interactive, and fully-guided live online tuition tailored for Class 4 CBSE. Master foundational skills with expert-led training. Give your child the confidence they need to succeed in their academic journey.";

export default function SchoolTuitionClass4CBSE() {
  const descriptionRef = React.useRef(null);
  const [isDescriptionModalOpen, setIsDescriptionModalOpen] = React.useState(false);
  const [isDescriptionClamped, setIsDescriptionClamped] = React.useState(true);

  React.useEffect(() => {
    const el = descriptionRef.current;
    if (!el) return;

    const checkClamp = () => {
      setIsDescriptionClamped(el.scrollHeight > el.clientHeight + 1);
    };

    checkClamp();
    window.addEventListener("resize", checkClamp);
    return () => window.removeEventListener("resize", checkClamp);
  }, []);

  React.useEffect(() => {
    if (!isDescriptionModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsDescriptionModalOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDescriptionModalOpen]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <main className="flex-1">
        <section className="relative w-full bg-[#FBFCFF] font-sans pt-[60px] pb-[10px] lg:pt-[80px] lg:pb-[20px] overflow-hidden" id="hero">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-12 z-10 relative">
            
            {/* Left Column */}
            <div className="flex flex-col items-start w-full lg:w-1/2">
              
              {/* Back to courses */}
              <a
                href="/#courses"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#616161] transition-colors hover:text-[#841531] mb-6"
              >
                <IconArrowLeft className="h-4 w-4" stroke={2} aria-hidden="true" />
                Back to courses
              </a>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
                <div className="flex items-center h-8 gap-1.5 px-3 bg-[#FFF9E5] border border-[#FFE8A1] rounded-full">
                  <IconCrown size={14} className="text-[#D97706]" stroke={2.5} />
                  <span className="text-[#B45309] text-[12px] font-semibold">Premium</span>
                </div>
                <div className="flex items-center h-8 gap-1.5 px-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-full">
                  <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
                  <span className="text-[#047857] text-[12px] font-semibold">Live</span>
                </div>
                <div className="flex items-center h-8 gap-1.5 px-3 bg-[#FFF9E8] border border-[#F4D98A] rounded-full">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="#F5B301" aria-hidden="true" className="flex-shrink-0">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-[#B45309] text-[12px] font-semibold">4.7</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} width="12" height="12" viewBox="0 0 20 20" fill="#F5B301" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              {/* Main Heading */}
              <h1 className="text-[#1A1A1A] font-bold text-[30px] leading-[37.5px] tracking-[-0.8px] mb-4">
                School Tuition - Class 4 CBSE: Learn, Engage, and Grow!
              </h1>

              {/* Description */}
              <div className="relative max-w-[580px] mb-6">
                <p
                  ref={descriptionRef}
                  className="text-[14px] leading-6 text-[#616161] line-clamp-2 pr-[68px]"
                >
                  {COURSE_DESCRIPTION}
                </p>
                {isDescriptionClamped && (
                  <button
                    type="button"
                    onClick={() => setIsDescriptionModalOpen(true)}
                    aria-haspopup="dialog"
                    className="absolute bottom-0 right-0 text-[13px] font-medium leading-6 text-[#841531] transition-colors hover:text-[#6B102B]"
                  >
                    See more
                  </button>
                )}
              </div>

              {/* Pricing & Actions */}
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[#841531] font-bold text-[30px] leading-[30px]">&#8377;2,999</span>
                    <span className="text-[#616161] font-medium text-[18px] sm:text-[20px] line-through decoration-1">&#8377;5,000</span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    className="h-[48px] sm:h-[44px] w-auto px-6 bg-[#841531] text-white font-semibold text-[16px] leading-[24px] rounded-full transition-transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center whitespace-nowrap"
                  >
                    Enroll Now
                  </button>
                  <button
                    type="button"
                    className="w-[44px] h-[44px] flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
                    aria-label="Share"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3"></circle>
                      <circle cx="6" cy="12" r="3"></circle>
                      <circle cx="18" cy="19" r="3"></circle>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                  </button>
                </div>
              </div>

            </div>

            {/* Right Column: Image Placeholder */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[580px] aspect-[16/9] rounded-[24px] overflow-hidden group shadow-lg">
                {/* Thumbnail Image */}
                <img src="/images/school-tuition-class-4.avif" alt="Class 4 CBSE Tuition" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>

          </div>
        </section>

        <div className="flow-root bg-[#FCF8F9] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1280px]">
            <StickyCourseNav sections={[
              { id: "hero", label: "OVERVIEW" },
              { id: "boards", label: "AVAILABLE BOARDS" }
            ]} downloadMaterial={false} />
          </div>
        </div>

        {/* Boards Section */}
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-8 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="boards">
          <div className="mx-auto max-w-[1280px]">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-8 shadow-sm sm:px-8 sm:py-10 lg:px-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm text-left">
                Available Boards
              </p>
              
              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px] text-left">
                Tailored Coaching for <span className="text-[#8B1538]">Every Educational Board</span>
              </h4>
              
              <p className="mt-4 mb-8 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8 text-left w-full">
                We provide specialized tuition for various educational boards, ensuring your child follows their exact school curriculum with expert guidance.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {[
                  { title: "CBSE", img: "/images/boards/cbse.png", href: "#courses" },
                  { title: "ICSE", img: "/images/boards/icse.png", href: "#courses" },
                  { title: "IGCSE", img: "/images/boards/igcse.png", href: "#courses" },
                  { title: "All Boards", isCustomIcon: true, href: "#courses" }
                ].map((board) => (
                  <a 
                    key={board.title}
                    href={board.href}
                    className="group flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_4px_12px_rgba(16,42,67,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(16,42,67,0.10)] hover:bg-[#F8F0F2] hover:border-[#8B1538]/30"
                  >
                    <div className="h-20 w-full mb-5 flex items-center justify-center">
                      {board.isCustomIcon ? (<div className="w-[60px] h-[60px] rounded-full bg-[#8B1538] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105"><span className="text-white font-black text-lg tracking-widest">ALL</span></div>) : (<img src={board.img} alt={board.title} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />)}
                    </div>
                    <div className="flex items-center gap-2 text-[#102A43] transition-colors group-hover:text-[#8B1538]">
                      <h5 className="text-[17px] font-bold leading-snug">{board.title}</h5>
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Course Description Modal */}
        {isDescriptionModalOpen && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setIsDescriptionModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-description-title"
          >
            <div
              className="relative flex max-h-[85vh] w-full max-w-[560px] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#8B1538]/10 px-5 py-4 sm:px-7 sm:py-5">
                <h2 className="text-[18px] font-bold text-[#102A43] sm:text-[20px]">
                  Course Description
                </h2>
                <button
                  type="button"
                  onClick={() => setIsDescriptionModalOpen(false)}
                  aria-label="Close course description"
                  className="-mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
              <div className="min-h-0 overflow-y-auto px-5 py-5 text-[15px] leading-7 text-[#555555] sm:px-7 sm:py-6">
                <p>{COURSE_DESCRIPTION}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}



