"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  IconArrowLeft,
  IconBriefcase,
  IconCalendarCheck,
  IconCalendarEvent,
  IconCertificate,
  IconChartBar,
  IconChartDots2,
  IconClock,
  IconCrown,
  IconCurrencyRupee,
  IconDatabase,
  IconDeviceDesktop,
  IconDeviceLaptop,
  IconFileSpreadsheet,
  IconFolder,
  IconLayoutDashboard,
  IconPresentationAnalytics,
  IconReportAnalytics,
  IconRoute,
  IconSchool,
  IconTool,
  IconUserCheck,
  IconUserPlus,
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

const COURSE_FEE_ICONS = {
  rupee: { Icon: IconCurrencyRupee, bg: "bg-[#EEF6FF]", color: "text-[#1A73E8]" },
  calendar: { Icon: IconCalendarEvent, bg: "bg-[#E6FBF7]", color: "text-[#12B8A6]" },
  tools: { Icon: IconTool, bg: "bg-[#FEF2F2]", color: "text-[#F25C54]" },
  folder: { Icon: IconFolder, bg: "bg-[#FFF8E6]", color: "text-[#F59E0B]" },
  career: { Icon: IconUserCheck, bg: "bg-[#F5F0FF]", color: "text-[#A855F7]" },
  briefcase: { Icon: IconBriefcase, bg: "bg-[#EAF8F0]", color: "text-[#22C55E]" },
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

const HOW_IT_WORKS_ICON_STYLES = {
  "calendar-check": "bg-[#EFF6FF] text-[#3B82F6]",
  "user-plus": "bg-[#ECFEFF] text-[#14B8A6]",
  "monitor-play": "bg-[#FFF7ED] text-[#F97316]",
  "folder-chart": "bg-[#F5F3FF] text-[#8B5CF6]",
  "briefcase": "bg-[#F0FDF4] text-[#22C55E]",
};

function HowItWorksIcon({ name }) {
  const common = { className: "h-9 w-9", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" };
  if (name === "calendar-check") return <IconCalendarCheck className="h-9 w-9" stroke={1.7} aria-hidden="true" />;
  if (name === "user-plus") return <IconUserPlus className="h-9 w-9" stroke={1.7} aria-hidden="true" />;
  if (name === "monitor-play") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8" />
        <path d="M12 16v4" />
        <path d="M10 9l4 2.5-4 2.5z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "folder-chart") {
    return (
      <svg {...common}>
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M8 16v-3" />
        <path d="M12 16v-5" />
        <path d="M16 16v-2" />
      </svg>
    );
  }
  if (name === "briefcase") return <IconBriefcase className="h-9 w-9" stroke={1.7} aria-hidden="true" />;
  return <IconCalendarCheck className="h-9 w-9" stroke={1.7} aria-hidden="true" />;
}

function HowItWorksCard({ step }) {
  const iconClass = HOW_IT_WORKS_ICON_STYLES[step.icon] || "bg-[#F8E8EC] text-[#8B1538]";
  return (
    <div className="relative h-full rounded-2xl border border-[#8B1538]/15 bg-white px-5 py-5 shadow-[0_6px_18px_rgba(16,42,67,0.06)]">
      <span className="inline-flex items-center rounded-full border border-[#8B1538] bg-[#8B1538]/10 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#8B1538]">
        STEP {step.number}
      </span>
      <div className="mt-4 flex items-start gap-4">
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}>
          <HowItWorksIcon name={step.icon} />
        </div>
        <div className="min-w-0">
          <h5 className="text-[17px] font-bold leading-snug text-[#102A43]">{step.title}</h5>
          <p className="mt-2 text-[14px] leading-6 text-gray-600">{step.description}</p>
        </div>
      </div>
    </div>
  );
}

function HowItWorksJourney({ steps = [] }) {
  if (!steps.length) return null;
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {steps.map((step) => (
        <HowItWorksCard key={step.number} step={step} />
      ))}
    </div>
  );
}

const CAREER_ROLE_ICONS = {
  chart: { iconClass: "bg-[#F8E8EC] text-[#8B1538]", Icon: IconChartBar },
  insights: { iconClass: "bg-[#EEF2FF] text-[#4F46E5]", Icon: IconChartDots2 },
  briefcase: { iconClass: "bg-[#ECFDF5] text-[#059669]", Icon: IconBriefcase },
  report: { iconClass: "bg-[#FFF7ED] text-[#EA580C]", Icon: IconFileSpreadsheet },
  kpi: { iconClass: "bg-[#F0F9FF] text-[#0284C7]", Icon: IconReportAnalytics },
  dashboard: { iconClass: "bg-[#FDF4FF] text-[#C026D3]", Icon: IconLayoutDashboard },
  model: { iconClass: "bg-[#F5F3FF] text-[#7C3AED]", Icon: IconPresentationAnalytics },
  database: { iconClass: "bg-[#FEF2F2] text-[#DC2626]", Icon: IconDatabase },
};

function ProjectImageCarousel() {
  const images = [
    "/images/projects/project-visual-1.png",
    "/images/projects/project-visual-2.png",
    "/images/projects/project-visual-3.png",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const resumeTimerRef = useRef(null);
  const isPaused = isHovered || isPausedByInteraction;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  useEffect(() => () => clearTimeout(resumeTimerRef.current), []);

  const pauseAfterInteraction = () => {
    setIsPausedByInteraction(true);
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPausedByInteraction(false), 7000);
  };

  const showPrevious = () => {
    pauseAfterInteraction();
    setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  };

  const showNext = () => {
    pauseAfterInteraction();
    setCurrentIndex((index) => (index + 1) % images.length);
  };

  return (
    <div
      className="relative mt-7 w-full aspect-[16/10] overflow-hidden rounded-2xl border border-[#8B1538]/10 bg-[#FCF8F9] shadow-sm sm:aspect-[2/1] lg:aspect-[21/9]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Project visual reference ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-contain px-10 py-2 transition-opacity duration-500 sm:px-14 sm:py-2 lg:px-16 lg:py-3 ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <button
        type="button"
        onClick={showPrevious}
        aria-label="Previous project visual reference"
        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#8B1538]/10 bg-white text-[20px] text-[#8B1538] shadow-md transition-colors hover:bg-[#8B1538]/10 sm:left-4 sm:h-10 sm:w-10"
      >
        &#8249;
      </button>
      <button
        type="button"
        onClick={showNext}
        aria-label="Next project visual reference"
        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#8B1538]/10 bg-white text-[20px] text-[#8B1538] shadow-md transition-colors hover:bg-[#8B1538]/10 sm:right-4 sm:h-10 sm:w-10"
      >
        &#8250;
      </button>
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
    syllabusTitle = "Syllabus",
    syllabusTitleAccent = "",
    syllabusDescription = "",
    syllabusModules = [],
    whyDataAnalytics,
    whoIsThisCourseFor,
    courseFeeSection,
    projectsSection,
    whatYoullLearnSection,
    toolsSection,
    careerOpportunitiesSection,
    eligibilitySection,
    whyViskoolSection,
    howItWorksSection,
    readyToStartSection,
    faqSection,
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
  const [brochureEmail, setBrochureEmail] = useState("");
  const [brochureMobile, setBrochureMobile] = useState("");
  const [brochureErrors, setBrochureErrors] = useState({});
  const [brochureStatus, setBrochureStatus] = useState("idle");
  const [brochureMessage, setBrochureMessage] = useState("");

  const handleBrochureSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    const email = brochureEmail.trim();
    const mobile = brochureMobile.trim();
    if (!email) errors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
    if (!mobile) errors.mobile = "Mobile number is required.";
    else if (!/^\d{10}$/.test(mobile)) errors.mobile = "Enter a valid 10-digit mobile number.";
    setBrochureErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setBrochureStatus("loading");
    setBrochureMessage("");
    try {
      const payload = { email, mobileNumber: `+91${mobile}`, course: courseName || "AI-Integrated Data Analytics" };
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("brochure-download-request", { detail: payload }));
      }
      setBrochureStatus("success");
      setBrochureMessage("Thanks! We’ll send the brochure to you shortly.");
      setBrochureEmail("");
      setBrochureMobile("");
    } catch (err) {
      setBrochureStatus("error");
      setBrochureMessage("Something went wrong. Please try again.");
    }
  };

  const sectionMeta = (fallbackId, fallbackEyebrow, aliases = []) => {
    const match =
      sections.find((section) => section.id === fallbackId) ||
      aliases.map((alias) => sections.find((section) => section.id === alias)).find(Boolean);
    return {
      id: match?.id || fallbackId,
      eyebrow: match?.eyebrow || fallbackEyebrow,
    };
  };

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
          <StickyCourseNav sections={sections} downloadMaterial={downloadMaterial} />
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


      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id={sectionMeta("syllabus", "Learning path").id}>
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              {sectionMeta("syllabus", "Learning path").eyebrow}
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              {syllabusTitle}
              {syllabusTitleAccent ? (
                <>
                  {" "}
                  <span className="text-[#8B1538]">{syllabusTitleAccent}</span>
                </>
              ) : null}
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>{syllabusDescription || PLACEHOLDER}</p>
            </div>

            <SyllabusTabs modules={syllabusModules} />

            <div className="mt-8 rounded-2xl bg-[#F8F0F2] px-6 py-5 text-center">
              <p className="mb-4 text-[15px] leading-7 text-[#102A43] sm:text-base font-semibold">
                Download the detailed brochure from here. Enter your email address and mobile number, and we’ll send the brochure directly to you.
              </p>
              <form className="flex flex-col lg:flex-row gap-3 justify-center items-start lg:items-start" onSubmit={handleBrochureSubmit} noValidate>
                <div className="w-full lg:w-[320px]">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={brochureEmail}
                    onChange={(e) => {
                      setBrochureEmail(e.target.value);
                      if (brochureErrors.email) setBrochureErrors((prev) => ({ ...prev, email: "" }));
                      if (brochureStatus !== "idle") { setBrochureStatus("idle"); setBrochureMessage(""); }
                    }}
                    className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B1538]"
                    aria-label="Email address"
                    aria-invalid={!!brochureErrors.email}
                  />
                  <p className="mt-1 min-h-[20px] text-left text-xs text-red-600">{brochureErrors.email || ""}</p>
                </div>

                <div className="w-full lg:w-[260px]">
                  <div className="flex w-full rounded-md border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#8B1538] overflow-hidden">
                    <span className="inline-flex items-center px-3 py-2 text-sm font-medium text-[#102A43] bg-[#F8F0F2] border-r border-gray-300 select-none">+91</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      placeholder="Enter mobile number"
                      value={brochureMobile}
                      onChange={(e) => {
                        const next = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setBrochureMobile(next);
                        if (brochureErrors.mobile) setBrochureErrors((prev) => ({ ...prev, mobile: "" }));
                        if (brochureStatus !== "idle") { setBrochureStatus("idle"); setBrochureMessage(""); }
                      }}
                      className="w-full px-4 py-2 bg-white focus:outline-none"
                      aria-label="Mobile number"
                      aria-invalid={!!brochureErrors.mobile}
                    />
                  </div>
                  <p className="mt-1 min-h-[20px] text-left text-xs text-red-600">{brochureErrors.mobile || ""}</p>
                </div>

                <div className="w-full lg:w-auto">
                  <button
                    type="submit"
                    disabled={brochureStatus === "loading"}
                    className="w-full lg:w-auto px-6 py-2 rounded-md bg-[#8B1538] text-white font-medium hover:bg-[#73152C] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {brochureStatus === "loading" ? "Sending..." : "Get Brochure"}
                  </button>
                  <p className="mt-1 min-h-[20px] text-left text-xs" aria-live="polite">
                    {brochureMessage ? (
                      <span className={brochureStatus === "error" ? "text-red-600" : "text-green-700"}>{brochureMessage}</span>
                    ) : ""}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {whyDataAnalytics && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="why-data-analytics">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {whyDataAnalytics.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {"Learn Data Analytics. "}
                <span className="text-[#8B1538]">Solve Real Problems. Build Your Career.</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                {(whyDataAnalytics.paragraphs || []).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 w-full overflow-x-auto rounded-2xl border border-[#8B1538]/15">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-[#F8F0F2] text-[#8B1538]">
                    <tr>
                      {(whyDataAnalytics.tableHeaders || []).map((header, index, arr) => (
                        <th
                          key={header}
                          className={`${index < arr.length - 1 ? "border-r border-[#8B1538]/15 " : ""}px-5 py-4 font-bold`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white text-[#102A43]">
                    {(whyDataAnalytics.tableRows || []).map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-[#8B1538]/10">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`${cellIndex < row.length - 1 ? "border-r border-[#8B1538]/10 " : ""}px-5 py-4`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {whoIsThisCourseFor && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="who-is-this-course-for">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {whoIsThisCourseFor.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {"Your Background Doesn’t Define "}
                <span className="text-[#8B1538]">Your Future in Data Analytics</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                <p>{whoIsThisCourseFor.description}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  "Students after 12th who want to develop analytical and technical skills early.",
                  "Fresh graduates who want to bridge academic learning and practical skills.",
                  "Working professionals who want to improve reporting, automation and analysis.",
                  "Career switchers exploring opportunities in data-driven roles.",
                  "Business owners who want to make smarter decisions using business data.",
                  "Non-IT beginners who want to learn from the basics without previous programming experience.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#8B1538]/10 bg-[#FCF8F9] p-4"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8B1538] text-white">
                      ✓
                    </span>
                    <p className="text-[15px] leading-6 text-[#102A43]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {courseFeeSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="course-fee">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {courseFeeSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {courseFeeSection.title}{" "}
                <span className="text-[#8B1538]">{courseFeeSection.titleAccent}</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                <p>{courseFeeSection.description}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {(courseFeeSection.cards || []).map((card) => {
                  const iconCfg = COURSE_FEE_ICONS[card.icon] || COURSE_FEE_ICONS.rupee;
                  const Icon = iconCfg.Icon;
                  return (
                    <article
                      key={card.title}
                      className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconCfg.bg}`}
                        >
                          <Icon
                            className={`h-6 w-6 ${iconCfg.color}`}
                            stroke={2}
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                          {card.title}
                        </h3>
                      </div>
                      <p className={`text-sm ${card.bold ? "md:text-[16px] font-bold text-[#102A43]" : "md:text-[14px] font-normal text-slate-700"} leading-relaxed text-left`}>
                        {card.value}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {projectsSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="projects">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {projectsSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {projectsSection.title}{" "}
                <span className="text-[#8B1538]">{projectsSection.titleAccent}</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                <p>{projectsSection.description}</p>
              </div>

              <div className="mt-7 w-full overflow-x-auto rounded-2xl border border-[#8B1538]/15">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-[#F8F0F2] text-[#8B1538]">
                    <tr>
                      {(projectsSection.tableHeaders || []).map((header, index, arr) => (
                        <th
                          key={header}
                          className={`${index < arr.length - 1 ? "border-r border-[#8B1538]/15 " : ""}px-5 py-4 font-bold`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white text-[#102A43]">
                    {(projectsSection.tableRows || []).map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-[#8B1538]/10">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`${cellIndex < row.length - 1 ? "border-r border-[#8B1538]/10 " : ""}px-5 py-4`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8">
                <h3 className="text-[20px] font-bold leading-tight text-[#8B1538] sm:text-[24px]">
                  Project Visual References
                </h3>
                <ProjectImageCarousel />
              </div>
            </div>
          </div>
        </section>
      )}

      {whatYoullLearnSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="what-youll-learn">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {whatYoullLearnSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {whatYoullLearnSection.title}{" "}
                <span className="text-[#8B1538]">{whatYoullLearnSection.titleAccent}</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                <p>{whatYoullLearnSection.description}</p>
              </div>

              <div className="mt-7 w-full overflow-x-auto rounded-2xl border border-[#8B1538]/15">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-[#F8F0F2] text-[#8B1538]">
                    <tr>
                      {(whatYoullLearnSection.tableHeaders || []).map((header, index, arr) => (
                        <th
                          key={header}
                          className={`${index < arr.length - 1 ? "border-r border-[#8B1538]/15 " : ""}px-5 py-4 font-bold`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white text-[#102A43]">
                    {(whatYoullLearnSection.tableRows || []).map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-[#8B1538]/10">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`${cellIndex < row.length - 1 ? "border-r border-[#8B1538]/10 " : ""}px-5 py-4`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {toolsSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="tools">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {toolsSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {toolsSection.title} <span className="text-[#8B1538]">{toolsSection.titleAccent}</span>
              </h4>

              <p className="mt-7 mb-8 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                {toolsSection.description}
              </p>

              <div className="mt-10 overflow-hidden">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 items-center justify-items-center opacity-80">
                  {(toolsSection.tools || []).map((tool) => (
                    <img
                      key={tool.name}
                      src={tool.src}
                      alt={tool.name}
                      className="h-8 md:h-12 object-contain transition-transform duration-300 hover:scale-110"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {careerOpportunitiesSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="career">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {careerOpportunitiesSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {careerOpportunitiesSection.title}{" "}
                <span className="text-[#8B1538]">{careerOpportunitiesSection.titleAccent}</span>
              </h4>

              <p className="mt-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                {careerOpportunitiesSection.description}
              </p>

              <div className="relative mt-8">
                <div className="relative grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
                  {(careerOpportunitiesSection.cards || []).map((card) => {
                    const iconCfg = CAREER_ROLE_ICONS[card.icon] || CAREER_ROLE_ICONS.chart;
                    const Icon = iconCfg.Icon;
                    return (
                      <article
                        key={card.title}
                        className="relative z-10 flex h-full flex-col gap-4 rounded-2xl border border-[#8B1538]/15 bg-white p-5 shadow-[0_8px_24px_rgba(16,42,67,0.10)]"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${iconCfg.iconClass}`}>
                            <Icon className="h-9 w-9" stroke={1.7} aria-hidden="true" />
                          </div>

                          <h4 className="text-xl font-bold text-[#102A43]">
                            {card.title}
                          </h4>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8B1538]">
                            {card.label}
                          </p>
                          <p className="mt-2 text-[15px] leading-7 text-[#102A43]">
                            {card.description}
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#F8F0F2] px-4 py-3 mt-auto">
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B1538]">
                            {card.insetLabel}
                          </p>
                          <p className="mt-1 text-sm font-semibold leading-6 text-[#102A43]">
                            {card.insetValue}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {eligibilitySection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="eligibility">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {eligibilitySection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {eligibilitySection.title}{" "}
                <span className="text-[#8B1538]">{eligibilitySection.titleAccent}</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                <p>{eligibilitySection.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mt-8">
                {(eligibilitySection.cards || []).map((card) => {
                  const Icon =
                    card.icon === "school" ? IconSchool :
                    card.icon === "desktop" ? IconDeviceDesktop :
                    card.icon === "laptop" ? IconDeviceLaptop :
                    card.icon === "clock" ? IconClock :
                    IconSchool;
                  return (
                    <div key={card.title} className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                      <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                        <Icon size={16} stroke={2.5} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-slate-900 font-medium">{card.title}</p>
                        <p className="text-sm text-gray-500 mt-1">{card.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {eligibilitySection.note && (
                <p className="mt-6 text-sm text-gray-500 sm:text-[15px]">{eligibilitySection.note}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {whyViskoolSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="why-viskool">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {whyViskoolSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {whyViskoolSection.title}{" "}
                <span className="text-[#8B1538]">{whyViskoolSection.titleAccent}</span>
              </h4>

              <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                <p>{whyViskoolSection.description}</p>
              </div>

              <div className="mt-7 w-full overflow-x-auto rounded-2xl border border-[#8B1538]/15">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-[#F8F0F2] text-[#8B1538]">
                    <tr>
                      {(whyViskoolSection.tableHeaders || []).map((header, index, arr) => (
                        <th
                          key={header}
                          className={`${index < arr.length - 1 ? "border-r border-[#8B1538]/15 " : ""}px-5 py-4 font-bold`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white text-[#102A43]">
                    {(whyViskoolSection.tableRows || []).map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={`border-t border-[#8B1538]/10 ${rowIndex % 2 === 1 ? "bg-[#FCF8F9]/60" : ""}`}
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`${cellIndex < row.length - 1 ? "border-r border-[#8B1538]/10 " : ""}px-5 py-4`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {howItWorksSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="how-it-works">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {howItWorksSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {howItWorksSection.title}{" "}
                <span className="text-[#8B1538]">{howItWorksSection.titleAccent}</span>
              </h4>

              {howItWorksSection.description && (
                <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                  <p>{howItWorksSection.description}</p>
                </div>
              )}

              <HowItWorksJourney steps={howItWorksSection.steps || []} />
            </div>
          </div>
        </section>
      )}

      {readyToStartSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="cta">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                    {readyToStartSection.eyebrow}
                  </p>

                  <h4 className="text-2xl md:text-3xl font-bold leading-[1.2] tracking-tight text-[#102A43]">
                    {readyToStartSection.title}{" "}
                    <span className="text-[#8B1538]">{readyToStartSection.titleAccent}</span>
                  </h4>

                  <p className="mt-7 mb-6 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
                    {readyToStartSection.description}
                  </p>

                  <button type="button" className="bg-transparent border-2 border-[#102A43] text-[#102A43] rounded-md px-6 py-3 font-semibold hover:bg-[#102A43] hover:text-white transition-colors">
                    {readyToStartSection.buttonText}
                  </button>
                </div>

                <div>
                  <DigitalMarketingLeadForm courseName={readyToStartSection.courseName} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {faqSection && (
        <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="faq">
          <div className="mx-auto max-w-7xl">
            <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
                {faqSection.eyebrow}
              </p>

              <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
                {faqSection.title}{" "}
                <span className="text-[#8B1538]">{faqSection.titleAccent}</span>
              </h4>

              <div className="flex flex-col gap-2 mt-6">
                {(faqSection.items || []).map((item) => (
                  <details key={item.question} className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                    <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                      <span className="text-[#102A43] font-bold">{item.question}</span>
                      <span className="transition group-open:rotate-180">
                        <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                      </span>
                    </summary>
                    <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {!careerOpportunitiesSection && (
        <Section id={sectionMeta("career", "Outcomes").id} eyebrow={sectionMeta("career", "Outcomes").eyebrow} title="Career opportunities" className="bg-[#FCF8F9]">
          <InfoTable rows={tableRows} />
        </Section>
      )}

      {!faqSection && (
        <Section id={sectionMeta("faq", "Help").id} eyebrow={sectionMeta("faq", "Help").eyebrow} title="FAQ" className="bg-[#FCF8F9]">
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
      )}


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
