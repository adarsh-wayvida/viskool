"use client";

import React, { useState } from "react";
import MagicCursorContainer from "../../../components/MagicCursorContainer.jsx";
import SyllabusTabs from "../../../components/SyllabusTabs";
import StickyCourseNav from "../../../components/StickyCourseNav.jsx";
import { StudyMaterialModal } from "../../../components/StudyMaterialModal.jsx";
import { FOOTER_DATA } from "../../../data/mockData";
import { 
  IconArrowLeft, 
  IconVideo, 
  IconDeviceDesktop, 
  IconSparkles,
  IconSchool,
  IconBooks,
  IconCertificate,
  IconArrowRight,
  IconCurrencyRupee,
  IconUserDollar,
  IconCalendarEvent,
  IconTargetArrow,
  IconListCheck,
  IconClipboardList,
  IconAward,
  IconClock,
  IconCheck,
  IconX,
  IconLanguage,
  IconClipboardCheck
} from "@tabler/icons-react";
import { Video, Monitor, BookOpen, FileCheck, History, Users, Pencil, ChartColumn, Sparkles, Download, FileText, ExternalLink } from "lucide-react";

const COURSE_DESCRIPTION =
  "Prepare confidently for 10th Level, Plus Two Level and Degree Level Kerala PSC examinations with expert faculty, live batch classes, structured study materials, regular mock tests and AI-powered doubt clearing.";

const PSC_NAV_SECTIONS = [
  { id: "course-overview", label: "COURSE OVERVIEW" },
  { id: "syllabus", label: "Syllabus" },
  { id: "faculty", label: "Our Faculty" },
  { id: "about-exam", label: "1. INTRODUCTION" },
  { id: "categories", label: "2. CATEGORIES" },
  { id: "fees", label: "3. COURSE FEE" },
  { id: "comparison", label: "4. Why Choose Online Learning?" },
  { id: "preparation-tips", label: "5. Preparation Guide" },
  { id: "exam-pattern", label: "6. Exam Pattern" },
  { id: "learn-on-the-go", label: "7. DOWNLOAD APP" },
  { id: "free-question-bank", label: "FREE QUESTION BANK" },
  { id: "official-resources", label: "OFFICIAL RESOURCES" },
  { id: "faq", label: "8. FAQ" },
];

const formatPscNavLabel = (label) => label.replace(/^\d+\.\s*/, "").toUpperCase();

const PSC_STUDY_MATERIAL = {
  materialTitle: "Kerala PSC Study Material",
  materialType: "Free resource",
  downloadUrl: "",
  downloadFileName: "Kerala-PSC-Study-Material.txt",
  lottieSrc: "/lottie/boy-studying-science.lottie",
};

const PSC_QUESTION_BANK_URL = "";

const PSC_QUESTION_BANK_MATERIAL = {
  ...PSC_STUDY_MATERIAL,
  modalTitle: "Download 1000 Kerala PSC Questions and Answers for FREE",
  materialTitle: "1000 Kerala PSC Questions and Answers",
  materialType: "Free Kerala PSC Question Bank",
  downloadUrl: PSC_QUESTION_BANK_URL,
  downloadFileName: "1000-Kerala-PSC-Questions-and-Answers.txt",
};

const PSC_OFFICIAL_RESOURCES = [
  { title: "Kerala PSC – Examination Instructions (OMR Marking Rules)", href: "" },
  { title: "Kerala PSC – August 2026 Examination Programme (Example of 75-Minute Examination)", href: "" },
  { title: "Kerala PSC – 10th Level Preliminary Syllabus", href: "" },
  { title: "Kerala PSC – Plus Two Level Preliminary Syllabus (2022 Reference)", href: "" },
  { title: "Kerala PSC – Degree Level Common Preliminary Syllabus (2026)", href: "" },
];

const PSC_SYLLABUS = [
  { 
    id: 1, 
    title: "Indian & Kerala History", 
    content: [
      "Kerala Renaissance - Key social reformers, historical movements, and their impact on Kerala society.", 
      "Indian History - Major dynasties, ancient to modern history, and significant historical milestones.", 
      "Freedom Movement - India's struggle for independence, key leaders, and important national events."
    ] 
  },
  { 
    id: 2, 
    title: "Indian & Kerala Geography", 
    content: [
      "Kerala Geography - Physical features, rivers, climate, and geographic significance of Kerala.", 
      "Indian Geography - States, mountain ranges, river systems, and demographic distribution.", 
      "Physical Geography - Earth's structure, atmosphere, climate zones, and natural phenomena."
    ] 
  },
  { 
    id: 3, 
    title: "Indian Constitution & Civics", 
    content: [
      "Fundamental Rights - Core rights, duties, and directive principles outlined in the constitution.", 
      "Governance - Structure of the Indian government, parliament, judiciary, and executive bodies.", 
      "Constitutional Institutions - Election Commission, UPSC, and other key statutory organizations."
    ] 
  },
  { 
    id: 4, 
    title: "Fundamentals of Indian Economics", 
    content: [
      "Indian Economy - Five-year plans, banking system, agriculture, and industrial development.", 
      "Basic Economic Concepts - GDP, inflation, fiscal policy, taxation, and economic reforms."
    ] 
  },
  { 
    id: 5, 
    title: "General Science & Everyday Applications", 
    content: [
      "Physics - Basic principles, mechanics, light, sound, and everyday physical phenomena.", 
      "Chemistry - Elements, compounds, chemical reactions, and their practical applications.", 
      "Biology - Human anatomy, diseases, nutrition, plant biology, and environmental science.", 
      "Scientific Developments - India's space missions, defense tech, and recent scientific breakthroughs."
    ] 
  },
  { 
    id: 6, 
    title: "National & International Current Affairs", 
    content: [
      "Kerala Events - Recent government schemes, state awards, and socio-political developments.", 
      "National Events - Important national policies, summits, and key events across India.", 
      "International Events - Global summits, international organizations, and major world news."
    ] 
  },
  { 
    id: 7, 
    title: "Mathematics & Quantitative Aptitude", 
    content: [
      "Percentage & Ratio - Foundational calculations, proportions, and their real-world applications.", 
      "Time and Work - Formulating and solving problems related to work rates and time duration.", 
      "Profit and Loss - Calculating cost price, selling price, discounts, and profit margins."
    ] 
  },
  { 
    id: 8, 
    title: "Mental Ability & Logical Reasoning", 
    content: [
      "Logical Reasoning - Blood relations, direction sense, coding-decoding, and puzzle solving.", 
      "Number Series - Recognizing mathematical patterns, missing numbers, and sequences.", 
      "Analytical Ability - Statement-conclusion, clock/calendar problems, and visual reasoning."
    ] 
  },
  { 
    id: 9, 
    title: "General English & Grammar Skills", 
    content: [
      "Grammar - Parts of speech, tenses, active/passive voice, and direct/indirect speech.", 
      "Vocabulary - Synonyms, antonyms, idioms, phrases, and one-word substitutions.", 
      "Comprehension - Reading passages and answering context-based analytical questions."
    ] 
  },
  { 
    id: 10, 
    title: "Regional Language & Literature Basics", 
    content: [
      "Language Basics - Malayalam, Tamil or Kannada grammar, vocabulary, and translation (as applicable).",
      "Literature - Basic knowledge of famous literary works, authors, and language history."
    ] 
  },
  { 
    id: 11, 
    title: "Computer Awareness & Information Tech", 
    content: [
      "Basic Computer Knowledge - Hardware, software, operating systems, and MS Office applications.", 
      "Information Technology - Internet basics, cybersecurity, networks, and recent tech trends."
    ] 
  },
  { 
    id: 12, 
    title: "Arts, Culture & Sports Knowledge", 
    content: [
      "Important Events - Major sports tournaments, historical cultural gatherings, and festivals.", 
      "Personalities - Famous artists, sports figures, authors, and their notable achievements.", 
      "Cultural Knowledge - Classical dances, music, literature, and national/state awards."
    ] 
  }
];

const PSC_CATEGORIES = [
  {
    title: "Kerala PSC 10th Level Exam Coaching",
    icon: IconSchool,
    headerClass: "bg-[#CDEBFA]",
    iconClass: "text-[#0B3D6B]",
    text: "Build a strong foundation for SSLC-level government recruitment examinations.",
    areas: "Last Grade Servants (LGS), Office Attendant, Assistant Salesman, Laboratory Assistant, Store Keeper.",
    cta: "Explore 10th Level Courses"
  },
  {
    title: "Kerala PSC Plus Two Level Prelims Coaching",
    icon: IconBooks,
    headerClass: "bg-[#F8CDD2]",
    iconClass: "text-[#8B2A38]",
    text: "Strengthen your preparation for government recruitment examinations at Higher Secondary level.",
    areas: "Civil Police Officer, Woman Police Constable, Civil Excise Officer, Beat Forest Officer, Fire and Rescue Officer, LDC (Lower Division Clerk).",
    cta: "Explore Plus Two Level Courses"
  },
  {
    title: "Kerala PSC Degree Level Prelims Coaching",
    icon: IconCertificate,
    headerClass: "bg-[#FFD59B]",
    iconClass: "text-[#8A4A03]",
    text: "Prepare for graduate-level competitive examinations with focused subject training and regular assessments.",
    areas: "Secretariat Assistant, University Assistant, Sub Inspector, Excise Inspector, Special Branch Assistant, KAS (Kerala Administrative Service), Panchayat Secretary.",
    cta: "Explore Degree Level Courses"
  }
];

export default function KeralaPSCOnlineCoachingPage() {
  const [isDescriptionModalOpen, setIsDescriptionModalOpen] = React.useState(false);
  const [isDescriptionClamped, setIsDescriptionClamped] = React.useState(true);
  const [isStudyModalOpen, setIsStudyModalOpen] = useState(false);
  const [studyModalConfig, setStudyModalConfig] = useState(PSC_STUDY_MATERIAL);

  const openStudyModal = (config = PSC_STUDY_MATERIAL) => {
    setStudyModalConfig(config);
    setIsStudyModalOpen(true);
  };
  const [brochureEmail, setBrochureEmail] = React.useState("");
  const [brochureMobile, setBrochureMobile] = React.useState("");
  const [brochureErrors, setBrochureErrors] = React.useState({});
  const [brochureStatus, setBrochureStatus] = React.useState("idle");
  const [brochureMessage, setBrochureMessage] = React.useState("");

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
      const payload = { email, mobileNumber: `+91${mobile}` };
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

      <div className="flow-root bg-[#FCF8F9] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <StickyCourseNav
            sections={PSC_NAV_SECTIONS}
            downloadMaterial={PSC_STUDY_MATERIAL}
            formatLabel={formatPscNavLabel}
            onDownloadClick={() => openStudyModal(PSC_STUDY_MATERIAL)}
          />
        </div>
      </div>

      {/* Course Overview Section */}
      <section id="course-overview" className="bg-[#FCF8F9] px-4 pb-5 pt-5 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7">
          <div className="mx-auto max-w-7xl">
            <MagicCursorContainer>
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full border-[1.5px] border-dashed border-gray-200 opacity-60 pointer-events-none"></div>
                <div className="absolute top-10 right-20 w-32 h-32 rounded-full bg-gradient-to-bl from-green-100/50 to-blue-50/50 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-48 h-48 rounded-full bg-gradient-to-tr from-purple-100/40 to-pink-50/40 pointer-events-none"></div>

                <div className="relative mb-8 flex items-center justify-between w-full">
                    <h3 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px] whitespace-nowrap pr-4 relative z-10">
                      Course <span className="text-[#8B1538]">Overview</span>
                    </h3>
                </div>
                
                <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5 w-full">
                  {/* 1. Live Interactive Classes */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#EEF6FF] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#1A73E8] text-white shadow-sm">
                      <Video size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Live Interactive Classes</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Learn directly from experienced faculty.</p>
                    </div>
                  </div>
                  {/* 2. Recorded Classes */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#E6FBF7] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#12B8A6] text-white shadow-sm">
                      <Monitor size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Recorded Classes</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Revisit lessons at your convenience.</p>
                    </div>
                  </div>
                  {/* 3. Study Materials */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#FEF2F2] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#F25C54] text-white shadow-sm">
                      <BookOpen size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Study Materials</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Access syllabus-focused learning resources.</p>
                    </div>
                  </div>
                  {/* 4. Regular Mock Tests */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#FFF8E6] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#F59E0B] text-white shadow-sm">
                      <FileCheck size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Regular Mock Tests</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Evaluate your exam readiness.</p>
                    </div>
                  </div>
                  {/* 5. Previous Year Questions */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#F5F0FF] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#A855F7] text-white shadow-sm">
                      <History size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Previous Year Questions</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Practise exam-oriented questions.</p>
                    </div>
                  </div>
                  {/* 6. Batch-Based Coaching */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#EAF8F0] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#22C55E] text-white shadow-sm">
                      <Users size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Batch-Based Coaching</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Learn in structured group classes with expert faculty.</p>
                    </div>
                  </div>
                  {/* 7. Daily Question Practice */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#FFF0F5] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#EC4899] text-white shadow-sm">
                      <Pencil size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Daily Question Practice</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Strengthen your preparation consistently.</p>
                    </div>
                  </div>
                  {/* 8. Performance Analysis */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#EBF5FF] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#0EA5E9] text-white shadow-sm">
                      <ChartColumn size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">Performance Analysis</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Identify and improve weaker areas.</p>
                    </div>
                  </div>
                  {/* 9. AI Doubt Clearing */}
                  <div className="flex flex-col items-center justify-center text-center gap-3 p-4 md:p-5 rounded-[24px] bg-[#FFF4E6] transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
                    <div className="flex-shrink-0 flex items-center justify-center w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-2xl bg-[#F97316] text-white shadow-sm">
                      <Sparkles size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <p className="text-[14px] md:text-[17px] font-bold text-[#0F172A] leading-tight">AI Doubt Clearing</p>
                      <p className="text-[12px] md:text-[14px] text-slate-600 mt-1">Ask questions about watched video lessons and get AI explanations.</p>
                    </div>
                  </div>
                </div>
            </MagicCursorContainer>
          </div>
      </section>

      {/* Syllabus Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="syllabus">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              Syllabus
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Comprehensive Kerala PSC Syllabus:{" "}
              <span className="text-[#8B1538]">Structured for Success</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                Our curriculum spans 12 core subjects, starting from fundamental concepts and building up to advanced problem-solving, ensuring you are fully prepared for 10th, Plus Two, and Degree Level exams.
              </p>
            </div>

            <SyllabusTabs modules={PSC_SYLLABUS} tabPrefix="Subject" />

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

      {/* Faculty Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="faculty">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-5 shadow-sm sm:px-8 sm:py-6 lg:px-10 lg:py-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              Our Faculty
            </p>
            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Kerala PSC Exam Coaching: <span className="text-[#8B1538]">Expert Mentors</span>
            </h4>
            
            <p className="mt-4 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              Our experienced mentors simplify complex concepts, guide your exam preparation and help you improve speed, accuracy and subject knowledge through exam-focused learning strategies.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
              {/* Card 1 */}
              <div className="group flex h-full flex-row items-start rounded-2xl border border-gray-100 bg-white p-4 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.06)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md gap-3 sm:gap-6">
                <div className="relative shrink-0 h-20 w-20 sm:h-28 sm:w-28 overflow-hidden rounded-full border-[3px] border-[#F8CDD2]/50 p-0.5 sm:p-1">
                  <div className="h-full w-full rounded-full bg-[#FCF8F9] overflow-hidden">
                    <img 
                      src="/images/faculty/arun-psc.png" 
                      alt="Arun Kumar" 
                      className="h-full w-full object-cover object-top" 
                    />
                  </div>
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="text-[18px] md:text-xl font-bold text-[#102A43] leading-snug">Arun Kumar</h3>
                  <p className="text-[13px] md:text-sm font-semibold text-[#8B1538] mt-0.5 mb-2">Maths & Mental Ability Expert</p>
                  <div className="flex flex-col gap-2 mt-2">
                    <div className="flex items-start gap-2 text-[13px] md:text-[14px] text-slate-600">
                      <svg className="shrink-0 w-4 h-4 mt-0.5 text-[#8B1538]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                      <span>8+ Years of PSC Experience</span>
                    </div>
                    <div className="flex items-start gap-2 text-[13px] md:text-[14px] text-slate-600">
                      <svg className="shrink-0 w-4 h-4 mt-0.5 text-[#8B1538]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                      <span>Education: MSc Mathematics</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group flex h-full flex-row items-start rounded-2xl border border-gray-100 bg-white p-4 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.06)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md gap-3 sm:gap-6">
                <div className="relative shrink-0 h-20 w-20 sm:h-28 sm:w-28 overflow-hidden rounded-full border-[3px] border-[#F8CDD2]/50 p-0.5 sm:p-1">
                  <div className="h-full w-full rounded-full bg-[#FCF8F9] overflow-hidden">
                    <img 
                      src="/images/faculty/meera-psc.png" 
                      alt="Meera Nambiar" 
                      className="h-full w-full object-cover object-top" 
                    />
                  </div>
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="text-[18px] md:text-xl font-bold text-[#102A43] leading-snug">Meera Nambiar</h3>
                  <p className="text-[13px] md:text-sm font-semibold text-[#8B1538] mt-0.5 mb-2">History & Current Affairs Mentor</p>
                  <div className="flex flex-col gap-2 mt-2">
                    <div className="flex items-start gap-2 text-[13px] md:text-[14px] text-slate-600">
                      <svg className="shrink-0 w-4 h-4 mt-0.5 text-[#8B1538]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                      <span>6 Years of Coaching Experience</span>
                    </div>
                    <div className="flex items-start gap-2 text-[13px] md:text-[14px] text-slate-600">
                      <svg className="shrink-0 w-4 h-4 mt-0.5 text-[#8B1538]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                      <span>Education: MA Public Administration</span>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* About Kerala PSC Exam Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="about-exam">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              1. INTRODUCTION
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Your Gateway to <span className="text-[#8B1538]">Government Job Opportunities in Kerala</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                The Kerala Public Service Commission conducts recruitment examinations for various government positions. Candidates can explore opportunities based on their educational qualifications, including SSLC, Plus Two and Degree.
              </p>

              <p>
                With Viskool's Kerala PSC online coaching, develop subject knowledge, improve problem-solving skills and prepare systematically for your target examination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Categories Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="categories">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              2. CATEGORIES
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px] lg:whitespace-nowrap">
              Choose the Right Coaching Programme{" "}
              <span className="text-[#8B1538]">for Your Qualification</span>
            </h4>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
              {PSC_CATEGORIES.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <article
                    key={category.title}
                    className="flex flex-col h-full rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.06)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${category.headerClass}`}>
                        <CategoryIcon className={`h-6 w-6 ${category.iconClass}`} stroke={2} aria-hidden="true" />
                      </div>
                      <h3 className="text-[17px] md:text-[19px] font-bold text-[#102A43] leading-snug">
                        {category.title}
                      </h3>
                    </div>
                    
                    <div className="flex flex-col flex-grow">
                      <p className="text-[14px] leading-relaxed text-gray-700 mb-4 font-medium">
                        {category.text}
                      </p>
                      <div className="bg-gray-50 rounded-xl p-3 mb-6 flex-grow border border-gray-100">
                        <p className="text-[12px] uppercase tracking-wide font-bold text-gray-500 mb-1.5">Exam Preparation Areas:</p>
                        <p className="text-[13px] leading-relaxed text-gray-600">{category.areas}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100 mt-auto">
                      <button 
                        type="button"
                        className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#8B1538] hover:text-[#6B102B] transition-colors"
                        onClick={(e) => e.preventDefault()}
                      >
                        {category.cta}
                        <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" stroke={2.5} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Fee Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="fees">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              3. COURSE FEE
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Your Government Job Dream Starts{" "}
              <span className="text-[#8B1538]">with a FREE Course!</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                Begin your Kerala PSC preparation at zero course cost with Viskool's Free Kerala PSC Course. Access exam-focused learning resources, practise important questions and strengthen your foundation before choosing an advanced coaching programme.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              
              {/* Card 1: Course fee */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FF]`}>
                    <IconCurrencyRupee className={`h-6 w-6 text-[#1A73E8]`} stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Course fee
                  </h3>
                </div>
                <p className="text-sm md:text-[16px] font-bold leading-relaxed text-[#102A43] text-left">
                  ₹0
                </p>
              </article>

              {/* Card 2: Payment options */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6FBF7]`}>
                    <IconUserDollar className={`h-6 w-6 text-[#12B8A6]`} stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Payment options
                  </h3>
                </div>
                <p className="text-sm md:text-[14px] font-normal leading-relaxed text-slate-700 text-left">
                  Completely Free
                </p>
              </article>

              {/* Card 3: EMI Options */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2]`}>
                    <IconCalendarEvent className={`h-6 w-6 text-[#F25C54]`} stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    EMI Options
                  </h3>
                </div>
                <p className="text-sm md:text-[14px] font-normal leading-relaxed text-slate-700 text-left">
                  No EMI required
                </p>
              </article>

              {/* Card 4: What is included */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF8E6]`}>
                    <IconSparkles className={`h-6 w-6 text-[#F59E0B]`} stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    What is included
                  </h3>
                </div>
                <p className="text-sm md:text-[14px] font-normal leading-relaxed text-slate-700 text-left">
                  Live classes, Mock tests, Study materials, and AI doubt clearing.
                </p>
              </article>

              {/* Card 5: Free demo class */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F0FF]`}>
                    <IconVideo className={`h-6 w-6 text-[#A855F7]`} stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Free demo class
                  </h3>
                </div>
                <p className="text-sm md:text-[14px] font-normal leading-relaxed text-slate-700 text-left">
                  Yes, Free demo class is available
                </p>
              </article>

              {/* Card 6: Target Exams */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF8F0]`}>
                    <IconTargetArrow className={`h-6 w-6 text-[#22C55E]`} stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Target Exams
                  </h3>
                </div>
                <p className="text-sm md:text-[14px] font-normal leading-relaxed text-slate-700 text-left">
                  LDC 2027, Civil Police Officer, Civil Excise Officer and Degree Level Exams.
                </p>
              </article>

            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="comparison">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              4. Why Choose Online Learning?
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Online PSC Coaching vs. Offline Classes:{" "}
              <span className="text-[#8B1538]">Why Choose Online?</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                Your Preparation Should Not Depend on Your Location. Explore the key benefits of joining an online coaching programme over traditional classroom learning.
              </p>
            </div>

            <div className="mt-8 w-full overflow-x-auto rounded-2xl border border-[#8B1538]/15">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
                <thead className="bg-[#F8F0F2] text-[#8B1538]">
                  <tr>
                    <th className="border-r border-[#8B1538]/15 px-5 py-4 font-bold w-[25%]">Features</th>
                    <th className="border-r border-[#8B1538]/15 px-5 py-4 font-bold w-[37.5%]">Online PSC Coaching</th>
                    <th className="px-5 py-4 font-bold w-[37.5%]">Offline PSC Coaching</th>
                  </tr>
                </thead>
                <tbody className="bg-white text-[#102A43]">
                  <tr className="border-t border-[#8B1538]/10">
                    <td className="border-r border-[#8B1538]/10 px-5 py-4 font-medium">Learning Location</td>
                    <td className="border-r border-[#8B1538]/10 px-5 py-4">From anywhere</td>
                    <td className="px-5 py-4">Physical classroom</td>
                  </tr>
                  <tr className="border-t border-[#8B1538]/10 bg-[#FCF8F9]/60">
                    <td className="border-r border-[#8B1538]/10 px-5 py-4 font-medium">Class Access</td>
                    <td className="border-r border-[#8B1538]/10 px-5 py-4">Live and recorded</td>
                    <td className="px-5 py-4">Scheduled classroom sessions</td>
                  </tr>
                  <tr className="border-t border-[#8B1538]/10">
                    <td className="border-r border-[#8B1538]/10 px-5 py-4 font-medium">Travel Time</td>
                    <td className="border-r border-[#8B1538]/10 px-5 py-4">No daily commute</td>
                    <td className="px-5 py-4">Daily travel required</td>
                  </tr>
                  <tr className="border-t border-[#8B1538]/10 bg-[#FCF8F9]/60">
                    <td className="border-r border-[#8B1538]/10 px-5 py-4 font-medium">Revision</td>
                    <td className="border-r border-[#8B1538]/10 px-5 py-4">Recorded lessons available</td>
                    <td className="px-5 py-4">Depends on class resources</td>
                  </tr>
                  <tr className="border-t border-[#8B1538]/10">
                    <td className="border-r border-[#8B1538]/10 px-5 py-4 font-medium">Study Materials</td>
                    <td className="border-r border-[#8B1538]/10 px-5 py-4">Digital resources</td>
                    <td className="px-5 py-4">Printed or digital materials</td>
                  </tr>
                  <tr className="border-t border-[#8B1538]/10 bg-[#FCF8F9]/60">
                    <td className="border-r border-[#8B1538]/10 px-5 py-4 font-medium">Flexibility</td>
                    <td className="border-r border-[#8B1538]/10 px-5 py-4">Convenient for working aspirants</td>
                    <td className="px-5 py-4">Location and schedule dependent</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      {/* Preparation Tips Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="preparation-tips">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              5. Preparation Guide
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Tips to Prepare for <span className="text-[#8B1538]">Kerala PSC Exams Online</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                Achieving success in government exams requires more than just hard work—it demands a strategic approach. Follow these essential tips to structure your preparation and maximize your chances of clearing the PSC exams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mt-8">
              
              {/* Tip 1 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Understand the Syllabus</p>
                  <p className="text-sm text-gray-500 mt-1">Stay updated with the latest exam patterns and specific topics.</p>
                </div>
              </div>

              {/* Tip 2 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Daily Study Plan</p>
                  <p className="text-sm text-gray-500 mt-1">Create and stick to a realistic timetable for consistent learning.</p>
                </div>
              </div>

              {/* Tip 3 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Attend & Revise</p>
                  <p className="text-sm text-gray-500 mt-1">Participate in live classes and use recordings for thorough revision.</p>
                </div>
              </div>

              {/* Tip 4 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Practise PYQs</p>
                  <p className="text-sm text-gray-500 mt-1">Solve previous year papers to understand trends and difficulty.</p>
                </div>
              </div>

              {/* Tip 5 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Take Mock Tests</p>
                  <p className="text-sm text-gray-500 mt-1">Attempt timed tests regularly to build time management skills.</p>
                </div>
              </div>

              {/* Tip 6 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Track Current Affairs</p>
                  <p className="text-sm text-gray-500 mt-1">Read daily news and stay informed on state and national events.</p>
                </div>
              </div>

              {/* Tip 7 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Analyse Mistakes</p>
                  <p className="text-sm text-gray-500 mt-1">Identify your weak areas and focus on targeted improvement.</p>
                </div>
              </div>

              {/* Tip 8 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Consistent Revision</p>
                  <p className="text-sm text-gray-500 mt-1">Regularly review learned topics to ensure long-term retention.</p>
                </div>
              </div>

              {/* Tip 9 */}
              <div className="flex items-start gap-3 md:gap-4 py-3 px-4 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mt-1 bg-rose-900 text-white rounded-full p-1 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-medium">Clear Doubts Instantly</p>
                  <p className="text-sm text-gray-500 mt-1">Resolve questions quickly using mentor support and AI tools.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Exam Pattern Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="exam-pattern">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              6. Exam Pattern
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Kerala PSC Exam Pattern:{" "}
              <span className="text-[#8B1538]">Know the Pattern Before You Begin</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                Familiarize yourself with the common examination structure to strategize your study plan effectively and manage your time during the test.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              
              {/* Card 1 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FF]">
                    <IconDeviceDesktop className="h-6 w-6 text-[#1A73E8]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Examination Mode
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  OMR or Online, as notified
                </p>
              </article>

              {/* Card 2 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6FBF7]">
                    <IconListCheck className="h-6 w-6 text-[#12B8A6]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Question Type
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  Objective Multiple Choice
                </p>
              </article>

              {/* Card 3 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF8E6]">
                    <IconClipboardList className="h-6 w-6 text-[#F59E0B]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Total Questions
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  Generally 100
                </p>
              </article>

              {/* Card 4 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F0FF]">
                    <IconAward className="h-6 w-6 text-[#A855F7]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Maximum Marks
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  Generally 100
                </p>
              </article>

              {/* Card 5 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2]">
                    <IconClock className="h-6 w-6 text-[#F25C54]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Duration
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  Often 75 minutes
                </p>
              </article>

              {/* Card 6 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF8F0]">
                    <IconCheck className="h-6 w-6 text-[#22C55E]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Correct Answer
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  +1 Mark
                </p>
              </article>

              {/* Card 7 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFE4E6]">
                    <IconX className="h-6 w-6 text-[#E11D48]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Incorrect Answer
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  -1/3 Mark under standard OMR rules
                </p>
              </article>

              {/* Card 8 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F3E8FF]">
                    <IconLanguage className="h-6 w-6 text-[#9333EA]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Examination Language
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  As specified in the notification
                </p>
              </article>

              {/* Card 9 */}
              <article className="flex h-full flex-col justify-start rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-[0_8px_24px_rgba(16,42,67,0.10)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE]">
                    <IconClipboardCheck className="h-6 w-6 text-[#0284C7]" stroke={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-[17px] font-bold leading-snug text-[#102A43] text-left">
                    Selection Process
                  </h3>
                </div>
                <p className="text-sm md:text-[15px] font-medium leading-relaxed text-slate-700 text-left">
                  Written Test followed by Interview/Physical Test
                </p>
              </article>

            </div>

            <div className="mt-8 bg-[#FCF8F9] border border-[#8B1538]/20 rounded-xl p-4 flex items-start gap-3">
              <div className="mt-0.5 text-[#8B1538]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              </div>
              <p className="text-[13px] sm:text-[14px] leading-relaxed italic text-gray-700">
                <span className="font-semibold text-[#8B1538]">Note:</span> The exact duration, syllabus, scoring and selection process may vary by examination. Always refer to the latest official Kerala PSC notification.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Learn On The Go Section */}
      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="learn-on-the-go">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              7. DOWNLOAD APP
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Your Kerala PSC Preparation, <span className="text-[#8B1538]">Always Within Reach</span>
            </h4>

            <div className="mt-7 space-y-5 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              <p>
                Access live classes, recorded lessons, learning materials, question practice and assessments anytime from your mobile device with the Wayvida app.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:max-w-3xl">
              <a
                href={FOOTER_DATA.appLinks.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[#8B1538]/10 bg-[#FCF8F9] px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-20 shrink-0 items-center justify-center">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    className="h-10 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-[15px] font-semibold text-[#102A43] leading-snug">Download on Google Play</p>
                </div>
              </a>

              <a
                href={FOOTER_DATA.appLinks.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[#8B1538]/10 bg-[#FCF8F9] px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-20 shrink-0 items-center justify-center">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                    alt="Download on the App Store"
                    className="h-10 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-[15px] font-semibold text-[#102A43] leading-snug">Download on the App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="free-question-bank">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              12. FREE QUESTION BANK
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Download 1000 Kerala <span className="text-[#8B1538]">PSC Questions and Answers for FREE</span>
            </h4>

            <p className="mt-7 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              Strengthen your preparation with exam-focused questions, test your knowledge and improve your revision.
            </p>

            <ul className="mt-6 space-y-3 text-[15px] leading-7 text-gray-700 sm:text-base sm:leading-8">
              {[
                "Subject-wise question practice",
                "Important Kerala PSC topics",
                "Quick revision resource",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#8B1538]" aria-hidden="true"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => openStudyModal(PSC_QUESTION_BANK_MATERIAL)}
                className="inline-flex items-center gap-2 rounded-full bg-[#8B1538] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#6B102B]"
              >
                <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Get 1000 PSC Questions
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="official-resources">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              13. OFFICIAL RESOURCES
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Kerala PSC Exam <span className="text-[#8B1538]">References &amp; Syllabus</span>
            </h4>

            <div className="mt-7 space-y-3">
              {PSC_OFFICIAL_RESOURCES.map((resource) => {
                const rowClassName = "group flex w-full items-center gap-4 rounded-2xl border border-[#8B1538]/10 bg-[#FCF8F9] px-4 py-4 text-left transition-all duration-200 hover:border-[#8B1538]/30 hover:bg-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1538] focus-visible:ring-offset-2";
                const content = (
                  <>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B1538]/8 text-[#8B1538]">
                      <FileText className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    </div>
                    <span className="min-w-0 flex-1 text-[14px] font-semibold leading-6 text-[#102A43] sm:text-[15px]">
                      {resource.title}
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-[#8B1538]" strokeWidth={2} aria-hidden="true" />
                  </>
                );

                return resource.href ? (
                  <a
                    key={resource.title}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowClassName}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    key={resource.title}
                    type="button"
                    className={rowClassName}
                    aria-disabled="true"
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FCF8F9] px-4 pb-5 pt-0 font-sans sm:px-6 sm:pb-6 lg:px-8 lg:pb-7" id="faq">
        <div className="mx-auto max-w-7xl">
          <div className="w-full max-w-none rounded-3xl border border-[#8B1538]/10 bg-white px-6 py-3 shadow-sm sm:px-8 sm:py-4 lg:px-10 lg:py-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538] sm:text-sm">
              8. FAQ
            </p>

            <h4 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102A43] sm:text-[30px] lg:text-[36px]">
              Kerala PSC Coaching FAQs:{" "}
              <span className="text-[#8B1538]">Clear Answers for Aspirants</span>
            </h4>

            <div className="flex flex-col gap-2 mt-6">
              <details className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                  <span className="text-[#102A43] font-bold">Which is the best online PSC coaching programme for me?</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </summary>
                <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                  Choose a programme based on your educational qualification, target examination, available study time and preparation requirements.
                </div>
              </details>

              <details className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                  <span className="text-[#102A43] font-bold">Does Viskool provide coaching for all Kerala PSC examination levels?</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </summary>
                <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                  Viskool offers preparation programmes for 10th Level, Plus Two Level and Degree Level examinations.
                </div>
              </details>

              <details className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                  <span className="text-[#102A43] font-bold">Can I prepare for Kerala PSC while working?</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </summary>
                <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                  Yes. Live online classes and recorded lessons help working professionals balance preparation with their responsibilities.
                </div>
              </details>

              <details className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                  <span className="text-[#102A43] font-bold">Does Viskool provide Kerala PSC mock tests?</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </summary>
                <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                  Yes. Regular mock tests and question practice help aspirants evaluate their preparation and improve accuracy.
                </div>
              </details>

              <details className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                  <span className="text-[#102A43] font-bold">Can I access free Kerala PSC study materials?</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </summary>
                <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                  Yes. Aspirants can access the free 1000 Kerala PSC Questions and Answers resource through the Wayvida app once the resource is published.
                </div>
              </details>

              <details className="group border border-gray-200 rounded-lg bg-white overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-4 font-semibold text-slate-900 hover:bg-gray-50 list-none">
                  <span className="text-[#102A43] font-bold">How can I join Viskool’s online PSC coaching?</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </summary>
                <div className="p-4 text-gray-600 bg-gray-50 border-t border-gray-200">
                  Explore the available courses on the Viskool website or contact our academic team to choose the right programme.
                </div>
              </details>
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
      <StudyMaterialModal
        {...studyModalConfig}
        isOpen={isStudyModalOpen}
        onClose={() => setIsStudyModalOpen(false)}
      />
    </>
  );
}
