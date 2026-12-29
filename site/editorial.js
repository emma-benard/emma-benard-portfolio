/* Local editorial layer. Keep the generated project data intact. */
(function (data) {
  const copy = {
    "P-01": {
      title: "Tracking orders from the first email to payment",
      oneLine: "I built a tracker that follows an order from the customer’s email to the final payment. Partway through writing the script, I realised it would run into trouble every January.",
      statLabel: "more productive on this workflow, by the sales administration manager’s own estimate",
      problem: "To check one order, the sales administration manager had to switch between Gmail, the ERP, carrier websites and a shipping log. She kept a separate to-do list to remember what to chase.",
      challenge: "The team started a new set of client folders every year. An order placed in December could still be open in January. I could keep adding rules to the script to handle that split, or change how we filed orders once.",
      approach: "I proposed keeping one permanent folder per client. The team liked the system they knew, so I had to make the case for changing it. Once we agreed, I built the filing step into the script. Now a Gmail label starts the process for an emailed order.",
      trigger: "",
      how: "Every two hours, the script works backwards from payments to new orders. That order matters. A newly added order has to wait for the next run before it can move on, leaving time for a human check. For emailed orders, OCR turns the PDF into text. The script compares the customer name, account number and address with existing records. If the match is uncertain, it suggests the two closest accounts for review. Monthly usage invoices take a different path because there’s no purchase order email. The team enters the client name once and the script goes straight to invoicing.",
      safeguards: "The script prepares email drafts and flags uncertain matches in red. A person checks each draft before sending it. I added a lock to stop two runs from processing the same order and a switch to pause reminders.",
      result: "The sales administration manager gave me a concrete example from month-end. All the serial numbers she needed were in one place. Colleagues could look up the same information, and she no longer had to rely on a separate list of what to chase. In the first month, the script automatically reconciled over half of the paid orders.",
      quote: null
    },
    "P-02": {
      result: "The tracker went live on 28 September 2026. Finance first used it for the October close. Four people now track 59 recurring tasks and can see which ones are overdue.",
      approach: "I built the dashboard with the accountant and financial controller using spreadsheet formulas. Finance can change deadlines and checks without asking a developer.",
      quote: null
    },
    "P-04": {
      stat: "20 min → under 2 min",
      statLabel: "to prepare for a leadership meeting, according to the CFO"
    },
    "P-05": {
      approach: "I interviewed seven of the nine committee members and found that people were entering the same action two or three times. I built a shared tracker with two review points. A person checks the extracted actions before saving them, then approves the Slack recap.",
      quote: null
    },
    "P-06": {
      title: "Preparing a hospital visit and generating the slides",
      oneLine: "I connected an AI research assistant to a slide generator. The sales rep reviews the brief, then the script checks the references before creating the presentation.",
      approach: "The agent could research a visit but couldn’t build a slide deck. I used the handover between the two tools to give the rep a chance to correct the research before it went into the slides.",
      how: "The agent returns 23 presentation fields and three PubMed IDs in a JSON block. Together they make up the 26 rows in the review table. The rep can edit the entries and run the checks again. The script looks up each cited paper by its ID and checks the title, author and publication date. Once the checks pass, it fills the approved template and exports Google Slides and PowerPoint files.",
      safeguards: "The clinical and pricing slides stay fixed. The script flags restricted terms, unexpected numbers and citation errors together so the rep can correct them in one pass. No patient data is used."
    },
    "P-07": {
      problem: "HR emailed all 19 trainers for every hire, even when only some sessions applied. New hires had no dated plan, and HR had to chase trainers for updates.",
      challenge: "Quality needed a record of mandatory training. HR wanted to review outgoing messages and update the onboarding rules without editing code.",
      approach: "I led the redesign with HR and Quality, with the COO as sponsor. We agreed on a shared calendar and a training plan for each role. I built the tracker, automated draft emails and wrote the handover guide."
    },
    "P-08": {
      stat: "One click",
      statLabel: "to rebuild the annual table. Finding and copying the figures used to take about 20 minutes.",
      oneLine: "Finance had started building an AI agent to extract sick-pay figures. I suggested a script because the same rules applied every month and the totals had to be exact."
    },
    "T-02": {
      title: "US sales prospecting agent",
      oneLine: "The agent finds doctors missing from Salesforce and excludes anyone contacted in the past 14 days.",
      stat: "~15 min → under 5 min", statLabel: "to qualify a prospect and draft an email"
    },
    "T-03": {
      stat: "Two sources",
      statLabel: "combined in one account brief for the sales team"
    },
    "T-04": {
      stat: "Under 15 seconds", statLabel: "target response time per turn"
    },
    "T-05": {
      result: "Reps can filter 59 studies offline and export a PDF for one specialty. Medical and Marketing can add studies in editor mode. The VP of Marketing asked to publish the library on the company website.",
      quote: null
    },
    "T-06": { result: "I built the app with the CEO and US sales leadership. The sales team is testing it in the field." },
    "T-07": {
      sectionLabels: {safeguards:"What I noticed", how:"How we scored ideas"},
      title: "Choosing what to build next",
      oneLine: "I came up with a scoring tool for our Product and R&D seminar. Sometimes my job in the room came down to asking, “Is that a four or a five?”",
      problem: "Customer-facing features tended to get more attention than engineering work that would cut costs. I wanted both kinds of value to count when the team compared proposals.",
      challenge: "", trigger: "",
      approach: "I designed the matrix with Product and R&D and built it using Claude. During the seminar, I helped the facilitator keep time. Before we moved on, I asked the group to settle on a score and name an owner whenever either was missing.",
      stat: "29 proposals reviewed",
      statLabel: "The team agreed on next steps for 21. The other eight were lower priorities.",
      how: "The team scored customer value, internal value and effort from 1 to 5. I kept the formula visible so people could see how changing the weight given to each kind of value affected the ranking. The group could override the scores, and mandatory supply-chain work stayed at the top.",
      safeguards: "I’d worried that too many proposals would land in the middle of the matrix. That’s exactly what happened. When the scores clustered together, it became hard to tell which ideas deserved attention first.",
      result: "The group gave 13 proposals the go-ahead, asked for more data on five and ruled out three. Some ideas had strong advocates in the room but moved down the list once we compared their urgency with the other proposals."
    },
    "S-01": {
      safeguards: "I taught colleagues to check outputs themselves, keep patient data out of AI tools and choose the right tool for the task."
    },
    "S-02": {
      stat: "2 teams", statLabel: "requested a project on the day of the showcase",
      result: "About 80% of employees attended. Two teams requested projects that day, one for order processing and one for supplier reviews. Seven projects started across the company in the six weeks that followed."
    },
    "S-03": {
      sectionLabels: {how:"What the data showed", result:"My recommendation"},
      title: "Mapping AI use across the company",
      oneLine: "IT asked me to map AI use across the company. They wanted the survey to come from me because they thought colleagues would be more open about what they’d built.",
      problem: "Teams were already using scripts and AI agents that IT had never heard about. What surprised me was how many of those tools were already part of someone’s day-to-day work.",
      challenge: "The challenge was to find out where teams needed help without making the survey feel like an inspection.",
      approach: "I sent a two-question survey to all 60 colleagues on Slack and combined their responses with the Quality team’s findings. I used Google’s usage report to check how broadly people used AI across the company, including those who hadn’t answered.",
      stat: "43 tools mapped", statLabel: "20 in production and 12 support needs ranked by priority",
      trigger: "",
      how: "Nearly 60% of colleagues answered the survey. Google’s report covered all 60 employees and classified 88% as regular AI users over the 30 days ending 25 November 2026.",
      result: "In my report to the executive committee, I ranked 12 support needs, from urgent fixes to ideas worth exploring, and recommended making it easier for colleagues to share their tools. My suggestion was to tell people explicitly that IT welcomed their work and could help them improve it."
    }
  };
  data.glossary.push(...[
  [
    "Order to cash",
    "The steps from receiving an order to matching the payment to its invoice.",
    "P-01"
  ],
  [
    "ERP",
    "The system that records orders, invoices and accounting entries.",
    "P-01"
  ],
  [
    "CRM",
    "A shared record of customers, contacts and sales activity.",
    "T-02, T-03, T-04, T-08"
  ],
  [
    "Proof of delivery",
    "The carrier’s confirmation that a shipment arrived.",
    "P-01"
  ],
  [
    "Credit note",
    "A document that reduces or cancels an amount already invoiced.",
    "P-01"
  ],
  [
    "Month-end close",
    "The checks Finance completes before finalising a month’s accounts.",
    "P-02"
  ],
  [
    "Risk register",
    "A record of identified risks, their severity and the steps taken to address them.",
    "P-03"
  ],
  [
    "IJSS",
    "Daily benefits paid by French social security during eligible absences, including sick leave.",
    "P-08"
  ],
  [
    "Net-new prospect",
    "A potential customer who does not appear in the existing sales records.",
    "T-02"
  ],
  [
    "Volume gap",
    "The difference between a hospital’s procedure volume and the number of cases using the product. Sales teams use it to identify accounts worth investigating.",
    "T-03"
  ],
  [
    "Payer mix",
    "The share of activity associated with each type of insurer.",
    "T-04, T-06"
  ],
  [
    "Peer review",
    "An assessment of a study by other specialists before publication.",
    "P-06, T-05"
  ],
  [
    "PubMed ID (PMID)",
    "A number that identifies one publication record in PubMed. It lets the script look up a citation.",
    "P-06"
  ],
  [
    "Return on investment (ROI)",
    "A comparison of the expected financial benefit with the cost of an investment.",
    "T-06"
  ],
  [
    "Weighted scoring",
    "A way to give some criteria more influence than others when ranking proposals.",
    "T-07"
  ]
].map(([term,def,where])=>({term,def,where})));
  data.glossary.sort((a,b)=>a.term.localeCompare(b.term,"en"));
  const phases = {
    "P-07":"Rolling out", "T-06":"Field testing", "T-07":"Used at workshop",
    "T-01":"Available on demand", "T-05":"Delivered", "S-01":"Handed over",
    "S-02":"Event held", "S-03":"Delivered"
  };
  data.projects.forEach(p=>{
    Object.assign(p,copy[p.id]);
    p.phase = phases[p.id] || "Live";
  });
})(window.PORTFOLIO);
