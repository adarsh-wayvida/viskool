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
    { id: "course-overview", label: "Course Overview" },
    { id: "syllabus", label: "Syllabus", eyebrow: "SYLLABUS" },
    { id: "why-data-analytics", label: "Why Data Analytics", eyebrow: "WHY DATA ANALYTICS?" },
    { id: "who-is-this-course-for", label: "Who Is This Course For?" },
    { id: "course-fee", label: "Course Fee" },
    { id: "projects", label: "Projects", eyebrow: "Projects" },
    { id: "what-youll-learn", label: "What You’ll Learn" },
    { id: "faculty", label: "Faculty", eyebrow: "Faculty" },
    { id: "career", label: "Career", eyebrow: "Career" },
    { id: "certification", label: "Certification", eyebrow: "Certification" },
    { id: "faq", label: "FAQ", eyebrow: "FAQ" },
  ],
  syllabusTitle: "Data Analytics Course Syllabus:",
  syllabusTitleAccent: "From Fundamentals to Advanced Analytics",
  syllabusDescription: "Our 12-week curriculum combines 60 live sessions, essential analytics tools, business case studies, practical projects and interview preparation.",
  whyDataAnalytics: {
    eyebrow: "1. WHY DATA ANALYTICS?",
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
    eyebrow: "2. WHO IS THIS COURSE FOR?",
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
    eyebrow: "5. WHAT YOU’LL LEARN",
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
