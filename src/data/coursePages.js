// Shared, data-driven course page content.
// Course pages pass their own data into CoursePageTemplate so no course-specific
// copy, images, pricing or metadata needs to be hardcoded in the template.

export const NEUTRAL_COURSE_SECTIONS = [
  { id: "course-overview", label: "COURSE OVERVIEW" },
  { id: "syllabus", label: "SYLLABUS" },
  { id: "faculty", label: "FACULTY" },
  { id: "overview", label: "OVERVIEW" },
  { id: "objectives", label: "OBJECTIVES" },
  { id: "curriculum", label: "CURRICULUM" },
  { id: "who-is-it-for", label: "WHO IS IT FOR?" },
  { id: "requirements", label: "MINIMUM REQUIREMENTS" },
  { id: "what-you-get", label: "WHAT YOU GET" },
  { id: "fees", label: "FEE" },
  { id: "career", label: "CAREER OPPORTUNITIES" },
  { id: "certifications", label: "CERTIFICATIONS" },
  { id: "reviews", label: "REVIEWS" },
  { id: "tools", label: "TOOLS" },
  { id: "why-viskool", label: "WHY VISKOOL" },
  { id: "timings", label: "MODE & TIMINGS" },
  { id: "cta", label: "READY TO START?" },
  { id: "faq", label: "FAQ" },
  { id: "conclusion", label: "CONCLUSION" },
];

export const createBlankCourseData = (title, slug) => ({
  title,
  slug,
  description: "",
  price: "",
  oldPrice: "",
  heroImage: "",
  heroPills: [],
  sections: NEUTRAL_COURSE_SECTIONS,
  syllabusModules: [],
  reviewImages: [],
  formCourseName: "",
  overviewCards: Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    label: "",
    value: "",
  })),
  facultyCards: Array.from({ length: 2 }, (_, index) => ({
    id: index + 1,
    name: "",
    role: "",
    image: "",
  })),
  tableRows: Array.from({ length: 4 }, (_, index) => ({
    id: index + 1,
    title: "",
    detail: "",
  })),
  listItems: Array.from({ length: 4 }, (_, index) => ({
    id: index + 1,
    text: "",
  })),
  toolItems: Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    name: "",
    image: "",
  })),
  certificates: Array.from({ length: 2 }, (_, index) => ({
    id: index + 1,
    image: "",
    label: "",
  })),
  faqItems: [],
});

export const AI_INTEGRATED_DATA_ANALYTICS_COURSE = {
  ...createBlankCourseData(
    "AI-Integrated Data Analytics Course in India – Live Online Training",
    "ai-integrated-data-analytics",
  ),
  description:
    "Build job-ready analytical skills with VISKOOL’s online Data Analytics course in India. Master Advanced Excel, SQL, Power BI, Python and AI-powered analytics through expert-led live sessions, practical projects and hands-on data analyst training. Learn from anywhere in India, including Kerala, and build the confidence to turn data into meaningful business decisions.",
  heroImage: "/images/data-analytics-hero.avif",
  price: "₹20,000",
  heroOldPrice: "₹25,000",
  heroPills: ["Premium", "Live", "Rating"],
  sections: [
    { id: "course-overview", label: "COURSE OVERVIEW" },
    { id: "syllabus", label: "SYLLABUS", eyebrow: "SYLLABUS" },
    { id: "why-data-analytics", label: "INTRODUCTION", eyebrow: "WHY DATA ANALYTICS?" },
    { id: "who-is-this-course-for", label: "WHO IS IT FOR?" },
    { id: "course-fee", label: "COURSE FEE" },
    { id: "projects", label: "PROJECTS", eyebrow: "PROJECTS" },
    { id: "what-youll-learn", label: "WHAT WILL YOU LEARN?" },
    { id: "tools", label: "TOOLS" },
    { id: "career", label: "CAREER", eyebrow: "CAREER" },
    { id: "eligibility", label: "ELIGIBILITY" },
    { id: "why-viskool", label: "WHY VISKOOL?" },
    { id: "how-it-works", label: "HOW IT WORKS" },
    { id: "cta", label: "READY TO START?" },
    { id: "faq", label: "FAQ", eyebrow: "FAQ" },
  ],
  syllabusTitle: "Data Analytics Course Syllabus:",
  syllabusTitleAccent: "From Fundamentals to Advanced Analytics",
  syllabusDescription: "Our 12-week curriculum combines 60 live sessions, essential analytics tools, business case studies, practical projects and interview preparation.",
  whyDataAnalytics: {
    eyebrow: "1. INTRODUCTION",
    title: "Learn Data Analytics. Solve Real Problems. Build Your Career.",
    paragraphs: [
      "Businesses generate thousands of data points every day. But data alone cannot drive growth. Businesses need professionals who can interpret numbers, identify patterns and transform information into actionable insights.",
      "VISKOOL’s 3-month Data Analytics program is designed to help students, graduates and working professionals develop practical analytical skills from the fundamentals to advanced business intelligence.",
      "Through structured live online training, learn to clean data, write SQL queries, develop interactive dashboards, analyse datasets using Python and leverage AI to improve analytical productivity."
    ],
    tableHeaders: ["Understand Data", "Discover Insights", "Drive Decisions"],
    tableRows: [
      [
        "Collect, clean and organise complex datasets.",
        "Identify patterns, trends and business opportunities.",
        "Communicate insights through reports and dashboards."
      ]
    ]
  },
  whoIsThisCourseFor: {
    eyebrow: "2. WHO IS IT FOR?",
    title: "Your Background Doesn’t Define Your Future in Data Analytics",
    description: "Whether you are starting from scratch or planning a career transition, our Data Analytics course helps you build skills progressively.",
    tableHeaders: ["Audience", "Benefit"],
    tableRows: [
      ["Students after 12th", "Start developing analytical and technical skills early."],
      ["Fresh graduates", "Bridge academic learning and practical skills."],
      ["Working professionals", "Improve reporting, automation and analysis."],
      ["Career switchers", "Explore opportunities in data-driven roles."],
      ["Business owners", "Make smarter decisions using business data."],
      ["Non-IT beginners", "Learn from the basics without previous programming experience."]
    ]
  },
  courseFeeSection: {
    eyebrow: "3. COURSE FEE",
    title: "Data Analytics Course",
    titleAccent: "Fees, Duration & Inclusions",
    description: "Invest in practical skills that help you prepare for a career in data analytics.",
    cards: [
      { icon: "rupee", title: "Course Fee", value: "₹20,000", bold: true },
      { icon: "calendar", title: "Course Duration", value: "3 months · 60 live sessions" },
      { icon: "tools", title: "Tools Covered", value: "Excel, SQL, Python, Power BI and AI" },
      { icon: "folder", title: "Practical Projects", value: "3 live projects + 1 capstone" },
      { icon: "career", title: "Career Preparation", value: "Interview preparation and assessment" },
      { icon: "briefcase", title: "Internship", value: "1-month internship · Details from admissions" }
    ]
  },
  projectsSection: {
    eyebrow: "4. PROJECTS",
    title: "Don’t Just Learn Data Analytics.",
    titleAccent: "Build Something That Proves It.",
    description: "Move beyond theory with business-focused datasets, analytical reports and dashboards. Complete three live projects and one capstone.",
    tableHeaders: ["Project / Module", "Tools & Deliverable"],
    tableRows: [
      ["Sales Analytics Dashboard / Module 3", "Excel + Power Query: clean raw sales data, Pivot analysis, interactive dashboard and five business insights."],
      ["Customer & E-commerce Analytics / Module 5", "MySQL + SQL: customer, product and revenue analysis with recommendations."],
      ["Executive Business Dashboard / Module 8", "Power BI + DAX: Star Schema, measures, three-page interactive report and presentation."],
      ["End-to-End Capstone / Module 12", "Excel + SQL + Python + Power BI: business problem, analysis, dashboard, insights and executive presentation."]
    ]
  },
  whatYoullLearnSection: {
    eyebrow: "5. WHAT WILL YOU LEARN?",
    title: "Develop the Skills",
    titleAccent: "Every Data Analyst Needs.",
    description: "Build practical expertise across the complete analytics workflow—from cleaning raw data and writing SQL queries to creating dashboards, interpreting results and communicating business insights.",
    tableHeaders: ["Skill", "Learning Outcome"],
    tableRows: [
      ["Data cleaning", "Transform incomplete and inconsistent datasets."],
      ["Advanced Excel", "Formulas, Pivot Tables and Power Query."],
      ["SQL analysis", "Retrieve and analyse relational business data."],
      ["Business intelligence", "Interactive Power BI dashboards and DAX measures."],
      ["Python analytics", "Pandas, NumPy and visualization libraries."],
      ["AI-powered analytics", "Support analysis, formulas and coding; validate outputs."],
      ["Statistical analysis", "Patterns, distributions and descriptive statistics."],
      ["Data storytelling", "Communicate insights in simple business language."],
      ["Career readiness", "Project portfolio and analyst interview preparation."]
    ]
  },
  toolsSection: {
    eyebrow: "6. TOOLS",
    title: "Master the",
    titleAccent: "Tools Behind Modern Data Analytics",
    description: "Build hands-on proficiency with the essential tools used to clean, analyse, visualise and communicate data in modern analytics roles.",
    tools: [
      { name: "Excel", src: "/images/tools/data-analytics/excel.png" },
      { name: "Power Query", src: "/images/tools/data-analytics/power-query.webp" },
      { name: "MySQL", src: "/images/tools/data-analytics/mysql.png" },
      { name: "SQL", src: "/images/tools/data-analytics/sql.png" },
      { name: "Power BI", src: "/images/tools/data-analytics/power-bi.png" },
      { name: "DAX", src: "/images/tools/data-analytics/dax.png" },
      { name: "Python", src: "/images/tools/data-analytics/python.png" },
      { name: "Pandas", src: "/images/tools/data-analytics/pandas.png" },
      { name: "NumPy", src: "/images/tools/data-analytics/numpy.png" },
      { name: "Google Colab", src: "/images/tools/data-analytics/google-colab.png" },
      { name: "Jupyter", src: "/images/tools/data-analytics/jupyter.png" },
      { name: "Matplotlib", src: "/images/tools/data-analytics/matplotlib.png" },
      { name: "Seaborn", src: "/images/tools/data-analytics/seaborn.png" },
      { name: "Plotly", src: "/images/tools/data-analytics/plotly.png" },
      { name: "Anaconda", src: "/images/tools/data-analytics/anaconda.png" },
      { name: "ChatGPT", src: "/images/tools/data-analytics/chatgpt-logo.png" },
      { name: "Microsoft Copilot", src: "/images/tools/data-analytics/microsoft-copilot-logo.png" },
      { name: "Google AI", src: "/images/tools/data-analytics/google-ai-logo.png" }
    ]
  },
  careerOpportunitiesSection: {
    eyebrow: "7. CAREER OPPORTUNITIES",
    title: "Turn Your Data Analytics",
    titleAccent: "Skills into Career Opportunities",
    description: "From startups and IT companies to healthcare, finance, retail and e-commerce, organisations rely on data professionals to understand performance and make informed business decisions. Our data analyst training helps develop technical, analytical and presentation skills.",
    cards: [
      { icon: "chart", title: "Junior Data Analyst", label: "WHAT YOU’LL DO", description: "Clean data, perform analysis and prepare reports.", insetLabel: "INDICATIVE SALARY", insetValue: "₹3–5 LPA" },
      { icon: "insights", title: "Associate Data Analyst", label: "WHAT YOU’LL DO", description: "Analyse business data and convert it into useful insights.", insetLabel: "INDICATIVE SALARY", insetValue: "₹4–6 LPA" },
      { icon: "briefcase", title: "Junior Business Analyst", label: "WHAT YOU’LL DO", description: "Analyse business performance, workflows and processes.", insetLabel: "INDICATIVE SALARY", insetValue: "₹3.5–5 LPA" },
      { icon: "report", title: "MIS Executive", label: "WHAT YOU’LL DO", description: "Prepare and maintain operational and management reports.", insetLabel: "INDICATIVE SALARY", insetValue: "To be confirmed" },
      { icon: "kpi", title: "Reporting Analyst", label: "WHAT YOU’LL DO", description: "Monitor KPIs and create clear performance reports.", insetLabel: "INDICATIVE SALARY", insetValue: "To be confirmed" },
      { icon: "dashboard", title: "Power BI Developer", label: "WHAT YOU’LL DO", description: "Build interactive dashboards and develop DAX measures.", insetLabel: "INDICATIVE SALARY", insetValue: "To be confirmed" },
      { icon: "model", title: "BI Analyst", label: "WHAT YOU’LL DO", description: "Develop business intelligence solutions and data models.", insetLabel: "INDICATIVE SALARY", insetValue: "₹6–8 LPA with experience" },
      { icon: "database", title: "SQL Analyst", label: "WHAT YOU’LL DO", description: "Query databases and retrieve data for business analysis.", insetLabel: "INDICATIVE SALARY", insetValue: "To be confirmed" }
    ]
  },
  eligibilitySection: {
    eyebrow: "8. ELIGIBILITY",
    title: "What Do You Need to",
    titleAccent: "Start Learning Data Analytics?",
    description: "No previous coding or analytics experience is required. Basic computer and numerical skills are recommended for a smoother learning experience.",
    cards: [
      { icon: "school", title: "Previous Experience", text: "No previous coding or data analytics experience is required." },
      { icon: "desktop", title: "Basic Skills", text: "Basic computer knowledge and numerical skills are recommended." },
      { icon: "laptop", title: "Device & Internet", text: "A compatible laptop or desktop and a stable internet connection are required." },
      { icon: "clock", title: "Learning Commitment", text: "Learners should have sufficient time to attend live training and complete regular practice." }
    ],
    note: "Formal admission criteria for students after 12th must be confirmed."
  },
  whyViskoolSection: {
    eyebrow: "9. WHY VISKOOL?",
    title: "What Makes",
    titleAccent: "VISKOOL Different from Other Data Analytics Courses?",
    description: "Learn through a structured, beginner-friendly program that combines live instruction, AI-integrated workflows, practical business projects and career-focused preparation.",
    tableHeaders: ["Benefit", "Content"],
    tableRows: [
      ["Live, interactive learning", "60 structured live sessions."],
      ["AI-integrated curriculum", "AI-assisted analytical workflows and coding."],
      ["Practical business projects", "Three live projects and one capstone."],
      ["Beginner-friendly learning path", "Excel fundamentals to SQL, Python and BI."],
      ["Portfolio-focused training", "Dashboards, reports and practical projects."],
      ["Career-oriented preparation", "Interview questions, assessment and presentations."]
    ]
  },
  howItWorksSection: {
    eyebrow: "10. HOW IT WORKS",
    title: "Your Journey from",
    titleAccent: "Beginner to Data Analytics Professional",
    description: "Follow a structured learning journey that takes you from understanding the fundamentals to completing practical projects, building a professional portfolio and preparing for data analytics career opportunities.",
    steps: [
      { number: "01", title: "Book Your Free Demo", description: "Explore the course and clarify your learning goals.", icon: "calendar-check" },
      { number: "02", title: "Enrol & Join Your Batch", description: "Complete enrolment and join your assigned live batch.", icon: "user-plus" },
      { number: "03", title: "Learn Through Live Sessions", description: "Develop your skills through 60 structured live sessions.", icon: "monitor-play" },
      { number: "04", title: "Complete Practical Projects", description: "Apply your knowledge through real business-focused projects.", icon: "folder-chart" },
      { number: "05", title: "Build Your Career Profile", description: "Create your portfolio and prepare for data analyst interviews.", icon: "briefcase" }
    ]
  },
  readyToStartSection: {
    eyebrow: "11. READY TO START?",
    title: "Your Future in Data Analytics Starts Here:",
    titleAccent: "Book Your Free Demo Class",
    description: "Turn your curiosity into a career in data analytics. Start building practical experience and analytical confidence with expert-led live training, AI-integrated learning and business projects.",
    buttonText: "Talk to an Expert: Call Now",
    courseName: "AI-Integrated Data Analytics"
  },
  faqSection: {
    eyebrow: "12. FAQ",
    title: "Data Analytics Course FAQs:",
    titleAccent: "Straight Answers",
    items: [
      { question: "What is a Data Analytics course?", answer: "Learn to collect, clean, analyse and interpret data using Excel, SQL, Python and Power BI, turning raw information into actionable insights." },
      { question: "What are the Data Analytics course fees at VISKOOL?", answer: "Proposed fee: ₹20,000 for three months. Contact the admission team to confirm current fees and payment options." },
      { question: "What is the course duration?", answer: "Three months, 12 weeks and 60 live sessions, one hour per day, five days per week." },
      { question: "Is this course suitable for beginners?", answer: "Yes. It starts with fundamentals, statistics and Excel before SQL, Power BI and Python." },
      { question: "Can I join after 12th?", answer: "Students can learn foundational analytics skills after 12th. Confirm formal admission eligibility." },
      { question: "Do I need coding knowledge?", answer: "No prior coding experience is required to follow the beginner curriculum. SQL and Python are introduced progressively." },
      { question: "Which tools will I learn?", answer: "Excel, Power Query, MySQL, SQL, Power BI, DAX, Python, Pandas, NumPy, Matplotlib, Seaborn, Plotly and AI-assisted workflows." },
      { question: "Will I work on practical projects?", answer: "Yes. Three live projects and one end-to-end capstone." },
      { question: "Does VISKOOL provide certification?", answer: "Contact the admissions team to confirm the issuer and completion criteria." },
      { question: "Does the course include placement assistance?", answer: "The curriculum includes interview preparation, portfolio development and practical assessment. Confirm additional placement assistance with admissions." },
      { question: "Can I learn while working?", answer: "Live training is one hour per day, five days a week, plus practice. Check available batch timings." },
      { question: "Is this course available in Kerala?", answer: "The proposed live online program is available to learners across India, including Kerala." },
      { question: "Does the course include AI tools?", answer: "Yes. AI-assisted formulas, insights and coding are integrated, with emphasis on validating outputs." },
      { question: "Can I attend a free demo?", answer: "Contact the admissions team to book a demo and discuss batches and the curriculum." }
    ]
  },
  syllabusModules: [
    {
      id: 1,
      title: "Data Analytics Foundations & Excel Basics",
      days: "Day 1 - 5",
      content: [
        "Day 1: Analytics lifecycle, data types and business questions",
        "Day 2: Statistics: mean, median, mode, variance, standard deviation",
        "Day 3: Excel interface, tables and importing data",
        "Day 4: SUM, MIN, MAX, COUNT, AVERAGE, IF",
        "Day 5: SUMIF, COUNTIF, AVERAGEIF and mini exercise"
      ]
    },
    {
      id: 2,
      title: "Excel Data Cleaning & Analysis",
      days: "Day 6 - 10",
      content: [
        "Day 6: Power Query and basic transformation",
        "Day 7: Missing values, duplicates and inconsistent data",
        "Day 8: Text-to-columns, Flash Fill, split/merge, validation",
        "Day 9: Date functions, VLOOKUP, XLOOKUP",
        "Day 10: INDEX, MATCH and case study"
      ]
    },
    {
      id: 3,
      title: "Excel Data Cleaning & Analysis",
      days: "Day 11 - 15",
      content: [
        "Day 11: Data exploration and descriptive statistics",
        "Day 12: Pivot Tables",
        "Day 13: Charts, PivotCharts and Sparklines",
        "Day 14: Interactive dashboards and AI-assisted formulas",
        "Day 15: Sales Analytics Dashboard"
      ]
    },
    {
      id: 4,
      title: "MySQL & Database Foundations",
      days: "Day 16 - 20",
      content: [
        "Day 16: Database concepts, RDBMS and normalization",
        "Day 17: SQL structure, data types and keys",
        "Day 18: DDL and DML commands",
        "Day 19: Filtering and operators",
        "Day 20: Aggregations, GROUP BY, HAVING and ORDER BY"
      ]
    },
    {
      id: 5,
      title: "Advanced SQL & Live Project 2",
      days: "Day 21 - 25",
      content: [
        "Day 21: INNER, LEFT and RIGHT JOIN",
        "Day 22: UNION, UNION ALL and functions",
        "Day 23: Subqueries, views, stored procedures and triggers",
        "Day 24: Transactions, ACID and MySQL to Power BI",
        "Day 25: Customer / E-commerce Analytics"
      ]
    },
    {
      id: 6,
      title: "Advanced SQL & Live Project 2",
      days: "Day 26 - 30",
      content: [
        "Day 26: Power BI foundations and data sources",
        "Day 27: Importing, transforming and cleaning",
        "Day 28: Data preparation and aggregation",
        "Day 29: Data modelling and normalization",
        "Day 30: Relationships, cardinality and Star Schema"
      ]
    },
    {
      id: 7,
      title: "DAX & Business KPI Measures",
      days: "Day 31 - 35",
      content: [
        "Day 31: Calculated columns, tables and measures",
        "Day 32: Mathematical, logical and statistical functions",
        "Day 33: Aggregation and filter functions",
        "Day 34: Date/time, table functions and time intelligence",
        "Day 35: DAX business case and KPI measures"
      ]
    },
    {
      id: 8,
      title: "Power BI Visualization & Live Project 3",
      days: "Day 36 - 40",
      content: [
        "Day 36: Power BI visuals and KPI cards",
        "Day 37: Advanced visuals and conditional formatting",
        "Day 38: Slicers, drill-downs, bookmarks and buttons",
        "Day 39: Dashboard storytelling, Key Influencers and Q&A",
        "Day 40: Executive Business Dashboard"
      ]
    },
    {
      id: 9,
      title: "Python Fundamentals I",
      days: "Day 41 - 45",
      content: [
        "Day 41: Python setup, Jupyter and Google Colab",
        "Day 42: Strings, tuples, dictionaries and sets",
        "Day 43: Lists and operators",
        "Day 44: Conditions and loops",
        "Day 45: Functions and list comprehension"
      ]
    },
    {
      id: 10,
      title: "Python Fundamentals II & Visualization",
      days: "Day 46 - 50",
      content: [
        "Day 46: Problem-solving practice",
        "Day 47: OOP basics",
        "Day 48: Matplotlib",
        "Day 49: Seaborn",
        "Day 50: Plotly and AI-assisted coding"
      ]
    },
    {
      id: 11,
      title: "Python for Data Analytics",
      days: "Day 51 - 55",
      content: [
        "Day 51: NumPy and Pandas",
        "Day 52: DataFrames and exploration",
        "Day 53: Data cleaning and missing values",
        "Day 54: Data wrangling and statistics",
        "Day 55: Exploratory data analysis and basic web scraping"
      ]
    },
    {
      id: 12,
      title: "Capstone, Portfolio & Job Readiness",
      days: "Day 56 - 60",
      content: [
        "Day 56: Business problem, dataset and KPIs",
        "Day 57: Cleaning and SQL/Python analysis",
        "Day 58: Power BI dashboard and recommendations",
        "Day 59: Presentation and interview questions",
        "Day 60: Final practical assessment and feedback"
      ]
    }
  ],
  downloadMaterial: {
    materialTitle: "Data Analytics Study Material",
    materialType: "TXT • Free resource",
    downloadUrl: null,
    downloadFileName: "Data-Analytics-Study-Material.txt",
  },
  overviewCards: [
    {
      id: 1,
      label: "Duration",
      value: "3 months / 12 weeks",
      icon: "calendar",
      bgClass: "bg-[#EEF6FF]",
      iconBgClass: "bg-[#1A73E8]",
    },
    {
      id: 2,
      label: "Mode",
      value: "Live online",
      icon: "desktop",
      bgClass: "bg-[#E6FBF7]",
      iconBgClass: "bg-[#12B8A6]",
    },
    {
      id: 3,
      label: "Live Training",
      value: "60 hours / 60 sessions",
      icon: "clock",
      bgClass: "bg-[#FEF2F2]",
      iconBgClass: "bg-[#F25C54]",
    },
    {
      id: 4,
      label: "Schedule",
      value: "1 hour/day, 5 days/week",
      icon: "clock",
      bgClass: "bg-[#EAF8F0]",
      iconBgClass: "bg-[#22C55E]",
    },
    {
      id: 5,
      label: "Practical Learning",
      value: "3 live projects + 1 capstone",
      icon: "school",
      bgClass: "bg-[#FFF8E6]",
      iconBgClass: "bg-[#F59E0B]",
    },
    {
      id: 6,
      label: "Skill Level",
      value: "Beginner to advanced",
      icon: "route",
      bgClass: "bg-[#F5F0FF]",
      iconBgClass: "bg-[#A855F7]",
    },
    {
      id: 7,
      label: "Internship",
      value: "To be confirmed",
      icon: "briefcase",
      bgClass: "bg-[#FFF8E6]",
      iconBgClass: "bg-[#F59E0B]",
    },
    {
      id: 8,
      label: "Certification & Language",
      value: "To be confirmed",
      icon: "certificate",
      bgClass: "bg-[#FFF0F5]",
      iconBgClass: "bg-[#EC4899]",
    },
  ],
};

