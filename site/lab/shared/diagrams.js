/* Generated from shared/diagrams/*.json by tools/build_diagrams.py. Do not edit by hand. */
window.DIAGRAMS = {
 "Overview_simple": {
  "id": "Overview_simple",
  "project": null,
  "level": "overview",
  "type": "columns",
  "title": "19 projects in 5 months · Chief of Staff internship (July to December 2026)",
  "subtitle": "Often the fix was a better process and plain code; AI where text had to be read or drafted; and help for people to adopt it.",
  "sourceImage": "d-01_Overview_simple.png",
  "blocks": [
   {
    "kind": "columns",
    "columns": [
     {
      "label": "PROCESS AUTOMATION",
      "note": "code, no AI when it runs",
      "role": "code",
      "items": [
       {
        "ref": "P-01",
        "label": "Order-to-cash"
       },
       {
        "ref": "P-02",
        "label": "Month-end close"
       },
       {
        "ref": "P-03",
        "label": "Supplier review"
       },
       {
        "ref": "P-07",
        "label": "Employee onboarding"
       },
       {
        "ref": "P-08",
        "label": "Sick-pay tracker"
       }
      ]
     },
     {
      "label": "AI + A PERSON CHECKING",
      "note": "AI drafts, a person approves",
      "role": "ai",
      "items": [
       {
        "ref": "P-04",
        "label": "Executive briefings"
       },
       {
        "ref": "P-05",
        "label": "Executive action tracker"
       },
       {
        "ref": "P-06",
        "label": "Visit prep + slides"
       },
       {
        "ref": "T-01",
        "label": "Slack catch-up"
       },
       {
        "ref": "T-02",
        "label": "Prospecting"
       },
       {
        "ref": "T-03",
        "label": "Volume gap"
       },
       {
        "ref": "T-04",
        "label": "30-mile targeting"
       },
       {
        "ref": "T-08",
        "label": "Closing assistant"
       }
      ]
     },
     {
      "label": "TOOLS FOR TEAMS",
      "note": "single-file web apps",
      "role": "tool",
      "items": [
       {
        "ref": "T-05",
        "label": "Clinical evidence library"
       },
       {
        "ref": "T-06",
        "label": "Field sales companion"
       },
       {
        "ref": "T-07",
        "label": "Roadmap prioritization"
       }
      ]
     },
     {
      "label": "HELPING PEOPLE ADOPT AI",
      "note": "around the builds",
      "role": "check",
      "items": [
       {
        "ref": "S-01",
        "label": "1-on-1 coaching"
       },
       {
        "ref": "S-02",
        "label": "All-hands showcase"
       },
       {
        "ref": "S-03",
        "label": "Company-wide AI audit"
       }
      ]
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Gemini Enterprise · Slack AI · HTML / JS",
    "role": "neutral"
   }
  ],
  "notes": "Each box reads '<ref> <label>' in the drawing (e.g. 'P-01 Order-to-cash'); the id is split into ref. The footer note is in the SVG/PNG but not the drawio."
 },
 "Overview_system": {
  "id": "Overview_system",
  "project": null,
  "level": "overview",
  "type": "architecture",
  "title": "19 projects in 5 months · Chief of Staff internship (July - December 2026)",
  "subtitle": "Plain code where the steps are known in advance, AI where the input is free text or the question changes, and adoption work around everything.",
  "sourceImage": "d-11_Overview_system.png",
  "blocks": [
   {
    "kind": "graph",
    "groups": [
     {
      "id": "sources",
      "label": "DATA SOURCES",
      "note": "",
      "role": "data",
      "col": 1,
      "row": 1
     },
     {
      "id": "code",
      "label": "CODE + SHEETS",
      "note": "no AI when they run",
      "role": "code",
      "col": 2,
      "row": 1
     },
     {
      "id": "hybrid",
      "label": "HYBRID: AI + CODE + HUMAN",
      "note": "AI drafts · a person approves · code checks and builds",
      "role": "ai",
      "col": 3,
      "row": 1
     },
     {
      "id": "agents",
      "label": "ON-DEMAND AI AGENTS",
      "note": "Gemini Enterprise · Slack AI",
      "role": "ai",
      "col": 2,
      "row": 2
     },
     {
      "id": "tools",
      "label": "INTERACTIVE TOOLS",
      "note": "single-file HTML / JS · work offline",
      "role": "tool",
      "col": 3,
      "row": 2
     },
     {
      "id": "users",
      "label": "USED BY",
      "note": "",
      "role": "output",
      "col": 4,
      "row": 1
     },
     {
      "id": "adoption",
      "label": "ADOPTION",
      "note": "around the builds",
      "role": "check",
      "col": 2,
      "row": 3
     }
    ],
    "nodes": [
     {
      "id": "src_gmail",
      "group": "sources",
      "label": "Gmail · Calendar",
      "detail": "",
      "role": "data"
     },
     {
      "id": "src_drive",
      "group": "sources",
      "label": "Drive · Docs · Sheets",
      "detail": "",
      "role": "data"
     },
     {
      "id": "src_slack",
      "group": "sources",
      "label": "Slack",
      "detail": "",
      "role": "data"
     },
     {
      "id": "src_crm",
      "group": "sources",
      "label": "CRM (Salesforce)",
      "detail": "",
      "role": "data"
     },
     {
      "id": "src_market",
      "group": "sources",
      "label": "Market data",
      "detail": "",
      "role": "data"
     },
     {
      "id": "src_erp",
      "group": "sources",
      "label": "ERP + payroll exports",
      "detail": "",
      "role": "data"
     },
     {
      "id": "src_pubmed",
      "group": "sources",
      "label": "PubMed",
      "detail": "",
      "role": "data"
     },
     {
      "id": "P-01",
      "group": "code",
      "label": "P-01 Order-to-cash cockpit",
      "detail": "Apps Script · Drive OCR · Gmail",
      "role": "code"
     },
     {
      "id": "P-02",
      "group": "code",
      "label": "P-02 Month-end close tracker",
      "detail": "Sheets formulas · zero code",
      "role": "code"
     },
     {
      "id": "P-03",
      "group": "code",
      "label": "P-03 Supplier review",
      "detail": "Sheets data model · risk link",
      "role": "code"
     },
     {
      "id": "P-08",
      "group": "code",
      "label": "P-08 Sick-pay tracker",
      "detail": "Apps Script · Excel exports · one click",
      "role": "code"
     },
     {
      "id": "P-07",
      "group": "code",
      "label": "P-07 Employee onboarding",
      "detail": "Apps Script · Gmail drafts · Calendar",
      "role": "code"
     },
     {
      "id": "P-05",
      "group": "hybrid",
      "label": "P-05 Executive action tracker",
      "detail": "Gemini in Sheets · Apps Script · Slack",
      "role": "ai"
     },
     {
      "id": "P-06",
      "group": "hybrid",
      "label": "P-06 Visit prep + slides",
      "detail": "Gemini agent · Apps Script · PubMed",
      "role": "ai"
     },
     {
      "id": "hybrid_rule",
      "group": "hybrid",
      "label": "A person approves before anything is written, and again before anything leaves (Slack post, slides for a doctor).",
      "detail": "",
      "role": "neutral",
      "shape": "text"
     },
     {
      "id": "P-04",
      "group": "agents",
      "label": "P-04 Executive briefing agent",
      "detail": "Drive · Gmail · Slack · Calendar",
      "role": "ai"
     },
     {
      "id": "T-01",
      "group": "agents",
      "label": "T-01 Slack project catch-up",
      "detail": "Slack AI skill · sourced bullets",
      "role": "ai"
     },
     {
      "id": "T-02",
      "group": "agents",
      "label": "T-02 Prospecting agent",
      "detail": "CRM × market data · 7 safeguards",
      "role": "ai"
     },
     {
      "id": "T-03",
      "group": "agents",
      "label": "T-03 Volume-gap agent",
      "detail": "CRM usage vs procedure volume",
      "role": "ai"
     },
     {
      "id": "T-04",
      "group": "agents",
      "label": "T-04 30-mile targeting agent",
      "detail": "2-turn agent · MCP tools · auto-swap",
      "role": "ai"
     },
     {
      "id": "T-08",
      "group": "agents",
      "label": "T-08 Closing assistant",
      "detail": "daily top 5 · Gmail → Slack relay",
      "role": "ai"
     },
     {
      "id": "T-05",
      "group": "tools",
      "label": "T-05 Clinical evidence library",
      "detail": "59 studies · PDF export · offline",
      "role": "tool"
     },
     {
      "id": "T-06",
      "group": "tools",
      "label": "T-06 Field sales companion",
      "detail": "ROI calculator · objection cards",
      "role": "tool"
     },
     {
      "id": "T-07",
      "group": "tools",
      "label": "T-07 Roadmap prioritization",
      "detail": "weighted scoring · CSV / PDF",
      "role": "tool"
     },
     {
      "id": "user_exec",
      "group": "users",
      "label": "Executive committee",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_us",
      "group": "users",
      "label": "US sales",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_intl",
      "group": "users",
      "label": "International sales",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_admin",
      "group": "users",
      "label": "Sales admin + logistics",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_finance",
      "group": "users",
      "label": "Finance",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_purchasing",
      "group": "users",
      "label": "Purchasing",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_medical",
      "group": "users",
      "label": "Medical + marketing",
      "detail": "",
      "role": "output"
     },
     {
      "id": "user_product",
      "group": "users",
      "label": "Product + R&D",
      "detail": "",
      "role": "output"
     },
     {
      "id": "S-01",
      "group": "adoption",
      "label": "S-01 EQUIP",
      "detail": "1-on-1 coaching · 15 people · rules",
      "role": "check"
     },
     {
      "id": "S-02",
      "group": "adoption",
      "label": "S-02 SHOW",
      "detail": "all-hands showcase · peer demos",
      "role": "check"
     },
     {
      "id": "S-03",
      "group": "adoption",
      "label": "S-03 STEER",
      "detail": "audit: 60 people · 43 tools",
      "role": "check"
     }
    ],
    "edges": [
     {
      "from": "sources",
      "to": "code",
      "label": "",
      "style": "solid"
     },
     {
      "from": "sources",
      "to": "agents",
      "label": "",
      "style": "solid"
     },
     {
      "from": "hybrid",
      "to": "users",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tools",
      "to": "users",
      "label": "",
      "style": "solid"
     },
     {
      "from": "S-01",
      "to": "S-02",
      "label": "",
      "style": "solid"
     },
     {
      "from": "S-02",
      "to": "S-03",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Gemini Enterprise · Slack AI · HTML / JS",
    "role": "neutral"
   }
  ],
  "notes": "Grid is approximate: DATA SOURCES and USED BY span rows 1-2; ADOPTION spans cols 2-3. Nodes are listed in reading order within each group (two-column grids inside CODE + SHEETS, ON-DEMAND AI AGENTS and INTERACTIVE TOOLS, read row by row). 'hybrid_rule' is two lines of plain purple text inside the HYBRID group, not a box (shape 'text' is an extra value). All six arrows are kept as drawn: four group-to-group, two between S-01/S-02/S-03. The footer note is in the SVG/PNG but not the drawio."
 },
 "Overview_timeline": {
  "id": "Overview_timeline",
  "project": null,
  "level": "overview",
  "type": "timeline",
  "title": "Timeline · 19 projects in 5 months (internship: 6 July to 11 December 2026)",
  "subtitle": "Each dot is the date the first version was in use (P-07 built and tested, rolling out with the next intern).",
  "sourceImage": "d-02_Overview_timeline.png",
  "blocks": [
   {
    "kind": "timeline",
    "start": "2026-07-06",
    "end": "2026-12-11",
    "rows": [
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-05",
      "label": "Executive action tracker",
      "date": "2026-08-28",
      "dateLabel": "28 Aug",
      "role": "ai"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-02",
      "label": "Month-end close tracker",
      "date": "2026-09-28",
      "dateLabel": "28 Sep",
      "role": "code"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-04",
      "label": "Executive briefing agent",
      "date": "2026-10-19",
      "dateLabel": "19 Oct",
      "role": "ai"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-03",
      "label": "Supplier review",
      "date": "2026-10-28",
      "dateLabel": "28 Oct",
      "role": "code"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-01",
      "label": "Order-to-cash cockpit",
      "date": "2026-11-12",
      "dateLabel": "12 Nov",
      "role": "code"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-06",
      "label": "Visit prep + slides",
      "date": "2026-12-03",
      "dateLabel": "3 Dec",
      "role": "ai"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-08",
      "label": "Sick-pay tracker",
      "date": "2026-12-08",
      "dateLabel": "8 Dec",
      "role": "code"
     },
     {
      "group": "PROCESS AUTOMATION",
      "ref": "P-07",
      "label": "Employee onboarding",
      "date": "2026-12-10",
      "dateLabel": "rolling out",
      "role": "neutral"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-01",
      "label": "Slack catch-up skill",
      "date": "2026-07-27",
      "dateLabel": "27 Jul",
      "role": "ai"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-02",
      "label": "Prospecting agent",
      "date": "2026-08-26",
      "dateLabel": "26 Aug",
      "role": "ai"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-03",
      "label": "Volume-gap agent",
      "date": "2026-09-15",
      "dateLabel": "15 Sep",
      "role": "ai"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-06",
      "label": "Field sales companion",
      "date": "2026-11-05",
      "dateLabel": "5 Nov",
      "role": "tool"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-05",
      "label": "Clinical evidence library",
      "date": "2026-11-13",
      "dateLabel": "13 Nov",
      "role": "tool"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-04",
      "label": "30-mile targeting agent",
      "date": "2026-11-24",
      "dateLabel": "24 Nov",
      "role": "ai"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-07",
      "label": "Roadmap prioritization",
      "date": "2026-12-01",
      "dateLabel": "1 Dec",
      "role": "tool"
     },
     {
      "group": "AGENTS AND TOOLS",
      "ref": "T-08",
      "label": "Closing assistant",
      "date": "2026-12-10",
      "dateLabel": "live",
      "role": "ai"
     },
     {
      "group": "ADOPTION AND GOVERNANCE",
      "ref": "S-01",
      "label": "Coaching and guardrails",
      "date": "2026-08-06",
      "dateLabel": "from 6 Aug",
      "role": "check"
     },
     {
      "group": "ADOPTION AND GOVERNANCE",
      "ref": "S-02",
      "label": "All-hands showcase",
      "date": "2026-10-22",
      "dateLabel": "22 Oct",
      "role": "check"
     },
     {
      "group": "ADOPTION AND GOVERNANCE",
      "ref": "S-03",
      "label": "Company-wide AI audit",
      "date": "2026-11-24",
      "dateLabel": "24 Nov",
      "role": "check"
     }
    ],
    "markers": [
     {
      "date": "2026-10-22",
      "label": "All-hands AI showcase · 22 Oct",
      "note": "7 new projects started in the following 6 weeks: P-01, P-03, T-04, T-06, T-05, P-06, T-07",
      "role": "check",
      "style": "dashed"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "code",
      "label": "Code + Sheets"
     },
     {
      "role": "ai",
      "label": "AI agent / hybrid"
     },
     {
      "role": "tool",
      "label": "Interactive tool"
     },
     {
      "role": "check",
      "label": "Adoption / governance"
     },
     {
      "role": "neutral",
      "label": "In progress"
     }
    ]
   }
  ],
  "notes": "Each row reads '<ref> <label>' in the drawing; the id is split into ref. P-07 ('rolling out') and T-08 ('live') have no printed date: 2026-12-10 is read from the dot position on the axis. P-07's dot is grey and dashed, meaning 'In progress' in the drawing's legend; mapped to role neutral (not data) because grey here is a status, not a data store. The drawing's axis runs from 1 Jul; start/end use the internship dates from the title. The marker is a dashed green line; role/style on it are extra fields."
 },
 "P-01_architecture": {
  "id": "P-01_architecture",
  "project": "P-01",
  "level": "detail",
  "type": "architecture",
  "title": "P-01 · Architecture: order-to-cash cockpit",
  "subtitle": "Built around a real constraint: scripts here cannot call an AI (no paid API). So every case, one-offs included, became an explicit rule, which also keeps each step predictable and easy to audit. A person sends every email.",
  "sourceImage": "d-14_P-01_architecture.png",
  "blocks": [
   {
    "kind": "graph",
    "groups": [
     {
      "id": "workspace",
      "label": "GOOGLE WORKSPACE (company domain)",
      "note": "",
      "role": "neutral",
      "col": 1,
      "row": 1
     },
     {
      "id": "script",
      "parent": "workspace",
      "label": "APPS SCRIPT PROJECT",
      "note": "JavaScript V8 · 3 files · ~2,000 lines",
      "role": "code",
      "col": 2,
      "row": 1
     },
     {
      "id": "sheet",
      "parent": "workspace",
      "label": "GOOGLE SHEET · ORDER COCKPIT",
      "note": "",
      "role": "data",
      "col": 3,
      "row": 1
     },
     {
      "id": "status",
      "parent": "sheet",
      "label": "ORDER STATUS (state machine)",
      "note": "",
      "role": "neutral",
      "col": 3,
      "row": 2
     },
     {
      "id": "other",
      "parent": "workspace",
      "label": "OTHER TEAMS' SHEETS",
      "note": "read-only",
      "role": "data",
      "col": 4,
      "row": 1
     },
     {
      "id": "humans",
      "parent": "workspace",
      "label": "WHAT HUMANS GET",
      "note": "",
      "role": "output",
      "col": 4,
      "row": 2
     }
    ],
    "nodes": [
     {
      "id": "sales-admin",
      "group": "workspace",
      "label": "Sales admin",
      "detail": "labels emails · enters ERP no.",
      "role": "human"
     },
     {
      "id": "gmail",
      "group": "workspace",
      "label": "Gmail",
      "detail": "label 'New order' → 'Processed'\ncarrier emails · drafts",
      "role": "data"
     },
     {
      "id": "drive-ocr",
      "group": "workspace",
      "label": "Drive OCR",
      "detail": "PDF → temp Doc → text\ntemp file trashed",
      "role": "data"
     },
     {
      "id": "shared-drive",
      "group": "workspace",
      "shape": "store",
      "label": "Shared drive",
      "detail": "00 New clients (staging)\n01 Country / Client / Year_PO\n02 Finance / MM-YYYY",
      "role": "data"
     },
     {
      "id": "trigger",
      "group": "workspace",
      "shape": "start",
      "label": "Time trigger: every 2 h",
      "detail": "+ 'Sync now' · lock · 4m45s pause",
      "role": "neutral"
     },
     {
      "id": "mod-config",
      "group": "script",
      "label": "1 · Config & admin",
      "detail": "menus · drive set-up\nbatch sync of new ERP clients",
      "role": "code"
     },
     {
      "id": "mod-parse",
      "group": "script",
      "label": "2 · Parsing & matching",
      "detail": "OCR text · PO + order-type regex\npoints score ≥ 65 (name, ERP no., place)\nelse: 2 closest clients suggested",
      "role": "code"
     },
     {
      "id": "mod-workflow",
      "group": "script",
      "label": "3 · Workflow, stages 5 → 1",
      "detail": "payments · reminders (D-3, weekly from D+7)\ninvoices · credit notes · delivery\nrelease drafts · pay-per-use · new orders",
      "role": "code"
     },
     {
      "id": "orders-tracker",
      "group": "sheet",
      "shape": "store",
      "label": "Orders tracker",
      "detail": "1 row per order · 13 columns · red row = needs a human",
      "role": "data"
     },
     {
      "id": "clients-master",
      "group": "sheet",
      "shape": "store",
      "label": "Clients master",
      "detail": "several hundred accounts\naliases · payer · folder link",
      "role": "data"
     },
     {
      "id": "email-templates",
      "group": "sheet",
      "shape": "store",
      "label": "Email templates",
      "detail": "subject · body · recipients\nedited by the business",
      "role": "data"
     },
     {
      "id": "erp-crm",
      "group": "sheet",
      "shape": "store",
      "label": "ERP + CRM export tabs",
      "detail": "raw ERP + CRM rows → clean accounts",
      "role": "data"
     },
     {
      "id": "st0",
      "group": "status",
      "n": "0",
      "label": "New client to verify",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "st1",
      "group": "status",
      "n": "1",
      "label": "To enter ERP no.",
      "detail": "",
      "role": "code"
     },
     {
      "id": "st2",
      "group": "status",
      "n": "2",
      "label": "Waiting delivery",
      "detail": "",
      "role": "code"
     },
     {
      "id": "st3",
      "group": "status",
      "n": "3",
      "label": "Ready to invoice",
      "detail": "",
      "role": "code"
     },
     {
      "id": "st4",
      "group": "status",
      "n": "4",
      "label": "Waiting payment",
      "detail": "",
      "role": "code"
     },
     {
      "id": "st5",
      "group": "status",
      "n": "5",
      "label": "Paid",
      "detail": "",
      "role": "output"
     },
     {
      "id": "us-log",
      "group": "other",
      "shape": "store",
      "label": "US shipping log",
      "detail": "tracking numbers, deduplicated",
      "role": "data"
     },
     {
      "id": "cash-receipts",
      "group": "other",
      "shape": "store",
      "label": "Finance cash receipts",
      "detail": "paid invoice numbers + ranges",
      "role": "data"
     },
     {
      "id": "gmail-drafts",
      "group": "humans",
      "label": "Gmail drafts (a human sends)",
      "detail": "release · invoice · payment reminders",
      "role": "output"
     },
     {
      "id": "audit-folder",
      "group": "humans",
      "label": "One audit folder per order",
      "detail": "PO · shipping · proof of delivery · invoice",
      "role": "output"
     }
    ],
    "edges": [
     {
      "from": "sales-admin",
      "to": "gmail",
      "label": "",
      "style": "solid"
     },
     {
      "from": "trigger",
      "to": "script",
      "label": "",
      "style": "solid"
     },
     {
      "from": "mod-parse",
      "to": "drive-ocr",
      "label": "",
      "style": "solid",
      "both": true
     },
     {
      "from": "mod-workflow",
      "to": "gmail",
      "label": "GmailApp",
      "style": "solid",
      "both": true
     },
     {
      "from": "mod-workflow",
      "to": "shared-drive",
      "label": "DriveApp",
      "style": "solid"
     },
     {
      "from": "script",
      "to": "sheet",
      "label": "SpreadsheetApp",
      "style": "solid",
      "both": true
     },
     {
      "from": "script",
      "to": "other",
      "label": "openById (read-only)",
      "style": "solid"
     },
     {
      "from": "script",
      "to": "humans",
      "label": "creates drafts + files",
      "style": "solid"
     },
     {
      "from": "st0",
      "to": "st1",
      "label": "",
      "style": "solid"
     },
     {
      "from": "st1",
      "to": "st2",
      "label": "",
      "style": "solid"
     },
     {
      "from": "st2",
      "to": "st3",
      "label": "",
      "style": "solid"
     },
     {
      "from": "st3",
      "to": "st4",
      "label": "",
      "style": "solid"
     },
     {
      "from": "st4",
      "to": "st5",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "human",
      "label": "Human"
     },
     {
      "role": "ai",
      "label": "AI"
     },
     {
      "role": "code",
      "label": "Code"
     },
     {
      "role": "data",
      "label": "Service / data store"
     },
     {
      "role": "check",
      "label": "Checkpoint / safeguard"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Apps Script (V8) · GmailApp · DriveApp + Drive API OCR · SpreadsheetApp · LockService",
    "role": "neutral"
   }
  ],
  "notes": "Schema extensions: groups[].parent (the drawing nests boxes: every group sits inside the dashed GOOGLE WORKSPACE frame, and ORDER STATUS sits inside the GOOGLE SHEET box); nodes[].shape ('store' for the cylinders, 'start' for the trigger); nodes[].n (state numbers 0-5); edges[].both (the arrow has heads at both ends: Drive OCR <-> parsing, GmailApp, SpreadsheetApp); nodes[].publicDetail (public version, external.txt p.  The time trigger is a solid dark-navy box outside the Apps Script box (not in the legend), so role neutral; it points at the whole script group. The state labels were split over two lines in the drawing (e.g. 'New client' / 'to verify') and are joined. The footer line is in the SVG/PNG only, not the drawio. The legend lists AI though no AI box appears."
 },
 "P-01_process": {
  "id": "P-01_process",
  "project": "P-01",
  "level": "detail",
  "type": "swimlane",
  "title": "P-01 · Order-to-cash process: from purchase order to payment, with a human on every email",
  "subtitle": "Runs every 2 hours, stages in reverse (5 → 1) so a new order cannot race ahead of a human check. Sales admin manager: \"about 80% more productive on this process\".",
  "sourceImage": "d-13_P-01_process.png",
  "blocks": [
   {
    "kind": "lanes",
    "lanes": [
     {
      "id": "external",
      "label": "EXTERNAL",
      "note": "customer · carrier · finance",
      "role": "data"
     },
     {
      "id": "sales",
      "label": "SALES ADMIN",
      "role": "human"
     },
     {
      "id": "code",
      "label": "CODE",
      "note": "Apps Script",
      "role": "code"
     }
    ],
    "nodes": [
     {
      "id": "customer",
      "lane": "external",
      "col": 1,
      "label": "Customer",
      "detail": "emails a PO (PDF)",
      "role": "data",
      "shape": "box"
     },
     {
      "id": "trigger",
      "lane": "code",
      "col": 1,
      "label": "Every 2 h",
      "detail": "or 'Sync now'",
      "role": "neutral",
      "shape": "start"
     },
     {
      "id": "label",
      "lane": "sales",
      "col": 2,
      "n": "1",
      "label": "Label the email",
      "detail": "'New order'",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "ocr",
      "lane": "code",
      "col": 3,
      "n": "2",
      "label": "OCR + parse",
      "detail": "PDF first, then email",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "matched",
      "lane": "code",
      "col": 4,
      "label": "Client matched?",
      "detail": "score ≥ 65",
      "role": "code",
      "shape": "decision"
     },
     {
      "id": "pick",
      "lane": "sales",
      "col": 4,
      "label": "Pick the client",
      "detail": "2 suggestions given",
      "role": "fail",
      "shape": "box"
     },
     {
      "id": "erp",
      "lane": "sales",
      "col": 5,
      "n": "3",
      "label": "Enter ERP",
      "detail": "order number",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "release",
      "lane": "code",
      "col": 6,
      "n": "4",
      "label": "File + draft",
      "detail": "release email\nUS / intl template",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "review",
      "lane": "sales",
      "col": 7,
      "n": "5",
      "badge": "CHECKPOINT",
      "label": "Review & send",
      "detail": "every Gmail draft",
      "role": "check",
      "shape": "box"
     },
     {
      "id": "carrier",
      "lane": "external",
      "col": 8,
      "label": "Carrier",
      "detail": "delivery email or proof",
      "role": "data",
      "shape": "box"
     },
     {
      "id": "delivered",
      "lane": "code",
      "col": 8,
      "label": "Delivered?",
      "detail": "strict filter",
      "role": "check",
      "shape": "decision"
     },
     {
      "id": "proof",
      "lane": "code",
      "col": 9,
      "n": "6",
      "label": "Save proof of delivery",
      "detail": "+ serial numbers",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "drop",
      "lane": "sales",
      "col": 9,
      "n": "7",
      "label": "Drop invoice",
      "detail": "or credit note",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "finance-copy",
      "lane": "code",
      "col": 10,
      "n": "8",
      "label": "Copy to finance",
      "detail": "+ draft invoice email\ncredit note: no email",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "finance",
      "lane": "external",
      "col": 11,
      "label": "Finance",
      "detail": "logs the payment",
      "role": "data",
      "shape": "box"
     },
     {
      "id": "paid",
      "lane": "code",
      "col": 11,
      "label": "All invoices paid?",
      "detail": "",
      "role": "code",
      "shape": "decision"
     },
     {
      "id": "closed",
      "lane": "code",
      "col": 12,
      "n": "9",
      "label": "Order closed",
      "detail": "full audit folder",
      "role": "output",
      "shape": "end"
     }
    ],
    "edges": [
     {
      "from": "customer",
      "to": "label",
      "label": "",
      "style": "solid"
     },
     {
      "from": "label",
      "to": "ocr",
      "label": "",
      "style": "solid"
     },
     {
      "from": "trigger",
      "to": "ocr",
      "label": "",
      "style": "dashed"
     },
     {
      "from": "ocr",
      "to": "matched",
      "label": "",
      "style": "solid"
     },
     {
      "from": "matched",
      "to": "pick",
      "label": "no: staging + red row",
      "style": "fail"
     },
     {
      "from": "matched",
      "to": "erp",
      "label": "yes",
      "style": "solid"
     },
     {
      "from": "pick",
      "to": "erp",
      "label": "",
      "style": "solid"
     },
     {
      "from": "erp",
      "to": "release",
      "label": "",
      "style": "solid"
     },
     {
      "from": "release",
      "to": "review",
      "label": "",
      "style": "solid"
     },
     {
      "from": "review",
      "to": "delivered",
      "label": "",
      "style": "solid"
     },
     {
      "from": "carrier",
      "to": "delivered",
      "label": "",
      "style": "solid"
     },
     {
      "from": "delivered",
      "to": "proof",
      "label": "yes",
      "style": "solid"
     },
     {
      "from": "proof",
      "to": "drop",
      "label": "",
      "style": "solid"
     },
     {
      "from": "drop",
      "to": "finance-copy",
      "label": "",
      "style": "solid"
     },
     {
      "from": "finance-copy",
      "to": "review",
      "label": "drafts to review",
      "style": "solid"
     },
     {
      "from": "finance-copy",
      "to": "paid",
      "label": "",
      "style": "solid"
     },
     {
      "from": "finance",
      "to": "paid",
      "label": "",
      "style": "solid"
     },
     {
      "from": "paid",
      "to": "closed",
      "label": "yes",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "note",
    "about": "delivered",
    "text": "'on its way' ≠ delivered: re-checked next run",
    "role": "neutral"
   },
   {
    "kind": "note",
    "about": "paid",
    "text": "not yet: reminder drafts at D-3, then weekly from D+7",
    "role": "neutral"
   },
   {
    "kind": "note",
    "about": "paid",
    "text": "cancelled by credit note: closed",
    "role": "neutral"
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "data",
      "label": "External"
     },
     {
      "role": "human",
      "label": "Human step"
     },
     {
      "role": "code",
      "label": "Code step"
     },
     {
      "role": "check",
      "label": "Checkpoint / safeguard"
     },
     {
      "role": "fail",
      "label": "Exception"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "No generative AI: matching, parsing and filters are deterministic rules",
    "role": "neutral"
   }
  ],
  "notes": "Schema extensions: lanes[].note (lane sub-label), nodes[].n (the numbered circles 1-9), nodes[].badge (CHECKPOINT tag on step 5), note.about (the three grey italic captions sit under the 'Delivered?' and 'All invoices paid?' diamonds and describe their unlabelled 'no' outcomes; they are not edges in the drawing). 'Every 2 h' is a solid dark-navy box (a trigger, not an output frame and not in the legend), so role neutral + shape start. 'drafts to review' is a thin grey solid line in the drawing (secondary, not dashed). Where a box's bold title wraps onto two bold lines it is joined into one label; where the drawing bolds only the first half of a phrase (e.g. 'Enter ERP' / 'order number') the split is kept as label/detail, as drawn. Columns are ranked by x; external boxes share a column with the code box directly below them. The footer line is in the SVG/PNG only, not the drawio. Public version (external.txt p.36) has the same wording."
 },
 "P-01_process_before_after": {
  "id": "P-01_process_before_after",
  "project": "P-01",
  "level": "detail",
  "type": "before-after",
  "title": "P-01 · Before / after: the order-to-cash process, redesigned and then automated",
  "subtitle": "Before: as the sales admin described it. After: what humans still do (A-D) and what the script does every 2 hours. Roles, not names.",
  "sourceImage": "d-12_P-01_process_before_after.png",
  "blocks": [
   {
    "kind": "steps",
    "title": "BEFORE",
    "steps": [
     {
      "n": "1",
      "label": "Order arrives",
      "detail": "by email: PDFs, many languages",
      "actor": "sales admin",
      "role": "human"
     },
     {
      "n": "2",
      "label": "Enter in the ERP",
      "detail": "to get an order number",
      "actor": "sales admin",
      "role": "human"
     },
     {
      "n": "3",
      "label": "Release the order",
      "detail": "outside US: quality form + email logistics; US: to US team",
      "actor": "sales admin · quality · logistics",
      "role": "human"
     },
     {
      "n": "4",
      "label": "Personal to-do list",
      "detail": "the only record of open orders",
      "actor": "sales admin",
      "role": "human"
     },
     {
      "n": "5",
      "label": "Chase delivery",
      "detail": "carrier website, air-freight contact, US log",
      "actor": "sales admin · air freight",
      "role": "human"
     },
     {
      "n": "6",
      "label": "Save proof of delivery",
      "detail": "in the client folder, sorted by country",
      "actor": "sales admin",
      "role": "human"
     },
     {
      "n": "7",
      "label": "Invoice",
      "detail": "create in ERP, file in 2 folders, email client",
      "actor": "sales admin",
      "role": "human"
     },
     {
      "n": "8",
      "label": "Match payments",
      "detail": "cash team notes name + amount; matched by hand",
      "actor": "cash team · sales admin",
      "role": "human"
     }
    ],
    "note": "8 manual steps · 5 roles · 6+ tools (email, ERP, carrier sites, shipping log, folders, to-do list) · no single view of where each order stands",
    "noteRole": "fail"
   },
   {
    "kind": "lanes",
    "title": "AFTER",
    "lanes": [
     {
      "id": "people",
      "label": "4 human actions",
      "role": "human"
     },
     {
      "id": "script",
      "label": "SCRIPT · every 2 h · no AI at run time (no paid API)",
      "role": "code"
     }
    ],
    "nodes": [
     {
      "id": "a",
      "lane": "people",
      "col": 1,
      "n": "A",
      "label": "Label the order email",
      "detail": "or type one row for monthly pay-per-use billing (no email)",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "b",
      "lane": "people",
      "col": 3,
      "n": "B",
      "label": "Enter the ERP order number",
      "detail": "when the row asks for it",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "c",
      "lane": "people",
      "col": 4,
      "n": "C",
      "label": "Review and send drafts",
      "detail": "release · invoice · reminder",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "d",
      "lane": "people",
      "col": 6,
      "n": "D",
      "label": "Drop the invoice PDF",
      "detail": "into one folder",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "s1",
      "lane": "script",
      "col": 1,
      "label": "Read + OCR the PDF",
      "detail": "order details extracted",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "s2",
      "lane": "script",
      "col": 2,
      "label": "Match the client",
      "detail": "points score ≥ 65\nelse 2 suggestions, red row",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "s3",
      "lane": "script",
      "col": 3,
      "label": "Create folders",
      "detail": "client · order",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "s4",
      "lane": "script",
      "col": 4,
      "label": "Release drafts",
      "detail": "outside US: to logistics\nUS: to the US team",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "s5",
      "lane": "script",
      "col": 5,
      "label": "Track delivery",
      "detail": "carrier emails + US log\nsave proof of delivery",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "s6",
      "lane": "script",
      "col": 6,
      "label": "File invoice",
      "detail": "client + finance folders\ndraft email to client",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "s7",
      "lane": "script",
      "col": 7,
      "label": "Reconcile payments",
      "detail": "cash receipts sheet\nreminders: D-3, weekly from D+7",
      "role": "code",
      "shape": "box"
     }
    ],
    "edges": [
     {
      "from": "a",
      "to": "s1",
      "label": "",
      "style": "solid"
     },
     {
      "from": "b",
      "to": "s3",
      "label": "",
      "style": "solid"
     },
     {
      "from": "c",
      "to": "s4",
      "label": "",
      "style": "solid"
     },
     {
      "from": "d",
      "to": "s6",
      "label": "",
      "style": "solid"
     },
     {
      "from": "s1",
      "to": "s2",
      "label": "",
      "style": "solid"
     },
     {
      "from": "s2",
      "to": "s3",
      "label": "",
      "style": "solid"
     },
     {
      "from": "s3",
      "to": "s4",
      "label": "",
      "style": "solid"
     },
     {
      "from": "s4",
      "to": "s5",
      "label": "",
      "style": "solid"
     },
     {
      "from": "s5",
      "to": "s6",
      "label": "",
      "style": "solid"
     },
     {
      "from": "s6",
      "to": "s7",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "note",
    "text": "One status per order, 0 to 5 · red rows send unclear cases to a human · emails are always drafts",
    "role": "output"
   },
   {
    "kind": "matrix",
    "title": "SAME SCRIPT, 7 KINDS OF ORDER",
    "subtitle": "each kind takes a different path through the same stages",
    "cols": [
     "How the order comes in",
     "ERP order number",
     "Release (goods sent)",
     "Delivery + proof",
     "Invoice email",
     "Payment check"
    ],
    "rows": [
     {
      "label": "Standard order",
      "detail": "client outside the US",
      "role": "neutral",
      "cells": [
       "order email, labeled in Gmail",
       "typed by the sales admin",
       "quality form + email to logistics (draft)",
       "read from carrier emails, proof saved",
       "standard invoice email (draft)",
       "checked in cash sheet, reminders until paid"
      ],
      "cellRoles": [
       "human",
       "human",
       "code",
       "code",
       "code",
       "code"
      ]
     },
     {
      "label": "US order",
      "detail": "client in the US",
      "role": "neutral",
      "cells": [
       "order email, labeled in Gmail",
       "typed by the sales admin",
       "order forwarded to the US team (draft)",
       "US shipping log + carrier emails",
       "standard invoice email (draft)",
       "checked in cash sheet, reminders until paid"
      ],
      "cellRoles": [
       "human",
       "human",
       "code",
       "code",
       "code",
       "code"
      ]
     },
     {
      "label": "Pay-per-use probes",
      "detail": "probes shipped to a pay-per-use client",
      "role": "neutral",
      "cells": [
       "order email, labeled in Gmail",
       "typed by the sales admin",
       "same as a standard order",
       "same as a standard order",
       "standard invoice email (draft)",
       "checked in cash sheet, reminders until paid"
      ],
      "cellRoles": [
       "human",
       "human",
       "code",
       "code",
       "code",
       "code"
      ]
     },
     {
      "label": "Monthly pay-per-use bill",
      "detail": "monthly usage bill: no order email",
      "role": "neutral",
      "cells": [
       "sales admin types one row",
       "— skipped not needed",
       "— skipped nothing shipped",
       "— skipped nothing shipped",
       "pay-per-use invoice email (draft)",
       "checked in cash sheet, reminders until paid"
      ],
      "cellRoles": [
       "human",
       "neutral",
       "neutral",
       "neutral",
       "code",
       "code"
      ]
     },
     {
      "label": "Service contract",
      "detail": "a service year, nothing shipped",
      "role": "neutral",
      "cells": [
       "order email, labeled in Gmail",
       "typed by the sales admin",
       "— skipped nothing shipped",
       "— skipped nothing shipped",
       "standard invoice email (draft)",
       "checked in cash sheet, reminders until paid"
      ],
      "cellRoles": [
       "human",
       "human",
       "neutral",
       "neutral",
       "code",
       "code"
      ]
     },
     {
      "label": "Intercompany order",
      "detail": "order from our own US subsidiary",
      "role": "neutral",
      "cells": [
       "order email, labeled in Gmail",
       "typed by the sales admin",
       "same as standard; type set from client name",
       "read from carrier emails, proof saved",
       "standard invoice email (draft)",
       "checked in cash sheet, reminders until paid"
      ],
      "cellRoles": [
       "human",
       "human",
       "code",
       "code",
       "code",
       "code"
      ]
     },
     {
      "label": "Order cancelled",
      "detail": "by a credit note (4 names detected)",
      "role": "fail",
      "cells": [
       "started as one of the orders above",
       "",
       "",
       "",
       "credit note filed, no email drafted",
       "order closed, no reminder"
      ],
      "cellRoles": [
       "neutral",
       null,
       null,
       null,
       "code",
       "code"
      ]
     }
    ]
   },
   {
    "kind": "note",
    "text": "Orange = done by a person · blue = done by the script (every email is a draft a person sends) · white = step skipped for that kind of order",
    "role": "neutral"
   },
   {
    "kind": "columns",
    "columns": [
     {
      "label": "Process changes I made",
      "note": "REDESIGN",
      "role": "check",
      "items": [
       {
        "label": "carrier notifications go to the sales admin inbox"
       },
       {
        "label": "one Gmail label starts the whole flow"
       },
       {
        "label": "new folder structure the team agreed to: one permanent folder per client, not per year"
       },
       {
        "label": "email templates the business can edit itself"
       }
      ]
     },
     {
      "label": "Found while building (not in the first description)",
      "note": "EDGE CASES",
      "role": "fail",
      "items": [
       {
        "label": "credit notes under 4 different names"
       },
       {
        "label": "partial payments · several invoices per order"
       },
       {
        "label": "7 kinds of order (table above)"
       },
       {
        "label": "year-end folder split"
       },
       {
        "label": "unknown clients and look-alike names"
       }
      ]
     },
     {
      "label": "Result",
      "note": "",
      "role": "output",
      "items": [
       {
        "label": "live since 12 November"
       },
       {
        "label": "\"about 80% more productive on this process\""
       },
       {
        "label": "sales admin manager"
       },
       {
        "label": "one status view instead of a to-do list"
       }
      ]
     }
    ]
   },
   {
    "kind": "note",
    "text": "Roles only; no client names, amounts or IDs",
    "role": "neutral"
   }
  ],
  "notes": "Schema extensions used where the drawing holds more than the schema: steps[].actor (the role printed under each BEFORE box); steps block noteRole (the BEFORE summary bar is red); lanes block title; lanes nodes[].n (the A-D letters); matrix subtitle, rows[].detail and rows[].cellRoles (each table cell is coloured: orange = person, blue = script, grey = skipped; null = empty cell). Row-label cells and skipped cells are grey in the drawing but the diagram's own legend calls skipped steps 'white', so they are 'neutral'. The three bottom boxes are a columns block; their corner badges (REDESIGN, EDGE CASES) are in note. The footer 'Roles only; no client names, amounts or IDs' is in the SVG/PNG only, not the drawio. Line breaks inside boxes were joined with a space where a phrase wraps, and kept as \\n where each line is a separate item; 'air-' + 'freight' joined as 'air-freight'. Public version (external.txt p.35) uses the same wording, so no publicValue was needed."
 },
 "P-01_simple": {
  "id": "P-01_simple",
  "project": "P-01",
  "level": "simple",
  "type": "before-after",
  "title": "P-01 · Order-to-cash: what changed",
  "subtitle": "Process redesigned with the sales admin and the teams around her, then automated in Google Sheets.",
  "sourceImage": "d-03_P-01_simple.png",
  "blocks": [
   {
    "kind": "compare",
    "paired": true,
    "before": {
     "title": "BEFORE",
     "items": [
      {
       "text": "8 manual steps, 5 roles, 6+ tools",
       "role": "fail"
      },
      {
       "text": "No single view of where an order stands",
       "role": "fail"
      },
      {
       "text": "Proof of delivery saved by hand",
       "role": "fail"
      },
      {
       "text": "Payments matched by hand",
       "role": "fail"
      },
      {
       "text": "Every email written by hand",
       "role": "fail"
      }
     ]
    },
    "after": {
     "title": "AFTER",
     "items": [
      {
       "text": "4 human actions; a script does the rest every 2 hours",
       "role": "check"
      },
      {
       "text": "One sheet, one status per order",
       "role": "check"
      },
      {
       "text": "One audit folder per order, built automatically",
       "role": "check"
      },
      {
       "text": "Payments matched automatically, reminders drafted",
       "role": "check"
      },
      {
       "text": "Emails prepared as drafts; a person sends them",
       "role": "check"
      }
     ]
    }
   },
   {
    "kind": "tiles",
    "title": "RESULT, first month live (from 12 Nov 2026)",
    "tiles": [
     {
      "value": "Several dozen orders",
      "label": "about ten countries",
      "role": "output"
     },
     {
      "value": "An audit folder",
      "label": "for almost every order",
      "role": "output"
     },
     {
      "value": "Invoices filed",
      "label": "with ready-to-send drafts",
      "role": "output"
     },
     {
      "value": "Over half of payments",
      "label": "matched automatically",
      "role": "output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Drive OCR · Gmail drafts · no AI when it runs",
    "role": "neutral"
   }
  ],
  "notes": "The five before-to-after arrows are held by 'paired': true (row i of before points to row i of after). The tiles title also changes in the public version, so 'publicTitle' is added beside it. Public tile wording is from the public PDF's P-01_simple page. The footer note is in the SVG/PNG but not the drawio."
 },
 "P-03_before_after": {
  "id": "P-03_before_after",
  "project": "P-03",
  "level": "simple",
  "type": "before-after",
  "title": "P-03 · Before / after: supplier review linked to the formal risk register",
  "subtitle": "Purchasing copied the last tab by hand before each review, for 4 years (38 tabs). Now one living table, with a key that ties each action to its risk score.",
  "sourceImage": "d-04_P-03_before_after.png",
  "blocks": [
   {
    "kind": "graph",
    "groups": [
     {
      "id": "before",
      "label": "BEFORE",
      "note": "",
      "role": "fail",
      "col": 1,
      "row": 1
     },
     {
      "id": "after",
      "label": "AFTER",
      "note": "",
      "role": "check",
      "col": 2,
      "row": 1
     }
    ],
    "nodes": [
     {
      "id": "tabs",
      "group": "before",
      "label": "38 monthly tabs",
      "detail": "May 2022 → Sep 2026, each copied by hand",
      "role": "fail"
     },
     {
      "id": "columns",
      "group": "before",
      "label": "11 columns per tab",
      "detail": "free-text status, no categories",
      "role": "fail"
     },
     {
      "id": "nolink",
      "group": "before",
      "label": "No link to the risk register",
      "detail": "daily actions and formal risk scores lived apart",
      "role": "fail"
     },
     {
      "id": "noview",
      "group": "before",
      "label": "No single view of open supplier issues",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "master",
      "group": "after",
      "label": "Master table",
      "detail": "22 supplier workstreams\n14 issue categories (dropdowns)\nstatus + priority as dropdowns",
      "role": "output",
      "shape": "store"
     },
     {
      "id": "archive",
      "group": "after",
      "label": "Old tabs kept",
      "detail": "as a read-only archive",
      "role": "data",
      "shape": "store"
     },
     {
      "id": "register",
      "group": "after",
      "label": "Existing supplier risk register · 18 risks",
      "detail": "raw risk = probability × gravity × difficulty to reduce\n(each scored 1 / 3 / 5 / 7 / 10)\n× weighting for protections in place (0.5 to 2)\n→ low / medium / high on a 1,000 scale",
      "role": "data",
      "shape": "store"
     },
     {
      "id": "result",
      "group": "after",
      "label": "Result",
      "detail": "purchasing actions now point straight to formal risk scores",
      "role": "check"
     }
    ],
    "edges": [
     {
      "from": "before",
      "to": "after",
      "label": "consolidate",
      "style": "solid"
     },
     {
      "from": "master",
      "to": "register",
      "label": "Risk_ID",
      "detail": "9 workstreams linked",
      "style": "solid"
     }
    ]
   }
  ],
  "notes": "A compare block cannot hold the stores and the Risk_ID link, so this is a graph with BEFORE and AFTER as groups. AFTER is a 2x2 layout: left column master table over old tabs; right column risk register over result. Cylinders use shape 'store' (borrowed from lanes). '9 workstreams linked' is a caption printed under the Risk_ID arrow; kept as an extra 'detail' on that edge. Multi-line details keep the drawing's line breaks as \\n. 'Risk_ID' is set in a monospace font in the drawing."
 },
 "P-05_architecture": {
  "id": "P-05_architecture",
  "project": "P-05",
  "level": "detail",
  "type": "architecture",
  "title": "P-05 · Architecture: executive action tracker",
  "subtitle": "AI turns a messy meeting transcript into clean rows; formulas and a small script do the rest. Two human checkpoints: before writing, and before posting to Slack.",
  "sourceImage": "d-16_P-05_architecture.png",
  "blocks": [
   {
    "kind": "graph",
    "groups": [
     {
      "id": "workspace",
      "label": "GOOGLE WORKSPACE (company domain)",
      "note": "",
      "role": "neutral",
      "col": 1,
      "row": 1
     },
     {
      "id": "sheet",
      "parent": "workspace",
      "label": "GOOGLE SHEET · TRACKER",
      "note": "",
      "role": "data",
      "col": 3,
      "row": 1
     },
     {
      "id": "script",
      "parent": "workspace",
      "label": "APPS SCRIPT",
      "note": "bound to the sheet",
      "role": "code",
      "col": 3,
      "row": 2
     },
     {
      "id": "slack",
      "label": "SLACK",
      "note": "external",
      "role": "data",
      "col": 5,
      "row": 1
     }
    ],
    "nodes": [
     {
      "id": "transcript",
      "group": "workspace",
      "label": "Meeting transcript",
      "detail": "Google Meet → email",
      "role": "data"
     },
     {
      "id": "agenda",
      "group": "workspace",
      "label": "Agenda & decisions",
      "detail": "Google Doc",
      "role": "data"
     },
     {
      "id": "gemini",
      "group": "workspace",
      "label": "Gemini (Sheets side panel)",
      "detail": "prompt stored in 'How to update' tab\ncross-checks transcript vs agenda\nfixes speaker labels and names\nDecision vs Action litmus test\nasks when an owner is unclear",
      "role": "ai"
     },
     {
      "id": "chief-of-staff",
      "group": "workspace",
      "badge": "CHECKPOINT 1",
      "label": "Chief of staff approves the preview",
      "detail": "",
      "role": "check"
     },
     {
      "id": "tasks-tracker",
      "group": "sheet",
      "shape": "store",
      "label": "Tasks tracker",
      "detail": "9 columns · dropdown validation · append-only",
      "role": "data"
     },
     {
      "id": "calc-tab",
      "group": "sheet",
      "shape": "store",
      "label": "Calc tab",
      "detail": "COUNTIF · QUERY",
      "role": "data"
     },
     {
      "id": "archive",
      "group": "sheet",
      "shape": "store",
      "label": "Completed / Dropped",
      "detail": "FILTER archive tabs",
      "role": "data"
     },
     {
      "id": "dashboard",
      "group": "sheet",
      "label": "Dashboard · 4 views",
      "detail": "Kanban · data grid · roadmap · workload per executive",
      "role": "output"
     },
     {
      "id": "onedit",
      "group": "script",
      "label": "onEdit()",
      "detail": "normalizes FR / US date formats",
      "role": "code"
     },
     {
      "id": "recap-menu",
      "group": "script",
      "label": "Recap menu",
      "detail": "new + overdue by owner\nUrlFetchApp → webhook",
      "role": "code"
     },
     {
      "id": "send-recap",
      "group": "workspace",
      "badge": "CHECKPOINT 2",
      "label": "Click 'Send recap'",
      "detail": "",
      "role": "check"
     },
     {
      "id": "webhook",
      "group": "slack",
      "label": "Workflow webhook",
      "detail": "trigger URL (secret)",
      "role": "data"
     },
     {
      "id": "exec-channel",
      "group": "slack",
      "label": "Executive channel",
      "detail": "or a DM",
      "role": "output"
     }
    ],
    "edges": [
     {
      "from": "transcript",
      "to": "gemini",
      "label": "",
      "style": "solid"
     },
     {
      "from": "agenda",
      "to": "gemini",
      "label": "",
      "style": "solid"
     },
     {
      "from": "gemini",
      "to": "chief-of-staff",
      "label": "",
      "style": "solid"
     },
     {
      "from": "chief-of-staff",
      "to": "tasks-tracker",
      "label": "append rows",
      "style": "solid"
     },
     {
      "from": "tasks-tracker",
      "to": "calc-tab",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tasks-tracker",
      "to": "archive",
      "label": "",
      "style": "solid"
     },
     {
      "from": "calc-tab",
      "to": "dashboard",
      "label": "",
      "style": "solid"
     },
     {
      "from": "onedit",
      "to": "tasks-tracker",
      "label": "on every edit",
      "style": "dashed"
     },
     {
      "from": "recap-menu",
      "to": "dashboard",
      "label": "reads the tracker",
      "style": "dashed"
     },
     {
      "from": "send-recap",
      "to": "recap-menu",
      "label": "",
      "style": "solid"
     },
     {
      "from": "recap-menu",
      "to": "webhook",
      "label": "POST JSON",
      "style": "solid"
     },
     {
      "from": "webhook",
      "to": "exec-channel",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "human",
      "label": "Human"
     },
     {
      "role": "ai",
      "label": "AI"
     },
     {
      "role": "code",
      "label": "Code"
     },
     {
      "role": "data",
      "label": "Service / data store"
     },
     {
      "role": "check",
      "label": "Checkpoint / safeguard"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini in Sheets · formulas · Apps Script (onEdit, UrlFetchApp) · Slack Workflow Builder",
    "role": "neutral"
   }
  ],
  "notes": "Schema extensions: groups[].parent (GOOGLE SHEET and APPS SCRIPT boxes sit inside the dashed GOOGLE WORKSPACE frame; SLACK is a separate dashed frame to its right), nodes[].shape ('store' for the cylinders), nodes[].badge (CHECKPOINT 1 / CHECKPOINT 2 tags). Group grid: workspace-level nodes fill col 1-2 (inputs and Gemini, then Chief of staff below), sheet over script in col 3, 'Click 'Send recap'' at col 4 row 2 inside the workspace frame, Slack col 5. Titles bolded over two lines ('Chief of staff' / 'approves the preview', 'Click' / ''Send recap'') are joined into one label. 'reads the tracker' is drawn from Recap menu up to the Dashboard box. The footer line is in the SVG/PNG only, not the drawio. Public version (external.txt p.39) has the same wording."
 },
 "P-05_before_after": {
  "id": "P-05_before_after",
  "project": "P-05",
  "level": "simple",
  "type": "before-after",
  "title": "P-05 · Before / after: from 6 scattered places to one tracker (4 views, an archive and a Slack recap)",
  "subtitle": "What 7 executive interviews revealed (July), and what replaced it.",
  "sourceImage": "d-05_P-05_before_after.png",
  "blocks": [
   {
    "kind": "graph",
    "groups": [
     {
      "id": "before",
      "label": "BEFORE",
      "note": "7 executive interviews, July",
      "role": "fail",
      "col": 1,
      "row": 1
     },
     {
      "id": "after",
      "label": "AFTER",
      "note": "inside the company workspace",
      "role": "check",
      "col": 2,
      "row": 1
     }
    ],
    "nodes": [
     {
      "id": "agenda",
      "group": "before",
      "label": "Meeting agenda docs",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "scorecard",
      "group": "before",
      "label": "Corporate goals scorecard",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "goaldocs",
      "group": "before",
      "label": "Long goal-tracking docs",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "freetool",
      "group": "before",
      "label": "Free project tool (low adoption)",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "slack",
      "group": "before",
      "label": "Slack threads",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "trackers",
      "group": "before",
      "label": "Per-project trackers",
      "detail": "",
      "role": "fail"
     },
     {
      "id": "pain",
      "group": "before",
      "label": "Pain points",
      "detail": "• the same update typed 2-3 times in different tools\n• no single view of who owes what, by when\n• manual chasing before every meeting\n• data the company AI could not read",
      "role": "data"
     },
     {
      "id": "tracker",
      "group": "after",
      "label": "One tracker",
      "detail": "9 columns · dropdowns\nappend-only\n58 items so far",
      "role": "output",
      "shape": "store"
     },
     {
      "id": "kanban",
      "group": "after",
      "label": "Kanban board",
      "detail": "",
      "role": "code"
     },
     {
      "id": "grid",
      "group": "after",
      "label": "Data grid",
      "detail": "",
      "role": "code"
     },
     {
      "id": "roadmap",
      "group": "after",
      "label": "Execution roadmap",
      "detail": "",
      "role": "code"
     },
     {
      "id": "workload",
      "group": "after",
      "label": "Workload per executive",
      "detail": "",
      "role": "code"
     },
     {
      "id": "archive",
      "group": "after",
      "label": "Completed / dropped archive",
      "detail": "",
      "role": "code"
     },
     {
      "id": "recap",
      "group": "after",
      "label": "Slack recap: new + overdue",
      "detail": "",
      "role": "code"
     }
    ],
    "edges": [
     {
      "from": "before",
      "to": "after",
      "label": "replace",
      "style": "solid"
     },
     {
      "from": "tracker",
      "to": "kanban",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tracker",
      "to": "grid",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tracker",
      "to": "roadmap",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tracker",
      "to": "workload",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tracker",
      "to": "archive",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tracker",
      "to": "recap",
      "label": "",
      "style": "solid"
     }
    ]
   }
  ],
  "notes": "A compare block cannot hold the tracker fanning out to six outputs, so this is a graph with BEFORE and AFTER as groups. BEFORE: the six red boxes are a 2x3 grid read row by row, with the grey 'Pain points' panel below them. AFTER: the tracker (cylinder, shape 'store') on the left, the six blue outputs stacked on the right. Multi-line details keep the drawing's line breaks as \\n; the bullets are the drawing's own."
 },
 "P-05_process": {
  "id": "P-05_process",
  "project": "P-05",
  "level": "detail",
  "type": "swimlane",
  "title": "P-05 · Executive action tracker: AI extracts, a human approves twice, code does the rest",
  "subtitle": "Built after interviewing 7 executives: actions were scattered across 6 places and typed 2-3 times. Now one append-only tracker feeds 4 views and a Slack recap.",
  "sourceImage": "d-15_P-05_process.png",
  "blocks": [
   {
    "kind": "lanes",
    "lanes": [
     {
      "id": "cos",
      "label": "CHIEF OF STAFF",
      "role": "human"
     },
     {
      "id": "ai",
      "label": "AI",
      "note": "Gemini in Sheets",
      "role": "ai"
     },
     {
      "id": "code",
      "label": "CODE + SHEET",
      "note": "formulas · Apps Script",
      "role": "code"
     }
    ],
    "nodes": [
     {
      "id": "meeting-ends",
      "lane": "cos",
      "col": 1,
      "label": "Meeting ends",
      "detail": "transcript emailed",
      "role": "neutral",
      "shape": "start"
     },
     {
      "id": "run-prompt",
      "lane": "cos",
      "col": 2,
      "n": "1",
      "label": "Run the prompt",
      "detail": "agenda + transcript",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "cross-check",
      "lane": "ai",
      "col": 3,
      "n": "2",
      "label": "Cross-check",
      "detail": "transcript vs agenda\nfix names, speakers",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "owner-unclear",
      "lane": "ai",
      "col": 4,
      "label": "Owner unclear?",
      "detail": "",
      "role": "ai",
      "shape": "decision"
     },
     {
      "id": "answer",
      "lane": "cos",
      "col": 4,
      "label": "Answer the",
      "detail": "AI's question",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "decision-action",
      "lane": "ai",
      "col": 5,
      "n": "3",
      "label": "Decision or Action?",
      "detail": "1 row per commitment\n9 exact columns",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "approve",
      "lane": "cos",
      "col": 6,
      "n": "4",
      "badge": "CHECKPOINT",
      "label": "Approve the preview table",
      "detail": "",
      "role": "check",
      "shape": "box"
     },
     {
      "id": "append",
      "lane": "code",
      "col": 7,
      "n": "5",
      "label": "Append rows only",
      "detail": "dates normalized\nFR / US formats",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "live-tracker",
      "lane": "code",
      "col": 8,
      "n": "6",
      "label": "Live tracker",
      "detail": "4 views\n58 items so far",
      "role": "output",
      "shape": "box"
     },
     {
      "id": "send-recap",
      "lane": "cos",
      "col": 9,
      "n": "7",
      "badge": "CHECKPOINT",
      "label": "Click 'Send recap'",
      "detail": "",
      "role": "check",
      "shape": "box"
     },
     {
      "id": "build-recap",
      "lane": "code",
      "col": 10,
      "n": "8",
      "label": "Build recap",
      "detail": "new + overdue by owner",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "slack-recap",
      "lane": "code",
      "col": 11,
      "n": "9",
      "label": "Slack recap",
      "detail": "executive channel",
      "role": "output",
      "shape": "end"
     }
    ],
    "edges": [
     {
      "from": "meeting-ends",
      "to": "run-prompt",
      "label": "",
      "style": "solid"
     },
     {
      "from": "run-prompt",
      "to": "cross-check",
      "label": "",
      "style": "solid"
     },
     {
      "from": "cross-check",
      "to": "owner-unclear",
      "label": "",
      "style": "solid"
     },
     {
      "from": "owner-unclear",
      "to": "answer",
      "label": "yes",
      "style": "solid"
     },
     {
      "from": "owner-unclear",
      "to": "decision-action",
      "label": "no",
      "style": "solid"
     },
     {
      "from": "answer",
      "to": "decision-action",
      "label": "",
      "style": "solid"
     },
     {
      "from": "decision-action",
      "to": "approve",
      "label": "",
      "style": "solid"
     },
     {
      "from": "approve",
      "to": "append",
      "label": "",
      "style": "solid"
     },
     {
      "from": "append",
      "to": "live-tracker",
      "label": "",
      "style": "solid"
     },
     {
      "from": "live-tracker",
      "to": "send-recap",
      "label": "any time",
      "style": "dashed"
     },
     {
      "from": "send-recap",
      "to": "build-recap",
      "label": "",
      "style": "solid"
     },
     {
      "from": "build-recap",
      "to": "slack-recap",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "human",
      "label": "Human step"
     },
     {
      "role": "ai",
      "label": "AI step"
     },
     {
      "role": "code",
      "label": "Code step"
     },
     {
      "role": "check",
      "label": "Checkpoint"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini in Sheets · Google Sheets formulas · Apps Script · Slack Workflow Builder",
    "role": "neutral"
   }
  ],
  "notes": "Schema extensions: lanes[].note (lane sub-label), nodes[].n (numbered circles 1-9), nodes[].badge (CHECKPOINT tags on steps 4 and 7). 'Meeting ends' is a solid dark-navy box (a trigger, not in the legend), so role neutral + shape start. 'Answer the' / 'AI's question' is kept as label/detail because the drawing bolds only the first half; titles bolded over two lines ('Owner' / 'unclear?', 'Approve the' / 'preview table', 'Click' / ''Send recap'') are joined into one label. The footer line is in the SVG/PNG only, not the drawio. Public version (external.txt p.38) has the same wording, including '58 items so far'."
 },
 "P-06_architecture": {
  "id": "P-06_architecture",
  "project": "P-06",
  "level": "detail",
  "type": "architecture",
  "title": "P-06 · Architecture: visit prep agent + slide generator",
  "subtitle": "Two systems that cannot call each other (no paid AI API), joined by a JSON hand-off the rep reviews. The script sends only paper IDs outside the workspace.",
  "sourceImage": "d-18_P-06_architecture.png",
  "notes": "Extensions beyond the schema, all ignorable: group 'parent' nests the agent, doc and drive groups inside GOOGLE WORKSPACE; group 'style':'dashed' marks dashed frames; node 'col'/'row' give each box's place on a coarse grid of the whole drawing (separate from the group grid); node 'shape':'store' marks the two cylinders; node 'tag' is the small label pinned on the box (REP ONLY, CHECKPOINT); edge 'both':true means arrowheads at both ends. GOOGLE WORKSPACE frame is grey dashed: role 'data'.",
  "blocks": [
   {
    "kind": "graph",
    "groups": [
     {
      "id": "workspace",
      "label": "GOOGLE WORKSPACE (company domain)",
      "note": "no patient data · the AI only fills approved fields",
      "role": "data",
      "col": 1,
      "row": 1,
      "style": "dashed"
     },
     {
      "id": "agent",
      "parent": "workspace",
      "label": "GEMINI ENTERPRISE AGENT",
      "note": "",
      "role": "ai",
      "col": 1,
      "row": 1
     },
     {
      "id": "doc",
      "parent": "workspace",
      "label": "GOOGLE DOC + BOUND APPS SCRIPT",
      "note": "menu: 1. Import · 2. Generate",
      "role": "code",
      "col": 2,
      "row": 1
     },
     {
      "id": "drive",
      "parent": "workspace",
      "label": "GOOGLE DRIVE",
      "note": "",
      "role": "data",
      "col": 3,
      "row": 1
     },
     {
      "id": "public",
      "label": "PUBLIC API",
      "note": "outside the workspace",
      "role": "data",
      "col": 4,
      "row": 1,
      "style": "dashed"
     }
    ],
    "nodes": [
     {
      "id": "rep",
      "group": "workspace",
      "col": 1,
      "row": 1,
      "label": "Sales rep",
      "detail": "doctor · hospital · date",
      "role": "human"
     },
     {
      "id": "prompt",
      "group": "agent",
      "col": 1,
      "row": 2,
      "label": "Agent prompt",
      "detail": "connectors: CRM · Calendar · web / PubMed same-name check: the rep picks the right doctor writes ONLY the 23 approved fields no patient data, no product claims",
      "role": "ai"
     },
     {
      "id": "brief",
      "group": "agent",
      "col": 1,
      "row": 4,
      "label": "Prep brief",
      "detail": "profile · history strategy",
      "role": "ai",
      "tag": "REP ONLY"
     },
     {
      "id": "json",
      "group": "agent",
      "col": 2,
      "row": 4,
      "label": "JSON block",
      "detail": "23 fields + 3 publication IDs",
      "role": "ai"
     },
     {
      "id": "import",
      "group": "doc",
      "col": 3,
      "row": 2,
      "label": "1 · Import",
      "detail": "HTML modal; strips code fences and 'const DATA ='; JSON.parse",
      "role": "code"
     },
     {
      "id": "review",
      "group": "doc",
      "col": 4,
      "row": 2,
      "label": "Review table",
      "detail": "26 rows, 2 columns the rep edits any value",
      "role": "check",
      "tag": "CHECKPOINT"
     },
     {
      "id": "validate",
      "group": "doc",
      "col": 3,
      "row": 3,
      "label": "2 · Generate → validation",
      "detail": "23 keys · length caps · no braces · no digits except years 23 restricted terms (accent-insensitive) · publication triplets",
      "role": "check"
     },
     {
      "id": "pubmed",
      "group": "doc",
      "col": 3,
      "row": 4,
      "label": "PubMed check",
      "detail": "UrlFetchApp → NCBI author · ≤ 5 years · title 400 ms between calls",
      "role": "code"
     },
     {
      "id": "build",
      "group": "doc",
      "col": 4,
      "row": 4,
      "label": "Build deck (SlidesApp)",
      "detail": "makeCopy(master) replaceAllText · clear notes export .pptx (OAuth token)",
      "role": "code"
     },
     {
      "id": "master",
      "group": "drive",
      "col": 5,
      "row": 2,
      "label": "Master slide deck",
      "detail": "clinical + pricing slides fixed only {{placeholders}} change",
      "role": "data",
      "shape": "store"
     },
     {
      "id": "output",
      "group": "drive",
      "col": 5,
      "row": 4,
      "label": "Output folder",
      "detail": "Google Slides + .pptx",
      "role": "output",
      "shape": "store"
     },
     {
      "id": "ncbi",
      "group": "public",
      "col": 6,
      "row": 4,
      "label": "NCBI PubMed E-utilities",
      "detail": "paper lookup: DOI → PubMed ID then authors · year · title only paper IDs are sent",
      "role": "data"
     }
    ],
    "edges": [
     {
      "from": "rep",
      "to": "prompt",
      "label": "",
      "style": "solid"
     },
     {
      "from": "prompt",
      "to": "brief",
      "label": "",
      "style": "solid"
     },
     {
      "from": "prompt",
      "to": "json",
      "label": "",
      "style": "solid"
     },
     {
      "from": "json",
      "to": "import",
      "label": "rep pastes",
      "style": "solid"
     },
     {
      "from": "import",
      "to": "review",
      "label": "",
      "style": "solid"
     },
     {
      "from": "review",
      "to": "validate",
      "label": "",
      "style": "solid"
     },
     {
      "from": "validate",
      "to": "review",
      "label": "blocked",
      "style": "fail"
     },
     {
      "from": "validate",
      "to": "pubmed",
      "label": "",
      "style": "solid"
     },
     {
      "from": "validate",
      "to": "build",
      "label": "all pass",
      "style": "solid"
     },
     {
      "from": "pubmed",
      "to": "ncbi",
      "label": "HTTPS GET · UrlFetchApp",
      "style": "solid",
      "both": true
     },
     {
      "from": "master",
      "to": "build",
      "label": "makeCopy",
      "style": "solid"
     },
     {
      "from": "build",
      "to": "output",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "human",
      "label": "Human"
     },
     {
      "role": "ai",
      "label": "AI"
     },
     {
      "role": "code",
      "label": "Code"
     },
     {
      "role": "data",
      "label": "Service / data store"
     },
     {
      "role": "check",
      "label": "Checkpoint / safeguard"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise · Apps Script (V8) · SlidesApp · NCBI E-utilities",
    "role": "neutral"
   }
  ]
 },
 "P-06_simple": {
  "id": "P-06_simple",
  "project": "P-06",
  "level": "simple",
  "type": "before-after",
  "title": "P-06 · Sales visit prep: what changed",
  "subtitle": "An AI agent drafts, the rep reviews, and code checks the compliance rules before any slide exists.",
  "sourceImage": "d-06_P-06_simple.png",
  "blocks": [
   {
    "kind": "compare",
    "paired": true,
    "before": {
     "title": "BEFORE",
     "items": [
      {
       "text": "1 to 2 hours of prep per visit",
       "role": "fail"
      },
      {
       "text": "Searching the CRM, calendar and PubMed by hand",
       "role": "fail"
      },
      {
       "text": "Slides edited by hand",
       "role": "fail"
      },
      {
       "text": "Claims and citations checked by eye",
       "role": "fail"
      },
      {
       "text": "Formatting errors on custom slides",
       "role": "fail"
      }
     ]
    },
    "after": {
     "title": "AFTER",
     "items": [
      {
       "text": "About 15 minutes (sales lead)",
       "role": "check"
      },
      {
       "text": "The AI agent gathers it into one brief",
       "role": "check"
      },
      {
       "text": "The deck is built from an approved master",
       "role": "check"
      },
      {
       "text": "Code blocks the deck if a rule is broken",
       "role": "check"
      },
      {
       "text": "Only approved fields change; layout is locked",
       "role": "check"
      }
     ]
    }
   },
   {
    "kind": "steps",
    "title": "HOW: 4 steps, a person in the middle",
    "steps": [
     {
      "n": "1",
      "label": "Rep enters the doctor",
      "role": "human"
     },
     {
      "n": "2",
      "label": "AI drafts the content",
      "role": "ai"
     },
     {
      "n": "3",
      "label": "Rep reviews every field",
      "role": "human"
     },
     {
      "n": "4",
      "label": "Code checks, builds deck",
      "role": "code"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise · Google Apps Script · PubMed check · no patient data",
    "role": "neutral"
   }
  ],
  "notes": "Footer line is in the SVG and PNG but not in the .drawio; taken from the SVG."
 },
 "P-06_swimlane": {
  "id": "P-06_swimlane",
  "project": "P-06",
  "level": "detail",
  "type": "swimlane",
  "title": "P-06 · Sales visit prep: AI researches, a human reviews, code checks the rules and builds the deck",
  "subtitle": "Constraint: the AI agent can read company data but can't build good slides; the script builds slides but can't call the AI (no paid API). So the AI fills a structured hand-off, a human reviews it, and code checks the compliance rules before any slide is built.",
  "sourceImage": "d-17_P-06_swimlane.png",
  "notes": "Extensions beyond the schema, all ignorable: lane 'detail' holds the lane's second line; node 'n' is the numbered badge; node 'tag' is the small label pinned on the box (REP ONLY, HUMAN CHECKPOINT, COMPLIANCE GATE); node 'style':'dashed' marks the dashed (optional) box; edge 'both':true means arrowheads at both ends. 'Rep enters' is a dark filled box with no legend entry: shown as shape 'start', role 'neutral', in the sales rep lane. Detail lines of 'Blocks the deck if:' are bullets in the drawing, joined with spaces here.",
  "blocks": [
   {
    "kind": "lanes",
    "lanes": [
     {
      "id": "rep",
      "label": "SALES REP",
      "role": "human"
     },
     {
      "id": "ai",
      "label": "AI AGENT",
      "detail": "Gemini Enterprise",
      "role": "ai"
     },
     {
      "id": "code",
      "label": "CODE",
      "detail": "Google Apps Script",
      "role": "code"
     }
    ],
    "nodes": [
     {
      "id": "enter",
      "lane": "rep",
      "col": 1,
      "n": "1",
      "label": "Rep enters",
      "detail": "doctor, hospital, meeting date",
      "role": "neutral",
      "shape": "start"
     },
     {
      "id": "pick",
      "lane": "rep",
      "col": 2,
      "label": "Pick the right doctor",
      "detail": "only if several share a name",
      "role": "human",
      "shape": "box",
      "style": "dashed"
     },
     {
      "id": "search",
      "lane": "ai",
      "col": 2,
      "n": "2",
      "label": "Search CRM, calendar, PubMed",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "brief",
      "lane": "ai",
      "col": 3,
      "label": "Internal prep brief",
      "detail": "profile · history · strategy",
      "role": "ai",
      "shape": "box",
      "tag": "REP ONLY"
     },
     {
      "id": "fill",
      "lane": "ai",
      "col": 3,
      "n": "3",
      "label": "Fill ONLY the 23 approved fields",
      "detail": "structured JSON",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "paste",
      "lane": "rep",
      "col": 4,
      "n": "4",
      "label": "Paste into a Doc",
      "detail": "menu › 1. Import",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "table",
      "lane": "code",
      "col": 5,
      "n": "5",
      "label": "Build editable review table",
      "detail": "26 rows",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "review",
      "lane": "rep",
      "col": 6,
      "n": "6",
      "label": "Review & edit every field",
      "detail": "then menu › 2. Generate",
      "role": "check",
      "shape": "box",
      "tag": "HUMAN CHECKPOINT"
     },
     {
      "id": "gate",
      "lane": "code",
      "col": 7,
      "n": "7",
      "label": "Blocks the deck if:",
      "detail": "• field missing or too long • a number in free text • 1 of 23 restricted terms • paper not on PubMed, doctor not an author, or older than 5 years",
      "role": "check",
      "shape": "box",
      "tag": "COMPLIANCE GATE"
     },
     {
      "id": "copy",
      "lane": "code",
      "col": 8,
      "n": "8",
      "label": "Copy locked master",
      "detail": "fill placeholders wipe speaker notes",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "deck",
      "lane": "code",
      "col": 9,
      "n": "9",
      "label": "Client-ready deck",
      "detail": "Slides + PowerPoint",
      "role": "output",
      "shape": "end"
     }
    ],
    "edges": [
     {
      "from": "enter",
      "to": "search",
      "label": "",
      "style": "solid"
     },
     {
      "from": "search",
      "to": "pick",
      "label": "",
      "style": "dashed",
      "both": true
     },
     {
      "from": "search",
      "to": "brief",
      "label": "",
      "style": "solid"
     },
     {
      "from": "search",
      "to": "fill",
      "label": "",
      "style": "solid"
     },
     {
      "from": "fill",
      "to": "paste",
      "label": "",
      "style": "solid"
     },
     {
      "from": "paste",
      "to": "table",
      "label": "",
      "style": "solid"
     },
     {
      "from": "table",
      "to": "review",
      "label": "",
      "style": "solid"
     },
     {
      "from": "review",
      "to": "gate",
      "label": "",
      "style": "solid"
     },
     {
      "from": "gate",
      "to": "review",
      "label": "Blocked: every error listed",
      "style": "fail"
     },
     {
      "from": "gate",
      "to": "copy",
      "label": "",
      "style": "solid"
     },
     {
      "from": "copy",
      "to": "deck",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "human",
      "label": "Human step"
     },
     {
      "role": "ai",
      "label": "AI step"
     },
     {
      "role": "code",
      "label": "Code step"
     },
     {
      "role": "check",
      "label": "Human checkpoint / safeguard"
     },
     {
      "role": "output",
      "label": "Final output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise · Google Apps Script · PubMed API · no patient data",
    "role": "neutral"
   }
  ]
 },
 "P-06_validation_gate": {
  "id": "P-06_validation_gate",
  "project": "P-06",
  "level": "detail",
  "type": "gate",
  "title": "P-06 · Compliance gate: what the code checks before a doctor-facing slide exists",
  "subtitle": "Runs on 'Generate slides'. Rules live in config constants (fields, length caps, restricted terms), so approved limits change without touching the logic.",
  "sourceImage": "d-19_P-06_validation_gate.png",
  "blocks": [
   {
    "kind": "lanes",
    "lanes": [
     {
      "id": "checks",
      "label": "",
      "role": "neutral"
     },
     {
      "id": "errors",
      "label": "",
      "role": "fail"
     }
    ],
    "nodes": [
     {
      "id": "table",
      "lane": "checks",
      "col": 1,
      "label": "Reviewed table",
      "detail": "23 fields + 3 hidden\npublication IDs",
      "role": "data",
      "shape": "start"
     },
     {
      "id": "structure",
      "lane": "checks",
      "col": 2,
      "n": "1",
      "label": "Structure",
      "detail": "table exists\n23 keys, all strings\nno unknown key",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "content",
      "lane": "checks",
      "col": 3,
      "n": "2",
      "label": "Content rules",
      "detail": "required fields filled\nlength caps per field\nno {{ }} template braces",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "wording",
      "lane": "checks",
      "col": 4,
      "n": "3",
      "label": "Wording rules",
      "detail": "8 free-text fields:\nno digit except years\n23 restricted terms\naccent / case-insensitive",
      "role": "check",
      "shape": "box"
     },
     {
      "id": "publications",
      "lane": "checks",
      "col": 5,
      "n": "4",
      "label": "Publications",
      "detail": "title + source + PubMed ID:\nall three or none\nfilled in order",
      "role": "code",
      "shape": "box"
     },
     {
      "id": "pubmed",
      "lane": "checks",
      "col": 6,
      "n": "5",
      "badge": "IF 1-4 CLEAN",
      "label": "Live PubMed check",
      "detail": "DOI → PubMed ID\nexists · doctor is author\n≤ 5 years · title match",
      "role": "check",
      "shape": "box"
     },
     {
      "id": "anyerror",
      "lane": "checks",
      "col": 7,
      "label": "Any error?",
      "role": "data",
      "shape": "decision"
     },
     {
      "id": "generate",
      "lane": "checks",
      "col": 8,
      "label": "Generate deck",
      "detail": "warns if a\nplaceholder is left",
      "role": "output",
      "shape": "end"
     },
     {
      "id": "accumulate",
      "lane": "errors",
      "col": 3,
      "label": "Errors are accumulated, not first-fail: the rep sees every problem at once",
      "role": "fail",
      "shape": "box"
     },
     {
      "id": "blocked",
      "lane": "errors",
      "col": 7,
      "label": "Generation blocked",
      "detail": "all errors listed",
      "role": "fail",
      "shape": "end"
     }
    ],
    "edges": [
     {
      "from": "table",
      "to": "structure",
      "label": "",
      "style": "solid"
     },
     {
      "from": "structure",
      "to": "content",
      "label": "",
      "style": "solid"
     },
     {
      "from": "content",
      "to": "wording",
      "label": "",
      "style": "solid"
     },
     {
      "from": "wording",
      "to": "publications",
      "label": "",
      "style": "solid"
     },
     {
      "from": "publications",
      "to": "pubmed",
      "label": "",
      "style": "solid"
     },
     {
      "from": "pubmed",
      "to": "anyerror",
      "label": "",
      "style": "solid"
     },
     {
      "from": "anyerror",
      "to": "generate",
      "label": "no",
      "style": "solid"
     },
     {
      "from": "anyerror",
      "to": "blocked",
      "label": "yes",
      "style": "solid"
     },
     {
      "from": "content",
      "to": "accumulate",
      "label": "",
      "style": "fail"
     },
     {
      "from": "wording",
      "to": "accumulate",
      "label": "",
      "style": "fail"
     },
     {
      "from": "publications",
      "to": "accumulate",
      "label": "",
      "style": "fail"
     },
     {
      "from": "pubmed",
      "to": "accumulate",
      "label": "",
      "style": "fail"
     },
     {
      "from": "accumulate",
      "to": "blocked",
      "label": "",
      "style": "fail"
     },
     {
      "from": "structure",
      "to": "blocked",
      "label": "missing or unknown key: stop at once",
      "style": "fail"
     }
    ]
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "code",
      "label": "Structural check"
     },
     {
      "role": "check",
      "label": "Compliance safeguard"
     },
     {
      "role": "fail",
      "label": "Failure path"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · NCBI E-utilities",
    "role": "neutral"
   }
  ],
  "notes": "Fields added beyond the schema on lanes nodes: 'n' (the numbered badges 1 to 5 drawn on the check boxes) and 'badge' (the green 'IF 1-4 CLEAN' tag on check 5). Multi-line small text is kept with '\\n' at Emma's line breaks. The two lanes are the drawing's two rows (checks, error path), unlabelled in the drawing. 'Errors are accumulated…' is one wide box spanning cols 3 to 6 (under checks 2 to 5); col 3 is its left edge. 'Reviewed table' is a dark navy filled input box not in the legend; mapped to 'data' with shape 'start'. 'Any error?' is a grey diamond, mapped to 'data' by the colour rule. Footer line is in the SVG and PNG but not in the .drawio; taken from the SVG."
 },
 "P-07_detail": {
  "id": "P-07_detail",
  "project": "P-07",
  "level": "detail",
  "type": "before-after",
  "title": "P-07 · Employee onboarding: from a manual checklist to a redesigned process, four buttons and a Monday digest",
  "subtitle": "Process redesigned first with HR, the COO and Quality; then automated inside Google Workspace. Nothing reaches a manager, trainer or new hire without HR's review.",
  "sourceImage": "d-20_P-07_detail.png",
  "notes": "Drawn as two framed panels: BEFORE (red frame, 6 numbered amber steps joined by arrows) as a steps block whose 'note' holds the panel's second line, and AFTER (green frame) as a graph. Extensions beyond the schema, all ignorable: steps block 'role':'fail' is the BEFORE frame colour; group 'parent' nests the button group inside AFTER; node 'col'/'row' give each box's place on a coarse grid of the AFTER panel. The green line of text at the bottom of the AFTER panel is the note block after the graph.",
  "blocks": [
   {
    "kind": "steps",
    "title": "BEFORE",
    "role": "fail",
    "steps": [
     {
      "n": "1",
      "label": "Track in a spreadsheet",
      "detail": "not linked to any calendar",
      "role": "human"
     },
     {
      "n": "2",
      "label": "Email manager + trainers",
      "detail": "all 19 trainers, same email, \"within 2 months\"",
      "role": "human"
     },
     {
      "n": "3",
      "label": "Trainers book blind",
      "detail": "no view of the new hire's week · first days overloaded",
      "role": "human"
     },
     {
      "n": "4",
      "label": "Chase one by one",
      "detail": "to find out which sessions took place",
      "role": "human"
     },
     {
      "n": "5",
      "label": "Paper / PDF forms",
      "detail": "attendance for mandatory trainings, for Quality",
      "role": "human"
     },
     {
      "n": "6",
      "label": "Deadlines by hand",
      "detail": "probation dates and late steps",
      "role": "human"
     }
    ],
    "note": "HR manager, by hand, for every new hire (6 steps)"
   },
   {
    "kind": "graph",
    "groups": [
     {
      "id": "after",
      "label": "AFTER",
      "note": "Apps Script, no AI when it runs · test mode on by default · warns before redoing a step",
      "role": "check",
      "col": 1,
      "row": 1
     },
     {
      "id": "buttons",
      "parent": "after",
      "label": "HR CLICKS ONE BUTTON AT EACH MILESTONE",
      "note": "",
      "role": "code",
      "col": 2,
      "row": 1
     }
    ],
    "nodes": [
     {
      "id": "settings",
      "group": "after",
      "col": 1,
      "row": 1,
      "label": "Settings in the sheet",
      "detail": "81 steps · rules by contract public holidays trainer ↔ step links email templates",
      "role": "data"
     },
     {
      "id": "b1a",
      "group": "buttons",
      "col": 2,
      "row": 1,
      "label": "1A · Before arrival",
      "detail": "manager email · lunch + probation alert in calendar",
      "role": "code"
     },
     {
      "id": "b1b",
      "group": "buttons",
      "col": 3,
      "row": 1,
      "label": "1B · After manager meeting",
      "detail": "one email to the trainers concerned, dated deadlines",
      "role": "code"
     },
     {
      "id": "b1c",
      "group": "buttons",
      "col": 4,
      "row": 1,
      "label": "1C · If needed",
      "detail": "reminder listing only sessions still to do",
      "role": "code"
     },
     {
      "id": "b1d",
      "group": "buttons",
      "col": 5,
      "row": 1,
      "label": "1D · Day one",
      "detail": "roadmap the new hire owns · month 1/2/3 check-ins",
      "role": "code"
     },
     {
      "id": "notrainer",
      "group": "after",
      "col": 2,
      "row": 3,
      "label": "No trainer linked to a chosen step?",
      "detail": "full trainer list + the missing step is named",
      "role": "fail"
     },
     {
      "id": "monday",
      "group": "after",
      "col": 4,
      "row": 3,
      "label": "Every Monday, 8:30 (automatic)",
      "detail": "arrivals, probation alerts, late or pending steps",
      "role": "code"
     },
     {
      "id": "drafts",
      "group": "after",
      "col": 6,
      "row": 1,
      "label": "Gmail drafts",
      "detail": "HR reviews each one, then sends",
      "role": "human"
     },
     {
      "id": "invites",
      "group": "after",
      "col": 6,
      "row": 2,
      "label": "Calendar invitations",
      "detail": "moved off weekends and holidays",
      "role": "output"
     },
     {
      "id": "digest",
      "group": "after",
      "col": 6,
      "row": 3,
      "label": "Monday digest to HR",
      "detail": "the only email sent automatically",
      "role": "output"
     }
    ],
    "edges": [
     {
      "from": "settings",
      "to": "buttons",
      "label": "",
      "style": "solid"
     },
     {
      "from": "b1a",
      "to": "b1b",
      "label": "",
      "style": "solid"
     },
     {
      "from": "b1b",
      "to": "b1c",
      "label": "",
      "style": "solid"
     },
     {
      "from": "b1c",
      "to": "b1d",
      "label": "",
      "style": "solid"
     },
     {
      "from": "b1b",
      "to": "notrainer",
      "label": "",
      "style": "fail"
     },
     {
      "from": "buttons",
      "to": "drafts",
      "label": "",
      "style": "solid"
     },
     {
      "from": "buttons",
      "to": "invites",
      "label": "",
      "style": "solid"
     },
     {
      "from": "monday",
      "to": "digest",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Redesign agreed first: shared Onboarding calendar where trainers book · new hire owns their schedule · e-signature for mandatory trainings, approved by Quality.",
    "role": "check"
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Google Sheets · Gmail drafts · Google Calendar · weekly trigger",
    "role": "neutral"
   }
  ]
 },
 "P-07_flow": {
  "id": "P-07_flow",
  "project": "P-07",
  "level": "simple",
  "type": "before-after",
  "title": "P-07 · Employee onboarding: what changed",
  "subtitle": "Process redesigned with HR, the COO and Quality, then automated in Google Sheets.",
  "sourceImage": "d-07_P-07_flow.png",
  "blocks": [
   {
    "kind": "compare",
    "paired": true,
    "before": {
     "title": "BEFORE",
     "items": [
      {
       "text": "Same email to all 19 trainers",
       "role": "fail"
      },
      {
       "text": "\"Train them within 2 months\"",
       "role": "fail"
      },
      {
       "text": "HR chases each trainer",
       "role": "fail"
      },
      {
       "text": "Paper attendance sheets",
       "role": "fail"
      },
      {
       "text": "No plan for the new hire",
       "role": "fail"
      }
     ]
    },
    "after": {
     "title": "AFTER",
     "items": [
      {
       "text": "Email only to the 8 to 9 trainers concerned",
       "role": "check"
      },
      {
       "text": "An exact date for each session",
       "role": "check"
      },
      {
       "text": "Every Monday, HR gets the list of what is late",
       "role": "check"
      },
      {
       "text": "Electronic signature, approved by Quality",
       "role": "check"
      },
      {
       "text": "A personal roadmap + monthly check-ins",
       "role": "check"
      }
     ]
    }
   },
   {
    "kind": "steps",
    "title": "HOW: HR clicks one button at 4 moments. Every email is a draft that HR checks before sending.",
    "steps": [
     {
      "n": "1",
      "label": "Before arrival",
      "role": "human"
     },
     {
      "n": "2",
      "label": "After the manager meeting",
      "role": "human"
     },
     {
      "n": "3",
      "label": "Reminder, if needed",
      "role": "human"
     },
     {
      "n": "4",
      "label": "Day one",
      "role": "human"
     },
     {
      "label": "Every Monday",
      "detail": "automatic summary to HR",
      "role": "code"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Google Sheets · Gmail · Google Calendar · no AI when it runs",
    "role": "neutral"
   }
  ],
  "notes": "Arrows join steps 1 to 4 only; the fifth box 'Every Monday' is unnumbered and stands apart with no arrow into it (a recurring automatic job, not a fifth moment). Footer line is in the SVG and PNG but not in the .drawio; taken from the SVG."
 },
 "P-08_flow": {
  "id": "P-08_flow",
  "project": "P-08",
  "level": "detail",
  "type": "before-after",
  "title": "P-08 · Sick-pay allowance tracker: from monthly payroll exports to one yearly table",
  "subtitle": "IJSS = daily sick-pay allowances paid by French social security; they appear as lines in each monthly payroll export.",
  "sourceImage": "d-21_P-08_flow.png",
  "notes": "Drawn as two framed panels: BEFORE (red frame, 4 numbered amber steps joined by arrows) as a steps block whose 'note' holds the panel's second line, and AFTER (green frame) as a graph. Extensions beyond the schema, all ignorable: steps block 'role':'fail' is the BEFORE frame colour; group 'parent' nests the repeated loop inside AFTER; node 'col'/'row' give each box's place on a coarse grid of the AFTER panel. As drawn, only the error box has an arrow to the Log tab; the skipped box has none.",
  "blocks": [
   {
    "kind": "steps",
    "title": "BEFORE",
    "role": "fail",
    "steps": [
     {
      "n": "1",
      "label": "Open a monthly export",
      "detail": "one Excel file per month from the payroll software",
      "role": "human"
     },
     {
      "n": "2",
      "label": "Find the sick-pay lines",
      "detail": "net IJSS, employee side, for each employee",
      "role": "human"
     },
     {
      "n": "3",
      "label": "Copy into a new document",
      "detail": "by hand, month after month",
      "role": "human"
     },
     {
      "n": "4",
      "label": "Send it to Finance",
      "detail": "to a colleague in the Finance team",
      "role": "human"
     }
    ],
    "note": "Administrative and Financial Manager, by hand"
   },
   {
    "kind": "graph",
    "groups": [
     {
      "id": "after",
      "label": "AFTER",
      "note": "the script, no AI · the data stays in the company's Google Drive",
      "role": "check",
      "col": 1,
      "row": 1
     },
     {
      "id": "loop",
      "parent": "after",
      "label": "REPEATED FOR EACH MONTHLY EXPORT IN THE YEAR'S FOLDER",
      "note": "",
      "role": "code",
      "col": 2,
      "row": 1
     }
    ],
    "nodes": [
     {
      "id": "click",
      "group": "after",
      "col": 1,
      "row": 1,
      "label": "One click",
      "detail": "menu \"Update IJSS\", any time of the year",
      "role": "human"
     },
     {
      "id": "settings",
      "group": "after",
      "col": 1,
      "row": 2,
      "label": "Settings tab",
      "detail": "which years, and the Drive folder of exports for each",
      "role": "data"
     },
     {
      "id": "open",
      "group": "loop",
      "col": 2,
      "row": 1,
      "label": "1 · Open the export",
      "detail": "the Excel file is turned into a temporary Google Sheet",
      "role": "code"
     },
     {
      "id": "check",
      "group": "loop",
      "col": 3,
      "row": 1,
      "label": "2 · Check it covers one month",
      "detail": "the month is read from the file's title",
      "role": "code"
     },
     {
      "id": "add",
      "group": "loop",
      "col": 4,
      "row": 1,
      "label": "3 · Add up the sick-pay lines",
      "detail": "for each employee; columns are found by name, not position",
      "role": "code"
     },
     {
      "id": "skipped",
      "group": "loop",
      "col": 3,
      "row": 2,
      "label": "Skipped, noted in the log",
      "detail": "the file covers several months (it would be counted twice)",
      "role": "fail"
     },
     {
      "id": "error",
      "group": "loop",
      "col": 4,
      "row": 2,
      "label": "Error, noted in the log",
      "detail": "the layout is not recognised",
      "role": "fail"
     },
     {
      "id": "year",
      "group": "after",
      "col": 5,
      "row": 1,
      "label": "Year table, rebuilt",
      "detail": "one row per employee, one column per month, with totals",
      "role": "output"
     },
     {
      "id": "log",
      "group": "after",
      "col": 5,
      "row": 2,
      "label": "Log tab",
      "detail": "one line per file: imported, skipped or error",
      "role": "output"
     }
    ],
    "edges": [
     {
      "from": "settings",
      "to": "click",
      "label": "",
      "style": "solid"
     },
     {
      "from": "click",
      "to": "open",
      "label": "",
      "style": "solid"
     },
     {
      "from": "open",
      "to": "check",
      "label": "",
      "style": "solid"
     },
     {
      "from": "check",
      "to": "add",
      "label": "",
      "style": "solid"
     },
     {
      "from": "check",
      "to": "skipped",
      "label": "",
      "style": "fail"
     },
     {
      "from": "add",
      "to": "error",
      "label": "",
      "style": "fail"
     },
     {
      "from": "add",
      "to": "year",
      "label": "all files done",
      "style": "solid"
     },
     {
      "from": "error",
      "to": "log",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Drive API · Google Sheets · temporary copies deleted after each file",
    "role": "neutral"
   }
  ]
 },
 "P-08_simple": {
  "id": "P-08_simple",
  "project": "P-08",
  "level": "simple",
  "type": "before-after",
  "title": "P-08 · Sick-pay tracker: what changed",
  "subtitle": "For the Administrative and Financial Manager. A script, no AI: the data is personal and the totals must be exact.",
  "sourceImage": "d-08_P-08_simple.png",
  "blocks": [
   {
    "kind": "compare",
    "paired": true,
    "before": {
     "title": "BEFORE",
     "items": [
      {
       "text": "About 20 minutes of opening exports each time",
       "role": "fail"
      },
      {
       "text": "Find the sick-pay lines for each employee",
       "role": "fail"
      },
      {
       "text": "Copy them into a new document",
       "role": "fail"
      },
      {
       "text": "No record of what was copied",
       "role": "fail"
      }
     ]
    },
    "after": {
     "title": "AFTER",
     "items": [
      {
       "text": "One click, any time of the year",
       "role": "check"
      },
      {
       "text": "The script finds and adds them up",
       "role": "check"
      },
      {
       "text": "One yearly table, rebuilt each time",
       "role": "check"
      },
      {
       "text": "A log line for every file: read, skipped or error",
       "role": "check"
      }
     ]
    }
   },
   {
    "kind": "steps",
    "title": "HOW: one click, then for each monthly file",
    "steps": [
     {
      "n": "1",
      "label": "Open the export",
      "role": "code"
     },
     {
      "n": "2",
      "label": "Check it covers one month",
      "role": "code"
     },
     {
      "n": "3",
      "label": "Add up per employee",
      "role": "code"
     },
     {
      "label": "Yearly table",
      "role": "output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Google Apps Script · Google Drive · Google Sheets · data stays in the company's Drive",
    "role": "neutral"
   }
  ],
  "notes": "The last step 'Yearly table' is the unnumbered output box. Footer line is in the SVG and PNG but not in the .drawio; taken from the SVG."
 },
 "T-04_agent_flow": {
  "id": "T-04_agent_flow",
  "project": "T-04",
  "level": "detail",
  "type": "swimlane",
  "title": "T-04 · 30-mile drop-in agent: fast radar first, verified brief second",
  "subtitle": "Two turns, built for speed (designed to answer in under 15 s each): a light parallel search first, heavy look-ups only for the 1-3 targets the rep picks. Backups are fetched up front, so a target that fails the local check is swapped automatically. An optional third turn maps the doctor's peer network for a warm introduction.",
  "sourceImage": "d-22_T-04_agent_flow.png",
  "notes": "Extensions beyond the schema, all ignorable: lane 'detail' holds the lane's second line; 'phases' on the lanes block are the two headings above the lanes, split by a vertical dashed line between columns 4 and 5; node 'n' is the numbered badge; node 'tag' is the small label pinned on the box (REP DECIDES, VERBATIM ONLY); node 'style':'dashed' marks the dashed (optional) box; edge 'both':true means arrowheads at both ends (the grey dashed tool calls). 'Gives the visit' is a dark filled box with no legend entry: shown as shape 'start', role 'neutral', in the sales rep lane. The two note blocks after the lanes are the small captions printed just under the 'Really local and eligible?' diamond, explaining it.",
  "blocks": [
   {
    "kind": "lanes",
    "phases": [
     {
      "label": "TURN 1 · fast radar, light calls only",
      "fromCol": 1,
      "toCol": 4
     },
     {
      "label": "TURN 2 · verified brief for the picked targets",
      "fromCol": 5,
      "toCol": 10
     }
    ],
    "lanes": [
     {
      "id": "rep",
      "label": "SALES REP",
      "detail": "territory manager",
      "role": "human"
     },
     {
      "id": "ai",
      "label": "AI AGENT",
      "detail": "Gemini Enterprise",
      "role": "ai"
     },
     {
      "id": "tools",
      "label": "DATA TOOLS",
      "detail": "MCP · CRM · geocoding",
      "role": "data"
     }
    ],
    "nodes": [
     {
      "id": "visit",
      "lane": "rep",
      "col": 1,
      "label": "Gives the visit",
      "detail": "hospital, address or city",
      "role": "neutral",
      "shape": "start"
     },
     {
      "id": "geocode",
      "lane": "ai",
      "col": 2,
      "n": "1",
      "label": "Geocode the visit",
      "detail": "main campus if several matches",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "geotool",
      "lane": "tools",
      "col": 2,
      "label": "Geocoding tool",
      "role": "data",
      "shape": "box"
     },
     {
      "id": "searches",
      "lane": "ai",
      "col": 3,
      "n": "2",
      "label": "5 track searches in parallel",
      "detail": "30-mile radius",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "market",
      "lane": "tools",
      "col": 3,
      "label": "Market data (MCP)",
      "detail": "5 pre-built searches 5 backups each (8 for small centers)",
      "role": "data",
      "shape": "box"
     },
     {
      "id": "tables",
      "lane": "ai",
      "col": 4,
      "n": "3",
      "label": "5 tables",
      "detail": "top 3 per track + probe and setting",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "picks",
      "lane": "rep",
      "col": 5,
      "n": "4",
      "label": "Picks 1-3 targets",
      "role": "check",
      "shape": "box",
      "tag": "REP DECIDES"
     },
     {
      "id": "drill",
      "lane": "ai",
      "col": 6,
      "n": "5",
      "label": "Drill-down in parallel",
      "detail": "picked targets only",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "details",
      "lane": "tools",
      "col": 6,
      "label": "Details · schedule insurance mix (MCP)",
      "detail": "+ status in the CRM",
      "role": "data",
      "shape": "box"
     },
     {
      "id": "local",
      "lane": "ai",
      "col": 7,
      "label": "Really local and eligible?",
      "role": "check",
      "shape": "decision"
     },
     {
      "id": "alert",
      "lane": "rep",
      "col": 7,
      "label": "No: alert to the rep",
      "detail": "\"do not drop in\" next backup used",
      "role": "fail",
      "shape": "box"
     },
     {
      "id": "card",
      "lane": "ai",
      "col": 8,
      "n": "6",
      "label": "Drop-in card",
      "detail": "address · best day insurance mix · CRM",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "talking",
      "lane": "ai",
      "col": 9,
      "label": "1 approved talking point",
      "detail": "customer vs prospect every fact sourced",
      "role": "check",
      "shape": "box",
      "tag": "VERBATIM ONLY"
     },
     {
      "id": "brief",
      "lane": "rep",
      "col": 10,
      "n": "7",
      "label": "Pre-visit brief",
      "detail": "ready to drop in",
      "role": "output",
      "shape": "end"
     },
     {
      "id": "turn3",
      "lane": "ai",
      "col": 10,
      "label": "Optional turn 3",
      "detail": "peer network for a warm intro",
      "role": "ai",
      "shape": "box",
      "style": "dashed"
     }
    ],
    "edges": [
     {
      "from": "visit",
      "to": "geocode",
      "label": "",
      "style": "solid"
     },
     {
      "from": "geocode",
      "to": "geotool",
      "label": "",
      "style": "dashed",
      "both": true
     },
     {
      "from": "geocode",
      "to": "searches",
      "label": "",
      "style": "solid"
     },
     {
      "from": "searches",
      "to": "market",
      "label": "",
      "style": "dashed",
      "both": true
     },
     {
      "from": "searches",
      "to": "tables",
      "label": "",
      "style": "solid"
     },
     {
      "from": "tables",
      "to": "picks",
      "label": "",
      "style": "solid"
     },
     {
      "from": "picks",
      "to": "drill",
      "label": "",
      "style": "solid"
     },
     {
      "from": "drill",
      "to": "details",
      "label": "",
      "style": "dashed",
      "both": true
     },
     {
      "from": "drill",
      "to": "local",
      "label": "",
      "style": "solid"
     },
     {
      "from": "local",
      "to": "alert",
      "label": "no",
      "style": "fail"
     },
     {
      "from": "alert",
      "to": "drill",
      "label": "retry",
      "style": "fail"
     },
     {
      "from": "local",
      "to": "card",
      "label": "yes",
      "style": "solid"
     },
     {
      "from": "card",
      "to": "talking",
      "label": "",
      "style": "solid"
     },
     {
      "from": "talking",
      "to": "brief",
      "label": "",
      "style": "solid"
     },
     {
      "from": "brief",
      "to": "turn3",
      "label": "",
      "style": "dashed"
     }
    ]
   },
   {
    "kind": "note",
    "text": "doctor: most procedures done in this area",
    "role": "neutral"
   },
   {
    "kind": "note",
    "text": "site: matches the target profile agreed with sales",
    "role": "neutral"
   },
   {
    "kind": "legend",
    "items": [
     {
      "role": "human",
      "label": "Rep"
     },
     {
      "role": "ai",
      "label": "AI step"
     },
     {
      "role": "data",
      "label": "Data tool"
     },
     {
      "role": "check",
      "label": "Checkpoint / guardrail"
     },
     {
      "role": "fail",
      "label": "Exception"
     },
     {
      "role": "output",
      "label": "Output"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise agent · MCP market-data tools · Salesforce · geocoding · parallel tool calls",
    "role": "neutral"
   }
  ]
 },
 "T-04_simple": {
  "id": "T-04_simple",
  "project": "T-04",
  "level": "simple",
  "type": "steps",
  "title": "T-04 · 30-mile drop-in agent: who to visit near my next hospital trip",
  "subtitle": "Market data sometimes places doctors at a billing office, so the agent checks where they really practise before suggesting them.",
  "sourceImage": "d-09_T-04_simple.png",
  "blocks": [
   {
    "kind": "lanes",
    "lanes": [
     {
      "id": "flow",
      "label": "",
      "role": "neutral"
     },
     {
      "id": "fallback",
      "label": "",
      "role": "neutral"
     }
    ],
    "nodes": [
     {
      "id": "visit",
      "lane": "flow",
      "col": 1,
      "label": "1 · Rep gives the visit",
      "detail": "hospital, address or city",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "list",
      "lane": "flow",
      "col": 2,
      "label": "2 · Agent lists the best doctors within 30 miles",
      "detail": "in seconds, top 3 per area",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "pick",
      "lane": "flow",
      "col": 3,
      "label": "3 · Rep picks 1 to 3",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "card",
      "lane": "flow",
      "col": 4,
      "label": "4 · Agent checks and writes a drop-in card",
      "detail": "address, best day, talking point",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "notlocal",
      "lane": "fallback",
      "col": 4,
      "label": "Not really local?",
      "detail": "next backup swapped in",
      "role": "fail",
      "shape": "box"
     }
    ],
    "edges": [
     {
      "from": "visit",
      "to": "list",
      "label": "",
      "style": "solid"
     },
     {
      "from": "list",
      "to": "pick",
      "label": "",
      "style": "solid"
     },
     {
      "from": "pick",
      "to": "card",
      "label": "",
      "style": "solid"
     },
     {
      "from": "card",
      "to": "notlocal",
      "label": "",
      "style": "fail"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise agent · market data · CRM · geocoding",
    "role": "neutral"
   }
  ],
  "notes": "The drawing is a plain 4-step row with one red dashed branch below step 4, not a swimlane. 'lanes' is used only to hold that branch: the two unlabelled lanes are the drawing's two rows. Step numbers are part of Emma's box text ('1 · ...'), so they stay in the label. Footer line is in the SVG and PNG but not in the .drawio; taken from the SVG."
 },
 "T-08_detail": {
  "id": "T-08_detail",
  "project": "T-08",
  "level": "detail",
  "type": "steps",
  "title": "T-08 · Closing assistant: how the morning brief reaches Slack",
  "subtitle": "The agent can't post to Slack, so the brief goes by email, then a Gmail rule and a relay script (set up with IT) send it to the rep as a Slack direct message.",
  "sourceImage": "d-23_T-08_detail.png",
  "notes": "A numbered 1-7 flow fed by a trigger and four sources, with no lanes or labelled frames: drawn as a graph with no groups. Extensions beyond the schema, all ignorable: node 'col'/'row' give each box's place on a coarse grid of the drawing ('Admin test modes' spans columns 2-3); node 'n' is the numbered badge; node 'tag' is the small label pinned on the box (HARD CAP); node 'shape' marks the start and end boxes. 'Every morning' is a dark filled box with no legend entry: role 'neutral', shape 'start'. 'Admin test modes' stands alone with no arrows. The drawing prints no legend.",
  "blocks": [
   {
    "kind": "graph",
    "groups": [],
    "nodes": [
     {
      "id": "morning",
      "col": 1,
      "row": 1,
      "label": "Every morning",
      "detail": "time set by each rep",
      "role": "neutral",
      "shape": "start"
     },
     {
      "id": "salesforce",
      "col": 1,
      "row": 2,
      "label": "Salesforce",
      "detail": "open deals · rep's tasks",
      "role": "data"
     },
     {
      "id": "gmail",
      "col": 1,
      "row": 3,
      "label": "Gmail",
      "detail": "unanswered emails · POs (spam too)",
      "role": "data"
     },
     {
      "id": "slack",
      "col": 1,
      "row": 4,
      "label": "Slack",
      "detail": "account channels · DMs",
      "role": "data"
     },
     {
      "id": "calendar",
      "col": 1,
      "row": 5,
      "label": "Calendar",
      "detail": "meetings · missing invites",
      "role": "data"
     },
     {
      "id": "rank",
      "col": 2,
      "row": 3,
      "n": "1",
      "label": "Rank with fixed rules",
      "detail": "P0 purchase order · P1 deal back or about to close · P2 missed email · P3 meeting",
      "role": "ai"
     },
     {
      "id": "keep",
      "col": 3,
      "row": 3,
      "n": "2",
      "label": "Keep 0 to 5 items",
      "detail": "quiet deals: only a count dates, never \"no activity\"",
      "role": "check",
      "tag": "HARD CAP"
     },
     {
      "id": "email",
      "col": 4,
      "row": 3,
      "n": "3",
      "label": "Email to the rep's own address",
      "detail": "plain text, no markdown",
      "role": "ai"
     },
     {
      "id": "rule",
      "col": 4,
      "row": 5,
      "n": "4",
      "label": "Gmail rule",
      "detail": "forwards to a relay mailbox",
      "role": "code"
     },
     {
      "id": "script",
      "col": 5,
      "row": 5,
      "n": "5",
      "label": "Script, every 15 min",
      "detail": "email + body → Slack webhook",
      "role": "code"
     },
     {
      "id": "dm",
      "col": 5,
      "row": 3,
      "n": "6",
      "label": "Slack DM to the rep",
      "detail": "up to 5 actions, each with a next step",
      "role": "output",
      "shape": "end"
     },
     {
      "id": "asks",
      "col": 6,
      "row": 3,
      "n": "7",
      "label": "Rep asks in the chat",
      "detail": "\"Brief 2\" · \"Draft 2\" · \"Past due\" drafts only, never sent alone",
      "role": "human"
     },
     {
      "id": "admin",
      "col": 2,
      "row": 5,
      "label": "Admin test modes",
      "detail": "preview in chat, or an email to the admin only, never to the rep",
      "role": "check"
     }
    ],
    "edges": [
     {
      "from": "morning",
      "to": "rank",
      "label": "",
      "style": "solid"
     },
     {
      "from": "salesforce",
      "to": "rank",
      "label": "",
      "style": "solid"
     },
     {
      "from": "gmail",
      "to": "rank",
      "label": "",
      "style": "solid"
     },
     {
      "from": "slack",
      "to": "rank",
      "label": "",
      "style": "solid"
     },
     {
      "from": "calendar",
      "to": "rank",
      "label": "",
      "style": "solid"
     },
     {
      "from": "rank",
      "to": "keep",
      "label": "",
      "style": "solid"
     },
     {
      "from": "keep",
      "to": "email",
      "label": "",
      "style": "solid"
     },
     {
      "from": "email",
      "to": "rule",
      "label": "",
      "style": "solid"
     },
     {
      "from": "rule",
      "to": "script",
      "label": "",
      "style": "solid"
     },
     {
      "from": "script",
      "to": "dm",
      "label": "",
      "style": "solid"
     },
     {
      "from": "dm",
      "to": "asks",
      "label": "",
      "style": "solid"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise agent · Salesforce · Gmail rule · Apps Script relay (IT) · Slack Workflow webhook",
    "role": "neutral"
   }
  ]
 },
 "T-08_simple": {
  "id": "T-08_simple",
  "project": "T-08",
  "level": "simple",
  "type": "steps",
  "title": "T-08 · US sales closing assistant: up to 5 priorities in Slack every morning",
  "subtitle": "Built with the head of IT, a sales manager and the CEO. Five at most, so reps act on every one.",
  "sourceImage": "d-10_T-08_simple.png",
  "blocks": [
   {
    "kind": "lanes",
    "lanes": [
     {
      "id": "flow",
      "label": "",
      "role": "neutral"
     },
     {
      "id": "aside",
      "label": "",
      "role": "neutral"
     }
    ],
    "nodes": [
     {
      "id": "read",
      "lane": "flow",
      "col": 1,
      "label": "1 · Every morning, the agent reads 4 sources",
      "detail": "Salesforce · Gmail · Slack · calendar",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "keep",
      "lane": "flow",
      "col": 2,
      "label": "2 · Keeps the 5 most urgent actions",
      "detail": "each with a next step",
      "role": "ai",
      "shape": "box"
     },
     {
      "id": "slack",
      "lane": "flow",
      "col": 3,
      "label": "3 · The rep gets them in Slack",
      "detail": "at the time they chose",
      "role": "output",
      "shape": "box"
     },
     {
      "id": "ask",
      "lane": "flow",
      "col": 4,
      "label": "4 · The rep asks for a brief or a draft",
      "detail": "drafts only, never sent alone",
      "role": "human",
      "shape": "box"
     },
     {
      "id": "detour",
      "lane": "aside",
      "col": 3,
      "label": "Why the detour? The agent can't post to Slack.",
      "detail": "So it emails the rep; a Gmail rule and a script every 15 minutes pass it to Slack.",
      "role": "data",
      "shape": "box"
     }
    ],
    "edges": [
     {
      "from": "read",
      "to": "keep",
      "label": "",
      "style": "solid"
     },
     {
      "from": "keep",
      "to": "slack",
      "label": "",
      "style": "solid"
     },
     {
      "from": "slack",
      "to": "ask",
      "label": "",
      "style": "solid"
     },
     {
      "from": "slack",
      "to": "detour",
      "label": "",
      "style": "dashed"
     }
    ]
   },
   {
    "kind": "note",
    "text": "Gemini Enterprise agent · Salesforce · Gmail · Slack · Google Calendar",
    "role": "neutral"
   }
  ],
  "notes": "The drawing is a plain 4-step row with one grey dashed call-out below step 3, not a swimlane. 'lanes' is used only to hold that call-out and its dashed link: the two unlabelled lanes are the drawing's two rows. The call-out is wide (centred under step 3, spanning roughly steps 2.5 to 4.5); col 3 is its centre. Its grey colour maps to role 'data' by the colour rule, though it is an explanatory note rather than a data store. Step numbers are part of Emma's box text, so they stay in the label. Footer line is in the SVG and PNG but not in the .drawio; taken from the SVG."
 }
};
