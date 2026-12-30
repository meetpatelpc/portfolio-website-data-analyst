export const PROFILE = {
  name: "Meet Patel",
  role: "Data Analyst",
  headline: "Turning raw, relational data into structured models, optimized SQL, and clear decisions.",
  location: "Khambhat, Gujarat, India",
  shortLocation: "Khambhat, Gujarat",
  email: "patelmeet6115@gmail.com",
  phone: "+91 99045 83634",
  phoneHref: "+919904583634",
  github: "https://github.com/meetpatelpc",
  githubHandle: "github.com/meetpatelpc",
  linkedin: "https://linkedin.com/in/meet-patel-938a16343",
  linkedinHandle: "linkedin.com/in/meet-patel-938a16343",
  summary:
    "Detail-oriented Data Analyst pursuing M.Sc. (IT) with a strong foundation in SQL database querying, relational data modeling, dynamic reporting, and data processing. Proficient in Python for data analysis, writing optimized database queries, analyzing structured datasets, and creating impactful business visualizations. Adept at transforming raw data into actionable insights to support strategic decision-making.",
  shortLead:
    "Pursuing M.Sc. (IT) at CMPICA, CHARUSAT with a strong foundation in MySQL database design, Python data analysis, dynamic reporting, and Power BI visualization.",
  languages: [
    { name: "English", code: "EN", desc: "Professional" },
    { name: "Hindi", code: "HI", desc: "Fluent" },
    { name: "Gujarati", code: "GU", desc: "Native" },
  ],
  metrics: [
    { label: "Postgraduate", value: "M.Sc. IT", sub: "Pursuing" },
    { label: "BCA CGPA", value: "8.43", sub: "/10" },
    { label: "Certifications", value: "2", sub: "Google · Deloitte" },
    { label: "Languages", value: "3", sub: "EN · HI · GU" },
  ],
} as const;

export const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Extract & Clean",
    desc: "Pull structured data from relational sources and spreadsheets, resolving nulls, duplicates, and formatting drift.",
  },
  {
    num: "02",
    title: "Model & Normalize",
    desc: "Design normalized MySQL schemas and clear entity relationships to protect integrity and query speed.",
  },
  {
    num: "03",
    title: "Query & Aggregate",
    desc: "Write dynamic SQL aggregations and Python scripts to slice trends, segments, and operational metrics.",
  },
  {
    num: "04",
    title: "Visualize & Decide",
    desc: "Translate findings into clear Power BI, Matplotlib, and Seaborn visuals built for stakeholder clarity.",
  },
] as const;

export type SkillCategoryId = "all" | "querying" | "database" | "programming" | "viz" | "tools";

export interface SkillItem {
  name: string;
  usage: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, "all">;
  title: string;
  shortLabel: string;
  desc: string;
  accent: string;
  emphasis: number;
  emphasisLabel: string;
  pipelineStage: string;
  tags: SkillItem[];
  wide?: boolean;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "querying",
    title: "Querying & Analysis",
    shortLabel: "Querying",
    desc: "Extracting reliable insights from structured datasets using clean, repeatable SQL logic.",
    accent: "#14B8A6",
    emphasis: 94,
    emphasisLabel: "Core Strength",
    pipelineStage: "Stage 03 · Query",
    tags: [
      { name: "SQL (MySQL)", usage: "Multi-table joins, subqueries, CTEs, and window-style reporting logic." },
      { name: "Dynamic Querying", usage: "Parameterized filters, conditional aggregations, and flexible KPI slicing." },
      { name: "Aggregation", usage: "GROUP BY rollups, revenue metrics, cohorts, and summary tables." },
      { name: "Data Extraction & Cleaning", usage: "Resolving nulls, duplicate records, casing drift, and outlier checks." },
    ],
  },
  {
    id: "database",
    title: "Database Management",
    shortLabel: "Databases",
    desc: "Balancing relational integrity and document flexibility for dependable storage and retrieval.",
    accent: "#0EA5E9",
    emphasis: 90,
    emphasisLabel: "Strong Focus",
    pipelineStage: "Stage 02 · Model",
    tags: [
      { name: "MySQL", usage: "Primary relational engine for transactional storage and analytical queries." },
      { name: "Relational Database Design", usage: "ER modeling, primary/foreign key constraints, and star-style joins." },
      { name: "Normalization", usage: "Systematic decomposition from 0NF flat exports through clean 3NF." },
      { name: "Schema Optimization", usage: "Eliminating redundancy to protect write integrity and join speed." },
      { name: "MongoDB", usage: "NoSQL document modeling for flexible, nested operational records." },
    ],
  },
  {
    id: "programming",
    title: "Programming & Scripting",
    shortLabel: "Programming",
    desc: "Writing clear analytical scripts alongside web fundamentals for presenting data on the browser.",
    accent: "#F59E0B",
    emphasis: 86,
    emphasisLabel: "Applied Stack",
    pipelineStage: "Stage 01 · Process",
    tags: [
      { name: "Python", usage: "Exploratory data analysis, transformation scripts, and visual plotting." },
      { name: "HTML", usage: "Semantic markup for publishing reports and interactive web dashboards." },
      { name: "CSS", usage: "Responsive grid layouts and clear visual hierarchy for data presentation." },
    ],
  },
  {
    id: "viz",
    title: "Data Visualization & Analytics",
    shortLabel: "Visualization",
    desc: "Structuring visual narratives and analytical models that clarify complex comparisons and patterns.",
    accent: "#8B5CF6",
    emphasis: 88,
    emphasisLabel: "Insight Layer",
    pipelineStage: "Stage 04 · Visualize",
    tags: [
      { name: "Power BI", usage: "Interactive KPI dashboards, drill-downs, and executive-ready reports." },
      { name: "Matplotlib", usage: "Custom histograms, bar comparisons, and statistical figure styling." },
      { name: "Seaborn", usage: "Distribution plots, correlation heatmaps, and multi-variable scatters." },
      { name: "Data Modeling", usage: "Connecting dimension and fact entities for reliable business metrics." },
      { name: "Relational Architecture", usage: "Structuring databases around real business entities and grain." },
      { name: "OOP", usage: "Clean, modular code design learned across core CS coursework." },
    ],
  },
  {
    id: "tools",
    title: "Tools & Utilities",
    shortLabel: "Tools",
    desc: "Day-to-day workflow essentials for version-controlled notebooks, spreadsheet modeling, and BI reporting.",
    accent: "#10B981",
    emphasis: 85,
    emphasisLabel: "Daily Workflow",
    pipelineStage: "Ecosystem · Delivery",
    wide: true,
    tags: [
      { name: "Power BI", usage: "End-to-end visual reporting and stakeholder KPI monitoring." },
      { name: "MS Excel (Spreadsheet Analysis)", usage: "Pivot summaries, lookups, cleaning checks, and quick validation." },
      { name: "Jupyter Notebook", usage: "Reproducible Python EDA notebooks blending code, plots, and notes." },
      { name: "Git", usage: "Version tracking for SQL scripts, analysis notebooks, and projects." },
      { name: "GitHub", usage: "Code hosting, portfolio documentation, and collaborative sharing." },
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  "SQL (MySQL)",
  "Relational Modeling",
  "Python",
  "Power BI",
  "Schema Normalization",
  "Data Cleaning",
  "Dynamic Querying",
  "MongoDB",
];

export const MARQUEE_ROW_TWO = [
  "Matplotlib",
  "Seaborn",
  "MS Excel",
  "Jupyter Notebook",
  "Git & GitHub",
  "Aggregation",
  "OOP",
  "HTML & CSS",
];

export const EDUCATION = [
  {
    period: "Pursuing",
    badge: "Postgraduate",
    active: true,
    score: null,
    degree: "Master of Science in Information Technology (M.Sc. IT)",
    org: "Smt. Chandaben Mohanbhai Patel Institute of Computer Applications (CMPICA), CHARUSAT",
    detail:
      "Focusing on advanced database management systems, data processing, algorithm optimization, and enterprise solutions.",
    tags: ["Advanced DBMS", "Data Processing", "Algorithm Optimization", "Enterprise Solutions"],
  },
  {
    period: "2022 – 2025",
    badge: "Undergraduate",
    active: false,
    score: "CGPA: 8.43 / 10",
    degree: "Bachelor of Computer Applications (BCA)",
    org: "N.V. Patel College of Pure and Applied Science, CVM University",
    detail:
      "Coursework covered Relational Database Management Systems (RDBMS), complex SQL queries, object-oriented programming, and web fundamentals.",
    tags: ["RDBMS", "Complex SQL Queries", "OOP", "Web Fundamentals"],
  },
  {
    period: "2022",
    badge: "HSC",
    active: false,
    score: "64.27%",
    degree: "Higher Secondary Certificate (12th Grade)",
    org: "Shree Swaminarayan Gurukul, Surat (GSEB)",
    detail: null,
    tags: [],
  },
  {
    period: "2020",
    badge: "SSC",
    active: false,
    score: "56.33%",
    degree: "Secondary School Certificate (10th Grade)",
    org: "Shree Swaminarayan Gurukul, Surat (GSEB)",
    detail: null,
    tags: [],
  },
] as const;

export const CERTIFICATIONS = [
  {
    monogram: "G",
    type: "Professional Certificate",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Issued by Google",
    accent: "teal",
    desc: "Comprehensive grounding in the full data analysis lifecycle: asking effective business questions, preparing, cleaning, analyzing, and visualizing data for decision-making.",
  },
  {
    monogram: "D",
    type: "Virtual Experience",
    title: "Data Analytics Virtual Experience Program",
    issuer: "Issued by Deloitte (Forage)",
    accent: "amber",
    desc: "Practical simulation applying analytical reasoning, data classification, and clear executive communication to realistic business analytics tasks.",
  },
] as const;

export interface SalesRecord {
  id: number;
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  region: "West" | "North" | "South";
  category: "Analytics Tools" | "Cloud Storage" | "Hardware" | "Accessories";
  product: string;
  units: number;
  unitPrice: number;
  marginPct: number;
}

export const SAMPLE_SALES: SalesRecord[] = [
  { id: 101, quarter: "Q1", region: "West", category: "Analytics Tools", product: "BI Connector Pro", units: 18, unitPrice: 4200, marginPct: 44 },
  { id: 102, quarter: "Q1", region: "West", category: "Cloud Storage", product: "SQL Archive 1TB", units: 26, unitPrice: 2100, marginPct: 52 },
  { id: 103, quarter: "Q1", region: "North", category: "Hardware", product: "USB-C Dock Hub", units: 32, unitPrice: 3100, marginPct: 28 },
  { id: 104, quarter: "Q1", region: "South", category: "Accessories", product: "Ergonomic Stand", units: 40, unitPrice: 1650, marginPct: 36 },
  { id: 105, quarter: "Q2", region: "West", category: "Analytics Tools", product: "BI Connector Pro", units: 24, unitPrice: 4200, marginPct: 45 },
  { id: 106, quarter: "Q2", region: "North", category: "Cloud Storage", product: "SQL Archive 1TB", units: 29, unitPrice: 2100, marginPct: 51 },
  { id: 107, quarter: "Q2", region: "South", category: "Analytics Tools", product: "ETL Scheduler", units: 19, unitPrice: 5400, marginPct: 48 },
  { id: 108, quarter: "Q2", region: "West", category: "Hardware", product: "Mechanical Keypad", units: 22, unitPrice: 3800, marginPct: 31 },
  { id: 109, quarter: "Q3", region: "North", category: "Analytics Tools", product: "ETL Scheduler", units: 25, unitPrice: 5400, marginPct: 49 },
  { id: 110, quarter: "Q3", region: "South", category: "Hardware", product: "USB-C Dock Hub", units: 28, unitPrice: 3100, marginPct: 29 },
  { id: 111, quarter: "Q3", region: "West", category: "Accessories", product: "Ergonomic Stand", units: 46, unitPrice: 1650, marginPct: 37 },
  { id: 112, quarter: "Q3", region: "West", category: "Cloud Storage", product: "Team Vault 5TB", units: 15, unitPrice: 6800, marginPct: 56 },
  { id: 113, quarter: "Q4", region: "West", category: "Analytics Tools", product: "BI Connector Pro", units: 31, unitPrice: 4200, marginPct: 46 },
  { id: 114, quarter: "Q4", region: "North", category: "Cloud Storage", product: "Team Vault 5TB", units: 18, unitPrice: 6800, marginPct: 55 },
  { id: 115, quarter: "Q4", region: "South", category: "Analytics Tools", product: "ETL Scheduler", units: 27, unitPrice: 5400, marginPct: 49 },
  { id: 116, quarter: "Q4", region: "North", category: "Accessories", product: "Desk Mat XL", units: 64, unitPrice: 950, marginPct: 41 },
  { id: 117, quarter: "Q4", region: "South", category: "Hardware", product: "Mechanical Keypad", units: 21, unitPrice: 3800, marginPct: 30 },
  { id: 118, quarter: "Q4", region: "West", category: "Cloud Storage", product: "SQL Archive 1TB", units: 34, unitPrice: 2100, marginPct: 53 },
];

export const NL_PROMPT_SUGGESTIONS = [
  "Revenue by category across all regions",
  "Quarterly trend in West region",
  "Top 5 products by revenue",
  "Highest margin products in South",
  "Hardware & Cloud Storage performance",
];

export interface NormStage {
  key: "0NF" | "1NF" | "2NF" | "3NF";
  label: string;
  badge: string;
  warn: boolean;
  explanation: string;
  tables: {
    name: string;
    note?: string;
    cols: { name: string; tag: "" | "PK" | "FK" | "DUP" }[];
  }[];
  ddl: string;
}

export const NORM_STAGES: NormStage[] = [
  {
    key: "0NF",
    label: "0NF Flat Sheet",
    badge: "High Redundancy · Update Anomalies",
    warn: true,
    explanation:
      "All attributes live in a single flat spreadsheet. Repeating product lists inside one cell and duplicating customer emails & region names cause update, insert, and delete anomalies.",
    tables: [
      {
        name: "sales_flat_export",
        note: "Single sheet",
        cols: [
          { name: "order_id", tag: "" },
          { name: "customer_name, email", tag: "DUP" },
          { name: "products_csv (multi-value)", tag: "DUP" },
          { name: "category, unit_price", tag: "DUP" },
          { name: "region_name, region_head", tag: "DUP" },
        ],
      },
    ],
    ddl: `-- Unnormalized import staging table (avoid for analytics)
CREATE TABLE sales_flat_export (
  order_id INT,
  customer_name VARCHAR(120),
  customer_email VARCHAR(150),
  products_csv VARCHAR(500), -- violates atomicity
  category VARCHAR(80),
  unit_price DECIMAL(10,2),
  region_name VARCHAR(80),
  region_head VARCHAR(120)
);`,
  },
  {
    key: "1NF",
    label: "1NF Atomic",
    badge: "Atomic Columns · Composite Key",
    warn: true,
    explanation:
      "First Normal Form removes repeating groups and multi-valued cells so every row holds exactly one product per order line. However, customer and product details still repeat on every line.",
    tables: [
      {
        name: "order_lines_1nf",
        note: "Composite PK",
        cols: [
          { name: "order_id", tag: "PK" },
          { name: "product_id", tag: "PK" },
          { name: "customer_id, customer_email", tag: "DUP" },
          { name: "product_name, unit_price", tag: "DUP" },
          { name: "qty", tag: "" },
          { name: "region_name, region_head", tag: "DUP" },
        ],
      },
    ],
    ddl: `-- 1NF: Every cell is atomic, identified by (order_id, product_id)
CREATE TABLE order_lines_1nf (
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  customer_id INT NOT NULL,
  customer_email VARCHAR(150), -- partial dependency risk
  product_name VARCHAR(120),   -- depends only on product_id
  unit_price DECIMAL(10,2),
  qty INT NOT NULL,
  region_name VARCHAR(80),
  PRIMARY KEY (order_id, product_id)
);`,
  },
  {
    key: "2NF",
    label: "2NF Partial Deps",
    badge: "Partial Dependencies Removed",
    warn: false,
    explanation:
      "Second Normal Form splits entities that depended only on part of the composite key. Products and orders now live separately, though transitive dependency (region_head via region_name) still remains inside customers.",
    tables: [
      {
        name: "orders_2nf",
        cols: [
          { name: "order_id", tag: "PK" },
          { name: "customer_id", tag: "FK" },
          { name: "order_date", tag: "" },
        ],
      },
      {
        name: "order_items",
        cols: [
          { name: "order_id", tag: "PK" },
          { name: "product_id", tag: "PK" },
          { name: "qty", tag: "" },
        ],
      },
      {
        name: "products",
        cols: [
          { name: "product_id", tag: "PK" },
          { name: "product_name", tag: "" },
          { name: "category, unit_price", tag: "" },
        ],
      },
      {
        name: "customers_2nf",
        cols: [
          { name: "customer_id", tag: "PK" },
          { name: "customer_email", tag: "" },
          { name: "region_name, region_head", tag: "DUP" },
        ],
      },
    ],
    ddl: `-- 2NF: Non-key columns depend on the whole primary key
CREATE TABLE products (
  product_id INT PRIMARY KEY AUTO_INCREMENT,
  product_name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL
);

CREATE TABLE order_items (
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  qty INT NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);`,
  },
  {
    key: "3NF",
    label: "3NF Clean Schema",
    badge: "3NF · Zero Transitive Dependencies",
    warn: false,
    explanation:
      "Third Normal Form removes transitive dependencies by extracting regions into its own lookup table. Every non-key column now depends solely on its table's primary key — ideal for accurate reporting and fast indexed joins.",
    tables: [
      {
        name: "dim_region",
        cols: [
          { name: "region_id", tag: "PK" },
          { name: "region_name", tag: "" },
          { name: "region_head", tag: "" },
        ],
      },
      {
        name: "dim_customer",
        cols: [
          { name: "customer_id", tag: "PK" },
          { name: "customer_name", tag: "" },
          { name: "customer_email", tag: "" },
          { name: "region_id", tag: "FK" },
        ],
      },
      {
        name: "dim_product",
        cols: [
          { name: "product_id", tag: "PK" },
          { name: "product_name", tag: "" },
          { name: "category", tag: "" },
          { name: "unit_price", tag: "" },
        ],
      },
      {
        name: "fact_order_items",
        cols: [
          { name: "order_id", tag: "PK" },
          { name: "product_id", tag: "FK" },
          { name: "customer_id", tag: "FK" },
          { name: "qty, order_date", tag: "" },
        ],
      },
    ],
    ddl: `-- 3NF: Zero transitive dependencies, ready for BI joins
CREATE TABLE dim_region (
  region_id INT PRIMARY KEY AUTO_INCREMENT,
  region_name VARCHAR(80) NOT NULL,
  region_head VARCHAR(120) NOT NULL
);

CREATE TABLE dim_customer (
  customer_id INT PRIMARY KEY AUTO_INCREMENT,
  customer_name VARCHAR(120) NOT NULL,
  customer_email VARCHAR(150) NOT NULL,
  region_id INT NOT NULL,
  FOREIGN KEY (region_id) REFERENCES dim_region(region_id)
);`,
  },
];

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  tool: string;
  qualityScore: number;
  anomaliesFixed: string;
  summary: string;
  headers: string[];
  rows: { cells: { value: string; status?: "bad" | "fixed" | "key" | "metric" }[] }[];
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "extract",
    step: "01",
    title: "Raw Extract",
    tool: "CSV / MS Excel",
    qualityScore: 42,
    anomaliesFixed: "4 issues detected",
    summary: "Incoming export mixes casing, duplicates order #102, hides a NULL region, and packs currency symbols into numeric cells.",
    headers: ["order_id", "customer", "region", "amount", "status"],
    rows: [
      { cells: [{ value: "101" }, { value: "Rohan S." }, { value: "west", status: "bad" }, { value: "₹4,200", status: "bad" }, { value: "PAID" }] },
      { cells: [{ value: "102" }, { value: "Priya N." }, { value: "NULL", status: "bad" }, { value: "2100" }, { value: "paid" }] },
      { cells: [{ value: "102", status: "bad" }, { value: "Priya N." }, { value: "NULL", status: "bad" }, { value: "2100" }, { value: "paid" }] },
      { cells: [{ value: "103" }, { value: "Ankit P." }, { value: "SOUTH" }, { value: "5400" }, { value: "Refunded" }] },
    ],
  },
  {
    id: "clean",
    step: "02",
    title: "Clean & Dedupe",
    tool: "Python / SQL",
    qualityScore: 78,
    anomaliesFixed: "Duplicate & NULL resolved",
    summary: "Standardized text casing, imputed missing region from customer lookup, stripped ₹ symbols, and dropped duplicate row #102.",
    headers: ["order_id", "customer", "region", "amount_inr", "status"],
    rows: [
      { cells: [{ value: "101" }, { value: "Rohan S." }, { value: "West", status: "fixed" }, { value: "4200", status: "fixed" }, { value: "Paid", status: "fixed" }] },
      { cells: [{ value: "102" }, { value: "Priya N." }, { value: "North", status: "fixed" }, { value: "2100" }, { value: "Paid", status: "fixed" }] },
      { cells: [{ value: "103" }, { value: "Ankit P." }, { value: "South", status: "fixed" }, { value: "5400" }, { value: "Refunded" }] },
    ],
  },
  {
    id: "model",
    step: "03",
    title: "Normalize (3NF)",
    tool: "MySQL Schema",
    qualityScore: 94,
    anomaliesFixed: "Foreign keys enforced",
    summary: "Replaced repeated strings with indexed integer keys referencing dim_customer and dim_region for fast, anomaly-free joins.",
    headers: ["order_id (PK)", "customer_id (FK)", "region_id (FK)", "net_inr", "valid"],
    rows: [
      { cells: [{ value: "101", status: "key" }, { value: "C_014", status: "key" }, { value: "R_01", status: "key" }, { value: "4200" }, { value: "TRUE", status: "fixed" }] },
      { cells: [{ value: "102", status: "key" }, { value: "C_027", status: "key" }, { value: "R_02", status: "key" }, { value: "2100" }, { value: "TRUE", status: "fixed" }] },
      { cells: [{ value: "103", status: "key" }, { value: "C_031", status: "key" }, { value: "R_03", status: "key" }, { value: "0", status: "fixed" }, { value: "EXCLUDED" }] },
    ],
  },
  {
    id: "aggregate",
    step: "04",
    title: "SQL Aggregate",
    tool: "MySQL 8.0",
    qualityScore: 100,
    anomaliesFixed: "Ready for BI layer",
    summary: "Filtered out refunded transactions and rolled up net revenue and active order counts by region for reliable executive reporting.",
    headers: ["region_name", "valid_orders", "net_revenue", "share_pct", "health"],
    rows: [
      { cells: [{ value: "West" }, { value: "1" }, { value: "₹4,200", status: "metric" }, { value: "66.7%", status: "metric" }, { value: "Verified", status: "fixed" }] },
      { cells: [{ value: "North" }, { value: "1" }, { value: "₹2,100", status: "metric" }, { value: "33.3%", status: "metric" }, { value: "Verified", status: "fixed" }] },
      { cells: [{ value: "South" }, { value: "0" }, { value: "₹0", status: "metric" }, { value: "0.0%" }, { value: "Refund Flag" }] },
    ],
  },
];

export const ASK_MEET_QA = [
  {
    keywords: ["skill", "stack", "tech", "tool", "sql", "python", "power bi", "mysql", "mongodb", "excel"],
    title: "Core Technical Stack",
    answer:
      "Meet specializes in SQL (MySQL), dynamic querying, relational database design & normalization (0NF–3NF), MongoDB, Python, Power BI, Matplotlib, Seaborn, MS Excel, Jupyter Notebook, Git & GitHub, plus HTML & CSS.",
    actionLabel: "Jump to Animated Skills",
    href: "#skills",
  },
  {
    keywords: ["education", "college", "degree", "cgpa", "msc", "bca", "charusat", "cvm", "score", "study"],
    title: "Academic Background",
    answer:
      "Currently pursuing M.Sc. (IT) at CMPICA, CHARUSAT. Completed BCA (2022–2025) at N.V. Patel College of Pure and Applied Science, CVM University with 8.43 / 10 CGPA.",
    actionLabel: "View Education Timeline",
    href: "#education",
  },
  {
    keywords: ["cert", "google", "deloitte", "forage", "badge", "license"],
    title: "Verified Certifications",
    answer:
      "1) Google Data Analytics Professional Certificate (Google). 2) Data Analytics Virtual Experience Program (Deloitte via Forage).",
    actionLabel: "View Credentials",
    href: "#credentials",
  },
  {
    keywords: ["contact", "email", "phone", "hire", "location", "where", "khambhat", "gujarat", "reach"],
    title: "Contact & Availability",
    answer:
      "Based in Khambhat, Gujarat, India. Email: patelmeet6115@gmail.com · Phone: +91 99045 83634. Open to Data Analyst roles, internships, and collaborative analytics projects.",
    actionLabel: "Go to Contact",
    href: "#contact",
  },
  {
    keywords: ["language", "speak", "english", "hindi", "gujarati"],
    title: "Spoken & Written Languages",
    answer: "Meet communicates fluently in English, Hindi, and Gujarati.",
    actionLabel: "View Credentials",
    href: "#credentials",
  },
  {
    keywords: ["lab", "demo", "playground", "normaliz", "etl", "pipeline", "chart", "eda"],
    title: "Interactive Analytics Labs",
    answer:
      "Try the Live ETL Pipeline Simulator (01→04), the Natural-Language to SQL Playground, the 0NF→3NF Schema Normalization Explorer, and Python EDA charts.",
    actionLabel: "Open Analytics Lab",
    href: "#lab",
  },
] as const;
