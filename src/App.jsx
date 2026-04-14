import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   FBLA × Bridgeland Study Hub
   ───────────────────────────────────────────── */

const FBLA_EVENTS = [
  { id: "accounting", name: "Accounting I", cat: "Finance", icon: "📊", desc: "Master fundamental accounting principles, journals, ledgers, and financial statements.", lessons: [
    { title: "The Accounting Equation", type: "interactive", content: "Assets = Liabilities + Owner's Equity. This is the foundation of all accounting.", activity: "equation-builder", terms: ["Assets", "Liabilities", "Owner's Equity", "Revenue", "Expenses"] },
    { title: "Journal Entries", type: "scenario", content: "Every business transaction must be recorded. Debits on the left, credits on the right.", scenarios: [
      { situation: "A company purchases $5,000 of equipment with cash.", correctDebit: "Equipment", correctCredit: "Cash", amount: 5000 },
      { situation: "A business receives $3,000 from a customer for services rendered.", correctDebit: "Cash", correctCredit: "Service Revenue", amount: 3000 },
      { situation: "The company pays $1,200 for monthly rent.", correctDebit: "Rent Expense", correctCredit: "Cash", amount: 1200 }
    ]},
    { title: "Financial Statements", type: "sorting", content: "Learn which items belong on which financial statement.", items: [
      { name: "Revenue", correctBucket: "Income Statement" },
      { name: "Accounts Receivable", correctBucket: "Balance Sheet" },
      { name: "Net Income", correctBucket: "Income Statement" },
      { name: "Cash", correctBucket: "Balance Sheet" },
      { name: "Operating Activities", correctBucket: "Cash Flow Statement" },
      { name: "Retained Earnings", correctBucket: "Balance Sheet" },
      { name: "Cost of Goods Sold", correctBucket: "Income Statement" },
      { name: "Investing Activities", correctBucket: "Cash Flow Statement" }
    ], buckets: ["Income Statement", "Balance Sheet", "Cash Flow Statement"] }
  ]},
  { id: "banking", name: "Banking & Financial Systems", cat: "Finance", icon: "🏦", desc: "Explore banking operations, monetary policy, and financial institutions.", lessons: [
    { title: "Types of Financial Institutions", type: "interactive", content: "Banks, credit unions, savings institutions, and investment firms each serve different purposes in the economy.", activity: "match-pairs", pairs: [
      { term: "Commercial Bank", def: "Accepts deposits and makes loans to businesses and individuals" },
      { term: "Credit Union", def: "Member-owned cooperative providing financial services" },
      { term: "Investment Bank", def: "Helps companies raise capital through stocks and bonds" },
      { term: "Central Bank (The Fed)", def: "Controls monetary policy and regulates the banking system" }
    ]},
    { title: "The Federal Reserve System", type: "scenario", content: "The Fed uses tools like interest rates, reserve requirements, and open market operations to manage the economy.", scenarios: [
      { situation: "Inflation is rising rapidly at 8%. The Fed needs to act.", correctAction: "Raise interest rates", options: ["Raise interest rates", "Lower interest rates", "Print more money", "Do nothing"], explanation: "Raising rates makes borrowing more expensive, slowing spending and reducing inflation." },
      { situation: "The economy is in recession with high unemployment.", correctAction: "Lower interest rates", options: ["Raise interest rates", "Lower interest rates", "Increase reserve requirements", "Sell government bonds"], explanation: "Lower rates encourage borrowing and spending, stimulating economic growth." }
    ]},
    { title: "Banking Services & Products", type: "sorting", content: "Categorize different banking products and services.", items: [
      { name: "Checking Account", correctBucket: "Deposit Products" },
      { name: "Mortgage", correctBucket: "Loan Products" },
      { name: "Certificate of Deposit", correctBucket: "Deposit Products" },
      { name: "Auto Loan", correctBucket: "Loan Products" },
      { name: "Money Market Account", correctBucket: "Deposit Products" },
      { name: "Credit Card", correctBucket: "Loan Products" },
      { name: "Savings Account", correctBucket: "Deposit Products" },
      { name: "Home Equity Line", correctBucket: "Loan Products" }
    ], buckets: ["Deposit Products", "Loan Products"] }
  ]},
  { id: "business-law", name: "Business Law", cat: "Business", icon: "⚖️", desc: "Study contracts, torts, employment law, and the court system.", lessons: [
    { title: "Elements of a Contract", type: "interactive", content: "A valid contract requires: Offer, Acceptance, Consideration, Capacity, and Legality.", activity: "equation-builder", terms: ["Offer", "Acceptance", "Consideration", "Capacity", "Legality"] },
    { title: "Types of Law", type: "sorting", content: "Distinguish between different categories of law.", items: [
      { name: "Murder trial", correctBucket: "Criminal Law" },
      { name: "Breach of contract suit", correctBucket: "Civil Law" },
      { name: "Robbery charge", correctBucket: "Criminal Law" },
      { name: "Personal injury claim", correctBucket: "Civil Law" },
      { name: "Fraud prosecution", correctBucket: "Criminal Law" },
      { name: "Divorce proceedings", correctBucket: "Civil Law" },
      { name: "DUI charge", correctBucket: "Criminal Law" },
      { name: "Property dispute", correctBucket: "Civil Law" }
    ], buckets: ["Criminal Law", "Civil Law"] },
    { title: "Court System", type: "scenario", content: "The US has a dual court system — federal and state — each with trial and appellate levels.", scenarios: [
      { situation: "A dispute between citizens of two different states over $100,000.", correctAction: "Federal Court (Diversity Jurisdiction)", options: ["Federal Court (Diversity Jurisdiction)", "State Trial Court", "US Supreme Court", "Small Claims Court"], explanation: "Federal courts hear cases between citizens of different states when the amount exceeds $75,000." },
      { situation: "A company violates a federal environmental regulation.", correctAction: "Federal Court (Federal Question)", options: ["State Trial Court", "Federal Court (Federal Question)", "County Court", "Arbitration"], explanation: "Cases involving federal laws are heard in federal courts under federal question jurisdiction." }
    ]}
  ]},
  { id: "economics", name: "Economics", cat: "Business", icon: "📈", desc: "Understand micro and macroeconomic principles, supply & demand, and market structures.", lessons: [
    { title: "Supply and Demand", type: "interactive", content: "When demand increases and supply stays the same, prices rise. When supply increases and demand stays the same, prices fall.", activity: "match-pairs", pairs: [
      { term: "Demand Increases", def: "Price goes UP, Quantity goes UP" },
      { term: "Supply Increases", def: "Price goes DOWN, Quantity goes UP" },
      { term: "Demand Decreases", def: "Price goes DOWN, Quantity goes DOWN" },
      { term: "Supply Decreases", def: "Price goes UP, Quantity goes DOWN" }
    ]},
    { title: "Market Structures", type: "sorting", content: "Classify businesses into their correct market structures.", items: [
      { name: "Local electric utility", correctBucket: "Monopoly" },
      { name: "Wheat farmer", correctBucket: "Perfect Competition" },
      { name: "Coca-Cola", correctBucket: "Oligopoly" },
      { name: "Local restaurant", correctBucket: "Monopolistic Competition" },
      { name: "US Postal Service (first-class)", correctBucket: "Monopoly" },
      { name: "Samsung Electronics", correctBucket: "Oligopoly" },
      { name: "Corn farmer", correctBucket: "Perfect Competition" },
      { name: "Hair salon", correctBucket: "Monopolistic Competition" }
    ], buckets: ["Perfect Competition", "Monopolistic Competition", "Oligopoly", "Monopoly"] },
    { title: "GDP & Economic Indicators", type: "scenario", content: "GDP measures the total value of goods and services produced in a country.", scenarios: [
      { situation: "GDP has declined for two consecutive quarters.", correctAction: "The economy is in a recession", options: ["The economy is in a recession", "The economy is booming", "Inflation is rising", "Unemployment is falling"], explanation: "Two consecutive quarters of declining GDP is the technical definition of a recession." },
      { situation: "The Consumer Price Index (CPI) has risen 6% over the past year.", correctAction: "Significant inflation is occurring", options: ["Deflation is occurring", "Significant inflation is occurring", "The economy is in recession", "GDP is declining"], explanation: "A rising CPI indicates that the average price level is increasing — this is inflation." }
    ]}
  ]},
  { id: "marketing", name: "Marketing", cat: "Business", icon: "📣", desc: "Learn the marketing mix, consumer behavior, branding, and digital marketing strategies.", lessons: [
    { title: "The Marketing Mix (4 Ps)", type: "interactive", content: "Product, Price, Place, and Promotion form the foundation of any marketing strategy.", activity: "equation-builder", terms: ["Product", "Price", "Place", "Promotion"] },
    { title: "Consumer Behavior", type: "scenario", content: "Understanding why consumers make purchasing decisions is key to effective marketing.", scenarios: [
      { situation: "A luxury watch brand wants to increase perceived value without changing the product.", correctAction: "Raise the price (prestige pricing)", options: ["Lower the price significantly", "Raise the price (prestige pricing)", "Offer buy-one-get-one deals", "Sell in discount stores"], explanation: "Luxury goods often use prestige pricing — higher prices signal exclusivity and quality." },
      { situation: "A new energy drink needs to reach 18-25 year olds quickly.", correctAction: "Social media influencer campaign", options: ["Newspaper advertisements", "Social media influencer campaign", "Radio commercials", "Direct mail flyers"], explanation: "The target demographic is most effectively reached through social media and influencer marketing." }
    ]},
    { title: "Marketing Concepts", type: "sorting", content: "Sort these marketing activities into the correct category of the marketing mix.", items: [
      { name: "TV Commercial", correctBucket: "Promotion" },
      { name: "Retail store location", correctBucket: "Place" },
      { name: "Discount coupon", correctBucket: "Price" },
      { name: "Product packaging", correctBucket: "Product" },
      { name: "Social media ad", correctBucket: "Promotion" },
      { name: "Online store", correctBucket: "Place" },
      { name: "Bundle pricing", correctBucket: "Price" },
      { name: "Warranty", correctBucket: "Product" }
    ], buckets: ["Product", "Price", "Place", "Promotion"] }
  ]},
  { id: "personal-finance", name: "Personal Finance", cat: "Finance", icon: "💰", desc: "Master budgeting, investing, insurance, taxes, and financial planning.", lessons: [
    { title: "Budgeting Basics", type: "interactive", content: "The 50/30/20 rule: 50% needs, 30% wants, 20% savings. A budget helps you control your money.", activity: "match-pairs", pairs: [
      { term: "Needs (50%)", def: "Rent, groceries, utilities, insurance, minimum payments" },
      { term: "Wants (30%)", def: "Dining out, entertainment, hobbies, subscriptions" },
      { term: "Savings (20%)", def: "Emergency fund, retirement, debt repayment above minimum" },
      { term: "Emergency Fund", def: "3-6 months of living expenses saved for unexpected costs" }
    ]},
    { title: "Investing", type: "sorting", content: "Classify investments by their risk level.", items: [
      { name: "Government bonds", correctBucket: "Low Risk" },
      { name: "Individual stocks", correctBucket: "High Risk" },
      { name: "Index funds", correctBucket: "Medium Risk" },
      { name: "Savings account", correctBucket: "Low Risk" },
      { name: "Cryptocurrency", correctBucket: "High Risk" },
      { name: "Mutual funds", correctBucket: "Medium Risk" },
      { name: "Certificate of Deposit", correctBucket: "Low Risk" },
      { name: "Options trading", correctBucket: "High Risk" }
    ], buckets: ["Low Risk", "Medium Risk", "High Risk"] },
    { title: "Taxes", type: "scenario", content: "Understanding taxes is essential for financial literacy.", scenarios: [
      { situation: "You earned $50,000 this year. The tax brackets are 10% on the first $10,000 and 12% on income from $10,001-$40,525 and 22% on income above $40,525.", correctAction: "$6,663", options: ["$11,000", "$6,663", "$6,000", "$5,500"], explanation: "Taxes are marginal: 10% × $10,000 = $1,000 + 12% × $30,525 = $3,663 + 22% × $9,475 = $2,084.50 ≈ $6,748. The closest answer reflecting progressive taxation." },
      { situation: "Which of these is a pre-tax retirement account?", correctAction: "Traditional 401(k)", options: ["Roth IRA", "Traditional 401(k)", "Brokerage Account", "Savings Account"], explanation: "Traditional 401(k) contributions are made before taxes, reducing your taxable income now." }
    ]}
  ]},
  { id: "entrepreneurship", name: "Entrepreneurship", cat: "Business", icon: "🚀", desc: "Learn startup fundamentals, business planning, funding, and innovation.", lessons: [
    { title: "Business Plan Components", type: "interactive", content: "A business plan is a roadmap for your company. It includes an executive summary, market analysis, financial projections, and more.", activity: "equation-builder", terms: ["Executive Summary", "Market Analysis", "Financial Projections", "Operations Plan", "Marketing Strategy"] },
    { title: "Funding Sources", type: "sorting", content: "Classify different ways entrepreneurs can fund their businesses.", items: [
      { name: "Personal savings", correctBucket: "Self-Funding" },
      { name: "Angel investors", correctBucket: "Equity Financing" },
      { name: "Bank loan", correctBucket: "Debt Financing" },
      { name: "Venture capital", correctBucket: "Equity Financing" },
      { name: "Credit card", correctBucket: "Debt Financing" },
      { name: "Bootstrapping", correctBucket: "Self-Funding" },
      { name: "SBA loan", correctBucket: "Debt Financing" },
      { name: "Crowdfunding equity", correctBucket: "Equity Financing" }
    ], buckets: ["Self-Funding", "Debt Financing", "Equity Financing"] },
    { title: "Startup Decisions", type: "scenario", content: "Entrepreneurs face critical decisions that determine the fate of their business.", scenarios: [
      { situation: "You have a great product idea but limited funds. You need to validate demand before investing heavily.", correctAction: "Build a Minimum Viable Product (MVP)", options: ["Build the full product immediately", "Build a Minimum Viable Product (MVP)", "Take out a large loan", "Hire a full team right away"], explanation: "An MVP lets you test the market with minimal investment, gathering real feedback before scaling." },
      { situation: "Your startup is growing but you're doing everything yourself and getting burned out.", correctAction: "Hire for your weakest areas first", options: ["Keep doing everything yourself", "Hire for your weakest areas first", "Shut down the business", "Outsource everything overseas"], explanation: "Delegating your weakest areas frees you to focus on what you do best while building a sustainable team." }
    ]}
  ]},
  { id: "cyber-security", name: "Cyber Security", cat: "Technology", icon: "🔒", desc: "Study network security, encryption, threat analysis, and security protocols.", lessons: [
    { title: "Types of Cyber Threats", type: "interactive", content: "Cyber threats range from malware and phishing to DDoS attacks and social engineering.", activity: "match-pairs", pairs: [
      { term: "Phishing", def: "Fraudulent emails or messages tricking users into revealing sensitive information" },
      { term: "Ransomware", def: "Malware that encrypts files and demands payment for decryption" },
      { term: "DDoS Attack", def: "Overwhelming a server with traffic to make it unavailable" },
      { term: "Social Engineering", def: "Manipulating people into breaking security procedures" }
    ]},
    { title: "Security Measures", type: "sorting", content: "Categorize security measures by their type.", items: [
      { name: "Firewall", correctBucket: "Technical Controls" },
      { name: "Security policy", correctBucket: "Administrative Controls" },
      { name: "Security camera", correctBucket: "Physical Controls" },
      { name: "Encryption", correctBucket: "Technical Controls" },
      { name: "Employee training", correctBucket: "Administrative Controls" },
      { name: "Locked server room", correctBucket: "Physical Controls" },
      { name: "Antivirus software", correctBucket: "Technical Controls" },
      { name: "Access badges", correctBucket: "Physical Controls" }
    ], buckets: ["Technical Controls", "Administrative Controls", "Physical Controls"] },
    { title: "Incident Response", type: "scenario", content: "When a security breach occurs, a structured response is critical.", scenarios: [
      { situation: "An employee clicks a suspicious link and their computer starts behaving strangely.", correctAction: "Disconnect from the network immediately", options: ["Restart the computer", "Disconnect from the network immediately", "Continue working and monitor", "Delete the email"], explanation: "Isolating the affected device prevents potential malware from spreading across the network." },
      { situation: "You discover that customer data may have been accessed by an unauthorized party.", correctAction: "Follow the incident response plan and notify affected parties", options: ["Cover it up to avoid bad press", "Follow the incident response plan and notify affected parties", "Only fix the vulnerability quietly", "Wait to see if anyone notices"], explanation: "Legal requirements (like GDPR, state breach notification laws) mandate timely notification. Transparency is both ethical and legally required." }
    ]}
  ]},
  { id: "computer-apps", name: "Computer Applications", cat: "Technology", icon: "💻", desc: "Master spreadsheets, word processing, databases, and presentation software.", lessons: [
    { title: "Spreadsheet Functions", type: "interactive", content: "Excel and Google Sheets use formulas and functions to analyze data efficiently.", activity: "match-pairs", pairs: [
      { term: "=VLOOKUP()", def: "Searches for a value in the first column and returns a value in the same row" },
      { term: "=SUMIF()", def: "Adds values that meet a specified condition" },
      { term: "=INDEX(MATCH())", def: "More flexible lookup that can search any column" },
      { term: "=CONCATENATE()", def: "Joins two or more text strings into one" }
    ]},
    { title: "Software Categories", type: "sorting", content: "Classify different software applications.", items: [
      { name: "Microsoft Excel", correctBucket: "Spreadsheet" },
      { name: "Microsoft Word", correctBucket: "Word Processing" },
      { name: "Microsoft Access", correctBucket: "Database" },
      { name: "Google Sheets", correctBucket: "Spreadsheet" },
      { name: "PowerPoint", correctBucket: "Presentation" },
      { name: "Google Docs", correctBucket: "Word Processing" },
      { name: "MySQL", correctBucket: "Database" },
      { name: "Keynote", correctBucket: "Presentation" }
    ], buckets: ["Spreadsheet", "Word Processing", "Database", "Presentation"] }
  ]},
  { id: "coding", name: "Coding & Programming", cat: "Technology", icon: "⌨️", desc: "Learn programming concepts, algorithms, data structures, and problem solving.", lessons: [
    { title: "Programming Concepts", type: "interactive", content: "Understanding core concepts is essential for any programming language.", activity: "match-pairs", pairs: [
      { term: "Variable", def: "A named container that stores a value in memory" },
      { term: "Loop", def: "Repeats a block of code until a condition is met" },
      { term: "Function", def: "A reusable block of code that performs a specific task" },
      { term: "Array", def: "An ordered collection of elements accessed by index" }
    ]},
    { title: "Data Structures", type: "sorting", content: "Classify data structures by their characteristics.", items: [
      { name: "Array", correctBucket: "Linear" },
      { name: "Binary Tree", correctBucket: "Non-Linear" },
      { name: "Linked List", correctBucket: "Linear" },
      { name: "Graph", correctBucket: "Non-Linear" },
      { name: "Stack", correctBucket: "Linear" },
      { name: "Heap", correctBucket: "Non-Linear" },
      { name: "Queue", correctBucket: "Linear" },
      { name: "Hash Table", correctBucket: "Non-Linear" }
    ], buckets: ["Linear", "Non-Linear"] }
  ]},
  { id: "graphic-design", name: "Graphic Design", cat: "Technology", icon: "🎨", desc: "Study design principles, color theory, typography, and visual communication.", lessons: [
    { title: "Design Principles", type: "interactive", content: "Good design follows core principles that guide visual communication.", activity: "match-pairs", pairs: [
      { term: "Balance", def: "Even distribution of visual weight in a composition" },
      { term: "Contrast", def: "Using differences to create visual interest and hierarchy" },
      { term: "Alignment", def: "Placing elements so they line up in a composition" },
      { term: "Proximity", def: "Grouping related items together to show their relationship" }
    ]},
    { title: "Color Theory", type: "sorting", content: "Categorize colors by their type on the color wheel.", items: [
      { name: "Red", correctBucket: "Primary" },
      { name: "Orange", correctBucket: "Secondary" },
      { name: "Blue", correctBucket: "Primary" },
      { name: "Green", correctBucket: "Secondary" },
      { name: "Yellow", correctBucket: "Primary" },
      { name: "Purple", correctBucket: "Secondary" },
      { name: "Red-Orange", correctBucket: "Tertiary" },
      { name: "Blue-Green", correctBucket: "Tertiary" }
    ], buckets: ["Primary", "Secondary", "Tertiary"] }
  ]},
  { id: "management", name: "Management Decision Making", cat: "Business", icon: "🧠", desc: "Develop critical thinking and management skills for business problem solving.", lessons: [
    { title: "Management Functions", type: "interactive", content: "The four functions of management form the management process.", activity: "equation-builder", terms: ["Planning", "Organizing", "Leading", "Controlling"] },
    { title: "Leadership Styles", type: "sorting", content: "Categorize management behaviors by leadership style.", items: [
      { name: "Makes all decisions alone", correctBucket: "Autocratic" },
      { name: "Seeks team input on decisions", correctBucket: "Democratic" },
      { name: "Gives full freedom to employees", correctBucket: "Laissez-faire" },
      { name: "Micromanages every task", correctBucket: "Autocratic" },
      { name: "Holds team votes on major choices", correctBucket: "Democratic" },
      { name: "Provides minimal supervision", correctBucket: "Laissez-faire" }
    ], buckets: ["Autocratic", "Democratic", "Laissez-faire"] }
  ]},
  { id: "hospitality", name: "Hospitality & Event Management", cat: "Business", icon: "🏨", desc: "Learn event planning, hotel operations, tourism, and customer service.", lessons: [
    { title: "Event Planning Process", type: "interactive", content: "Successful events require careful planning through multiple stages.", activity: "equation-builder", terms: ["Research", "Design", "Planning", "Coordination", "Evaluation"] },
    { title: "Hospitality Sectors", type: "sorting", content: "Classify businesses into the correct hospitality sector.", items: [
      { name: "Hilton Hotels", correctBucket: "Lodging" },
      { name: "Olive Garden", correctBucket: "Food & Beverage" },
      { name: "Disney World", correctBucket: "Recreation" },
      { name: "Marriott", correctBucket: "Lodging" },
      { name: "Starbucks", correctBucket: "Food & Beverage" },
      { name: "National Park", correctBucket: "Recreation" }
    ], buckets: ["Lodging", "Food & Beverage", "Recreation"] }
  ]},
  { id: "insurance", name: "Insurance & Risk Management", cat: "Finance", icon: "🛡️", desc: "Understand insurance types, risk assessment, and claims processes.", lessons: [
    { title: "Types of Insurance", type: "interactive", content: "Insurance transfers financial risk from an individual or business to an insurance company.", activity: "match-pairs", pairs: [
      { term: "Term Life", def: "Coverage for a specific period; pays beneficiary if insured dies during term" },
      { term: "Whole Life", def: "Permanent coverage with a cash value component that grows over time" },
      { term: "Liability", def: "Covers legal responsibility for injuries or damage to others" },
      { term: "HMO", def: "Health plan requiring a primary care physician and referrals for specialists" }
    ]},
    { title: "Risk Management", type: "sorting", content: "Classify risk management strategies.", items: [
      { name: "Buying insurance", correctBucket: "Transfer" },
      { name: "Installing fire alarms", correctBucket: "Reduce" },
      { name: "Not entering a risky market", correctBucket: "Avoid" },
      { name: "Setting aside reserve funds", correctBucket: "Retain" },
      { name: "Hiring security guards", correctBucket: "Reduce" },
      { name: "Outsourcing risky operations", correctBucket: "Transfer" }
    ], buckets: ["Avoid", "Reduce", "Transfer", "Retain"] }
  ]},
  { id: "intl-business", name: "International Business", cat: "Business", icon: "🌍", desc: "Explore global trade, cultural factors, exchange rates, and international markets.", lessons: [
    { title: "Trade Concepts", type: "interactive", content: "International trade involves exchanging goods and services across national borders.", activity: "match-pairs", pairs: [
      { term: "Tariff", def: "A tax on imported goods that raises their price" },
      { term: "Quota", def: "A limit on the quantity of a good that can be imported" },
      { term: "Trade Surplus", def: "When a country exports more than it imports" },
      { term: "Exchange Rate", def: "The price of one currency expressed in terms of another" }
    ]},
    { title: "Trade Agreements", type: "sorting", content: "Classify international organizations by their primary function.", items: [
      { name: "WTO", correctBucket: "Trade Regulation" },
      { name: "World Bank", correctBucket: "Development Aid" },
      { name: "IMF", correctBucket: "Financial Stability" },
      { name: "USMCA", correctBucket: "Trade Regulation" },
      { name: "UNICEF", correctBucket: "Development Aid" },
      { name: "Federal Reserve", correctBucket: "Financial Stability" }
    ], buckets: ["Trade Regulation", "Development Aid", "Financial Stability"] }
  ]},
  { id: "sports-mgmt", name: "Sports & Entertainment Mgmt", cat: "Business", icon: "🏟️", desc: "Study sports marketing, event operations, licensing, and entertainment business.", lessons: [
    { title: "Revenue Streams", type: "sorting", content: "Classify revenue sources in sports and entertainment.", items: [
      { name: "Season tickets", correctBucket: "Direct Revenue" },
      { name: "Jersey sponsorship", correctBucket: "Sponsorship" },
      { name: "TV broadcast rights", correctBucket: "Media Rights" },
      { name: "Concession sales", correctBucket: "Direct Revenue" },
      { name: "Stadium naming rights", correctBucket: "Sponsorship" },
      { name: "Streaming deals", correctBucket: "Media Rights" }
    ], buckets: ["Direct Revenue", "Sponsorship", "Media Rights"] }
  ]},
  { id: "business-comm", name: "Business Communication", cat: "Communication", icon: "✉️", desc: "Master professional writing, presentations, and interpersonal communication.", lessons: [
    { title: "Communication Types", type: "sorting", content: "Classify different forms of business communication.", items: [
      { name: "Company memo", correctBucket: "Written" },
      { name: "Sales pitch", correctBucket: "Verbal" },
      { name: "Body language", correctBucket: "Nonverbal" },
      { name: "Email", correctBucket: "Written" },
      { name: "Phone call", correctBucket: "Verbal" },
      { name: "Eye contact", correctBucket: "Nonverbal" }
    ], buckets: ["Written", "Verbal", "Nonverbal"] }
  ]},
  { id: "supply-chain", name: "Supply Chain Management", cat: "Business", icon: "🔗", desc: "Learn logistics, inventory management, procurement, and distribution.", lessons: [
    { title: "Supply Chain Stages", type: "interactive", content: "A supply chain includes all steps from raw materials to the final customer.", activity: "equation-builder", terms: ["Suppliers", "Manufacturing", "Distribution", "Retail", "Customer"] },
    { title: "Inventory Methods", type: "interactive", content: "Different inventory valuation methods affect financial statements.", activity: "match-pairs", pairs: [
      { term: "FIFO", def: "First items purchased are the first sold; ending inventory reflects recent costs" },
      { term: "LIFO", def: "Last items purchased are the first sold; can reduce taxable income in rising prices" },
      { term: "Just-in-Time", def: "Inventory arrives exactly when needed, minimizing storage costs" },
      { term: "EOQ", def: "Economic Order Quantity — optimal order size to minimize total inventory costs" }
    ]}
  ]},
  { id: "political-science", name: "Political Science", cat: "Business", icon: "🏛️", desc: "Study government systems, political processes, public policy, and civic engagement.", lessons: [
    { title: "Branches of Government", type: "sorting", content: "Classify the powers and responsibilities of each branch.", items: [
      { name: "Passes laws", correctBucket: "Legislative" },
      { name: "Enforces laws", correctBucket: "Executive" },
      { name: "Interprets laws", correctBucket: "Judicial" },
      { name: "Approves the budget", correctBucket: "Legislative" },
      { name: "Commander-in-Chief", correctBucket: "Executive" },
      { name: "Declares laws unconstitutional", correctBucket: "Judicial" }
    ], buckets: ["Legislative", "Executive", "Judicial"] }
  ]},
  { id: "securities", name: "Securities & Investments", cat: "Finance", icon: "📉", desc: "Learn about stocks, bonds, mutual funds, market analysis, and portfolio management.", lessons: [
    { title: "Investment Types", type: "interactive", content: "Different securities carry different levels of risk and return.", activity: "match-pairs", pairs: [
      { term: "Common Stock", def: "Ownership shares with voting rights and variable dividends" },
      { term: "Preferred Stock", def: "Ownership shares with fixed dividends but typically no voting rights" },
      { term: "Corporate Bond", def: "A loan to a company that pays fixed interest over time" },
      { term: "Mutual Fund", def: "A pooled investment vehicle managed by a professional" }
    ]},
    { title: "Market Concepts", type: "sorting", content: "Classify market activities and concepts.", items: [
      { name: "IPO", correctBucket: "Primary Market" },
      { name: "NYSE trading", correctBucket: "Secondary Market" },
      { name: "New bond issuance", correctBucket: "Primary Market" },
      { name: "Buying stocks on Robinhood", correctBucket: "Secondary Market" },
      { name: "Company's first stock offering", correctBucket: "Primary Market" },
      { name: "Selling mutual fund shares", correctBucket: "Secondary Market" }
    ], buckets: ["Primary Market", "Secondary Market"] }
  ]},
  { id: "social-media", name: "Social Media Strategies", cat: "Communication", icon: "📱", desc: "Study social media marketing, analytics, content strategy, and digital branding.", lessons: [
    { title: "Platform Strategies", type: "interactive", content: "Each social media platform has unique characteristics and audience demographics.", activity: "match-pairs", pairs: [
      { term: "LinkedIn", def: "B2B networking, professional content, thought leadership" },
      { term: "TikTok", def: "Short-form video, Gen Z audience, viral trends" },
      { term: "Instagram", def: "Visual storytelling, lifestyle brands, influencer marketing" },
      { term: "X (Twitter)", def: "Real-time updates, customer service, news and commentary" }
    ]}
  ]},
  { id: "ux-design", name: "UX Design", cat: "Technology", icon: "🖌️", desc: "Learn user research, wireframing, prototyping, and usability testing.", lessons: [
    { title: "UX Principles", type: "interactive", content: "Good UX design puts the user at the center of every decision.", activity: "match-pairs", pairs: [
      { term: "Usability", def: "How easy and efficient a product is to use" },
      { term: "Accessibility", def: "Ensuring the product can be used by people of all abilities" },
      { term: "Information Architecture", def: "Organizing and structuring content for easy navigation" },
      { term: "User Persona", def: "A fictional representation of your target user based on research" }
    ]}
  ]},
  { id: "advertising", name: "Advertising", cat: "Communication", icon: "📺", desc: "Learn advertising strategies, media planning, and campaign development.", lessons: [
    { title: "Ad Types & Media", type: "sorting", content: "Classify advertising methods by their media channel.", items: [
      { name: "Billboard", correctBucket: "Out-of-Home" },
      { name: "Google Ads", correctBucket: "Digital" },
      { name: "Magazine spread", correctBucket: "Print" },
      { name: "Bus wrap", correctBucket: "Out-of-Home" },
      { name: "Facebook Ads", correctBucket: "Digital" },
      { name: "Newspaper ad", correctBucket: "Print" }
    ], buckets: ["Digital", "Print", "Out-of-Home"] }
  ]},
  { id: "business-ethics", name: "Business Ethics", cat: "Business", icon: "🤝", desc: "Explore ethical decision-making, corporate responsibility, and professional conduct.", lessons: [
    { title: "Ethical Frameworks", type: "interactive", content: "Different ethical frameworks guide business decision-making.", activity: "match-pairs", pairs: [
      { term: "Utilitarianism", def: "Choose the action that produces the greatest good for the greatest number" },
      { term: "Deontology", def: "Follow moral rules and duties regardless of consequences" },
      { term: "Virtue Ethics", def: "Focus on developing good character traits and moral virtues" },
      { term: "Stakeholder Theory", def: "Consider the interests of all affected parties, not just shareholders" }
    ]},
    { title: "Ethical Scenarios", type: "scenario", content: "Business ethics involves navigating complex situations with competing interests.", scenarios: [
      { situation: "Your company discovers a product defect that hasn't caused injuries yet, but a recall would be very expensive.", correctAction: "Issue a voluntary recall immediately", options: ["Wait to see if injuries occur", "Issue a voluntary recall immediately", "Quietly fix it in new production only", "Blame the supplier"], explanation: "Ethical and legal obligations require prioritizing consumer safety. A voluntary recall also protects brand reputation long-term." },
      { situation: "A competitor's employee offers to share their company's confidential pricing strategy with you.", correctAction: "Decline and report the approach", options: ["Accept — it's their choice to share", "Decline and report the approach", "Accept but don't use it", "Ask for more details first"], explanation: "Accepting trade secrets is unethical and potentially illegal. The ethical choice is to decline and may require reporting." }
    ]}
  ]},
];

const CATEGORIES = ["All", "Finance", "Business", "Technology", "Communication"];

// ─── Particle System ───
function Particles() {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 3 + 1, duration: Math.random() * 20 + 15,
      delay: Math.random() * -20, opacity: Math.random() * 0.3 + 0.05
    }))
  );
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
          width: p.size, height: p.size, borderRadius: "50%",
          background: p.id % 3 === 0 ? "#3B82F6" : p.id % 3 === 1 ? "#F59E0B" : "#6366F1",
          opacity: p.opacity,
          animation: `floatParticle ${p.duration}s ease-in-out ${p.delay}s infinite`
        }} />
      ))}
    </div>
  );
}

// ─── FBLA Logo ───
function FBLALogo({ size = 48 }) {
  return (
    <img 
      src="/fbla-logo.png" 
      alt="FBLA Logo" 
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}

// ─── Bridgeland Logo ───
function BridgelandLogo({ size = 48 }) {
  return (
    <img 
      src="/bhs-logo.png" 
      alt="Bridgeland Bears Logo" 
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}

// ─── Sorting Activity ───
function SortingActivity({ lesson, onComplete }) {
  const [items, setItems] = useState(() =>
    [...lesson.items].sort(() => Math.random() - 0.5).map((it, i) => ({ ...it, id: i, placed: null }))
  );
  const [dragItem, setDragItem] = useState(null);
  const [results, setResults] = useState(null);
  const [hoveredBucket, setHoveredBucket] = useState(null);

  const unplaced = items.filter(i => i.placed === null);
  const checkAnswers = () => {
    const correct = items.filter(i => i.placed === i.correctBucket).length;
    setResults({ correct, total: items.length });
    if (correct === items.length) setTimeout(() => onComplete(100), 1500);
    else setTimeout(() => onComplete(Math.round((correct / items.length) * 100)), 1500);
  };
  const resetAll = () => {
    setItems(prev => prev.map(i => ({ ...i, placed: null })));
    setResults(null);
  };

  return (
    <div>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20, lineHeight: 1.6 }}>{lesson.content}</p>
      {/* Unplaced items */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24, minHeight: 44 }}>
        {unplaced.map(item => (
          <div key={item.id} draggable
            onDragStart={() => setDragItem(item.id)}
            onDragEnd={() => setDragItem(null)}
            onClick={() => {
              if (dragItem === null) setDragItem(item.id);
              else setDragItem(null);
            }}
            style={{
              padding: "8px 16px", borderRadius: 10,
              background: dragItem === item.id ? "var(--accent)" : "var(--card-bg)",
              color: dragItem === item.id ? "white" : "var(--text)",
              border: `2px solid ${dragItem === item.id ? "var(--accent)" : "var(--border)"}`,
              cursor: "grab", fontSize: 14, fontWeight: 600,
              transition: "all 0.2s", userSelect: "none",
              transform: dragItem === item.id ? "scale(1.05)" : "scale(1)",
              boxShadow: dragItem === item.id ? "0 4px 20px rgba(59,130,246,0.3)" : "none"
            }}>
            {item.name}
          </div>
        ))}
        {unplaced.length === 0 && !results && (
          <div style={{ color: "var(--text-secondary)", fontStyle: "italic", fontSize: 14 }}>
            All items sorted! Click "Check Answers" below.
          </div>
        )}
      </div>
      {/* Buckets */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(lesson.buckets.length, 3)}, 1fr)`, gap: 16, marginBottom: 24 }}>
        {lesson.buckets.map(bucket => {
          const bucketItems = items.filter(i => i.placed === bucket);
          const isHovered = hoveredBucket === bucket;
          return (
            <div key={bucket}
              onDragOver={e => { e.preventDefault(); setHoveredBucket(bucket); }}
              onDragLeave={() => setHoveredBucket(null)}
              onDrop={e => {
                e.preventDefault();
                if (dragItem !== null) {
                  setItems(prev => prev.map(i => i.id === dragItem ? { ...i, placed: bucket } : i));
                  setDragItem(null);
                  setHoveredBucket(null);
                }
              }}
              onClick={() => {
                if (dragItem !== null) {
                  setItems(prev => prev.map(i => i.id === dragItem ? { ...i, placed: bucket } : i));
                  setDragItem(null);
                }
              }}
              style={{
                minHeight: 140, borderRadius: 14, padding: 16,
                background: isHovered ? "rgba(59,130,246,0.1)" : "var(--card-bg)",
                border: `2px dashed ${isHovered ? "var(--accent)" : results ? "var(--border)" : "var(--border)"}`,
                transition: "all 0.2s"
              }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "var(--accent)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
                {bucket}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {bucketItems.map(item => (
                  <div key={item.id} style={{
                    padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    background: results
                      ? item.placed === item.correctBucket ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)"
                      : "rgba(59,130,246,0.1)",
                    color: results
                      ? item.placed === item.correctBucket ? "#22c55e" : "#ef4444"
                      : "var(--text)",
                    border: `1px solid ${results ? (item.placed === item.correctBucket ? "#22c55e33" : "#ef444433") : "transparent"}`,
                    cursor: results ? "default" : "pointer",
                    display: "flex", justifyContent: "space-between", alignItems: "center"
                  }}
                    onClick={() => {
                      if (!results) setItems(prev => prev.map(i => i.id === item.id ? { ...i, placed: null } : i));
                    }}>
                    <span>{item.name}</span>
                    {results && (
                      <span>{item.placed === item.correctBucket ? "✓" : `→ ${item.correctBucket}`}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {results ? (
        <div style={{ textAlign: "center" }}>
          <div style={{
            fontSize: 20, fontWeight: 800, marginBottom: 12,
            color: results.correct === results.total ? "#22c55e" : results.correct > results.total / 2 ? "#F59E0B" : "#ef4444"
          }}>
            {results.correct}/{results.total} Correct! {results.correct === results.total ? "🎉 Perfect!" : "Keep practicing!"}
          </div>
          <button onClick={resetAll} style={{
            padding: "10px 28px", borderRadius: 10, border: "none",
            background: "var(--accent)", color: "white", fontWeight: 700, cursor: "pointer", fontSize: 14
          }}>Try Again</button>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          <button onClick={checkAnswers} disabled={unplaced.length > 0} style={{
            padding: "10px 28px", borderRadius: 10, border: "none",
            background: unplaced.length > 0 ? "var(--border)" : "var(--accent)",
            color: unplaced.length > 0 ? "var(--text-secondary)" : "white",
            fontWeight: 700, cursor: unplaced.length > 0 ? "not-allowed" : "pointer", fontSize: 14
          }}>Check Answers</button>
        </div>
      )}
    </div>
  );
}

// ─── Match Pairs Activity ───
function MatchPairsActivity({ lesson, onComplete }) {
  const { pairs } = lesson.activity === "match-pairs" ? lesson : { pairs: lesson.pairs };
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [shuffledDefs] = useState(() => [...pairs].sort(() => Math.random() - 0.5));

  const handleDefClick = (defIdx) => {
    if (selectedTerm === null) return;
    const termPair = pairs[selectedTerm];
    const defPair = shuffledDefs[defIdx];
    if (termPair.term === defPair.term) {
      setMatched(prev => [...prev, termPair.term]);
      setSelectedTerm(null);
      if (matched.length + 1 === pairs.length) setTimeout(() => onComplete(100), 1000);
    } else {
      setWrong(defIdx);
      setTimeout(() => setWrong(null), 600);
    }
  };

  return (
    <div>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20, lineHeight: 1.6 }}>{lesson.content}</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Terms</div>
          {pairs.map((p, i) => {
            const isMatched = matched.includes(p.term);
            return (
              <button key={i} onClick={() => !isMatched && setSelectedTerm(i)}
                style={{
                  padding: "12px 16px", borderRadius: 10, textAlign: "left",
                  border: `2px solid ${selectedTerm === i ? "var(--accent)" : isMatched ? "#22c55e33" : "var(--border)"}`,
                  background: isMatched ? "rgba(34,197,94,0.08)" : selectedTerm === i ? "rgba(59,130,246,0.1)" : "var(--card-bg)",
                  color: isMatched ? "#22c55e" : "var(--text)",
                  fontWeight: 700, fontSize: 14, cursor: isMatched ? "default" : "pointer",
                  opacity: isMatched ? 0.6 : 1, transition: "all 0.2s",
                  textDecoration: isMatched ? "line-through" : "none"
                }}>
                {isMatched && "✓ "}{p.term}
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#F59E0B", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Definitions</div>
          {shuffledDefs.map((p, i) => {
            const isMatched = matched.includes(p.term);
            const isWrong = wrong === i;
            return (
              <button key={i} onClick={() => !isMatched && handleDefClick(i)}
                style={{
                  padding: "12px 16px", borderRadius: 10, textAlign: "left",
                  border: `2px solid ${isWrong ? "#ef4444" : isMatched ? "#22c55e33" : "var(--border)"}`,
                  background: isWrong ? "rgba(239,68,68,0.1)" : isMatched ? "rgba(34,197,94,0.08)" : "var(--card-bg)",
                  color: isMatched ? "#22c55e" : "var(--text-secondary)",
                  fontWeight: 500, fontSize: 13, cursor: isMatched ? "default" : "pointer",
                  opacity: isMatched ? 0.6 : 1, transition: "all 0.2s",
                  animation: isWrong ? "shake 0.4s ease" : "none"
                }}>
                {isMatched && "✓ "}{p.def}
              </button>
            );
          })}
        </div>
      </div>
      {matched.length === pairs.length && (
        <div style={{ textAlign: "center", marginTop: 24, fontSize: 20, fontWeight: 800, color: "#22c55e" }}>
          🎉 All Matched! Great job!
        </div>
      )}
    </div>
  );
}

// ─── Equation Builder Activity ───
function EquationBuilderActivity({ lesson, onComplete }) {
  const { terms } = lesson;
  const [placed, setPlaced] = useState([]);
  const [available, setAvailable] = useState(() => [...terms].sort(() => Math.random() - 0.5));
  const [done, setDone] = useState(false);

  const addTerm = (term) => {
    setPlaced(prev => [...prev, term]);
    setAvailable(prev => prev.filter(t => t !== term));
  };
  const removeTerm = (idx) => {
    const term = placed[idx];
    setPlaced(prev => prev.filter((_, i) => i !== idx));
    setAvailable(prev => [...prev, term]);
  };
  const check = () => {
    const correct = JSON.stringify(placed) === JSON.stringify(terms);
    if (correct) { setDone(true); setTimeout(() => onComplete(100), 1000); }
    else {
      setAvailable([...terms].sort(() => Math.random() - 0.5));
      setPlaced([]);
    }
  };

  return (
    <div>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20, lineHeight: 1.6 }}>{lesson.content}</p>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-secondary)", marginBottom: 8 }}>
        Arrange these in the correct order:
      </div>
      {/* Drop zone */}
      <div style={{
        minHeight: 60, borderRadius: 14, padding: 16, marginBottom: 20,
        border: `2px dashed ${done ? "#22c55e" : "var(--border)"}`,
        background: done ? "rgba(34,197,94,0.05)" : "var(--card-bg)",
        display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center"
      }}>
        {placed.length === 0 && <span style={{ color: "var(--text-secondary)", fontStyle: "italic", fontSize: 14 }}>Click terms below to place them here...</span>}
        {placed.map((t, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span style={{ color: "var(--accent)", fontWeight: 900, fontSize: 18 }}>→</span>}
            <button onClick={() => !done && removeTerm(i)} style={{
              padding: "8px 18px", borderRadius: 10, border: `2px solid ${done ? "#22c55e" : "var(--accent)"}`,
              background: done ? "rgba(34,197,94,0.1)" : "rgba(59,130,246,0.1)",
              color: done ? "#22c55e" : "var(--accent)", fontWeight: 700, fontSize: 14,
              cursor: done ? "default" : "pointer"
            }}>{done && "✓ "}{t}</button>
          </React.Fragment>
        ))}
      </div>
      {/* Available terms */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {available.map((t, i) => (
          <button key={i} onClick={() => addTerm(t)} style={{
            padding: "8px 18px", borderRadius: 10,
            border: "2px solid var(--border)", background: "var(--card-bg)",
            color: "var(--text)", fontWeight: 600, fontSize: 14, cursor: "pointer",
            transition: "all 0.2s"
          }}>{t}</button>
        ))}
      </div>
      {!done && placed.length === terms.length && (
        <button onClick={check} style={{
          padding: "10px 28px", borderRadius: 10, border: "none",
          background: "var(--accent)", color: "white", fontWeight: 700, cursor: "pointer", fontSize: 14
        }}>Check Order</button>
      )}
      {done && (
        <div style={{ textAlign: "center", fontSize: 20, fontWeight: 800, color: "#22c55e" }}>
          🎉 Perfect order!
        </div>
      )}
    </div>
  );
}

// ─── Scenario Activity ───
function ScenarioActivity({ lesson, onComplete }) {
  const scenarios = lesson.scenarios;
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const sc = scenarios[current];
  const handleSelect = (option) => {
    if (selected) return;
    setSelected(option);
    setShowExplanation(true);
    if (option === sc.correctAction || option === sc.correctDebit) {
      setScore(prev => prev + 1);
    }
  };
  const next = () => {
    if (current + 1 < scenarios.length) {
      setCurrent(prev => prev + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      onComplete(Math.round(((score + (selected === (sc.correctAction || sc.correctDebit) ? 1 : 0)) / scenarios.length) * 100));
    }
  };

  const options = sc.options || [sc.correctDebit, sc.correctCredit, "Accounts Payable", "Owner's Equity"];

  return (
    <div>
      <p style={{ color: "var(--text-secondary)", marginBottom: 16, lineHeight: 1.6 }}>{lesson.content}</p>
      {/* Progress */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {scenarios.map((_, i) => (
          <div key={i} style={{
            height: 4, flex: 1, borderRadius: 2,
            background: i < current ? "#22c55e" : i === current ? "var(--accent)" : "var(--border)",
            transition: "all 0.3s"
          }} />
        ))}
      </div>
      {/* Scenario Card */}
      <div style={{
        padding: 24, borderRadius: 16, marginBottom: 20,
        background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(99,102,241,0.08))",
        border: "1px solid var(--border)"
      }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
          Scenario {current + 1} of {scenarios.length}
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)", lineHeight: 1.5 }}>
          {sc.situation}
        </div>
      </div>
      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
        {options.map((opt, i) => {
          const isCorrect = opt === (sc.correctAction || sc.correctDebit);
          const isSelected = selected === opt;
          return (
            <button key={i} onClick={() => handleSelect(opt)} style={{
              padding: "14px 20px", borderRadius: 12, textAlign: "left",
              border: `2px solid ${showExplanation ? (isCorrect ? "#22c55e" : isSelected ? "#ef4444" : "var(--border)") : isSelected ? "var(--accent)" : "var(--border)"}`,
              background: showExplanation
                ? isCorrect ? "rgba(34,197,94,0.08)" : isSelected ? "rgba(239,68,68,0.08)" : "var(--card-bg)"
                : "var(--card-bg)",
              color: "var(--text)", fontWeight: 600, fontSize: 14,
              cursor: selected ? "default" : "pointer", transition: "all 0.2s"
            }}>
              <span style={{ marginRight: 10, opacity: 0.5 }}>{String.fromCharCode(65 + i)}.</span>
              {opt}
              {showExplanation && isCorrect && " ✓"}
              {showExplanation && isSelected && !isCorrect && " ✗"}
            </button>
          );
        })}
      </div>
      {/* Explanation */}
      {showExplanation && sc.explanation && (
        <div style={{
          padding: 16, borderRadius: 12, marginBottom: 20,
          background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)"
        }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#F59E0B", marginBottom: 6 }}>💡 EXPLANATION</div>
          <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{sc.explanation}</div>
        </div>
      )}
      {showExplanation && (
        <button onClick={next} style={{
          padding: "10px 28px", borderRadius: 10, border: "none",
          background: "var(--accent)", color: "white", fontWeight: 700, cursor: "pointer", fontSize: 14
        }}>{current + 1 < scenarios.length ? "Next Scenario →" : "Complete! 🎉"}</button>
      )}
    </div>
  );
}

// ─── AI Tutor Chat ───
function AITutor({ eventName, eventDesc }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: `Hey! 👋 I'm your FBLA study tutor for **${eventName}**. Ask me anything about this event and I'll help you understand it. I'm here to teach, not give away answers — so let's learn together!` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const conversationHistory = [
        ...messages.filter(m => m.role !== "system").map(m => ({
          role: m.role, content: m.content
        })),
        { role: "user", content: userMsg }
      ];

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are an FBLA study tutor specialized in the event: "${eventName}" — ${eventDesc}. 
          
Your job is to TEACH the student. Explain concepts clearly with examples. Be encouraging and supportive. Use simple language. 

CRITICAL RULES:
- NEVER give direct answers to competition questions. Instead, guide the student to understand the concept so they can find the answer themselves.
- DO NOT provide sample test questions or answers.
- Focus on explaining WHY things work the way they do.
- Use real-world examples and analogies.
- Keep responses concise (2-4 paragraphs max).
- Use bold for key terms.
- Be enthusiastic and encouraging!`,
          messages: conversationHistory
        })
      });
      const data = await response.json();
      const text = data.content?.map(i => i.text || "").join("\n") || "Sorry, I had trouble thinking about that. Try asking again!";
      setMessages(prev => [...prev, { role: "assistant", content: text }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "Hmm, I'm having connection issues. Make sure you're online and try again!" }]);
    }
    setLoading(false);
  };

  const renderMsg = (text) => {
    return text.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} style={{ color: "var(--accent)" }}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column", height: 420, borderRadius: 16,
      border: "1px solid var(--border)", overflow: "hidden", background: "var(--bg)"
    }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px", background: "linear-gradient(135deg, #00529B, #1a365d)",
        display: "flex", alignItems: "center", gap: 10
      }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,215,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🤖</div>
        <div>
          <div style={{ color: "white", fontWeight: 700, fontSize: 14 }}>FBLA Study Tutor</div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>Powered by AI • Ask anything!</div>
        </div>
      </div>
      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            alignSelf: m.role === "user" ? "flex-end" : "flex-start",
            maxWidth: "85%", padding: "10px 14px", borderRadius: 14,
            background: m.role === "user"
              ? "linear-gradient(135deg, var(--accent), #6366F1)"
              : "var(--card-bg)",
            color: m.role === "user" ? "white" : "var(--text)",
            fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap",
            border: m.role === "user" ? "none" : "1px solid var(--border)"
          }}>
            {renderMsg(m.content)}
          </div>
        ))}
        {loading && (
          <div style={{
            alignSelf: "flex-start", padding: "10px 14px", borderRadius: 14,
            background: "var(--card-bg)", border: "1px solid var(--border)"
          }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: "50%", background: "var(--accent)",
                  animation: `pulse 1s ease-in-out ${i * 0.15}s infinite`
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      {/* Input */}
      <div style={{ padding: 12, borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Ask me anything about this event..."
          style={{
            flex: 1, padding: "10px 14px", borderRadius: 10,
            border: "1px solid var(--border)", background: "var(--card-bg)",
            color: "var(--text)", fontSize: 14, outline: "none"
          }} />
        <button onClick={sendMessage} disabled={loading || !input.trim()} style={{
          padding: "10px 20px", borderRadius: 10, border: "none",
          background: loading || !input.trim() ? "var(--border)" : "var(--accent)",
          color: "white", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontSize: 14
        }}>Send</button>
      </div>
    </div>
  );
}

// ─── Lesson View ───
function LessonView({ event, lesson, lessonIdx, onBack, onComplete }) {
  const [completed, setCompleted] = useState(false);

  const handleComplete = (score) => {
    setCompleted(true);
    onComplete(lessonIdx, score);
  };

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <button onClick={onBack} style={{
        display: "flex", alignItems: "center", gap: 6, marginBottom: 20,
        background: "none", border: "none", color: "var(--accent)",
        fontWeight: 700, cursor: "pointer", fontSize: 14, padding: 0
      }}>← Back to {event.name}</button>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: "var(--text)", marginBottom: 6 }}>{lesson.title}</h2>
      <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 24, textTransform: "uppercase", letterSpacing: 1, fontWeight: 700 }}>
        {lesson.type === "sorting" ? "🎯 Sorting Challenge" : lesson.type === "scenario" ? "🎬 Scenario Based" : lesson.activity === "match-pairs" ? "🔗 Match Pairs" : "🧩 Build It"}
      </div>
      {lesson.type === "sorting" ? (
        <SortingActivity lesson={lesson} onComplete={handleComplete} />
      ) : lesson.type === "scenario" ? (
        <ScenarioActivity lesson={lesson} onComplete={handleComplete} />
      ) : lesson.activity === "match-pairs" ? (
        <MatchPairsActivity lesson={lesson} onComplete={handleComplete} />
      ) : (
        <EquationBuilderActivity lesson={lesson} onComplete={handleComplete} />
      )}
    </div>
  );
}

// ─── Past Winners View ───
function PastWinnersView({ event }) {
  const getSpotlight = () => {
    if (event.cat === "Technology") {
      return {
        type: "Project Breakdown",
        title: "National Winning Tech Project Structure",
        content: "Top-tier technology projects in this category consistently excel in three core structural areas:\n\n1. Real-World Application: The project isn't just theoretical; it actively solves a concrete, measurable problem using appropriate technological tools.\n2. Flawless Execution: Technical implementations (like code or design files) are highly modular, fully accessible (WCAG compliant), and the user experience is frictionless.\n3. Comprehensive Documentation: Judges heavily weight detailed technical documentation, including wireframes, logic flowcharts, and rigorous testing methodologies.",
      };
    } else if (event.cat === "Business" || event.cat === "Finance") {
      return {
        type: "Objective Strategy",
        title: "How to Ace the Objective Component",
        content: "For objective-heavy events or financial plans, past national winners utilize these structural strategies:\n\n1. Mastering the FBLA Format: Tests and rubrics pull from specific competency banks. Competitors meticulously review the official guidelines to ensure every rubric point is clearly addressed.\n2. Data-Backed Decisions: Business plans that win do not guess. Every projection is backed by cited industry research, realistic market data, and clear mathematical forecasting.\n3. Broad Application: Students don't just memorize definitions; they understand how to apply them to case studies, as judges test heavily on situational knowledge and risk mitigation.",
      };
    } else {
      return {
        type: "Presentation Spotlight",
        title: "The Anatomy of a Winning Presentation",
        content: "Presentations that make it to the National stage share these structural traits:\n\n1. Professional Presence: Business professional attire is strictly enforced, but true winners bring an authoritative, confident presence. Eye contact is distributed evenly among judges without relying on note cards.\n2. Visual Storytelling: Slides are not scripts. They use high-quality graphics, charts, and minimal text to supplement the speaker rather than replace them.\n3. Handling Q&A: The most critical part of the rubric. Winners anticipate highly technical questions about their methodology and have practiced, concise answers ready.",
      };
    }
  };

  const spotlight = getSpotlight();

  return (
    <div style={{ animation: "fadeIn 0.3s ease", paddingBottom: 40 }}>
      {/* Dynamic YouTube Presentation Examples */}
      {event.id === "entrepreneurship" && (
        <div style={{ marginBottom: 28, padding: 24, borderRadius: 16, background: "var(--card-bg)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent-gold)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            Real Presentation Example
          </div>
          <h4 style={{ fontSize: 20, fontWeight: 800, color: "var(--text)", marginBottom: 16 }}>Watch a National Finals Presentation</h4>
          <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: 12 }}>
            <iframe 
              src="https://www.youtube.com/embed/L1-uOmsx3T0" 
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }} 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen 
              title="FBLA Entrepreneurship/Business Plan Presentation"
            />
          </div>
          <div style={{ marginTop: 12, fontSize: 14, color: "var(--text-secondary)" }}>Note: This publicly available presentation showcases the expected level of professionalism, pacing, and visual aid usage at the National level. Notice how the speakers do not read directly off the slides.</div>
        </div>
      )}

      {event.id === "graphic-design" && (
        <div style={{ marginBottom: 28, padding: 24, borderRadius: 16, background: "var(--card-bg)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent-gold)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            Real Presentation Example
          </div>
          <h4 style={{ fontSize: 20, fontWeight: 800, color: "var(--text)", marginBottom: 16 }}>Watch a National Finals Presentation</h4>
          <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: 12 }}>
            <iframe 
              src="https://www.youtube.com/embed/1pZ2iFzH_-8" 
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }} 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen 
              title="FBLA Design Presentation"
            />
          </div>
          <div style={{ marginTop: 12, fontSize: 14, color: "var(--text-secondary)" }}>Note: This presentation demonstrates how to technically explain your design process while clearly communicating the business value of the deliverables to the judges.</div>
        </div>
      )}

      <div style={{
        padding: 24, borderRadius: 16, background: "var(--card-bg)", border: "1px solid var(--border)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.03)"
      }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent-gold)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
          {spotlight.type}
        </div>
        <h4 style={{ fontSize: 20, fontWeight: 800, color: "var(--text)", marginBottom: 16 }}>{spotlight.title}</h4>
        
        <div style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, whiteSpace: "pre-wrap", marginBottom: 20 }}>
          {spotlight.content}
        </div>

        <div style={{ padding: 16, borderRadius: 12, background: "rgba(59,130,246,0.05)", border: "1px solid rgba(59,130,246,0.1)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)", marginBottom: 4 }}>📌 Note on Privacy & Ideas</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            To protect student privacy and ensure completely original work, actual project files are not publicly disclosed by FBLA National. The strategies above are distilled from analyzing historical winning rubrics to teach you <i>how</i> to structure a winning project, rather than giving you a direct idea for one.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Event Detail View ───
function EventDetail({ event, onBack }) {
  const [activeLessonIdx, setActiveLessonIdx] = useState(null);
  const [completedLessons, setCompletedLessons] = useState({});
  const [showChat, setShowChat] = useState(false);
  const [activeTab, setActiveTab] = useState("lessons");

  const handleLessonComplete = (idx, score) => {
    setCompletedLessons(prev => ({ ...prev, [idx]: score }));
  };

  if (activeLessonIdx !== null) {
    return (
      <LessonView
        event={event}
        lesson={event.lessons[activeLessonIdx]}
        lessonIdx={activeLessonIdx}
        onBack={() => setActiveLessonIdx(null)}
        onComplete={handleLessonComplete}
      />
    );
  }

  const totalLessons = event.lessons.length;
  const completedCount = Object.keys(completedLessons).length;
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <button onClick={onBack} style={{
        display: "flex", alignItems: "center", gap: 6, marginBottom: 20,
        background: "none", border: "none", color: "var(--accent)",
        fontWeight: 700, cursor: "pointer", fontSize: 14, padding: 0
      }}>← Back to Events</button>

      {/* Event Header */}
      <div style={{
        padding: 32, borderRadius: 20, marginBottom: 28,
        background: "linear-gradient(135deg, rgba(0,82,155,0.12), rgba(200,169,81,0.12))",
        border: "1px solid var(--border)", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: -20, right: -20, fontSize: 100, opacity: 0.06
        }}>{event.icon}</div>
        <div style={{ fontSize: 48, marginBottom: 12 }}>{event.icon}</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: "var(--text)", marginBottom: 8 }}>{event.name}</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 16, lineHeight: 1.6, maxWidth: 600 }}>{event.desc}</p>
        {/* Progress Bar */}
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-secondary)" }}>Progress</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>{completedCount}/{totalLessons}</span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: "var(--border)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, borderRadius: 4, background: "linear-gradient(90deg, #00529B, #C8A951)", transition: "width 0.5s ease" }} />
          </div>
        </div>
      </div>

      {/* Tabs Additive */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
        <button onClick={() => setActiveTab("lessons")} style={{
          padding: "10px 20px", borderRadius: 30, fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer", transition: "all 0.2s",
          background: activeTab === "lessons" ? "var(--accent)" : "transparent",
          color: activeTab === "lessons" ? "white" : "var(--text-secondary)"
        }}>Interactive Lessons</button>
        <button onClick={() => setActiveTab("winners")} style={{
          padding: "10px 20px", borderRadius: 30, fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer", transition: "all 0.2s",
          background: activeTab === "winners" ? "var(--accent)" : "transparent",
          color: activeTab === "winners" ? "white" : "var(--text-secondary)"
        }}>Past Winners & Strategies</button>
      </div>

      {activeTab === "lessons" ? (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          {/* Lessons Grid */}
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "var(--text)", marginBottom: 16 }}>📚 Interactive Lessons</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, marginBottom: 28 }}>
            {event.lessons.map((lesson, i) => {
              const score = completedLessons[i];
              const isDone = score !== undefined;
              return (
                <button key={i} onClick={() => setActiveLessonIdx(i)} style={{
                  padding: 20, borderRadius: 14, textAlign: "left",
                  border: `2px solid ${isDone ? "#22c55e33" : "var(--border)"}`,
                  background: isDone ? "rgba(34,197,94,0.04)" : "var(--card-bg)",
                  cursor: "pointer", transition: "all 0.2s", position: "relative"
                }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: isDone ? "#22c55e" : "var(--accent)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>
                    {lesson.type === "sorting" ? "🎯 Sort" : lesson.type === "scenario" ? "🎬 Scenario" : lesson.activity === "match-pairs" ? "🔗 Match" : "🧩 Build"}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{lesson.title}</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    {lesson.content.slice(0, 80)}...
                  </div>
                  {isDone && (
                    <div style={{
                      position: "absolute", top: 12, right: 12,
                      padding: "3px 10px", borderRadius: 20,
                      background: score === 100 ? "rgba(34,197,94,0.15)" : "rgba(245,158,11,0.15)",
                      color: score === 100 ? "#22c55e" : "#F59E0B",
                      fontSize: 12, fontWeight: 800
                    }}>{score}%</div>
                  )}
                </button>
              );
            })}
          </div>

          {/* AI Tutor Section */}
          <div style={{ marginBottom: 20 }}>
            <button onClick={() => setShowChat(!showChat)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "16px 20px", borderRadius: 14,
              background: "linear-gradient(135deg, rgba(0,82,155,0.1), rgba(99,102,241,0.1))",
              border: "1px solid var(--border)", cursor: "pointer", textAlign: "left"
            }}>
              <span style={{ fontSize: 28 }}>🤖</span>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--text)" }}>AI Study Tutor</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Ask anything about {event.name} — get explanations, not answers</div>
              </div>
              <span style={{ marginLeft: "auto", fontSize: 20, color: "var(--accent)", transition: "transform 0.2s", transform: showChat ? "rotate(180deg)" : "rotate(0)" }}>▼</span>
            </button>
            {showChat && (
              <div style={{ marginTop: 12, animation: "fadeIn 0.3s ease" }}>
                <AITutor eventName={event.name} eventDesc={event.desc} />
              </div>
            )}
          </div>
        </div>
      ) : (
        <PastWinnersView event={event} />
      )}
    </div>
  );
}

// ─── Main App ───
export default function FBLAStudyHub() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedCat, setSelectedCat] = useState("All");
  const [search, setSearch] = useState("");
  const [xp, setXp] = useState(0);

  const filtered = FBLA_EVENTS.filter(e => {
    const matchCat = selectedCat === "All" || e.cat === selectedCat;
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const theme = {
    "--bg": "#FAFBFC",
    "--card-bg": "#ffffff",
    "--text": "#041E42",
    "--text-secondary": "#475569",
    "--border": "#E2E8F0",
    "--accent": "#003882",
    "--accent-gold": "#E85A24",
  };

  if (selectedEvent) {
    return (
      <div style={{ ...theme, background: "radial-gradient(ellipse at top left, rgba(0, 56, 130, 0.4) 0%, transparent 80%), radial-gradient(ellipse at bottom right, rgba(232, 90, 36, 0.5) 0%, transparent 80%), var(--bg)", minHeight: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "var(--text)" }}>
        <Particles />
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "24px 20px", position: "relative", zIndex: 1 }}>
          {/* Mini Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <FBLALogo size={52} />
              <BridgelandLogo size={52} />
              <span style={{ fontSize: 16, fontWeight: 800, color: "var(--text)" }}>FBLA Study Hub</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ padding: "6px 16px", borderRadius: 20, background: "#ffffff", boxShadow: "0 4px 12px rgba(0,0,0,0.06)", border: "1px solid var(--border)" }}>
                <span style={{ color: "var(--accent-gold)", fontWeight: 900, fontSize: 14 }}>⚡ {xp} XP</span>
              </div>
            </div>
          </div>
          <EventDetail event={selectedEvent} onBack={() => setSelectedEvent(null)} />
        </div>
        <style>{globalCSS}</style>
      </div>
    );
  }

  return (
    <div style={{ ...theme, background: "radial-gradient(ellipse at top left, rgba(0, 56, 130, 0.5) 0%, transparent 80%), radial-gradient(ellipse at bottom right, rgba(232, 90, 36, 0.6) 0%, transparent 80%), var(--bg)", minHeight: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "var(--text)" }}>
      <Particles />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
        {/* Hero */}
        <div style={{
          paddingTop: 48, paddingBottom: 40, textAlign: "center"
        }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <FBLALogo size={110} />
            <div style={{
              width: 2, height: 60, background: "linear-gradient(to bottom, transparent, var(--accent-gold), transparent)"
            }} />
            <BridgelandLogo size={110} />
          </div>
          <div style={{
            background: "rgba(255, 255, 255, 0.85)", backdropFilter: "blur(12px)",
            padding: "20px 40px", borderRadius: 24, display: "inline-block",
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)", border: "1px solid rgba(255,255,255,1)",
            marginBottom: 20
          }}>
            <h1 style={{
              fontSize: 56, fontWeight: 900, lineHeight: 1.1, marginBottom: 16,
              background: "linear-gradient(135deg, #003882 0%, #E85A24 100%)",
              WebkitBackgroundClip: "text", backgroundClip: "text",
              WebkitTextFillColor: "transparent", color: "transparent",
              letterSpacing: -1
            }}>FBLA Study Hub</h1>
            <p style={{ color: "var(--text)", fontSize: 20, fontWeight: 800, margin: "0 0 8px 0" }}>
              Bridgeland High School × FBLA
            </p>
            <p style={{ color: "var(--accent)", fontSize: 16, fontWeight: 700, margin: 0 }}>
              Interactive courses • AI-powered tutoring • Game-based learning
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 24 }}>
            <div style={{ padding: "8px 20px", borderRadius: 30, background: "#ffffff", boxShadow: "0 6px 16px rgba(0,0,0,0.08)", border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--accent-gold)", fontWeight: 900, fontSize: 15 }}>⚡ {xp} XP</span>
            </div>
            <div style={{ padding: "8px 20px", borderRadius: 30, background: "#ffffff", boxShadow: "0 6px 16px rgba(0,0,0,0.08)", border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--accent)", fontWeight: 900, fontSize: 15 }}>📚 {FBLA_EVENTS.length} Events</span>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ marginBottom: 28 }}>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search events..."
            style={{
              width: "100%", boxSizing: "border-box", padding: "14px 20px", borderRadius: 14,
              border: "2px solid var(--border)", background: "var(--card-bg)",
              color: "var(--text)", fontSize: 15, fontWeight: 500, outline: "none",
              marginBottom: 16, transition: "border-color 0.2s"
            }} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setSelectedCat(cat)} style={{
                padding: "8px 18px", borderRadius: 10,
                border: `2px solid ${selectedCat === cat ? "var(--accent)" : "var(--border)"}`,
                background: selectedCat === cat ? "rgba(59,130,246,0.1)" : "var(--card-bg)",
                color: selectedCat === cat ? "var(--accent)" : "var(--text-secondary)",
                fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s"
              }}>{cat}</button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16, paddingBottom: 60
        }}>
          {filtered.map(event => (
            <button key={event.id} onClick={() => setSelectedEvent(event)}
              style={{
                padding: 24, borderRadius: 16, textAlign: "left",
                border: "2px solid var(--border)", background: "var(--card-bg)",
                cursor: "pointer", transition: "all 0.25s", position: "relative",
                overflow: "hidden"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(59,130,246,0.12)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}>
              <div style={{
                position: "absolute", top: -10, right: -10, fontSize: 60, opacity: 0.06
              }}>{event.icon}</div>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{event.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "var(--accent-gold)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                {event.cat}
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: "var(--text)", marginBottom: 6 }}>{event.name}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{event.desc}</div>
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>{event.lessons.length} lessons</span>
                <span style={{ color: "var(--border)" }}>•</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)" }}>Interactive</span>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "var(--text-secondary)" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>No events found</div>
            <div style={{ fontSize: 14, marginTop: 6 }}>Try a different search or category</div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          textAlign: "center", padding: "40px 0 20px 0", 
          marginTop: 20, display: "flex", flexDirection: "column", alignItems: "center"
        }}>
          <div style={{
            background: "rgba(255, 255, 255, 0.85)", backdropFilter: "blur(12px)",
            padding: "24px 40px", borderRadius: 24, display: "inline-block",
            boxShadow: "0 8px 32px rgba(0,0,0,0.05)", border: "1px solid rgba(255,255,255,1)"
          }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 12 }}>
              <FBLALogo size={32} />
              <BridgelandLogo size={32} />
            </div>
            <div style={{ fontSize: 14, color: "var(--text)", fontWeight: 800 }}>
              Bridgeland High School FBLA Chapter • Cypress, TX
            </div>
            <div style={{ fontSize: 13, color: "var(--accent)", marginTop: 6, fontWeight: 700 }}>
              Built for future business leaders 🚀
            </div>
          </div>
        </div>
      </div>
      <style>{globalCSS}</style>
    </div>
  );
}

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes floatParticle {
    0%, 100% { transform: translateY(0) translateX(0); }
    25% { transform: translateY(-30px) translateX(10px); }
    50% { transform: translateY(-10px) translateX(-15px); }
    75% { transform: translateY(-40px) translateX(5px); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.3; transform: scale(0.8); }
    50% { opacity: 1; transform: scale(1.2); }
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { margin: 0; }

  input:focus { border-color: var(--accent) !important; }

  button:active { transform: scale(0.98) !important; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--accent); }
`;
