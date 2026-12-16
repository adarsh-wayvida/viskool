"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  IconArrowLeft,
  IconBriefcase,
  IconCalendarEvent,
  IconCertificate,
  IconClock,
  IconCrown,
  IconDeviceDesktop,
  IconRoute,
  IconSchool,
} from "@tabler/icons-react";
import StickyCourseNav from "./StickyCourseNav.jsx";
import SyllabusTabs from "./SyllabusTabs.jsx";
import CourseReviewSlider from "./CourseReviewSlider.jsx";
import DigitalMarketingLeadForm from "./DigitalMarketingLeadForm.jsx";
import FloatingCourseCTA from "./FloatingCourseCTA.jsx";
import MagicCursorContainer from "./MagicCursorContainer.jsx";
import { createBlankCourseData, NEUTRAL_COURSE_SECTIONS } from "../data/coursePages.js";

const PLACEHOLDER = "—";

const OVERVIEW_ICONS = {
  calendar: IconCalendarEvent,
  briefcase: IconBriefcase,
  desktop: IconDeviceDesktop,
  clock: IconClock,
  school: IconSchool,
  route: IconRoute,
  certificate: IconCertificate,
};

function HeroPills({ pills }) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      {pills.includes("Premium") && (
        <div className="flex h-8 items-center gap-1.5 rounded-full border border-[#FFE8A1] bg-[#FFF9E5] px-3">
          <IconCrown size={14} className="text-[#D97706]" stroke={2.5} />
          <span className="text-[12px] font-semibold text-[#B45309]">Premium</span>
        </div>
      )}
      {pills.includes("Live") && (
        <div className="flex h-8 items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3">
          <div className="h-2 w-2 rounded-full bg-[#10B981]"></div>
          <span className="text-[12px] font-semibold text-[#047857]">Live</span>
        </div>
      )}
      {pills.includes("Rating") && (
        <div className="flex h-8 items-center gap-1.5 rounded-full border border-[#F4D98A] bg-[#FFF9E8] px-3">
          <svg width="14" height="14" viewBox="13 9 32 33" aria-hidden="true" className="flex-shrink-0">
            <path fill="#00A0FF" d="m13.426 12.37c-0.08533 0.31466-0.13018 0.64425-0.13018 0.98651v26.623c0 0.34162 0.04432 0.67233 0.13072 0.98587l14.684-14.681-14.684-13.914" />
            <path fill="#00F076" d="m27.727 26.668 7.3473-7.3451-15.96-9.2534c-0.58012-0.34746-1.2572-0.54799-1.9817-0.54799-1.7734 0-3.2697 1.2068-3.7051 2.8447-5.34e-4 0.0016-5.34e-4 0.0027-5.34e-4 0.0041l14.3 14.298" />
            <path fill="#FF3A44" d="m27.622 25.899-14.194 15.066c5.34e-4 0.0031 0.0016 0.0057 0.0021 0.0089 0.43532 1.636 1.9296 2.8406 3.703 2.8406 0.70892 0 1.3745-0.19166 1.9453-0.52812l0.04533-0.02656 15.978-9.22-7.479-8.141" />
            <path fill="#FFC900" d="m41.983 23.334-0.0136-0.0093-6.8982-3.999-7.7717 6.9156 7.7987 7.7977 6.8618-3.9592c1.203-0.64945 2.0197-1.9177 2.0197-3.3802 0-1.452-0.80571-2.7139-1.9968-3.3655" />
          </svg>
          <span className="text-[12px] font-semibold text-[#B45309]">4.7</span>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} width="12" height="12" viewBox="0 0 20 20" fill="#F5B301" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <div className="mb-8 sm:mb-10">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B1538]">
        {eyebrow || PLACEHOLDER}
      </p>
      <h2 className="text-[26px] font-bold leading-tight tracking-tight text-[#102A43] sm:text-[32px] lg:text-[38px]">
        {title || PLACEHOLDER} {accent && <span className="text-[#8B1538]">{accent}</span>}
      </h2>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  accent,
  children,
  className = "bg-white",
}) {
  return (
    <section id={id} className={`${className} px-4 py-12 font-sans sm:px-6 sm:py-16 lg:px-8`}>
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} />
        {children}
      </div>
    </section>
  );
}

function PlaceholderImage({ src, alt = "", className = "" }) {
  if (src) {
    return <img src={src} alt={alt} className={`object-cover ${className}`} />;
  }
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center bg-[#F8F0F2] text-[#8B1538]/40 ${className}`}
    >
      <span className="text-2xl font-light">{PLACEHOLDER}</span>
    </div>
  );
}

function InfoTable({ rows }) {
  const items = rows?.length ? rows : [{ id: "empty", title: "", detail: "" }];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#8B1538]/10 bg-white">
      <div className="hidden grid-cols-[1fr_2fr] bg-[#F8F0F2] px-5 py-4 sm:grid">
        <span className="text-[12px] font-bold uppercase tracking-wider text-[#8B1538]">Topic</span>
        <span className="text-[12px] font-bold uppercase tracking-wider text-[#8B1538]">Details</span>
      </div>
      {items.map((row) => (
        <div
          key={row.id}
          className="grid grid-cols-1 gap-2 border-t border-[#8B1538]/10 px-5 py-4 first:border-t-0 sm:grid-cols-[1fr_2fr] sm:gap-5"
        >
          <p className="text-[14px] font-semibold text-[#102A43]">{row.title || PLACEHOLDER}</p>
          <p className="text-[14px] leading-relaxed text-[#555555]">{row.detail || PLACEHOLDER}</p>
        </div>
      ))}
    </div>
  );
}

export default function CoursePageTemplate({ course = createBlankCourseData("", "") }) {
  const {
    title,
    slug,
    description = "",
    price = "",
    oldPrice = "",
    heroOldPrice = "",
    heroImage = "",
    heroPills = [],
    downloadMaterial,
    sections = NEUTRAL_COURSE_SECTIONS,
    syllabusModules = [],
    reviewImages = [],
    formCourseName = "",
    overviewCards = [],
    facultyCards = [],
    tableRows = [],
    listItems = [],
    toolItems = [],
    certificates = [],
    faqItems = [],
  } = course;

  const descriptionRef = useRef(null);
  const [isDescriptionClamped, setIsDescriptionClamped] = useState(false);
  const [isDescriptionModalOpen, setIsDescriptionModalOpen] = useState(false);

  useEffect(() => {
    const el = descriptionRef.current;
    if (!el || !description) return;
    const checkClamp = () => setIsDescriptionClamped(el.scrollHeight > el.clientHeight + 1);
    checkClamp();
    window.addEventListener("resize", checkClamp);
    return () => window.removeEventListener("resize", checkClamp);
  }, [description]);

  useEffect(() => {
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

  const openContact = () => {
    window.dispatchEvent(
      new CustomEvent("openContactModal", {
        detail: { title: "Course Enquiry", source: title || slug },
      }),
    );
  };

  return (
    <>
      {/* Hero */}
      <section
        id="hero"
        className="relative w-full bg-[#FBFCFF] font-sans pt-[60px] pb-[10px] lg:pt-[80px] lg:pb-[20px] overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-12 z-10 relative">
          <div className="flex flex-col items-start w-full lg:w-1/2">
            <a
              href="/#courses"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#616161] transition-colors hover:text-[#841531] mb-6"
            >
              <IconArrowLeft className="h-4 w-4" stroke={2} aria-hidden="true" />
              Back to courses
            </a>

            {heroPills.length > 0 ? (
              <HeroPills pills={heroPills} />
            ) : (
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#F4D98A] bg-[#FFF9E8] px-3 py-1.5 text-[11px] font-bold text-[#B45309]">
                  Course
                </span>
              </div>
            )}

            <h1 className="mt-5 text-[30px] font-bold leading-[37.5px] tracking-[-0.8px] text-[#102A43]">
              {title || PLACEHOLDER}
            </h1>

            {description ? (
              <>
                <div
                  ref={descriptionRef}
                  className="mt-4 w-full text-[15px] leading-7 text-[#555555] line-clamp-2"
                >
                  {description}
                </div>
                {isDescriptionClamped && (
                  <button
                    type="button"
                    onClick={() => setIsDescriptionModalOpen(true)}
                    aria-haspopup="dialog"
                    className="mt-2 text-[13px] font-bold text-[#8B1538] hover:text-[#73152C]"
                  >
                    See more
                  </button>
                )}
              </>
            ) : (
              <p className="mt-4 w-full text-[15px] leading-7 text-[#8B1538]/40">{PLACEHOLDER}</p>
            )}

            <div className="mt-7 flex w-full flex-wrap items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-[26px] font-bold text-[#102A43]">{price || PLACEHOLDER}</span>
                {heroOldPrice && (
                  <span className="text-[#616161] font-medium text-[18px] sm:text-[20px] line-through decoration-1">
                    {heroOldPrice}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={openContact}
                className="flex h-[48px] w-auto items-center justify-center whitespace-nowrap rounded-full bg-[#841531] px-6 text-[16px] font-semibold leading-[24px] text-white transition-transform hover:-translate-y-1 hover:shadow-lg sm:h-[44px]"
              >
                Enroll Now
              </button>
              <button
                type="button"
                aria-label="Share"
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M12 15V3m0 0L8 7m4-4l4 4" />
                </svg>
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[580px] aspect-[16/9] rounded-[24px] overflow-hidden group cursor-pointer shadow-lg">
              <img
                src={heroImage}
                alt="Course Preview"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course navigation card */}
      <div className="flow-root bg-[#FCF8F9] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <StickyCourseNav sections={sections} />
        </div>
      </div>

      {/* Course overview */}
      <section
        id="course-overview"
        className="bg-[#FCF8F9] px-4 pb-7 pt-5 font-sans sm:px-6 sm:pb-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <MagicCursorContainer>
            <div className="relative mb-8 flex w-full items-center justify-between">
              <h2 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                Course <span className="text-[#8B1538]">Overview</span>
              </h2>
            </div>
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5 w-full">
              {(overviewCards.length ? overviewCards : [{ id: "empty" }]).map((card) => {
                const Icon = OVERVIEW_ICONS[card.icon] || IconCalendarEvent;
                return (
                  <div
                    key={card.id}
                    className={`flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm ${card.bgClass || "bg-[#EEF6FF]"}`}
                  >
                    <div
                      className={`flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl text-white shadow-sm ${card.iconBgClass || "bg-[#1A73E8]"}`}
                    >
                      <Icon size={24} stroke={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">
                        {card.value || PLACEHOLDER}
                      </p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">
                        {card.label || PLACEHOLDER}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </MagicCursorContainer>
        </div>
      </section>

      <Section id="syllabus" eyebrow="Learning path" title="Syllabus" className="bg-white">
        <p className="mb-4 text-[15px] leading-relaxed text-[#555555]">{PLACEHOLDER}</p>
        <SyllabusTabs modules={syllabusModules} />
      </Section>

      <Section id="faculty" eyebrow="Mentors" title="Faculty" className="bg-[#FCF8F9]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {(facultyCards.length ? facultyCards : [{ id: "empty" }, { id: "empty-2" }]).map((person) => (
            <div
              key={person.id}
              className="flex items-center gap-4 rounded-2xl border border-[#8B1538]/10 bg-white p-5"
            >
              <PlaceholderImage
                src={person.image}
                alt={person.name || ""}
                className="h-16 w-16 flex-shrink-0 rounded-full"
              />
              <div>
                <p className="text-[15px] font-bold text-[#102A43]">{person.name || PLACEHOLDER}</p>
                <p className="mt-1 text-[13px] text-[#555555]">{person.role || PLACEHOLDER}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="overview" eyebrow="Course details" title="Overview" className="bg-white">
        <InfoTable rows={tableRows} />
      </Section>

      <Section id="objectives" eyebrow="Learning outcomes" title="Objectives" className="bg-[#FCF8F9]">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#8B1538]/10 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F0F2] text-[#8B1538]">
                <span className="text-sm font-light">{PLACEHOLDER}</span>
              </div>
              <p className="text-[15px] font-semibold text-[#102A43]">{PLACEHOLDER}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#555555]">{PLACEHOLDER}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="curriculum" eyebrow="What you will learn" title="Curriculum" className="bg-white">
        <InfoTable rows={tableRows} />
      </Section>

      <Section id="who-is-it-for" eyebrow="Eligibility" title="Who is it for?" className="bg-[#FCF8F9]">
        <ul className="space-y-3">
          {(listItems.length ? listItems : [{ id: "empty" }]).map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-xl border border-[#8B1538]/10 bg-white px-5 py-4 text-[14px] text-[#555555]"
            >
              <span className="mt-0.5 font-bold text-[#8B1538]">•</span>
              <span>{item.text || PLACEHOLDER}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="requirements" eyebrow="Prerequisites" title="Minimum requirements" className="bg-white">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(listItems.length ? listItems : [{ id: "empty" }]).map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-xl bg-[#F8F0F2] px-5 py-4 text-[14px] text-[#555555]"
            >
              <span className="mt-0.5 font-bold text-[#8B1538]">✓</span>
              <span>{item.text || PLACEHOLDER}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="what-you-get" eyebrow="Inclusions" title="What you get" className="bg-[#FCF8F9]">
        <InfoTable rows={tableRows} />
      </Section>

      <Section id="fees" eyebrow="Investment" title="Fee" className="bg-white">
        <div className="mx-auto max-w-md rounded-3xl border border-[#8B1538]/10 bg-[#F8F0F2] p-8 text-center">
          <p className="text-[13px] font-bold uppercase tracking-wider text-[#8B1538]">Course Fee</p>
          <p className="mt-3 text-[32px] font-bold text-[#102A43]">{price || PLACEHOLDER}</p>
          <p className="mt-2 text-[14px] text-[#555555]">{PLACEHOLDER}</p>
        </div>
      </Section>

      <Section id="career" eyebrow="Outcomes" title="Career opportunities" className="bg-[#FCF8F9]">
        <InfoTable rows={tableRows} />
      </Section>

      <Section id="certifications" eyebrow="Credentials" title="Certifications" className="bg-white">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {(certificates.length ? certificates : [{ id: "empty" }, { id: "empty-2" }]).map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl border border-[#8B1538]/10 bg-white p-4 shadow-sm"
            >
              <PlaceholderImage
                src={cert.image}
                alt={cert.label || ""}
                className="h-[220px] w-full rounded-xl"
              />
              <p className="mt-3 text-center text-[14px] font-semibold text-[#102A43]">
                {cert.label || PLACEHOLDER}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="reviews" eyebrow="Testimonials" title="Reviews" className="bg-[#FCF8F9]">
        <CourseReviewSlider reviews={reviewImages} />
      </Section>

      <Section id="tools" eyebrow="Toolkit" title="Tools" className="bg-white">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {(toolItems.length ? toolItems : Array.from({ length: 6 }, (_, i) => ({ id: i }))).map((tool) => (
            <div
              key={tool.id}
              className="flex h-24 items-center justify-center rounded-2xl border border-[#8B1538]/10 bg-[#F8F0F2] p-4 text-center"
            >
              {tool.image ? (
                <img src={tool.image} alt={tool.name || ""} className="max-h-12 max-w-full object-contain" />
              ) : (
                <span className="text-[13px] text-[#8B1538]/50">{tool.name || PLACEHOLDER}</span>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="why-viskool" eyebrow="Why Viskool" title="Why learn with us" className="bg-[#FCF8F9]">
        <InfoTable rows={tableRows} />
      </Section>

      <Section id="timings" eyebrow="Schedule" title="Mode & timings" className="bg-white">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#8B1538]/10 bg-[#F8F0F2] p-6 text-center"
            >
              <p className="text-[15px] font-semibold text-[#102A43]">{PLACEHOLDER}</p>
              <p className="mt-2 text-[13px] text-[#555555]">{PLACEHOLDER}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="cta" eyebrow="Get in touch" title="Ready to start?" className="bg-[#FCF8F9]">
        <div className="mx-auto max-w-2xl">
          <p className="mb-6 text-center text-[15px] leading-relaxed text-[#555555]">{PLACEHOLDER}</p>
          <DigitalMarketingLeadForm courseName={formCourseName} />
        </div>
      </Section>

      <Section id="faq" eyebrow="Help" title="FAQ" className="bg-white">
        <div className="mx-auto max-w-3xl space-y-3">
          {(faqItems.length ? faqItems : [{ id: "empty" }]).map((item) => (
            <details
              key={item.id}
              className="group rounded-2xl border border-[#8B1538]/10 bg-white p-5"
            >
              <summary className="cursor-pointer list-none text-[15px] font-semibold text-[#102A43]">
                {item.question || PLACEHOLDER}
              </summary>
              <p className="mt-3 text-[14px] leading-relaxed text-[#555555]">
                {item.answer || PLACEHOLDER}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <section id="conclusion" className="bg-[#FCF8F9] px-4 py-16 font-sans sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-[#8B1538]/10 bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#8B1538]">Conclusion</p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#555555]">{PLACEHOLDER}</p>
          <button
            type="button"
            onClick={openContact}
            className="mt-7 rounded-full bg-[#8B1538] px-7 py-3 text-[14px] font-bold text-white hover:bg-[#73152C]"
          >
            Enroll Now
          </button>
        </div>
      </section>

      <FloatingCourseCTA price={price} oldPrice={oldPrice} />

      {isDescriptionModalOpen && description && (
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
              <h2
                id="course-description-title"
                className="text-[20px] font-bold leading-tight tracking-tight text-[#102A43] sm:text-[24px]"
              >
                Course Description
              </h2>
              <button
                type="button"
                onClick={() => setIsDescriptionModalOpen(false)}
                aria-label="Close course description"
                className="-mr-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="min-h-0 overflow-y-auto px-5 py-5 text-[15px] leading-7 text-[#555555] sm:px-7 sm:py-6">
              <p>{description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
