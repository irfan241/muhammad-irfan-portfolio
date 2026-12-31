// ---------------------------------------------------------------------------
// EDIT YOUR CONTENT HERE
// Skills, projects, experience and certifications all live in this file,
// so you can update the website without touching the components.
//
// Rules kept from the original site: no fake skill ratings and no invented
// project findings or results. Every number shown comes from the project
// itself.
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
    image: "/coffee-shop-sales-dashboard.png",
    imageAlt:
      "Coffee Shop Sales Excel dashboard showing total sales, footfall, hourly orders, product categories, store locations, top products and weekday orders",
    imageWidth: 992,
    imageHeight: 390,
    title: "Coffee Shop Sales Dashboard",
    subtitle: "Interactive Excel dashboard for retail sales analysis",
    problem:
      "Raw coffee shop sales records are just long rows of transactions. A manager cannot quickly see how sales are performing or where they are coming from.",
    objective:
      "Turn the transaction data into one interactive dashboard that helps with everyday decisions about products, timing and store performance.",
    tools: ["Microsoft Excel", "Power Query", "PivotTables", "Charts", "Slicers"],
    github: "https://github.com/irfan241/Coffee-Shop-Sales",
    // No live demo: the dashboard file and a preview image are in the repo.
    demoNote: "Dashboard file and preview image in the repo",
    approach:
      "I cleaned and shaped the sales data with Power Query, summarised it with PivotTables, then built the charts with slicers so the results can be filtered by month and day.",
    findings: [
      "Total sales came to $698,812.33 from 149,116 customers, with an average bill of $4.69 per customer.",
      "Orders peak in the morning and keep falling through the rest of the day.",
      "Coffee is the biggest category with 39% of sales, followed by Tea at 28%.",
      "Barista Espresso is the top selling product, ahead of Brewed Chai Tea and Hot Chocolate.",
      "Hell's Kitchen, Astoria and Lower Manhattan perform closely, with Hell's Kitchen slightly ahead on sales and footfall.",
      "Friday is the busiest day for orders and Saturday is the quietest.",
    ],
    recommendations:
      "Keep enough staff on during the morning peak and on Fridays, and make sure the top products like Barista Espresso never run out of stock. Quieter Saturday hours could be used for offers that bring more customers in.",
  },
  {
    slug: "salary-predictor",
    tag: "Python · Predictive Analytics",
    image: "/salary-predictor-app.png",
    imageAlt:
      "Salary Predictor Streamlit app with a years of experience input and a predicted salary result",
    imageWidth: 748,
    imageHeight: 300,
    title: "Salary Predictor",
    subtitle: "Linear regression web app built with Streamlit",
    problem:
      "People often guess what salary a certain level of experience should bring. Past data can give a better starting point than a guess.",
    objective:
      "Build a simple tool where anyone can enter years of experience and get an estimated salary in rupees, based on real experience and salary data.",
    tools: ["Python", "Scikit-learn", "Streamlit", "Linear Regression"],
    github: "https://github.com/irfan241/Salary-Predictor",
    demoUrl: "https://salary-predictor-madebyirfan.streamlit.app/",
    approach:
      "I used a dataset of people's experience and salaries and trained a Linear Regression model with scikit-learn. Then I built a small Streamlit app around the model so anyone can try it in the browser.",
    findings: [
      "The model learns the relationship between years of experience and salary from past data.",
      "You only enter one thing, your years of experience, and the app predicts the salary in rupees.",
      "In the example shown, 1 year of experience gives a predicted salary of 30245.85 Rupees.",
    ],
    recommendations:
      "This kind of estimate works well as a rough starting point in salary discussions. It should not be treated as an exact figure, because real salaries also depend on skills, role and company.",
  },
  {
    slug: "sentiment-analysis-through-llm",
    tag: "Python · LLM API Integration",
    image: "/sentiment-analysis-code.png",
    imageAlt:
      "Python code for the sentiment analysis tool, calling the OpenAI API and returning positive, negative or neutral",
    imageWidth: 658,
    imageHeight: 429,
    title: "Sentiment Analysis through LLM",
    subtitle: "Understanding customer sentiment with a large language model",
    problem:
      "Businesses collect a lot of text in reviews, comments and feedback. Reading all of it manually to understand how customers feel takes too much time.",
    objective:
      "Automate sentiment detection from text so teams can quickly understand how customers feel and spot problems or praise earlier.",
    tools: ["Python", "OpenAI API", "LLM Integration", "NLP"],
    github: "https://github.com/irfan241/sentiment-analysis-through-llm",
    approach:
      "I built a Python tool that sends text to a large language model through the OpenAI API. The model reads the text and returns the sentiment as positive, negative or neutral.",
    findings: [
      "You can enter any text and the tool analyses it and tells you whether the user sounds happy, unhappy or neutral.",
      "From these feelings and views, a business or organisation gets useful data about its customers.",
      "With that data, the business can make better decisions instead of guessing what customers think.",
    ],
    recommendations:
      "A support, marketing or product team could run this on customer reviews and comments regularly, so negative feedback is noticed early and acted on quickly.",
  },
];

export const experience = [
  {
    period: "APR 2025 – PRESENT",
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
    period: "NOV 2021 – FEB 2024",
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
  degree: "BS Agriculture, Plant Breeding & Genetics",
  institution: "University of Agriculture Faisalabad",
  years: "2016 – 2020",
  note: "A research-based degree that built my grounding in statistics, experimental design and working carefully with data.",
};

export const certifications = [
  {
    title: "Python for Data Science & AI: Hands-On Development",
    issuer: "IBM",
    issued: "ISSUED DEC 2026",
  },
  {
    title: "Microsoft Excel Beginners to Advance",
    issuer: "SkillCourse",
    issued: "ISSUED DEC 2026",
  },
  {
    title: "Amazon Sponsored Ads Advanced Certification",
    issuer: "Amazon",
    issued: "ISSUED JUN 2025 · EXPIRES JUN 2027",
  },
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    issued: "ISSUED FEB 2025",
  },
];
