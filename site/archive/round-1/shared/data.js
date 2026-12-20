/* Frozen round-one data (public wording). */
window.PORTFOLIO = {
 "person": {
  "name": "Emma Benard",
  "role": "Chief of Staff intern, July to December 2026",
  "where": "a Paris med-tech company",
  "headline": "19 projects in 5 months",
  "thesis": "Often the answer was less AI than I first expected.",
  "sub": "Process first, then the simplest fix: a script where the steps can be written down, AI where text has to be read, and a person checking before anything leaves.",
  "education": [
   "ESADE Business & Law School, Barcelona · BBA, Consulting minor (2023 to 2027)",
   "Ross School of Business, University of Michigan · exchange, spring 2027"
  ],
  "before": [
   "Bain & Company, Paris · two summer internships",
   "ORFAIR · founded and ran a handmade jewellery brand",
   "Ennova, ESADE student consultancy · Head of Consulting"
  ],
  "languages": [
   "French",
   "English",
   "Spanish"
  ],
  "places": [
   "Paris",
   "Barcelona",
   "Ann Arbor",
   "Finland"
  ],
  "interests": [
   {
    "k": "Art history",
    "v": "A year of Thursday lectures at the École du Louvre. Favourite rooms: Ancient Egypt, the Italian Renaissance, the Impressionists."
   },
   {
    "k": "Water",
    "v": "Four years of competitive swimming, then windsurfing."
   },
   {
    "k": "Travel",
    "v": "Studied in Barcelona, worked a winter in Finland at minus 20, next stop Ann Arbor."
   },
   {
    "k": "Making things",
    "v": "Ran a jewellery brand end to end for two and a half years."
   }
  ],
  "contact": {
   "email": "#email",
   "linkedin": "#linkedin",
   "cv": "#cv"
  }
 },
 "intro": [
  "As Chief of Staff I worked alongside every team, which is how most of these projects came up. Many were as much about the process as about the tool: hand-offs between people, figures copied from one file to another, no shared view of progress. I often began by mapping how the work was done with the people involved, then looked for the simplest fix.",
  "About half of what I built doesn't use AI when it runs: scripts, spreadsheet models and small interactive pages. Where AI fitted, mostly to read free text or answer questions across several sources, a person checks the result. Alongside the builds, I worked on adoption: coaching, a company showcase and an audit of the AI tools in use."
 ],
 "decisionNote": "Not a fixed method: these are the questions I kept asking before building, and the answers were not always clear-cut. Several projects mix approaches.",
 "decision": [
  {
   "q": "Can the steps be written down in advance, even with many special cases?",
   "a": "When they could, I usually leaned towards a script or spreadsheet formulas: the same input gives the same output, and the result is easy to explain and check. P-08 is a good example: the Administrative and Financial Manager had started building an AI agent to pull the sick-pay figures. The steps were always the same and the totals had to be exact, so I suggested a script instead. P-01 had many one-off cases, but each one could still be written as a rule."
  },
  {
   "q": "Does the input need to be understood, not just read?",
   "a": "Meeting transcripts (P-05), research on a doctor (P-06) or long Slack threads (T-01) are free text. This is where AI helped most."
  },
  {
   "q": "Where does the result go?",
   "a": "If it went into a shared tracker or in front of a client, I added a human approval and, where possible, code checks before anything was written or shown (P-05, P-06). If it was read by one person who then decides, an on-demand agent with sources seemed enough (P-04, T-01 to T-04)."
  },
  {
   "q": "Do people need to explore or present fixed content?",
   "a": "For a library of studies, a field sales companion or a roadmap workshop, an interactive page worked better than a document. AI helped me write them, but they don't use AI when they run (T-05 to T-07)."
  },
  {
   "q": "What data is involved?",
   "a": "I only used the company's approved AI tools, inside the company workspace, and never with patient data. Personal data such as sick pay stayed out of AI entirely (P-08)."
  },
  {
   "q": "What is actually available here?",
   "a": "Scripts could not call an AI because there was no paid API. That constraint shaped P-01 (rules only) and P-06 (the AI and the script connected through the rep)."
  }
 ],
 "decisionClosing": "Often the answer was less AI than I first expected: a script was more reliable for fixed steps, and AI was most useful for reading text and answering questions.",
 "pillars": [
  {
   "n": 1,
   "title": "Recurring process automation",
   "tagline": "Removing manual bottlenecks, copy-paste errors and cross-system friction in repeatable workflows.",
   "short": "Automations",
   "verb": "Automate",
   "roman": "I"
  },
  {
   "n": 2,
   "title": "On-demand agents and interactive tools",
   "tagline": "Faster research, sharper field targeting, and formats that static PDFs and decks can't deliver.",
   "short": "On-demand agents and tools",
   "verb": "Assist",
   "roman": "II"
  },
  {
   "n": 3,
   "title": "AI adoption, governance and strategy",
   "tagline": "Equip people safely, multiply demand through peer proof, steer next year's plan with data.",
   "short": "Adoption in the company",
   "verb": "Adopt",
   "roman": "III"
  }
 ],
 "projects": [
  {
   "id": "P-01",
   "pillar": 1,
   "title": "End-to-end order-to-cash automation",
   "stack": [
    "Google Apps Script",
    "Drive OCR",
    "Gmail",
    "Google Sheets"
   ],
   "problem": "Processing an order from the customer's email to final payment took 8 manual steps, 5 roles and 6+ tools (email, ERP, carrier websites, a US shipping log, folders and a personal to-do list), with no single view of where each order stood. Client folder histories also broke every January.",
   "challenge": "Many one-off cases (credit notes under 4 names, pay-per-use billing, partial payments, several invoices per order, intercompany orders, look-alike client names), and no way for the script to call an AI (no paid API).",
   "approach": "Redesigned the process with the team first, then turned every case into an explicit rule; anything unclear turns the row red for a person.",
   "trigger": "Time-driven trigger every 2 hours, plus an on-demand \"Sync now\" button.",
   "how": "Before coding, I mapped the process with the sales admin and redesigned it: carrier delivery notifications now go to the sales admin's inbox (logistics now add her address to each carrier order), one Gmail label starts the whole flow, and the team agreed to one permanent folder per client instead of one per year. Mapping the orders showed 7 kinds, each taking a different path through the stages. They come in two ways: most arrive as a purchase-order email the sales admin labels in Gmail; monthly pay-per-use billing has no order email, so she types one row with the client name and the script creates the monthly folder and goes straight to invoicing (service contracts also skip the delivery step). The script runs the stages in reverse order (paid back to new orders), so a new order can never skip a human check. Reads purchase-order PDFs with OCR, matches the client against several hundred consolidated ERP/CRM accounts with a points score (name, ERP client number, postcode, city, country; contradictions cost points) and a threshold of 65 (set between the weakest single clue and a confirmed match), files each order in a permanent client folder, and prepares release, invoice and payment-reminder Gmail drafts (one in the 3 days before the due date, then one every 7 days from 7 days late until the invoice is paid). Captures carrier proofs of delivery with a strict \"delivered\" filter, handles credit notes under 4 names, and reconciles payments from Finance's cash-receipts sheet, including partial payments and cancellations.",
   "concepts": [
    "time-driven trigger",
    "order state machine (statuses 0 to 5)",
    "OCR",
    "regex parsing",
    "fuzzy matching with a points score and threshold",
    "concurrency lock (LockService)",
    "execution-time guard",
    "idempotent processing (no duplicate files, drafts or reminders)",
    "feature flag / kill switch",
    "staging area",
    "human-in-the-loop"
   ],
   "safeguards": "Runs entirely inside Google Workspace: no external server, no paid API, no generative AI. Red rows send every unclear case to a human. Gmail drafts only, so a human sends every email. Unknown clients go to a staging folder with the 2 closest matches suggested. Double-run lock and a pause at 4m45s, before the 6-minute platform limit. Reminders protected by a kill switch, a start date and anti-duplicate markers.",
   "result": "About 80% more productive on this process, according to the sales admin manager. One permanent folder per client, adopted by the team. In its first month live (from 12 Nov): several dozen orders across about ten countries, an audit folder for almost every order, invoices filed with ready-to-send drafts, and over half of the paid orders closed by automated reconciliation.",
   "quote": {
    "text": "Wow, you've done great work again!",
    "by": "sales admin manager, translated from French"
   },
   "short": "Order-to-cash",
   "kind": "code",
   "date": "2026-11-12",
   "dateLabel": "12 Nov",
   "users": [
    "Sales admin + logistics"
   ],
   "stat": "~80%",
   "statLabel": "more productive on the process, per the sales admin manager",
   "before": "8 manual steps, 5 roles, 6+ tools",
   "after": "4 human actions; a script does the rest every 2 hours",
   "oneLine": "An order goes from the customer's email to final payment in one sheet, with every unclear case turned red for a person.",
   "featured": true,
   "media": [
    {
     "src": "assets/s-P-01_dashboard_view.png",
     "caption": "The order cockpit as a board, with demo data",
     "type": "shot"
    },
    {
     "src": "assets/d-03_P-01_simple.png",
     "caption": "Before and after, and the first month",
     "type": "diagram"
    },
    {
     "src": "assets/d-12_P-01_process_before_after.png",
     "caption": "The process before and after, and the seven kinds of order",
     "type": "diagram"
    },
    {
     "src": "assets/d-13_P-01_process.png",
     "caption": "Who does what: the sales admin, the script, the tools",
     "type": "diagram"
    },
    {
     "src": "assets/d-14_P-01_architecture.png",
     "caption": "How the pieces connect, and the six order statuses",
     "type": "diagram"
    },
    {
     "src": "assets/s-P-01_cockpit_fake_data.png",
     "caption": "The orders sheet, with demo data",
     "type": "shot"
    },
    {
     "src": "assets/s-P-01_custom_menu.png",
     "caption": "The menu the team uses",
     "type": "shot"
    },
    {
     "src": "assets/s-P-01_executions_log.png",
     "caption": "The execution log: every run completed",
     "type": "shot"
    },
    {
     "src": "assets/s-P-01_trigger_every_2_hours.png",
     "caption": "The two-hour trigger",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1930.738/1930.738_web.jpg",
    "title": "Relief of Men Bringing Birds and Cattle",
    "by": "Egypt, Saqqara, Old Kingdom",
    "date": "about 2311 to 2281 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-02",
   "pillar": 1,
   "title": "Month-end close tracker and alert dashboard",
   "stack": [
    "Google Sheets formulas, zero code"
   ],
   "problem": "Accounting had no real-time view of month-end closing progress, overdue tasks or bottlenecks across team members.",
   "challenge": "Finance had to own and change the tracker without a developer.",
   "approach": "Built it entirely with spreadsheet formulas, so there is no code to maintain.",
   "trigger": "Setting the monthly close date, then accountants ticking \"Done\" boxes.",
   "how": "Built with the accountant and financial controller. Formula-driven control matrix for 59 recurring closing tasks across 7 accounting areas (receivables, payables, cash, tax, general ledger, fixed assets, payroll), from day +1 to day +17. Ticking a box updates completion rates, computes days overdue and feeds a live dashboard and an overdue-alerts table.",
   "concepts": [
    "formula-driven data model (no code to maintain)",
    "checkbox-driven status",
    "computed deadlines and delays",
    "live dashboard"
   ],
   "safeguards": "Finance owners keep full sign-off control; any task one day late is flagged; nothing to maintain in code.",
   "result": "Used by 4 Finance owners since the November close: 59 monthly controls tracked, late tasks flagged the same day.",
   "quote": {
    "text": "It works seamlessly.",
    "by": "Finance team"
   },
   "short": "Month-end close",
   "kind": "code",
   "date": "2026-09-28",
   "dateLabel": "28 Sep",
   "users": [
    "Finance"
   ],
   "stat": "59",
   "statLabel": "monthly closing controls tracked, with zero code",
   "before": "No live view of the close",
   "after": "Late tasks flagged the same day",
   "oneLine": "A formula-only tracker Finance owns and changes without a developer.",
   "media": [
    {
     "src": "assets/s-P-02_dashboard.png",
     "caption": "The live close dashboard",
     "type": "shot"
    },
    {
     "src": "assets/s-P-02_close_sheet.png",
     "caption": "The close checklist",
     "type": "shot"
    },
    {
     "src": "assets/s-P-02_settings.png",
     "caption": "The close settings",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1920.2004/1920.2004_web.jpg",
    "title": "Seated Scribe of Medthu",
    "by": "Egypt, New Kingdom",
    "date": "about 1479 to 1425 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-03",
   "pillar": 1,
   "title": "Supplier review linked to the risk register",
   "stack": [
    "Google Sheets data model"
   ],
   "problem": "Purchasing copied the last spreadsheet tab by hand before each review, for 4 years (38 tabs), with no link to the company's supplier risk register.",
   "challenge": "Four years of history, and a team used to its monthly tabs.",
   "approach": "Kept the old tabs as a read-only archive and built one table next to them, linked to the risk register the company already used.",
   "trigger": "Monthly purchasing and production review.",
   "how": "Purchasing asked for this project right after the all-hands AI showcase. Consolidated the 38 monthly tabs (May 2022 to Sep 2026) into one master table of 22 supplier workstreams, standardized 14 issue categories with dropdowns, and added a Risk_ID key that links each supplier action to the existing risk register (risk = probability × gravity × difficulty to reduce, weighted by the protections in place; low, medium or high on a 1,000 scale).",
   "concepts": [
    "data modelling",
    "normalization (38 tabs into 1 table)",
    "relational key (Risk_ID)",
    "data validation",
    "read-only archive"
   ],
   "safeguards": "Dropdowns prevent inconsistent statuses and categories; the old tabs are kept as a read-only archive.",
   "result": "Adopted as the monthly review tool: 4 years of manual tab copying replaced by one table, with 9 workstreams linked to 8 of the 18 scored risks.",
   "short": "Supplier review",
   "kind": "code",
   "date": "2026-10-28",
   "dateLabel": "28 Oct",
   "users": [
    "Purchasing"
   ],
   "stat": "38 → 1",
   "statLabel": "monthly tabs consolidated into one table",
   "before": "4 years of copying the last tab by hand",
   "after": "One table linked to the risk register",
   "oneLine": "Four years of monthly tabs became one table, keyed to the supplier risk register.",
   "media": [
    {
     "src": "assets/d-04_P-03_before_after.png",
     "caption": "38 monthly tabs become one table linked to the risk register",
     "type": "diagram"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1930.737/1930.737_web.jpg",
    "title": "Relief of Three Offering Bearers",
    "by": "Egypt, Saqqara, Old Kingdom",
    "date": "about 2311 to 2281 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-04",
   "pillar": 1,
   "title": "Executive pre-meeting briefing agents",
   "stack": [
    "Gemini Enterprise agents"
   ],
   "problem": "Executives spent about 20 minutes before each bi-weekly leadership meeting digging through emails, Slack, Drive and calendars to rebuild their update.",
   "challenge": "Executives receive dozens of emails and messages; a useful summary must skip what was already discussed and never invent updates.",
   "approach": "Compared each run with the previous minutes so only new items appear, linked every bullet to its source, and wrote \"Nothing to report\" rather than filler.",
   "trigger": "Bi-weekly run before the meeting, across 5 leadership areas (Finance/IT, Operations/HR, R&D, Quality/Regulatory, Global Sales).",
   "how": "Scans the last 14 days across Drive, Slack, Gmail and Calendar, compares the findings with the previous meeting's minutes so only new developments appear, filters out routine noise, and emails each executive a 5-column summary table readable in under a minute.",
   "concepts": [
    "retrieval across workspace sources",
    "diff against the previous minutes",
    "source-linked output",
    "\"nothing to report\" fallback against invented filler"
   ],
   "safeguards": "Read-only (never edits the shared agenda); every bullet links to its email, Slack message or file; says \"Nothing to report\" rather than inventing filler.",
   "result": "Deployed with 4 executives: preparation time cut from about 20 minutes to under 2 (-90%, according to the CFO).",
   "short": "Executive briefings",
   "kind": "ai",
   "date": "2026-10-19",
   "dateLabel": "19 Oct",
   "users": [
    "Executive committee"
   ],
   "stat": "20 → 2 min",
   "statLabel": "preparation before each leadership meeting, per the CFO",
   "before": "About 20 minutes digging through four tools",
   "after": "A sourced table, readable in under a minute",
   "oneLine": "An agent that only reports what is new since the last minutes, and says \"Nothing to report\" otherwise.",
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1920.1995/1920.1995_web.jpg",
    "title": "Relief of Hatshepsut or Tuthmosis III",
    "by": "Egypt, New Kingdom",
    "date": "1479 to 1425 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-05",
   "pillar": 1,
   "title": "Executive action tracker, AI meeting extractor and Slack recap",
   "stack": [
    "Gemini in Google Sheets",
    "Apps Script",
    "Slack Workflow webhook"
   ],
   "problem": "Actions from executive committee meetings were lost across flawed transcripts, meeting documents and a free project tool with low adoption.",
   "challenge": "Meeting transcripts are often wrong (speaker names, misheard words), and the tracker is read by the whole executive committee.",
   "approach": "The AI cross-checks the transcript against the agenda and asks when an owner is unclear; a person approves twice, before writing and before posting.",
   "trigger": "After each committee meeting: the transcript arrives, the AI runs in the Sheets side panel, a human approves, and the recap is sent to Slack in one click.",
   "how": "Designed after interviewing 7 of the 9 committee members, which showed that actions were scattered across 6 places and often typed 2 to 3 times. The AI cross-checks the transcript against the agenda line by line (fixing speaker labels and misheard names), separates Decisions from Actions with a litmus test, and outputs rows in 9 exact columns. Once approved, rows are appended to the master Sheet, which powers 4 live views (Kanban, data grid, roadmap, workload per executive). An onEdit script normalizes French and US date formats, and a menu script builds a recap of new and overdue actions by owner and posts it to the executive Slack channel through a Slack Workflow webhook.",
   "concepts": [
    "prompt engineering",
    "human-in-the-loop (2 checkpoints)",
    "append-only data store",
    "data validation (dropdowns)",
    "onEdit trigger",
    "locale-safe date parsing",
    "webhook (HTTP POST with JSON, via UrlFetchApp)"
   ],
   "safeguards": "The AI asks when an owner is unclear; append-only rule protects existing rows and dropdowns; a human approves before anything is written and before anything is posted; the webhook URL is kept secret.",
   "result": "Replaced the previous project tool for the executive committee: 58 items tracked (19 at launch). The CFO recommended the format to the US teams and US Marketing asked to replicate it.",
   "quote": {
    "text": "It works really well! ... THANK YOU!!",
    "by": "COO, translated from French"
   },
   "short": "Executive action tracker",
   "kind": "ai",
   "date": "2026-08-28",
   "dateLabel": "28 Aug",
   "users": [
    "Executive committee"
   ],
   "stat": "58",
   "statLabel": "committee actions tracked, with two human approvals",
   "before": "Actions scattered across 6 places, typed 2 to 3 times",
   "after": "One sheet, four live views, a Slack recap in one click",
   "oneLine": "AI reads the meeting transcript against the agenda; a person approves before anything is written or posted.",
   "featured": true,
   "media": [
    {
     "src": "assets/s-P-05_kanban_view_fake_data.png",
     "caption": "The committee tracker, Kanban view, with demo data",
     "type": "shot"
    },
    {
     "src": "assets/d-05_P-05_before_after.png",
     "caption": "Six scattered places become one tracker",
     "type": "diagram"
    },
    {
     "src": "assets/s-P-05_gemini_extraction_fake_meeting.png",
     "caption": "The AI extracting actions from a fictitious meeting",
     "type": "shot"
    },
    {
     "src": "assets/s-P-05_slack_recap_menu.png",
     "caption": "The Slack recap, sent in one click",
     "type": "shot"
    },
    {
     "src": "assets/d-15_P-05_process.png",
     "caption": "Who does what, with the two approvals",
     "type": "diagram"
    },
    {
     "src": "assets/d-16_P-05_architecture.png",
     "caption": "How the pieces connect",
     "type": "diagram"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1921.1017/1921.1017_web.jpg",
    "title": "Stele of Shemai",
    "by": "Egypt, Aswan, Middle Kingdom",
    "date": "about 1960 to 1916 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-06",
   "pillar": 1,
   "title": "Sales visit prep and slide generator with compliance checks",
   "stack": [
    "Gemini Enterprise agent",
    "Google Apps Script",
    "PubMed API"
   ],
   "problem": "Reps spent time researching each doctor and hand-editing decks before hospital visits, risking formatting errors, unverified citations and non-compliant claims on custom slides.",
   "challenge": "The AI agent could read company data but not build slides; the script could build slides but not call the AI (no paid API); and anything shown to a doctor must follow compliance rules.",
   "approach": "Connected the two through a JSON hand-off the rep reviews, then had the code check every field and citation before building the deck.",
   "trigger": "The rep enters the doctor, hospital and meeting date, imports the agent's output into a Google Doc, reviews it and clicks \"Generate slides\".",
   "how": "The agent produces an internal prep brief for the rep and a JSON block limited to 23 approved fields. The rep imports it as an editable 26-row table and reviews it. The script then validates every field, checks each cited paper live against PubMed, copies the master deck (clinical and pricing slides fixed, using Marketing's approved content), fills the placeholders, removes the publications slide if empty, wipes speaker notes and exports Google Slides and PowerPoint.",
   "concepts": [
    "structured output (JSON)",
    "schema and content validation",
    "REST API (NCBI E-utilities)",
    "rate limiting",
    "template filling",
    "OAuth-authenticated export",
    "human-in-the-loop",
    "separation of internal and client-facing data"
   ],
   "safeguards": "Two-tier wall: the AI cannot touch the fixed clinical and pricing slides, and dynamic fields are blocked if they exceed length caps, contain a number (other than a year) or one of 23 restricted terms (performance claims, pricing, hospitality), or cite a paper that fails the PubMed check (exists, the doctor is an author, at most 5 years old, title matches). All errors are shown at once. No patient data.",
   "result": "Live since 3 Dec 2026 with the international sales team. Visit prep time went from 1 to 2 hours to about 15 minutes (sales lead).",
   "short": "Visit prep + slides",
   "kind": "ai",
   "date": "2026-12-03",
   "dateLabel": "3 Dec",
   "users": [
    "International sales"
   ],
   "stat": "1–2 h → 15 min",
   "statLabel": "to prepare a hospital visit, per the sales lead",
   "before": "Research and deck edited by hand",
   "after": "AI brief, rep review, code-checked slides",
   "oneLine": "An AI and a script that cannot talk to each other, joined by a hand-off the rep reviews, with every citation checked live.",
   "featured": true,
   "media": [
    {
     "src": "assets/s-P-06_4_cover_slide_fake_doctor.png",
     "caption": "A generated cover slide, for a fictitious doctor",
     "type": "shot"
    },
    {
     "src": "assets/d-06_P-06_simple.png",
     "caption": "Before and after, and the four steps",
     "type": "diagram"
    },
    {
     "src": "assets/v-P-06_demo.mp4",
     "poster": "assets/s-P-06_2_generation_blocked.png",
     "caption": "Demo: generation blocked, then fixed",
     "type": "video"
    },
    {
     "src": "assets/s-P-06_2_generation_blocked.png",
     "caption": "Generation blocked: every error shown at once",
     "type": "shot"
    },
    {
     "src": "assets/d-19_P-06_validation_gate.png",
     "caption": "The checks every field passes before a slide is built",
     "type": "diagram"
    },
    {
     "src": "assets/d-17_P-06_swimlane.png",
     "caption": "Who does what: the rep, the AI, the code",
     "type": "diagram"
    },
    {
     "src": "assets/d-18_P-06_architecture.png",
     "caption": "How the pieces connect",
     "type": "diagram"
    },
    {
     "src": "assets/s-P-06_0_custom_menu.png",
     "caption": "The rep's menu in the visit document",
     "type": "shot"
    },
    {
     "src": "assets/s-P-06_1_import_agent_output.png",
     "caption": "Importing the agent's output",
     "type": "shot"
    },
    {
     "src": "assets/s-P-06_3_presentation_ready.png",
     "caption": "Presentation ready",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1963.100/1963.100_web.jpg",
    "title": "Tomb Relief of the Chief Physician Amenhotep and Family",
    "by": "Egypt, Asyut, New Kingdom",
    "date": "about 1279 to 1257 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-07",
   "pillar": 1,
   "title": "Employee onboarding: redesigned, then semi-automated",
   "stack": [
    "Google Apps Script",
    "Google Sheets",
    "Gmail drafts",
    "Google Calendar",
    "Google Forms"
   ],
   "problem": "Onboarding was tracked by hand in a spreadsheet not linked to any calendar. For each hire, HR wrote the manager email and one generic email to all 19 internal trainers, even when their session did not apply, with a vague \"within 2 months\". Trainers booked without seeing the new hire's week, so first days were sometimes overloaded; HR chased each trainer to know what had happened; attendance for mandatory trainings went round on paper or PDF; probation deadlines and late steps were followed by hand. Managers had little view of their new hire's progress, and new hires had no roadmap or target dates.",
   "challenge": "Less a technical task than a change in how a regulated (ISO 13485) company runs onboarding. HR would not let any email reach a manager, trainer or new hire without being reviewed first. Rules differ by contract (no probation for interns and apprentices) and functional trainings depend on the role. Quality needed strict traceability for mandatory trainings, without blocking the record when a trainer changes. And HR had to be able to change wording, holidays, deadlines and trainings without ever touching code.",
   "approach": "Interviewed HR, the COO and Quality, redesigned the process with them before automating anything, then built it inside Google Workspace with every rule, deadline, holiday and email template kept in the sheet and every outgoing email prepared as a draft.",
   "trigger": "Four menu buttons that HR clicks as each new hire progresses (before arrival, after choosing trainings with the manager, a reminder if needed, and on day one), plus an automatic run every Monday at 8:30.",
   "how": "I led the project end to end, sponsored by the COO and co-designed with the HR manager. The redesign came first: a shared \"Onboarding\" calendar where trainers book their own slots; four stages (manager before arrival, HR and manager pick the relevant trainings from 16 options, targeted request to trainers, day one); the new hire owns their schedule from day one, with monthly check-ins to update their manager and HR; and, agreed with Quality, electronic signature for mandatory trainings, with a separate sheet only if a trainer changes. The tool is one Google Sheet with three tabs (rules, deadlines, holidays and trainer-to-step links; one row per new hire with a status for each of the 81 steps; bilingual email templates) and a custom menu. Before arrival, one click prepares the manager's email with the IT equipment form and places the welcome lunch and the probation alert in their calendar. After the manager meeting, one click prepares one email to only the trainers concerned, with sessions sorted by date and deadlines counted in working days. On day one, one click prepares the new hire's roadmap and adds month 1, 2 and 3 check-ins to their calendar. Every Monday, the script prepares probation-alert drafts and sends HR one digest of arrivals and late steps. On top of the sheet, I built an interactive Onboarding Hub in Google Sheets: one card per new hire with progress, probation dates and alerts, filters by department, contract and status, a table and a timeline view, and a panel to update each step, synced with the database. I also wrote the HR user guide and a process map, and drafted the announcement to managers with a step-by-step guide to the shared calendar. I used AI assistants to write, compare and test the code, and checked each version against the rules agreed with HR.",
   "concepts": [
    "Apps Script bound to a sheet, custom menu",
    "columns found by header name, never by position",
    "configuration in the sheet (rules, holidays, trainer-to-step links, templates)",
    "working-day date calculation with a holiday table",
    "rules by contract type",
    "plain text to bilingual HTML email templates",
    "weekly time-driven trigger",
    "Gmail drafts and Calendar invitations",
    "idempotent set-up and tidy-up routines",
    "read-only configuration check"
   ],
   "safeguards": "Every email to a manager, trainer or new hire is a draft; the only automatic send is HR's own Monday digest. A test mode, on until HR turns it off, sends every draft and invitation to a test address with no copies. Buttons warn before redoing a step, calendar check-ins are looked up before being created, and probation drafts change the step's status so they are not prepared again the next Monday. If a selected training has no trainer linked, the email falls back to the full list and names the missing step, so nobody is forgotten. No probation alerts for interns and apprentices, and no check-ins after a contract's end date. A \"Check configuration\" button reviews columns, duplicate IDs, templates and the Monday trigger without changing or sending anything, and step IDs are stored as text so 3.20 never becomes 3.2.",
   "result": "A standard, documented onboarding process approved by Quality, with 16 à-la-carte functional trainings on top of the mandatory core. Built and tested in test mode, and now rolling out with the next intern. In testing, the trainer email went only to the 8 to 9 trainers concerned instead of all 19; each new hire gets a dated roadmap instead of \"within 2 months\", and HR sees every late step each Monday instead of chasing trainers one by one.",
   "short": "Employee onboarding",
   "kind": "code",
   "date": "2026-12-11",
   "dateLabel": "rolling out",
   "users": [
    "HR"
   ],
   "stat": "19 → 8–9",
   "statLabel": "trainers emailed per new hire, in testing",
   "before": "One generic email to all 19 trainers, \"within 2 months\"",
   "after": "Only the trainers concerned, with a dated roadmap",
   "oneLine": "A redesigned onboarding process for a regulated company, then four buttons and a Monday digest.",
   "featured": true,
   "media": [
    {
     "src": "assets/s-P-07_onboarding_hub_cards_fake_data.png",
     "caption": "The Onboarding Hub, with demo data",
     "type": "shot"
    },
    {
     "src": "assets/d-07_P-07_flow.png",
     "caption": "Before and after, and the four buttons HR clicks",
     "type": "diagram"
    },
    {
     "src": "assets/s-P-07_onboarding_menu_and_hub.png",
     "caption": "The four buttons",
     "type": "shot"
    },
    {
     "src": "assets/s-P-07_onboarding_hub_employee_steps.png",
     "caption": "One new hire's steps",
     "type": "shot"
    },
    {
     "src": "assets/d-20_P-07_detail.png",
     "caption": "Six steps before; four buttons and a Monday digest after",
     "type": "diagram"
    },
    {
     "src": "assets/s-P-07_email_templates_FR_EN.png",
     "caption": "Bilingual email templates",
     "type": "shot"
    },
    {
     "src": "assets/s-P-07_database_fake_hires.png",
     "caption": "One row per new hire, with demo data",
     "type": "shot"
    },
    {
     "src": "assets/s-P-07_timeline_steps.png",
     "caption": "The steps reference",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1930.736/1930.736_web.jpg",
    "title": "Relief of Agricultural Scenes",
    "by": "Egypt, Saqqara, Old Kingdom",
    "date": "about 2311 to 2281 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "P-08",
   "pillar": 1,
   "title": "Sick-pay allowance tracker",
   "stack": [
    "Google Apps Script",
    "Google Sheets",
    "Drive API (Excel conversion)"
   ],
   "problem": "Finance needed, for each employee and each month, the net sick-pay allowances paid by French social security (IJSS). The figures were buried in monthly Excel exports from the payroll software: the Administrative and Financial Manager had to open each file, find the right lines, and copy them by hand into a new document to send to a colleague in Finance.",
   "challenge": "An AI agent had already been started for this, but the totals had to be exact every time, and the data is personal.",
   "approach": "Suggested a script to her instead: the same steps every time, totals that can be checked, and nothing leaves the company's Drive.",
   "trigger": "One click in a custom spreadsheet menu, at any time of the year.",
   "how": "A settings tab lists each year with the link to its Drive folder of payroll exports and an on/off flag. For every active year, the script converts each Excel export into a temporary Google Sheet, reads the month from the title cell (and skips multi-month summary files so nothing is counted twice), finds the header row and the label column by their names rather than by fixed positions, picks every net IJSS line, and adds up the employee-side column for each employee (ignoring total columns). It then rebuilds the year tab from scratch: one row per employee, one column per month, with totals. Every file gets a line in a log tab: imported, skipped and why, or error.",
   "concepts": [
    "file conversion (Excel to Google Sheets via the Drive API)",
    "finding columns by header name, not position",
    "text normalization (accents, capitals)",
    "aggregation by employee and month",
    "full rebuild instead of incremental update",
    "processing log (audit trail)",
    "settings tab instead of hard-coded values",
    "temporary-file cleanup"
   ],
   "safeguards": "No AI and no external service: the data never leaves the company's Google Drive. Temporary copies are deleted after each file, even if it fails. Multi-month files are skipped to avoid double counting, and every skipped or failed file is listed in the log so nothing disappears silently. The year tab is rebuilt from the source files each time, so it can't drift from them.",
   "result": "In use since 8 Dec 2026 by the Administrative and Financial Manager: about 20 minutes of searching and copying each time the figures were needed, now one click at any time of the year.",
   "short": "Sick-pay tracker",
   "kind": "code",
   "date": "2026-12-08",
   "dateLabel": "8 Dec",
   "users": [
    "Finance"
   ],
   "stat": "20 min → 1 click",
   "statLabel": "each time the figures are needed",
   "before": "Open each payroll export, copy lines by hand",
   "after": "One click, rebuilt from source every time",
   "oneLine": "Someone had started an AI agent for this. The totals had to be exact, so it became a script.",
   "media": [
    {
     "src": "assets/d-08_P-08_simple.png",
     "caption": "Before and after, in three steps",
     "type": "diagram"
    },
    {
     "src": "assets/d-21_P-08_flow.png",
     "caption": "One click: the loop and the log",
     "type": "diagram"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1976.4/1976.4_web.jpg",
    "title": "Talatat: Portrait of Nefertiti",
    "by": "Egypt, Karnak, New Kingdom",
    "date": "about 1353 to 1347 BC",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-01",
   "pillar": 2,
   "title": "Slack AI skill: instant project catch-up and follow-up draft",
   "stack": [
    "Slack AI skill"
   ],
   "problem": "Project decisions, owners and blockers get buried across dozens of Slack channels and direct messages.",
   "challenge": "Searches can come back thin, and threads often leave owners or dates unclear.",
   "approach": "The skill widens from 14 to 30 days when results are thin, and marks unknown owners or dates \"?\" rather than guessing.",
   "trigger": "On demand in Slack, from a project name or topic.",
   "how": "Reusable 4-step skill running up to 6 targeted searches (widening from 14 to 30 days if results are thin), extracting decisions, open tasks and blockers, and drafting a ready-to-send team update.",
   "concepts": [
    "retrieval with a fallback window",
    "source-linked output",
    "\"?\" instead of guessing"
   ],
   "safeguards": "Every bullet links to its source message; unknown owners or dates are marked \"?\"; a human sends the final message.",
   "result": "Sourced project syntheses and follow-up drafts in seconds instead of manual thread hunting.",
   "short": "Slack catch-up",
   "kind": "ai",
   "date": "2026-07-27",
   "dateLabel": "27 Jul",
   "users": [
    "Whole company"
   ],
   "stat": "? not guesses",
   "statLabel": "unknown owners and dates are marked, never invented",
   "before": "Hunting through threads",
   "after": "A sourced synthesis and a draft update",
   "oneLine": "A Slack skill that catches you up on a project and marks what it does not know.",
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1950.250/1950.250_web.jpg",
    "title": "Portrait of a Man, Possibly Girolamo Rosati",
    "by": "Lorenzo Lotto",
    "date": "1533 to 1534",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-02",
   "pillar": 2,
   "title": "US sales net-new prospecting and re-engagement agent",
   "stack": [
    "Gemini Enterprise"
   ],
   "problem": "Finding new customers. High-volume doctors in external market data (from a market-data vendor) were not linked to the CRM (Salesforce), so reps missed net-new prospects or risked emailing recent contacts twice.",
   "challenge": "AI output gets less reliable on long lists, and a rep must never email someone contacted recently.",
   "approach": "Drafts in batches of 5 with a review after the first batch, plus a 14-day activity check in the CRM and Gmail.",
   "trigger": "On demand, when a rep uploads a prospect list.",
   "how": "Cross-checks the market list against the CRM (\"not in the CRM = net-new prospect\"), pulls the relevant sales playbook from Drive, and drafts tailored outreach in batches of 5 to keep accuracy high.",
   "concepts": [
    "dataset cross-check (net-new detection)",
    "batching for output accuracy",
    "anti-spam window",
    "retrieval over internal playbooks"
   ],
   "safeguards": "7 safeguards: CRM cross-check, 14-day activity check in the CRM and in Gmail, batches of 5, human review after the top 5, clinical-only professional context, live playbook lookup with required hospital metric. Zero patient data; a human sends every email.",
   "result": "Per-prospect qualification and drafting cut from about 15 minutes to under 5. Rolled out to US reps for field use.",
   "short": "Prospecting agent",
   "kind": "ai",
   "date": "2026-08-26",
   "dateLabel": "26 Aug",
   "users": [
    "US sales"
   ],
   "stat": "15 → 5 min",
   "statLabel": "to qualify and draft per prospect",
   "before": "Market data not linked to the CRM",
   "after": "Net-new prospects found, drafts in batches of 5",
   "oneLine": "Finds doctors the CRM has never seen, and never emails someone contacted in the last 14 days.",
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1942.536/1942.536_web.jpg",
    "title": "The Adoration of the Magi",
    "by": "Giovanni di Paolo",
    "date": "1440 to 1445",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-03",
   "pillar": 2,
   "title": "US sales account expansion (\"volume gap\") agent",
   "stack": [
    "Gemini Enterprise"
   ],
   "problem": "Growing existing customers. Hospitals that already buy the product often use it for only part of their procedures, and reps couldn't easily compare a hospital's current product usage with its total procedure volume to spot upsell opportunities.",
   "challenge": "Product usage (CRM) and procedure volumes (market data) live in separate systems.",
   "approach": "The agent joins the two and computes the gap, so reps no longer cross-reference by hand.",
   "trigger": "On demand, from a hospital name or territory list.",
   "how": "Compares live CRM usage with external procedure volumes, computes the untapped gap and drafts personalized outreach, delivered with a rep quick-start guide.",
   "concepts": [
    "data join (CRM × market data)",
    "gap computation",
    "drafting with human review"
   ],
   "safeguards": "Zero patient data; a human reviews and edits every draft before sending.",
   "result": "Volume-gap sizing and outreach drafting in one step, without manual cross-referencing. Rolled out to US reps with a quick-start guide.",
   "short": "Volume-gap agent",
   "kind": "ai",
   "date": "2026-09-15",
   "dateLabel": "15 Sep",
   "users": [
    "US sales"
   ],
   "stat": "2 → 1",
   "statLabel": "systems to cross-reference before an upsell conversation",
   "before": "Usage and procedure volumes in separate systems",
   "after": "The gap computed, outreach drafted",
   "oneLine": "Joins what a hospital buys with what it could use, and sizes the gap.",
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1957.150/1957.150_web.jpg",
    "title": "Adoration of the Magi",
    "by": "Titian",
    "date": "1500s",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-04",
   "pillar": 2,
   "title": "30-mile field \"drop-in\" targeting agent",
   "stack": [
    "Gemini Enterprise agent",
    "MCP market-data tools",
    "Salesforce",
    "geocoding"
   ],
   "problem": "Reps wanted high-value doctors to visit near a scheduled hospital trip, but raw market data often placed doctors where a central billing office is, not where they actually practice.",
   "challenge": "Reps need an answer in seconds before a visit, and market data sometimes places doctors at a billing office rather than where they practice.",
   "approach": "Split the agent into two short turns with backups fetched up front; a local check swaps in the next backup automatically.",
   "trigger": "Before a trip, the rep gives a hospital, address or city.",
   "how": "Two-turn agent built for speed (designed to answer in under 15 seconds per turn), with an optional third turn to map the doctor's peer network for a warm introduction. Turn 1 geocodes the visit and runs 5 pre-built market-data searches in parallel within 30 miles (5 search tracks defined with the sales team), fetching backups but showing the top 3 per track. Turn 2 runs only for the 1 to 3 targets the rep picks: details, office schedule, insurance mix [payer mix] and CRM status in parallel, then a local-reality check. A doctor mostly billed in another state triggers an alert and the next backup is swapped in automatically; a site that does not match the target profile agreed with sales is swapped out the same way. Output: a drop-in card with address, best day in office, insurance mix, CRM status and one approved talking point chosen by customer or prospect status.",
   "concepts": [
    "tool calling via MCP",
    "parallel tool calls",
    "geocoding",
    "latency budget (2-turn design)",
    "backup prefetch",
    "data-quality filter (doctor billed far from where they practice)",
    "verbatim-only guardrails",
    "source tagging"
   ],
   "safeguards": "Approved talking points quoted verbatim only; tracks never blended; every fact tagged [CRM] or [market data]; missing data stated, never invented; no patient data.",
   "result": "Deployed to the US field team. Rated in the company audit by a territory manager as \"the agent I have used the most so far.\"",
   "short": "30-mile targeting",
   "kind": "ai",
   "date": "2026-11-24",
   "dateLabel": "24 Nov",
   "users": [
    "US sales"
   ],
   "stat": "< 15 s",
   "statLabel": "per turn, by design",
   "before": "Doctors placed at a billing office, not where they practise",
   "after": "A drop-in card with the best day in office",
   "oneLine": "Who is worth visiting within 30 miles of this trip, answered before the rep leaves the car park.",
   "featured": true,
   "media": [
    {
     "src": "assets/d-09_T-04_simple.png",
     "caption": "Two turns, with a fallback",
     "type": "diagram"
    },
    {
     "src": "assets/d-22_T-04_agent_flow.png",
     "caption": "The two-turn agent in detail",
     "type": "diagram"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1966.3/1966.3_web.jpg",
    "title": "St. Catherine of Siena and the Beggar",
    "by": "Giovanni di Paolo",
    "date": "1460s",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-05",
   "pillar": 2,
   "title": "Interactive clinical evidence library and custom PDF builder",
   "stack": [
    "Single-file web app (Claude artifact) + offline HTML"
   ],
   "problem": "A static 50+ study PDF went out of date quickly and forced reps to send doctors pages outside their specialty.",
   "challenge": "No server, and no paid AI seat for every rep.",
   "approach": "Built one HTML file that runs in any browser, even offline.",
   "trigger": "Opened on demand in a browser or as an offline HTML file.",
   "how": "Interactive library of 59 peer-reviewed studies (54 existing + 5 new) filterable by specialty, with an editor-only \"Add study\" form and a 1-click custom PDF with clickable PubMed links for the selected specialty only.",
   "concepts": [
    "single-file web app",
    "offline-first",
    "client-side PDF generation",
    "role-based views (editor vs read-only)"
   ],
   "safeguards": "Public peer-reviewed literature only; read-only for Sales, editor mode for Medical and Marketing; citations checked against PubMed.",
   "result": "59 studies in an always-current library, usable offline by reps without a paid AI seat. The VP Marketing asked to publish it on the public website.",
   "quote": {
    "text": "Can you teach me by showing me your prompts?",
    "by": "CEO, translated from French"
   },
   "short": "Clinical evidence library",
   "kind": "tool",
   "date": "2026-11-13",
   "dateLabel": "13 Nov",
   "users": [
    "Medical + marketing",
    "US sales",
    "International sales"
   ],
   "stat": "59",
   "statLabel": "peer-reviewed studies, filterable, exportable, offline",
   "before": "A static 50+ study PDF",
   "after": "One HTML file, a custom PDF in one click",
   "oneLine": "One HTML file that replaces a 50-study PDF and works without a connection.",
   "media": [
    {
     "src": "assets/s-T-05_library_header.png",
     "caption": "The evidence library",
     "type": "shot"
    },
    {
     "src": "assets/s-T-05_library_studies.png",
     "caption": "Studies by specialty",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1916.803/1916.803_web.jpg",
    "title": "Portrait of a Young Man",
    "by": "Dosso Dossi",
    "date": "about 1530",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-06",
   "pillar": 2,
   "title": "Offline field sales companion",
   "stack": [
    "Single-file HTML / CSS / JS (Claude artifact)"
   ],
   "problem": "Reps juggled too many static decks and folders to pivot smoothly when a meeting moved between clinical evidence and financial ROI.",
   "challenge": "Meetings happen in hospitals, where a connection isn't guaranteed, and internal pricing must never appear in front of a client.",
   "approach": "Fully offline, with state saved on the device only and separate views that hide internal pricing.",
   "trigger": "Opened on iPad, laptop or phone before or during a hospital meeting; works fully offline.",
   "how": "Self-contained app with doctor vs hospital-executive and specialty switches, a 15-year evidence timeline, 11 objection cards with 8 interactive mini-simulators, a 5-year return-on-investment [ROI] and insurance-mix [payer mix] calculator, a short-meeting mode and a follow-up drawer (draft client email + CRM summary).",
   "concepts": [
    "offline-first single-file app",
    "local storage",
    "interactive calculator",
    "audience-based views"
   ],
   "safeguards": "No server calls (state saved on the device only); every clinical and reimbursement figure linked to a public source; internal pricing hidden in external views.",
   "result": "Built with the CEO and US sales leadership; now being tested in the field. CEO: \"What Emma has put together is extremely exciting.\"",
   "short": "Field sales companion",
   "kind": "tool",
   "date": "2026-11-05",
   "dateLabel": "5 Nov",
   "users": [
    "US sales"
   ],
   "stat": "11",
   "statLabel": "objection cards, 8 with a live mini-simulator",
   "before": "Too many decks to pivot mid-meeting",
   "after": "One offline app for doctor or executive",
   "oneLine": "Built with the CEO for hospital meetings where the wifi cannot be trusted.",
   "media": [
    {
     "src": "assets/s-T-06_home.png",
     "caption": "The companion's home screen",
     "type": "shot"
    },
    {
     "src": "assets/s-T-06_personalize_visit_fake_data.png",
     "caption": "Personalising a visit, with demo data",
     "type": "shot"
    },
    {
     "src": "assets/s-T-06_follow_up_draft_fake_data.png",
     "caption": "The follow-up draft, with demo data",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1970.160/1970.160_web.jpg",
    "title": "Virgin and Child with the Young Saint John the Baptist",
    "by": "Sandro Botticelli",
    "date": "about 1490",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-07",
   "pillar": 2,
   "title": "Live product roadmap prioritization tool",
   "stack": [
    "Single-file HTML / SVG (designed with Product and R&D, built with Claude)"
   ],
   "problem": "In roadmap workshops, behind-the-scenes cost-saving engineering work was undervalued next to customer-facing features.",
   "challenge": "Workshops needed a neutral way to compare customer features with cost-saving engineering work, live, in the room.",
   "approach": "An adjustable weight with the formula visible to everyone, so the group can see, and challenge, the ranking.",
   "trigger": "Live group facilitation during Product and R&D roadmap workshops.",
   "how": "Dependency-free matrix: the group scores each topic from 1 to 5 on external value (customers, market), internal value (costs, efficiency, risk) and effort. Value = external × w + internal × (100 − w), with an adjustable weight w, and Priority = Value ÷ Effort. Pins must-dos first, records one of 3 outcomes (Go now, Need data, No go) and exports CSV and PDF matching the engineering backlog columns.",
   "concepts": [
    "weighted scoring model",
    "transparent formula",
    "no external libraries",
    "client-side export"
   ],
   "safeguards": "No server calls or external libraries; the scoring math is visible and the group can override it.",
   "result": "Used live at the annual roadmap seminar: 29 topics reviewed, 21 decided in the room (13 go now, 5 need data, 3 no go), with must-do supply-chain topics pinned first.",
   "short": "Roadmap prioritization",
   "kind": "tool",
   "date": "2026-12-01",
   "dateLabel": "1 Dec",
   "users": [
    "Product + R&D"
   ],
   "stat": "21 / 29",
   "statLabel": "topics decided in the room at the annual seminar",
   "before": "Cost-saving work undervalued next to features",
   "after": "A visible formula the group can challenge",
   "oneLine": "A scoring matrix with the formula on screen, so the room can argue with the ranking.",
   "media": [
    {
     "src": "assets/s-T-07_board_fictitious_topics.png",
     "caption": "The scoring board, with fictitious topics",
     "type": "shot"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1944.79/1944.79_web.jpg",
    "title": "Coronation of the Virgin",
    "by": "Fra Angelico",
    "date": "1420s",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "T-08",
   "pillar": 2,
   "title": "US sales closing assistant: up to 5 priorities in Slack every morning",
   "stack": [
    "Gemini Enterprise agent",
    "Salesforce",
    "Gmail",
    "Slack",
    "Google Calendar",
    "Gmail rule + Apps Script relay",
    "Slack Workflow"
   ],
   "problem": "To know which deals needed them today, US reps had to look in four places: Salesforce for deals and tasks, Gmail for client replies, Slack for internal blockers, and their calendar for meetings. Signals were easy to miss, such as a hospital replying on a deal that had gone quiet, or an automated purchase-order notice landing in spam.",
   "challenge": "The agent cannot post to Slack on its own, and reps live in Slack. The list had to be short enough that reps act on every item, it had to feel like a personal assistant, never like monitoring, and it must never email a client by itself.",
   "approach": "Had the agent email the brief to the rep's own address, then used a Gmail rule, a relay script and a Slack workflow to deliver it as a direct message, with a hard cap of 5 actions a day.",
   "trigger": "Every morning, at the time each rep chooses in the agent's settings. Reps can then ask for more detail in the agent's chat at any time.",
   "how": "Built with the head of IT, a sales manager and the CEO. Each morning the agent reads four sources at once: open deals and the rep's own tasks in Salesforce, unanswered client emails and automated purchase orders in Gmail (spam included), mentions of the rep's active accounts in Slack, and today's and tomorrow's client meetings in the calendar. It ranks everything with fixed rules (a purchase order first, then deals that come back to life or are about to close, then missed emails and missing invitations, then meetings and stalled deals) and keeps 5 items at most, each with a next step. The brief is emailed to the rep's own address; a Gmail rule forwards it to an internal relay mailbox, where a script checks every 15 minutes and passes it to a Slack workflow that sends it to the rep as a direct message. In the agent's chat, the rep can then type \"Brief 2\" for a three-line prep card, \"Draft 2\" for a reply to review, or \"Past due\" for the deals that went quiet.",
   "concepts": [
    "scheduled AI agent (time set by each user)",
    "several sources read in parallel (Salesforce, Gmail, Slack, Calendar)",
    "fixed priority rules with tie-breakers (P0 to P3)",
    "hard cap on output (0 to 5 items)",
    "relay pattern: email → Gmail rule → script → Slack webhook",
    "dry-run test modes",
    "noise filters (automated tasks, internal emails, calendar notices)",
    "plain-text format that renders in both Gmail and Slack"
   ],
   "safeguards": "Never emails a client: replies are drafts for the rep to review. Two test modes for the admin: a preview in chat only, or an email to the admin, never to the rep. If the agent cannot confirm who is signed in, it sends nothing and shows the brief in chat. Deals that went quiet stay out of the top 5 unless a client writes again; they appear only as a count. Instead of claiming \"no activity\", it cites dates from Salesforce (in this stage since, pushed N times). Before suggesting a colleague from an old note, it checks they still work at the company.",
   "result": "Live with the US sales reps: each rep gets up to 5 priorities in Slack every morning, at the time they chose. A version for clinical associates is in development.",
   "short": "Closing assistant",
   "kind": "ai",
   "date": "2026-12-10",
   "dateLabel": "live",
   "users": [
    "US sales"
   ],
   "stat": "≤ 5",
   "statLabel": "priorities in Slack each morning, never more",
   "before": "Four places to look before the first call",
   "after": "Five items at most, each with a next step",
   "oneLine": "A morning brief capped at five actions, delivered to Slack through a relay because the agent could not post there.",
   "featured": true,
   "media": [
    {
     "src": "assets/d-10_T-08_simple.png",
     "caption": "Four sources, a cap of five, and the detour to Slack",
     "type": "diagram"
    },
    {
     "src": "assets/d-23_T-08_detail.png",
     "caption": "The relay in detail",
     "type": "diagram"
    }
   ],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1940.539/1940.539_web.jpg",
    "title": "Portrait of a Man",
    "by": "Bartolomeo Veneto",
    "date": "1510s",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "S-01",
   "pillar": 3,
   "title": "1-on-1 AI coaching, training and safety rules",
   "stack": [
    "Training decks",
    "FR/EN videos",
    "Slack AI sales guide"
   ],
   "problem": "Buying AI licenses doesn't create adoption: without coaching and rules, people ignore the tools, pick the wrong one, or trust hallucinations and expose sensitive data.",
   "challenge": "Licenses alone don't create adoption, and people need to know what never to put into an AI.",
   "approach": "1-on-1 coaching tailored to each role, plus three simple rules: human review, zero patient data, and which tool to use when.",
   "trigger": "Rollout of Gemini Enterprise and Slack AI to the US and European commercial teams.",
   "how": "Built 3 progressive training decks, bilingual FR/EN video tutorials and a 10-prompt Slack AI sales guide; ran 50-minute 1-on-1 coaching sessions plus 20-minute follow-ups tailored to Sales, Clinical and Operations roles; trained a permanent internal owner for the handover.",
   "concepts": [
    "change management",
    "tool-routing rules (deep workspace AI vs quick CRM chat)",
    "human review rule",
    "data-protection rules"
   ],
   "safeguards": "Taught the \"90% AI, 10% human review\" rule, strict zero-patient-data rules and when to use which tool.",
   "result": "Coached 15 US and European colleagues 1-on-1 and completed the handover to a permanent owner.",
   "quote": {
    "text": "I find myself using it every day and I've added a couple more prompts since our training.",
    "by": "customer support team member"
   },
   "short": "1-on-1 coaching",
   "kind": "adoption",
   "date": "2026-08-06",
   "dateLabel": "from 6 Aug",
   "users": [
    "US sales",
    "International sales"
   ],
   "stat": "15",
   "statLabel": "colleagues coached one to one, then handed over",
   "before": "Licences bought, tools ignored",
   "after": "Three rules and a permanent owner",
   "oneLine": "Fifty-minute sessions by role, and three rules about what never goes into an AI.",
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1950.89/1950.89_web.jpg",
    "title": "Reading",
    "by": "Berthe Morisot",
    "date": "1873",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "S-02",
   "pillar": 3,
   "title": "All-hands AI showcase (peer-driven adoption)",
   "stack": [
    "Live demos"
   ],
   "problem": "Early AI wins stayed inside individual teams, while other departments didn't see what was possible.",
   "challenge": "Early wins stayed inside individual teams.",
   "approach": "Colleagues presented their own before/after, alongside the live demos.",
   "trigger": "Company-wide all-hands session on 22 Oct 2026.",
   "how": "Co-organized and presented a live showcase with working agent demos and colleagues' real before/after workflows across Executive, Finance, Purchasing and IT.",
   "concepts": [
    "peer-driven adoption",
    "safe-pattern demos"
   ],
   "safeguards": "Showed the human review checkpoints alongside the time savings.",
   "result": "About 80% of employees attended. Two teams asked for a project the same day (order-to-cash, supplier review), and 7 new projects started in the following 6 weeks (P-01, P-03, T-04, T-06, T-05, P-06, T-07).",
   "short": "All-hands showcase",
   "kind": "adoption",
   "date": "2026-10-22",
   "dateLabel": "22 Oct",
   "users": [
    "Whole company"
   ],
   "stat": "~80%",
   "statLabel": "of the company attended; 7 projects followed in 6 weeks",
   "before": "Wins stayed inside teams",
   "after": "Two teams asked for a project the same day",
   "oneLine": "Colleagues showed their own before and after. Requests arrived that afternoon.",
   "featured": true,
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1958.25/1958.25_web.jpg",
    "title": "Paul Lafond and Alphonse Cherfils Examining a Painting",
    "by": "Edgar Degas",
    "date": "about 1878 to 1880",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  },
  {
   "id": "S-03",
   "pillar": 3,
   "title": "Company-wide AI audit, tool inventory and next-year priorities",
   "stack": [
    "Slack survey",
    "audit report",
    "inventory sheet"
   ],
   "problem": "Leadership and IT had no view of the AI scripts and agents employees had built on their own, without IT knowing (often called \"shadow AI\"), recurring connector bugs, or which initiatives deserved engineering support next year.",
   "challenge": "Surveys under-count AI use: people forget, or don't answer.",
   "approach": "Checked the survey against admin usage logs, which showed 88% regular use.",
   "trigger": "Requested by IT to take stock before my departure and plan next year.",
   "how": "Sent a 2-question Slack survey to 60 colleagues and integrated the Quality department's report; published an executive audit report and built a 43-line inventory, with 12 needs prioritized P0 to P3 by type (critical fix, quick win, structural, exploratory) and 5 leadership views.",
   "concepts": [
    "survey design",
    "inventory and data consolidation",
    "prioritization framework",
    "shadow-AI governance"
   ],
   "result": "Nearly 60% response rate (about 70% in the French head office). 43 tools inventoried, 20 in production, above the company's target of 20. Admin usage logs showed 88% of the 60 people used AI regularly (30 days to 25 Nov 2026). Leadership now plans to hire an intern to continue this work.",
   "short": "Company-wide AI audit",
   "kind": "adoption",
   "date": "2026-11-24",
   "dateLabel": "24 Nov",
   "users": [
    "Executive committee",
    "Whole company"
   ],
   "stat": "88%",
   "statLabel": "of 60 people using AI regularly, per admin logs",
   "before": "No view of what people had built",
   "after": "43 tools inventoried, 12 needs ranked",
   "oneLine": "A survey checked against usage logs, an inventory of 43 tools, and next year's priorities.",
   "media": [],
   "art": {
    "src": "https://openaccess-cdn.clevelandart.org/1947.196/1947.196_web.jpg",
    "title": "Low Tide at Pourville, near Dieppe",
    "by": "Claude Monet",
    "date": "1882",
    "credit": "The Cleveland Museum of Art, open access"
   },
   "code": []
  }
 ],
 "glossary": [
  {
   "term": "Webhook",
   "def": "An address another app can call to receive data. P-05 posts its recap as JSON to a Slack Workflow webhook.",
   "where": "P-05"
  },
  {
   "term": "REST API",
   "def": "A web service called over HTTP. P-06 checks papers with the NCBI E-utilities API.",
   "where": "P-06"
  },
  {
   "term": "MCP (Model Context Protocol)",
   "def": "A standard way for an AI agent to call external tools. T-04 queries market data through MCP tools.",
   "where": "T-04"
  },
  {
   "term": "Parallel tool calls",
   "def": "Several tool calls launched at once to save time.",
   "where": "T-04"
  },
  {
   "term": "Structured output (JSON)",
   "def": "Asking the AI for machine-readable fields instead of free text, so code can check them.",
   "where": "P-06"
  },
  {
   "term": "Schema / content validation",
   "def": "Code that rejects data with missing fields, wrong types or forbidden content.",
   "where": "P-06"
  },
  {
   "term": "Human-in-the-loop",
   "def": "A person approves before anything is written or sent.",
   "where": "P-01, P-05, P-06"
  },
  {
   "term": "Time-driven / onEdit trigger",
   "def": "Code that runs on a schedule, or whenever a cell is edited.",
   "where": "P-01, P-05"
  },
  {
   "term": "State machine",
   "def": "Each order moves through fixed statuses (0 to 5); each stage only handles its own status.",
   "where": "P-01"
  },
  {
   "term": "Concurrency lock",
   "def": "Prevents two runs from processing the same data at once (LockService).",
   "where": "P-01"
  },
  {
   "term": "Idempotency",
   "def": "Running the same job twice gives the same result: no duplicate files, drafts or reminders.",
   "where": "P-01"
  },
  {
   "term": "Feature flag / kill switch",
   "def": "A setting that turns a feature off instantly without changing code.",
   "where": "P-01"
  },
  {
   "term": "OCR",
   "def": "Turning a scanned PDF into text the code can read.",
   "where": "P-01"
  },
  {
   "term": "Fuzzy matching",
   "def": "Matching names written differently, here with a weighted score and a threshold.",
   "where": "P-01"
  },
  {
   "term": "Append-only store",
   "def": "New rows are only added, never rewritten, so history and dropdowns are safe.",
   "where": "P-05"
  },
  {
   "term": "Rate limiting",
   "def": "Pausing between API calls to respect the provider's limits.",
   "where": "P-06"
  },
  {
   "term": "OAuth",
   "def": "Secure token used by the script to export the deck as PowerPoint.",
   "where": "P-06"
  },
  {
   "term": "Configuration in the sheet",
   "def": "Rules, holidays, links and email templates live in tabs the team can edit, so changes need no code.",
   "where": "P-07"
  },
  {
   "term": "Working-day calculation",
   "def": "Deadlines counted in business days, skipping weekends and a table of public holidays.",
   "where": "P-07"
  },
  {
   "term": "Draft-only output",
   "def": "The script prepares emails as drafts; a person reviews and sends them.",
   "where": "P-07"
  },
  {
   "term": "Idempotent routine",
   "def": "Can be run twice without creating duplicates or breaking what is already there.",
   "where": "P-07"
  },
  {
   "term": "Relay pattern",
   "def": "Passing a message through an intermediate step (here email, a Gmail rule and a script) when two tools cannot talk directly.",
   "where": "T-08"
  },
  {
   "term": "Hard output cap",
   "def": "A fixed maximum on what an AI may return (here 5 actions), so people act on all of it.",
   "where": "T-08"
  },
  {
   "term": "Dry-run test mode",
   "def": "Runs everything but sends the result only to the tester, never to real users.",
   "where": "T-08"
  },
  {
   "term": "Offline-first single-file app",
   "def": "One HTML file that works without internet or server.",
   "where": "T-05, T-06, T-07"
  }
 ],
 "milestone": {
  "date": "2026-10-22",
  "label": "All-hands AI showcase",
  "note": "About 80% of the company attended. Seven new projects started in the six weeks that followed."
 },
 "comingNext": "US Sales reporting cockpit",
 "usedBy": [
  "Executive committee",
  "US sales",
  "International sales",
  "Sales admin + logistics",
  "Finance",
  "Purchasing",
  "HR",
  "Medical + marketing",
  "Product + R&D",
  "Whole company"
 ],
 "kinds": {
  "code": {
   "label": "Code + Sheets",
   "note": "no AI when it runs"
  },
  "ai": {
   "label": "AI + a person checking",
   "note": "AI drafts, a person approves"
  },
  "tool": {
   "label": "Interactive tool",
   "note": "single-file web app, works offline"
  },
  "adoption": {
   "label": "Adoption",
   "note": "helping people use it safely"
  }
 },
 "overview": [
  {
   "src": "assets/d-01_Overview_simple.png",
   "caption": "The 19 projects by type",
   "type": "diagram"
  },
  {
   "src": "assets/d-02_Overview_timeline.png",
   "caption": "The five months, project by project",
   "type": "diagram"
  },
  {
   "src": "assets/d-11_Overview_system.png",
   "caption": "Data sources, the builds, and who uses them",
   "type": "diagram"
  }
 ]
};
if (typeof document !== 'undefined') document.write('<script src="shared/code.js"><\/script>');
