"use client";

import React from "react";
import { IconArrowLeft, IconCrown } from "@tabler/icons-react";

const COURSE_DESCRIPTION =
  "Prepare confidently for 10th Level, Plus Two Level and Degree Level Kerala PSC examinations with expert faculty, live batch classes, structured study materials, regular mock tests and AI-powered doubt clearing.";

export default function KeralaPSCOnlineCoachingPage() {
  const [isDescriptionModalOpen, setIsDescriptionModalOpen] = React.useState(false);
  const [isDescriptionClamped, setIsDescriptionClamped] = React.useState(true);
  const descriptionRef = React.useRef(null);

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

  const openContact = (label, details) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("openContactModal", {
          detail: details || { title: label },
        }),
      );
    }
  };

  return (
    <>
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
              <div className="flex items-center h-8 gap-1.5 px-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-full">
                <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
                <span className="text-[#047857] text-[12px] font-semibold">Live</span>
              </div>
              <div className="flex items-center h-8 gap-1.5 px-3 bg-[#FFF9E8] border border-[#F4D98A] rounded-full">
                <svg width="14" height="14" viewBox="13 9 32 33" aria-hidden="true" className="flex-shrink-0">
                  <path fill="#00A0FF" d="m13.426 12.37c-0.08533 0.31466-0.13018 0.64425-0.13018 0.98651v26.623c0 0.34162 0.04432 0.67233 0.13072 0.98587l14.684-14.681-14.684-13.914" />
                  <path fill="#00F076" d="m27.727 26.668 7.3473-7.3451-15.96-9.2534c-0.58012-0.34746-1.2572-0.54799-1.9817-0.54799-1.7734 0-3.2697 1.2068-3.7051 2.8447-5.34e-4 0.0016-5.34e-4 0.0027-5.34e-4 0.0041l14.3 14.298" />
                  <path fill="#FF3A44" d="m27.622 25.899-14.194 15.066c5.34e-4 0.0031 0.0016 0.0057 0.0021 0.0089 0.43532 1.636 1.9296 2.8406 3.703 2.8406 0.70892 0 1.3745-0.19166 1.9453-0.52812l0.04533-0.02656 15.978-9.22-7.479-8.141" />
                  <path fill="#FFC900" d="m41.983 23.334-0.0136-0.0093-6.8982-3.999-7.7717 6.9156 7.7987 7.7977 6.8618-3.9592c1.203-0.64945 2.0197-1.9177 2.0197-3.3802 0-1.452-0.80571-2.7139-1.9968-3.3655" />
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
              Kerala PSC Online Coaching - Your Government Career Starts Here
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
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    openContact("Enroll Now", {
                      source: "Kerala PSC Online Coaching",
                    })
                  }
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

          {/* Right Column: Hero Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[580px] aspect-[16/9] rounded-[24px] overflow-hidden group cursor-pointer shadow-lg">
              <img 
                src="/images/kerala-psc-hero.avif" 
                alt="Kerala PSC Online Coaching" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
          </div>

        </div>
      </section>

      {/* Description Modal */}
      {isDescriptionModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="mb-4 text-xl font-bold text-gray-900">About This Course</h3>
            <p className="text-sm leading-relaxed text-gray-700 mb-6">
              {COURSE_DESCRIPTION}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsDescriptionModalOpen(false)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#841531] rounded-full hover:bg-[#6B102B] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
