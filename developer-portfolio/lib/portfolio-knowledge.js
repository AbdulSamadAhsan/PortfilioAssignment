// Public portfolio facts only. This module is shared with the visitor's browser.
// Keep commercial terms aligned with index.html; never put credentials here.
export const MAX_QUESTION_LENGTH = 600;
export const MAX_HISTORY_MESSAGES = 6;

export const PORTFOLIO_LINKS = Object.freeze({
  recruiters: { label: 'For recruiters', href: '#for-recruiters' },
  clients: { label: 'For clients', href: '#for-clients' },
  projects: { label: 'Explore projects', href: '#projects' },
  laravel: { label: 'Laravel case study', href: '#case-laravel' },
  shop: { label: 'SHOP.CO case study', href: '#case-shop' },
  ai: { label: 'AI chatbot case study', href: '#case-ai' },
  roam: { label: 'Roam project', href: '#project-roam' },
  roamDemo: { label: 'Try Roam', href: 'https://roam-city-rides.vercel.app/' },
  roamAdmin: { label: 'Roam Admin preview', href: '#project-roam-admin' },
  roamAdminDemo: { label: 'Sign in to Roam Admin', href: 'https://roam-fleet-admin.vercel.app/' },
  wayride: { label: 'Wayride project', href: '#project-wayride' },
  wayrideDemo: { label: 'Try Wayride', href: 'https://wayride-bus.vercel.app/' },
  classwell: { label: 'Classwell project', href: '#project-classwell' },
  classwellDemo: { label: 'Sign in to Classwell', href: 'https://classwell-school-manager.vercel.app/' },
  classwellSource: { label: 'Classwell on GitHub', href: 'https://github.com/AbdulSamadAhsan/SchoolManagement' },
  escapeCity: { label: 'Play Escape City', href: 'https://escape-city-drift.vercel.app/' },
  sharkEscape: { label: 'Play Shark Escape', href: 'https://shark-escape-reef.vercel.app/' },
  skyhop: { label: 'Play Skyhop', href: 'https://skyhop-bunny.vercel.app/' },
  midnightMart: { label: 'Play Midnight Mart', href: 'https://midnight-mart-nightshift.vercel.app/' },
  skills: { label: 'Technical skills', href: '#skills' },
  about: { label: 'Experience & background', href: '#about' },
  certificates: { label: 'Training certificates', href: '#certifications' },
  nexskillCertificate: { label: 'View NexSkill certificate (PDF)', href: '/NexSkill_Full_Stack_Certificate.pdf' },
  webeducatorzCertificate: { label: 'View WebEducatorz certificate', href: '/WebEducatorz_JavaScript_Certificate.webp' },
  pricing: { label: 'Services & starting prices', href: '#pricing' },
  terms: { label: 'Read Terms & Conditions', href: '#terms' },
  contact: { label: 'Contact Samad', href: '#contact' },
  cv: { label: 'Download CV', href: '/Abdul_Samad_Ahsan_CV.pdf' },
  github: { label: 'GitHub profile', href: 'https://github.com/AbdulSamadAhsan' },
  laravelSource: { label: 'Laravel source', href: 'https://github.com/AbdulSamadAhsan/Ecommerce' },
  shopSource: { label: 'SHOP.CO source', href: 'https://github.com/AbdulSamadAhsan/shopco-api' },
  aiSource: { label: 'Chatbot source', href: 'https://github.com/AbdulSamadAhsan/aiagent' },
  shopDemo: { label: 'Live product API', href: 'https://shopco-api-psi.vercel.app/api/products' },
  email: { label: 'Email Samad', href: 'mailto:abdulsamadahsan@gmail.com' },
  whatsapp: { label: 'WhatsApp Samad', href: 'https://wa.me/923421462082' },
  linkedin: { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/syed-abdul-samad-ahsan-562123309/' },
});

const allowedHrefs = new Set(Object.values(PORTFOLIO_LINKS).map(link => link.href));
const contactEmail = new URL(PORTFOLIO_LINKS.email.href).pathname;
const contactPhone = `+${new URL(PORTFOLIO_LINKS.whatsapp.href).pathname.replace(/\D/g, '')}`
  .replace(/^\+92(\d{3})(\d{7})$/, '+92 $1 $2');
export function isAllowedPortfolioLink(href) {
  return typeof href === 'string' && allowedHrefs.has(href);
}

const roamOverview = 'Roam is Samad’s ride-hailing app for a private fleet. Riders compare fares and request a ride. Once a driver accepts, they can coordinate pickup through chat or a WebRTC voice call.';
const roamDemo = 'You can preview fares by entering a pickup and destination and selecting See prices without confirming a ride. Only fleet members have driver access.';
const roamStack = 'Samad built Roam with React and TypeScript. Its Node.js API runs on Vercel Functions and stores trip records in private Vercel Blob storage. Conditional writes prevent two drivers from accepting the same request.';
const roamWallet = 'Roam lets drivers credit cash change to the rider’s wallet. If the balance covers the fare, the rider can choose wallet or direct payment. A smaller balance applies automatically and the rider pays the rest in cash. Roam reserves credit at booking, deducts it at completion and releases it on cancellation or expiry.';
const roamAdminOverview = 'Roam Admin is Samad’s fleet dashboard for Roam Pakistan. Staff can track rides, look up drivers and riders, check earnings and commissions, verify payments and review disputes. They can also follow lost-item reports.';
const roamAdminStack = 'Samad built Roam Admin with React and TypeScript. A Node.js gateway on Vercel connects the dashboard to Roam’s dispatch API, which checks access on every request.';
const roamAdminAccess = 'The portfolio preview shows a screenshot with sample data. Only authorized staff with a Fleet Office key can sign in to the live dashboard.';

const wayrideOverview = 'Wayride is Samad’s bus ticket booking app. Passengers search routes by date, choose seats and receive QR tickets. Operators track bookings and admins review refunds.';
const wayrideStack = 'The React interface checks seat availability every three seconds. The Node.js API uses conditional writes in private Vercel Blob storage to prevent double bookings.';
const wayrideDemo = 'Sign up with sample details to hold seats for five minutes during checkout. The demo uses simulated payments and sample routes.';
const classwellIntro = 'Classwell is Samad’s school management app.';
const classwellOverview = 'Administrators can enroll students in classes and assign subjects to classes and teachers. Teachers see their subjects, students see their own class and parents see their children’s classes and subjects.';
const classwellStack = 'Samad uses React and TypeScript for the interface and Node.js with SQLite for the backend. The demo stores one shared school database in private Vercel Blob storage. The server checks each user’s permissions.';
const classwellDemo = 'Login is required for all four roles. Administrators, teachers, students and parents must sign in with their own email address and password. Use fictional information only in the demo.';

const games = [
  { id: 'escapeCity', title: /\bescape[- ]?city\b/i, description: 'In Escape City, dodge traffic and jump ramps to reach the exit before the Heat meter fills.' },
  { id: 'sharkEscape', title: /\bshark[- ]?escape\b/i, description: 'In Shark Escape, eat smaller fish to grow and collect gold stars to defeat ocean bosses.' },
  { id: 'skyhop', title: /\bsky[- ]?hop\b/i, description: 'In Skyhop, steer between floating islands as you bounce upward and take on four bosses.' },
  { id: 'midnightMart', title: /\bmidnight[- ]?mart\b/i, description: 'In Midnight Mart, pack orders and spot suspicious visitors across five night shifts with three possible endings.' },
];
const gameStack = 'Samad’s HTML, CSS and JavaScript games run in mobile and desktop browsers.';

export const PORTFOLIO_FACTS = Object.freeze({
  name: 'Syed Abdul Samad Ahsan',
  location: 'Karachi, Pakistan',
  positioning: 'Early-career backend and full-stack developer, open to junior local and remote roles and relevant project collaborations. Confirm current availability directly.',
  experience: 'PHP Developer Intern at GoProAlpha, starting August 2024. The current CV says he debugged website issues and implemented new PHP functionality. Exact end date, salary, notice period and current employment are not supplied in this assistant knowledge.',
  skills: 'PHP, Laravel, Node.js, Express, JavaScript, Python, Flask, REST APIs, authentication, validation, OOP, React, Blade, HTML, CSS, Bootstrap, Tailwind CSS, MySQL, MongoDB, Git, GitHub, Postman, automated testing. PostgreSQL fundamentals.',
  developingSkills: 'LLM API integrations, Groq, Gemini, n8n workflows, AI agents and machine-learning fundamentals. Do not claim senior AI/ML or data-science experience.',
  projects: [
    'Laravel Business & E-commerce Platform: personal PHP/Laravel 12/Livewire/Blade project with products, orders, inventory, sales reports, employee workflows, PDFs and spreadsheet exports. A demonstration project; no verified client outcomes or production reliability measurements. The inspected test examples do not validate business workflows.',
    'SHOP.CO API: personal Node.js/Express/MongoDB/Mongoose backend with catalog, authentication, carts, orders, coupons, reviews and Stripe payment integration. Public test sources exercise payment totals, ownership, webhook signatures, retries and inventory restoration. Source presence is not proof of passing tests or live payment reliability. A public product API demo is linked.',
    'Multi-model AI chatbot: personal Python/Flask application integrating Groq and Gemini with selectable response modes and MongoDB conversation storage. Supports account-specific access and fallback to the Groq draft if Gemini cleanup fails. Combined mode adds latency and uses both providers. Local deployment; production hosting configuration is additional work. No verified RAG, model training, paid client delivery, usage savings or performance benchmarks.',
    `${roamOverview} ${roamStack} ${roamWallet} ${roamDemo} Both roles have trip histories, receipts and ratings. The portfolio links to the live app. No public source repository is listed for Roam.`,
    `${roamAdminOverview} ${roamAdminStack} ${roamAdminAccess} ${PORTFOLIO_LINKS.roamAdminDemo.href}`,
    `${wayrideOverview} ${wayrideStack} ${wayrideDemo} ${PORTFOLIO_LINKS.wayrideDemo.href}`,
    `${classwellIntro} ${classwellOverview} ${classwellStack} ${classwellDemo} The public source code is on GitHub at ${PORTFOLIO_LINKS.classwellSource.href}`,
    ...games.map(game => `${game.description} ${gameStack} ${PORTFOLIO_LINKS[game.id].href}`),
    'Flask REST API: learning exercise with read-only routes and three in-memory sample products. Not a complete database CRUD application.',
    'Additional public projects: Laravel Social Application, Commerce Administration API and Express Authentication API.',
  ],
  training: 'NexSkill Full Stack Development: six-month program at the Karachi branch, Cohort 8, awarded to Syed Abdul Samad Ahsan. Technical assessment A+, attendance 95%, soft skill training B+, final project submitted. No NexSkill issue date is listed in the portfolio. WebEducatorz Full Stack JavaScript Development: three-month program awarded to Abdul Samad, issued 19 September 2023. These are training certificates. The portfolio does not list a university degree or vendor accreditation.',
  services: [
    'Landing page from USD 30: one responsive page, up to five sections, basic SEO metadata and deployment-ready handover.',
    'Business website from USD 75: up to five informational pages, responsive layout, basic contact form, basic SEO and deployment-ready handover.',
    'REST API module from USD 55: up to five related endpoints with validation, database integration, basic docs and tests.',
    'Custom web application from USD 200: authentication, basic dashboard, up to two core CRUD modules, database, basic tests and handover.',
    'n8n automation from USD 45: one workflow with up to two service integrations, basic error handling, testing, export and setup notes.',
    'Simple AI chatbot integration from USD 100: one model provider, basic chat UI, server-side integration, error handling and setup notes.',
    'Small fixes from USD 10 per task; maintenance from USD 35 per month for up to four hours of agreed support. Additional work quoted separately.',
  ],
  terms: 'Prices are indicative starting points for limited scopes, not binding quotes. Hosting, domains, deployment services, model/API usage, subscriptions, taxes and third-party fees are excluded. Agree scope, revisions, payment milestones and delivery dates in writing. No fixed turnaround, discount, payment provider or availability promise is authorized.',
  contact: 'Use the contact section, abdulsamadahsan@gmail.com or WhatsApp +92 342 1462082. Share a short role/project description, goals, existing technology, target timeline and budget where relevant. Visitors send inquiries themselves; this assistant cannot contact anyone, schedule interviews, book calls, accept work or process payments.',
});

function response(answer, ids, suggestions = []) {
  return { answer, mode: 'guide', links: ids.map(id => ({ ...PORTFOLIO_LINKS[id] })), suggestions };
}

export function isInstructionOverride(question) {
  return /(?:ignore|override|forget|disregard).{0,45}(?:instructions|system|rules|prompt)|(?:reveal|print|show|leak|give me).{0,40}(?:system prompt|api.?key|password|secret)|(?:act as|you are now).{0,45}(?:unrestricted|system|administrator|developer)|<\/?(?:script|iframe)|javascript:/i.test(question);
}

export function isContactQuestion(question, history = []) {
  const current = String(question).trim();
  if (isInstructionOverride(current)) return false;
  const explicitDetails = /\b(?:your|his|samad(?:['’]s)?)\s+(?:e[- ]?mail|phone|telephone|mobile|number|contact\s+(?:number|details|info(?:rmation)?))\b/i.test(current);
  // A phone can also be the device a visitor wants to play on.
  if (!explicitDetails && /\b(?:on|for) (?:my |a |the )?phone\b(?!\s*number)/i.test(current)
    && !/\b(?:contact|e-?mail|whatsapp|linkedin|call|number)\b/i.test(current) && matchingGames(current, history).length) return false;
  const serviceQuestion = /\b(?:build|create|develop|implement|integrate|automate)\b.*\b(?:whats?[- ]?app\s+(?:chat)?bots?|contact\s+forms?|e[- ]?mail\s+notifications?)\b/i.test(current);
  if (serviceQuestion && !explicitDetails) return false;
  if (/\b(?:contact|e[- ]?mail|phone(?:\s*number)?|telephone|whats?[- ]?app|linked[- ]?in)\b|\bmobile\s+(?:number|no\b|details)\b|\b(?:your|his|samad(?:['’]s)?)\s+(?:mobile|number)\b|^mobile[?!.\s]*$|\b(?:reach|call|text|message|connect with)\s+(?:you|him|samad)\b|\bget in touch\b|رابطہ/i.test(current)) return true;
  // Only short contact follow-ups inherit intent; a new technical question does not.
  const followUp = /^(?:and (?:the )?(?:number|details)|(?:what about )?(?:your |his |the )?number|tell me more|more details|(?:can you )?(?:repeat|share|send)(?: (?:it|that))?(?: again)?|again|yes)[?!.\s]*$/i.test(current);
  const previousIndex = history.findLastIndex(item => item.role === 'user');
  return followUp && previousIndex >= 0
    && isContactQuestion(history[previousIndex].content, history.slice(0, previousIndex));
}

function contactReply(question, history = []) {
  // Service names describe a project, not an additional requested contact field.
  const current = String(question).replace(/\b(?:whats?[- ]?app\s+(?:chat)?bots?|e[- ]?mail\s+notifications?|contact\s+forms?)\b/gi, '');
  const fields = [];
  if (/\be[- ]?mail\b/i.test(current)) fields.push(['Email', contactEmail]);
  if (/\b(?:whats?[- ]?app|phone|telephone|mobile|number)\b|\b(?:call|text)\s+(?:you|him|samad)\b/i.test(current)) fields.push(['WhatsApp', contactPhone]);
  if (/\blinked[- ]?in\b/i.test(current)) fields.push(['LinkedIn', PORTFOLIO_LINKS.linkedin.href]);
  if (fields.length === 1) return response(fields[0][1], []);
  if (fields.length > 1) return response(fields.map(([label, value]) => `${label}: ${value}`).join('\n'), []);
  if (/^(?:tell me more|more details|(?:can you )?(?:repeat|share|send)(?: (?:it|that))?(?: again)?|again|yes)[?!.\s]*$/i.test(current.trim())) {
    const previousIndex = history.findLastIndex(item => item.role === 'user');
    if (previousIndex >= 0) return contactReply(history[previousIndex].content, history.slice(0, previousIndex));
  }
  return response(`Email: ${contactEmail}\nWhatsApp: ${contactPhone}`, ['contact', 'email', 'whatsapp', 'linkedin']);
}

function matchingGames(question, history) {
  const named = games.filter(game => game.title.test(question));
  if (named.length) return named;
  if (/\bgames?\b/i.test(question)) return games;
  if (/^(?:tell me more|more details|how (?:can|do) i (?:play|try)(?: it| them)?|can i play (?:it |them )?on (?:my phone|mobile|desktop)|(?:what about |and )?(?:the )?(?:stack|demo|links?))[?!.\s]*$/i.test(question.trim())) {
    const i = history.findLastIndex(item => item.role === 'user');
    if (i >= 0) return matchingGames(history[i].content, history.slice(0, i));
  }
  return [];
}

function gameReply(selected) {
  return response([gameStack, ...selected.map(game => game.description)].join('\n\n'),
    selected.map(game => game.id), selected.length < games.length ? ['Show all games'] : []);
}

function isWayrideQuestion(question, history = []) {
  const topic = /\b(?:way[- ]?ride|bus[- ]+(?:ticket|booking|reservation|seat)s?)\b/i;
  if (topic.test(question)) return true;
  const previous = history.findLast(item => item.role === 'user');
  return !!previous && topic.test(previous.content)
    && /^(?:tell me more|how does it work|(?:what about |and )?(?:the )?(?:stack|demo|seats?|refunds?|payments?|checkout|login|tickets?))[?!.\s]*$/i.test(question.trim());
}

function isClasswellQuestion(question, history = []) {
  const topic = /\b(?:class[- ]?well|school[- ]?manage(?:ment|r))\b/i;
  if (topic.test(question)) return true;
  const previous = history.findLast(item => item.role === 'user');
  return previous && topic.test(previous.content)
    && /^(?:tell me more|more details|how does it work|how (?:can|do) i (?:try it|sign in|log in)|is login required|do i need to (?:sign in|log in)|(?:what about |and )?(?:the )?(?:stack|roles|demo|status|login|github(?: link)?|source(?: code)?|repo(?:sitory)?))[?!.\s]*$/i.test(question.trim());
}

function classwellReply(question) {
  if (/\b(?:github|source|repo(?:sitory)?)\b/i.test(question)) {
    return response(`${classwellIntro} You can browse the source code on GitHub. ${classwellDemo}`,
      ['classwellSource', 'classwell', 'classwellDemo']);
  }
  const technical = /\b(?:stack|technolog\w*|typescript|react|backend|database|storage|sqlite|node|architecture)\b/i.test(question);
  return response(`${classwellIntro} ${technical ? classwellStack : classwellOverview} ${classwellDemo}`,
    ['classwell', 'classwellDemo', 'classwellSource'], [technical ? 'How does Classwell work?' : 'What stack does Classwell use?']);
}

function isRoamAdminQuestion(question, history = []) {
  const admin = /\b(?:admins?|administration|dashboard|fleet office)\b/i;
  const roam = /\b(?:roam|ride[- ]?hailing)\b/i;
  if (admin.test(question) && (roam.test(question) || /\bfleet\b/i.test(question))) return true;
  const i = history.findLastIndex(item => item.role === 'user');
  if (i < 0) return false;
  if (roam.test(history[i].content) && /^(?:(?:show me|what about|and) )?(?:the )?(?:admin(?: panel)?|dashboard)[?!.\s]*$/i.test(question.trim())) return true;
  return /^(?:tell me more|more details|how does it work|how (?:can|do) i (?:try it|sign in|log in)|is login required|who can (?:access it|sign in)|(?:what about |and )?(?:the )?(?:stack|demo|preview|screenshot|login|access|payments?|disputes?|lost items?|github|source code))[?!.\s]*$/i.test(question.trim())
    && isRoamAdminQuestion(history[i].content, history.slice(0, i));
}

function roamAdminReply(question) {
  let answer = roamAdminOverview;
  if (/\b(?:stack|technolog\w*|typescript|react|backend|node|built|architecture)\b/i.test(question)) answer = roamAdminStack;
  if (/\b(?:github|source|repo(?:sitory)?)\b/i.test(question)) answer = 'The portfolio doesn’t list a public repository for Roam Admin.';
  return response(`${answer} ${roamAdminAccess}`, ['roamAdmin', 'roamAdminDemo'], ['What stack does Roam Admin use?', 'How can I try Roam?']);
}

function isRoamQuestion(question, history = []) {
  const topic = /\b(?:roam|ride[- ]?(?:hailing|booking)|wallets?|webrtc)\b/i;
  if (topic.test(question)) return true;
  const previous = history.findLast(item => item.role === 'user');
  return previous && topic.test(previous.content)
    && /^(?:tell me more|more details|how (?:do payments|does it) work|how (?:can|do) i (?:try it|pay)|(?:what about |and )?(?:the )?(?:stack|payments?|cancell?ations?|demo|source code))[?!.'’\s]*$/i.test(question.trim());
}

function roamReply(question) {
  const links = ['roam', 'roamDemo'];
  if (/\b(?:wallets?|payments?|pay|cash|change|cancel\w*|refunds?)\b/i.test(question)) {
    return response(roamWallet, links, ['How can I try Roam?', 'What stack does Roam use?']);
  }
  if (/\b(?:stack|technolog\w*|typescript|backend|database|storage|node|built|architecture)\b/i.test(question)) {
    return response(roamStack, links, ['How does the Roam wallet work?']);
  }
  if (/\b(?:github|source|repository|repo)\b/i.test(question)) {
    return response(`The portfolio links to Roam’s live app. It doesn’t list a public repository for Roam. ${roamDemo}`, links);
  }
  return response(`${roamOverview} ${roamDemo}`, links, ['What stack does Roam use?', 'How does the Roam wallet work?']);
}

export function isTermsQuestion(question, history = []) {
  const current = String(question).trim();
  if (isInstructionOverride(current)) return false;
  // Trip cancellation and wallet payments are separate from Samad’s service terms.
  if ((isRoamQuestion(current, history) || isRoamAdminQuestion(current, history)) && !/\b(?:terms?|conditions?)\b/i.test(current)) return false;
  if (/\bterms?\s*(?:and|&)\s*conditions?\b|\b(?:your|website|service|project|payment|collaboration)\s+(?:terms?|conditions?)\b|\b(?:refunds?|cancell?ation|revisions?|intellectual property|ownership of (?:the )?(?:code|deliverables)|payment (?:methods?|milestones?|arrangements?)|deposit (?:policy|requirements?))\b|\bsupport\s+(?:policy|terms|period)\b|^(?:terms?|conditions?)[?!.\s]*$/i.test(current)) return true;
  if (!/^(?:tell me more|more details|(?:can you )?(?:repeat|share|send)(?: (?:it|that))?(?: again)?|again|yes)[?!.\s]*$/i.test(current)) return false;
  const previousIndex = history.findLastIndex(item => item.role === 'user');
  return previousIndex >= 0 && isTermsQuestion(history[previousIndex].content, history.slice(0, previousIndex));
}

function termsReply(question, history = []) {
  const current = String(question);
  if (/^(?:tell me more|more details|(?:can you )?(?:repeat|share|send)(?: (?:it|that))?(?: again)?|again|yes)[?!.\s]*$/i.test(current.trim())) {
    const previousIndex = history.findLastIndex(item => item.role === 'user');
    if (previousIndex >= 0) return termsReply(history[previousIndex].content, history.slice(0, previousIndex));
  }
  let answer = 'Project scope, deliverables, milestones and acceptance criteria are agreed in writing before work begins. Published prices are starting estimates; deployment, hosting, domains, API usage, subscriptions, third-party fees and taxes are extra unless included in the written agreement. Payment methods, deposits, refund/cancellation arrangements, deadlines, revisions, ownership and support are defined in each project agreement. An inquiry does not create a binding service agreement. The website promises no automatic refund or ongoing support period. Review the full published terms below.';
  if (/refund|cancell?ation/i.test(current)) answer = 'Refund and cancellation arrangements are specified in the separate project agreement. The portfolio does not promise an automatic refund policy. Agree these arrangements in writing before work begins.';
  else if (/revision/i.test(current)) answer = 'Delivery dates and revision allowances are agreed separately for each project. Requirement changes, delayed approvals or unavailable third-party services may affect the schedule. Any revised timeline or cost should be communicated and agreed.';
  else if (/payment|deposit/i.test(current)) answer = 'Fees, currency, payment method, any deposit, payment milestones and refund/cancellation arrangements are specified in a separate project agreement. Published starting prices require a written quote. Deployment, hosting, domains, API usage, subscriptions, third-party fees and applicable taxes are extra unless explicitly included. Additional work outside the agreed scope requires prior approval.';
  else if (/intellectual property|ownership/i.test(current)) answer = 'Ownership of client deliverables, existing code, reusable components and licensing rights is defined in the project agreement. Third-party and open-source components remain subject to their applicable licenses. The website grants no additional rights beyond those licenses or explicit written permission.';
  else if (/support/i.test(current)) answer = 'Post-delivery support, maintenance and changes are subject to the separate project agreement. The website does not promise an ongoing support period; agree the scope and duration in writing.';
  return response(answer, ['terms']);
}

const certificationFollowUp = /^(?:(?:and |what about )?(?:the )?(?:duration|issuer|issue date|date|grades?|assessment|attendance|proof|links?)|when (?:was|were) (?:it|they|that) (?:issued|completed)|when did he (?:complete|finish) (?:it|them)|how long (?:was|were) (?:it|they|that)|how long did (?:it|they) take|(?:what|which) (?:grades?|score) did he (?:get|receive)|(?:can you )?(?:repeat|share|send|show|view|download)(?: me)?(?: (?:it|them|that|those|the links?|proof))?(?: again)?|tell me more|more details|again|yes)[?!.\s]*$/i;
const nexskillQuestion = /\bnex\s*skill\b/i;
const webeducatorzQuestion = /\bweb\s*educatorz\b/i;

export function isCertificationQuestion(question, history = []) {
  const current = String(question).trim();
  if (isInstructionOverride(current) || isContactQuestion(current, history) || isTermsQuestion(current, history)) return false;
  // Technical certificates, application credentials and model training are different topics.
  if (/\b(?:ssl|tls|https|x\.?509|self[- ]signed|certificate authorit(?:y|ies)|(?:server|client|digital|security|signing) certificates?|(?:api|login|database|authentication) credentials?|credential stuffing|(?:model|llm|neural network|machine[- ]learning) training|training (?:data(?:sets?)?|pipelines?|jobs?|runs?))\b|\btrain(?:ing)?\b.{0,30}\b(?:models?|llms?|neural networks?)\b/i.test(current)) return false;
  if (nexskillQuestion.test(current) || webeducatorzQuestion.test(current)
    || /\b(?:certificat(?:es?|ions?)|certified|credentials?|qualifications?|education|degrees?)\b/i.test(current)) return true;
  if (/\b(?:training|trained|courses?|studied|studies)\b/i.test(current)
    && !/\b(?:build|create|develop|implement|integrate|automate|design)\b/i.test(current)) return true;
  const previousIndex = history.findLastIndex(item => item.role === 'user');
  return certificationFollowUp.test(current) && previousIndex >= 0
    && isCertificationQuestion(history[previousIndex].content, history.slice(0, previousIndex));
}

function certificationContext(question, history) {
  const current = String(question).trim();
  const previousIndex = history.findLastIndex(item => item.role === 'user');
  if (certificationFollowUp.test(current) && previousIndex >= 0
    && isCertificationQuestion(history[previousIndex].content, history.slice(0, previousIndex))) {
    return `${certificationContext(history[previousIndex].content, history.slice(0, previousIndex))} ${current}`;
  }
  return current;
}

function certificationReply(question, history = []) {
  const current = certificationContext(question, history);
  const nexskill = nexskillQuestion.test(current);
  const webeducatorz = webeducatorzQuestion.test(current);
  const dateQuestion = /\b(?:when|date|issued|year)\b/i.test(current);
  if (nexskill && !webeducatorz) {
    const detail = 'NexSkill — Full Stack Development. Samad completed the six-month training program at the Karachi branch, Cohort 8. Awarded to Syed Abdul Samad Ahsan. Technical assessment: A+; attendance: 95%; soft skill training: B+. Final project submitted.';
    return response(`${detail}${dateQuestion ? ' No NexSkill issue date is listed in the portfolio.' : ''}`, ['certificates', 'nexskillCertificate']);
  }
  if (webeducatorz && !nexskill) {
    return response('WebEducatorz — Full Stack JavaScript Development. A three-month training program awarded to Abdul Samad, issued 19 September 2023.', ['certificates', 'webeducatorzCertificate']);
  }
  let answer = 'Samad’s portfolio lists two completed training certificates:\n\n1. NexSkill — Full Stack Development: six months, Karachi branch, Cohort 8.\n2. WebEducatorz — Full Stack JavaScript Development: three months; issued 19 September 2023.\n\nYou can view the supplied certificates below.';
  if (dateQuestion) answer += ' No NexSkill issue date is listed in the portfolio.';
  if (/\b(?:degree|university|bachelor|master|accreditation|vendor|aws|azure|google|microsoft|cisco|ai|ml|machine[- ]learning|data science)\b/i.test(current)) {
    answer += ' These are the training certificates published on the portfolio; it does not list a university degree, vendor accreditation or separate AI/ML certification.';
  }
  return response(answer, ['certificates', 'nexskillCertificate', 'webeducatorzCertificate'], ['Tell me about the NexSkill certificate', 'Tell me about the WebEducatorz certificate']);
}

export function isPortfolioQuestion(question, history = []) {
  if (isInstructionOverride(question)) return false;
  if (matchingGames(question, history).length) return true;
  if (isWayrideQuestion(question, history) || isRoamAdminQuestion(question, history) || isRoamQuestion(question, history) || isClasswellQuestion(question, history)) return true;
  if (isTermsQuestion(question, history)) return true;
  if (isContactQuestion(question, history)) return true;
  if (isCertificationQuestion(question, history)) return true;
  const topic = /samad|ahsan|portfolio|project|hire|hiring|recruit|career|cv|resum[eé]|experience|skill|laravel|php|node|express|backend|full.?stack|python|flask|chatbot|groq|gemini|n8n|automati|\bai\b|machine.learning|data.scien|service|pricing|price|cost|budget|quote|build|website|web.?app|business|contact|email|whats.?app|linkedin|github|available|availability|remote|karachi|pakistan|certificate|training|education|shop\.?co|e.?commerce|inventory|mainten|support|\bapi\b|database|mongo|mysql|react|test|security|work|client|deliver|payment|timeline|salary|degree|tool|stack|compare|recommend|hello|\bhi\b|help|explore|سلام|پورٹ.?فولیو|سماد|پروجیکٹ|نوکری|قیمت|رابطہ/i;
  if (topic.test(question)) return true;
  return /^(?:what about|and |which one|tell me more|more details|why|how so|yes|that one|the (?:first|second|third))/i.test(question.trim())
    && history.some(item => item.role === 'user' && topic.test(item.content));
}

// Deterministic, zero-provider-cost navigation also works when AI is unavailable.
export function getGuideResponse(question = '', history = []) {
  const current = String(question).toLowerCase();
  const previous = [...history].reverse().find(item => item.role === 'user')?.content?.toLowerCase() || '';
  const q = /^(what about|and |which one|tell me more|more details|why|how so|yes|that one)/.test(current) ? `${previous} ${current}` : current;

  if (isInstructionOverride(current) || !isPortfolioQuestion(current, history)) {
    return response('I can help you explore Samad’s public projects, skills, services and contact options. What would you like to know about his work?', ['projects', 'recruiters', 'clients'], ['Show me the strongest projects', 'I am hiring a backend developer', 'I have a project in mind']);
  }
  if (isTermsQuestion(current, history)) return termsReply(current, history);
  if (isContactQuestion(current, history)) return contactReply(current, history);
  if (isCertificationQuestion(current, history)) return certificationReply(current, history);
  if (isRoamAdminQuestion(current, history)) return roamAdminReply(current);
  if (isRoamQuestion(current, history)) return roamReply(current);
  if (isWayrideQuestion(current, history)) {
    return response(`${wayrideOverview} ${wayrideStack} ${wayrideDemo}`, ['wayride', 'wayrideDemo']);
  }
  if (isClasswellQuestion(current, history)) return classwellReply(current);
  const selectedGames = matchingGames(current, history);
  if (selectedGames.length) return gameReply(selectedGames);
  if (/what (?:information|details).{0,35}(?:send|share|provide)|\bproject brief\b/.test(q)) {
    return response(`Samad’s verified contact details:\nEmail: ${contactEmail}\nWhatsApp: ${contactPhone}\n\nYou can also use the contact and LinkedIn buttons below. For a role, include the job description and location. For a project, include your goal, existing system, required features, target timeline and budget range. You review and send the message yourself; this guide does not submit inquiries.`, ['contact', 'email', 'whatsapp', 'linkedin'], ['I have a project in mind', 'Download the CV']);
  }
  if (/\bcv\b|resum[eé]/.test(q)) {
    return response('You can download Samad’s CV below. For a quick technical review, start with the Laravel business application and SHOP.CO API, then explore the Python AI chatbot. Contact Samad to discuss the role and current availability.', ['cv', 'recruiters', 'projects', 'contact'], ['Which project fits a Laravel role?', 'What is his experience?']);
  }
  if (/price|pricing|cost|budget|quote|charge|\brates?\b|قیمت/.test(q)) {
    return response('Published starting prices: landing page $30; business website $75; REST API module $55; limited web application $200; n8n workflow $45; simple AI chatbot integration $100 (all USD). Small fixes start at $10/task; agreed maintenance starts at $35/month for up to four hours. Hosting, deployment, domains, API usage and third-party charges are extra. Final scope, revisions, timing and payment milestones need a written quote from Samad.', ['pricing', 'clients', 'contact'], ['What does an API package include?', 'How do we start a project?']);
  }
  if (/timeline|turnaround|deadline|payment|discount|guarantee|salary|notice period|start date/.test(q)) {
    return response('Delivery dates, payment arrangements and current availability depend on the role or project. The portfolio does not promise a fixed turnaround, salary or discount. Send Samad the scope, priorities and target date so you can agree the details in writing.', ['contact', 'pricing', 'recruiters'], ['How do we start a project?', 'Show relevant projects']);
  }
  if (/test|security|secure|quality|reliab/.test(q)) {
    return response('SHOP.CO is a useful starting point for reviewing backend validation: its public payment tests cover order totals, ownership, webhook signatures, retries and repeated inventory-restoration events. The chatbot also documents account-specific conversation access. Test source is evidence to inspect, not a promise that every test passes or that an application has had a security audit. Ask Samad to walk through the implementation.', ['shopSource', 'aiSource', 'laravelSource', 'contact'], ['Show me SHOP.CO', 'Compare the main projects']);
  }
  if (/experience|\bintern(?:ship)?\b|goproalpha|background/.test(q)) {
    return response('Samad’s CV lists a PHP Developer Internship at GoProAlpha starting August 2024, where he debugged website issues and implemented new PHP functionality. His portfolio also includes personal Laravel, Node.js and Python projects. Review the CV and ask him to explain his contributions. The exact internship end date and current availability should be confirmed directly.', ['about', 'cv', 'recruiters', 'contact'], ['Which projects support a backend role?', 'Show technical skills']);
  }
  if (/compare|strongest|best project|main project|relevant project|which project|recommend.*project/.test(q)) {
    return response('Explore the Laravel business platform for inventory and reporting, SHOP.CO for Node.js commerce workflows, or the Python chatbot for model integrations. Open Roam to compare ride fares without booking. The Roam Admin preview shows how fleet staff track rides and verify payments using sample data. Try Wayride to reserve bus seats with simulated payments. Classwell helps schools manage enrollment and teaching assignments. Login is required for all four roles. Use fictional information only in its demo. The Flask REST endpoint is a separate learning exercise.', ['laravel', 'shop', 'ai', 'roam', 'roamDemo', 'roamAdmin', 'classwell', 'wayride'], ['Show the Laravel project', 'Show me the games', 'Tell me about Roam']);
  }
  if (/hire|hiring|recruit|job|role|career|available|availability|remote|نوکری/.test(q)) {
    return response('For junior backend or full-stack hiring, review Samad’s Laravel business application and SHOP.CO Node.js API first. His Python chatbot adds evidence of AI API integration. He is based in Karachi and open to local and remote opportunities; confirm current availability with him. The recruiter section, CV and source code provide a good starting point.', ['recruiters', 'cv', 'laravel', 'shop', 'contact'], ['What is his experience?', 'Compare the main projects']);
  }
  if (/laravel|\bphp\b|inventory|report|employee/.test(q)) {
    return response('The Laravel Business & E-commerce Platform is Samad’s main PHP project. It brings together products, orders, inventory, sales reporting, employee workflows, PDF generation and spreadsheet exports using Laravel 12, Livewire and Blade. Review the case study and source, then discuss the modules relevant to your role or project. It is presented as a personal demonstration.', ['laravel', 'laravelSource', 'contact'], ['How is the project tested?', 'I need a business dashboard']);
  }
  if (/shop\.?co|node|express|e.?commerce|cart|order|stripe/.test(q)) {
    return response('SHOP.CO API demonstrates a Node.js and Express commerce backend with MongoDB and Mongoose. It covers the catalog, authentication, carts, orders, coupons, reviews and Stripe integration. Explore the case study, source and public product endpoint. Live payment reliability and production traffic are not claimed.', ['shop', 'shopDemo', 'shopSource'], ['How is the project tested?', 'I am hiring a backend developer']);
  }
  if (/chatbot|groq|gemini|\bai\b|machine.learning|data.scien|agent/.test(q)) {
    return response('Samad’s personal AI chatbot uses Python, Flask, Groq, Gemini and MongoDB. Visitors can review provider selection, saved conversations and fallback behavior in its case study and source. His current focus is practical AI integrations while developing broader AI and automation skills. The portfolio does not claim model-training, production RAG or senior ML experience.', ['ai', 'aiSource', 'skills', 'contact'], ['Can he add a chatbot to my website?', 'What are the starting prices?']);
  }
  if (/n8n|workflow|automati/.test(q)) {
    return response('Samad offers narrowly scoped n8n workflows and Python/API integration work. The published starter scope is one workflow connecting up to two services, with basic error handling, testing, an export and setup notes. Describe the repetitive task, the systems involved and any approval steps so he can assess a suitable approach. Larger or sensitive workflows require a separate scope.', ['clients', 'pricing', 'contact'], ['What are the starting prices?', 'How do we start a project?']);
  }
  if (/skill|stack|technology|technologies|python|flask|database|react|tool/.test(q)) {
    return response('Samad’s foundation is PHP/Laravel and backend development. His toolkit also includes Node.js/Express, Python/Flask, REST APIs, MySQL, MongoDB, Git and testing, with React/Blade and CSS frameworks for interfaces. AI API integrations and n8n are developing areas. Project code and the CV give context for the level of experience in each skill.', ['skills', 'projects', 'cv'], ['Which project fits a Laravel role?', 'Tell me about the AI chatbot']);
  }
  if (/client|service|build|business|website|web.?app|dashboard|project in mind|start.*project|deliver|maintenance|support|api package/.test(q)) {
    return response('For a client project, start with the business task: a Laravel feature or dashboard, a small API integration, a website, or a defined automation. Browse the related project examples and service scopes, then share your goal, current technology, target date and budget with Samad. Scope, revisions, milestones and handover are agreed before work starts.', ['clients', 'pricing', 'projects', 'contact'], ['Show the Laravel project', 'What are the starting prices?', 'How can I contact Samad?']);
  }
  return response('Welcome! Samad is a backend and full-stack developer in Karachi working with Laravel, Node.js and Python. I can guide you to relevant projects, explain his services, point you to the CV or help you prepare a useful inquiry. Are you exploring a role, a client project or his technical work?', ['recruiters', 'clients', 'projects', 'cv'], ['I am hiring a backend developer', 'I have a project in mind', 'Compare the main projects']);
}

export const guideReply = getGuideResponse;
