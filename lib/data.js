// ---------------------------------------------------------------------------
// EDIT YOUR CONTENT HERE
// Skills, projects, experience and certifications all live in this file,
// so you can update the website without touching the components.
//
// Rules kept from the original site: no fake skill ratings, no invented
// project findings or results. Where real information is still missing,
// the text is a clearly marked [placeholder] for you to fill in.
// ---------------------------------------------------------------------------

export const metrics = [
  "ACoS",
  "ROAS",
  "CTR",
  "CPC",
  "Conversion Rate",
  "Impressions",
  "Ad Spend",
  "Sales",
];

export const facts = [
  { title: "Since 2021", text: "E-commerce & Amazon advertising" },
  { title: "UK brands, remote", text: "Current e-commerce analytics role" },
  { title: "Excel → Python", text: "Dashboards, SQL & predictive models" },
  { title: "Lahore, Pakistan", text: "Open to on-site, hybrid & remote" },
];

export const focusAreas = [
  {
    icon: "chart",
    title: "Commercial context",
    text: "Advertising and sales data interpreted against revenue, not in isolation.",
  },
  {
    icon: "dashboard",
    title: "Dashboards people use",
    text: "Excel and Power BI reporting built for recurring decisions.",
  },
  {
    icon: "code",
    title: "Python & SQL workflow",
    text: "Cleaning, EDA and modelling with Pandas and scikit-learn.",
  },
  {
    icon: "chat",
    title: "Clear communication",
    text: "Findings explained in business language for non-technical stakeholders.",
  },
];

export const skillCategories = [
  {
    icon: "code",
    title: "Programming & Data Analysis",
    description:
      "Cleaning, preparing and exploring datasets to find patterns worth acting on.",
    skills: [
      "Python",
      "NumPy",
      "Pandas",
      "Data Cleaning",
      "Data Preprocessing",
      "Exploratory Data Analysis (EDA)",
    ],
  },
  {
    icon: "database",
    title: "Database & Querying",
    description: "Extracting and shaping structured data for analysis and reporting.",
    skills: ["SQL", "MySQL", "MS SQL Server"],
  },
  {
    icon: "bars",
    title: "Data Visualization & Business Intelligence",
    description: "Dashboards and charts that make performance easy to read at a glance.",
    skills: ["Microsoft Excel", "Power BI", "Matplotlib", "Seaborn", "Streamlit"],
  },
  {
    icon: "ai",
    title: "Machine Learning & AI",
    description: "Predictive models and LLM-powered tools applied to practical problems.",
    skills: [
      "Machine Learning Fundamentals",
      "Predictive Analytics",
      "Scikit-learn",
      "Generative AI & API Integration",
    ],
  },
];

export const projects = [
  {
    slug: "coffee-shop-sales-dashboard",
    tag: "Excel · Business Intelligence",
    visual: "dashboard",
    visualLabel: "Illustration of a sales dashboard with bar and line charts",
    title: "Coffee Shop Sales Dashboard",
    subtitle: "Interactive Excel dashboard for retail sales analysis",
    problem:
      "Raw coffee shop sales records are hard to read as rows of transactions — a manager cannot quickly see how sales are performing or where they come from.",
    objective:
      "Turn transaction data into an interactive dashboard that supports everyday decisions about products, timing and store performance.",
    tools: ["Microsoft Excel", "Power Query", "PivotTables", "Charts", "Slicers"],
    github: "https://github.com/irfan241/Coffee-Shop-Sales",
    // No live demo: the dashboard file and a preview image are in the repo.
    demoNote: "Dashboard file & preview image in the repo",
    approach:
      "Cleaned and shaped the sales data with Power Query, summarised it with PivotTables, then built charts with slicers so performance can be filtered interactively by the dimensions in the data.",
    // TODO: replace these placeholders with your real findings.
    findings:
      "[Add your key findings] — e.g. best-selling products, peak sales periods, or store-level differences you found in the dashboard.",
    recommendations:
      "[Add your recommendations] — e.g. what the business should stock, staff or promote differently based on the findings.",
  },
  {
    slug: "house-price-prediction-model",
    tag: "Python · Predictive Analytics",
    visual: "regression",
    visualLabel: "Illustration of a regression line fitted through house price data points",
    title: "House Price Prediction Model",
    subtitle: "Multiple linear regression web app with Streamlit",
    problem:
      "Estimating a fair house price from property features is difficult by intuition alone — area, rooms, age and location all pull the price in different directions.",
    objective:
      "Build a simple, usable tool that estimates house prices from key property features, giving buyers, sellers or agents a data-backed starting point.",
    tools: ["Python", "Scikit-learn", "Streamlit", "Linear Regression"],
    github: "https://github.com/irfan241/House-Prediction-Model",
    // TODO: add the real Streamlit demo URL here when you have it.
    demoNote: "[Add live demo link — deployed with Streamlit]",
    approach:
      "Trained a multiple linear regression model in Python with scikit-learn using area, bedrooms, bathrooms, property age and distance to the city as input features, then wrapped it in a Streamlit web app so anyone can enter values and get a predicted price.",
    findings:
      "[Add your key findings] — e.g. which features influenced price most, and your model's evaluation score (such as R² or MAE) from your own testing.",
    recommendations:
      "[Add your recommendations] — e.g. how a buyer or agent should use the estimate, and its limits.",
  },
  {
    slug: "sentiment-analysis-through-llm",
    tag: "Python · LLM API Integration",
    visual: "sentiment",
    visualLabel: "Illustration of text messages being classified by sentiment",
    title: "Sentiment Analysis through LLM",
    subtitle: "Understanding customer sentiment with a large language model",
    problem:
      "Businesses collect large volumes of text — reviews, comments and feedback — but reading it all manually to gauge customer sentiment does not scale.",
    objective:
      "Automate sentiment detection from text so teams can quickly understand how customers feel and spot issues or praise patterns earlier.",
    tools: ["Python", "OpenAI API", "LLM Integration", "NLP"],
    github: "https://github.com/irfan241/sentiment-analysis-through-llm",
    demoNote: "[Add live demo link if you deploy one]",
    approach:
      "Built a Python tool that sends text to a large language model through the OpenAI API and returns a sentiment judgement, using the model's language understanding instead of a traditional keyword or trained-classifier approach.",
    findings:
      "[Add your key findings] — e.g. example inputs and outputs, and how reliably the tool classified sentiment in your own tests.",
    recommendations:
      "[Add your recommendations] — e.g. where automated sentiment tracking would help a support, marketing or product team most.",
  },
];

export const experience = [
  {
    period: "APR 2025 — PRESENT",
    title: "E-commerce Data Analyst",
    organisation: "ALFAREED VENTURE LTD · United Kingdom · Remote",
    points: [
      "Analysing Amazon advertising and sales performance for a UK-based brand",
      "Monitoring ACoS and ROAS to guide campaign budget decisions",
      "Tracking CTR, CPC, conversion rate, impressions and ad spend",
      "Building campaign performance reports in Excel and Google Sheets",
      "Identifying underperforming campaigns and optimisation opportunities",
      "Turning performance data into clear, actionable recommendations",
    ],
  },
  {
    period: "NOV 2021 — FEB 2024",
    title: "Amazon Account Manager",
    organisation: "Maryster Limited Company · United Kingdom · Remote",
    points: [
      "Managed Amazon PPC campaigns and day-to-day account operations",
      "Optimised campaigns using advertising performance data",
      "Analysed sales and conversion trends to support growth decisions",
      "Prepared regular performance reporting for stakeholders",
      "Worked directly with clients on targets and campaign strategy",
      "Used Excel and Google Sheets for tracking and analysis",
    ],
  },
];

export const education = {
  degree: "BS Agriculture — Plant Breeding & Genetics",
  institution: "University of Agriculture Faisalabad",
  years: "2016 — 2020",
  note: "A research-based degree that built my grounding in statistics, experimental design and working carefully with data.",
};

export const certifications = [
  {
    title: "Python for Data Science & AI: Hands-On Development",
    issuer: "Coursera",
    issued: "ISSUED DEC 2026",
  },
  {
    title: "Microsoft Excel Beginners to Advanced",
    issuer: "SkillCourse",
    issued: "ISSUED DEC 2026",
  },
  {
    title: "Machine Learning: Supervised Learning & Logistic Regression",
    issuer: "DeepLearning.AI",
    issued: "ISSUED OCT 2026",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google",
    issued: "ISSUED OCT 2026",
  },
];
