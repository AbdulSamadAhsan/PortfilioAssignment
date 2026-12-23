# Samad’s developer portfolio

A responsive portfolio for Syed Abdul Samad Ahsan, with separate recruiter and client journeys, three engineering case studies, public project evidence, scoped services and a Gemini-powered visitor assistant.

**Live site:** https://developer-portfolio-pi-sooty.vercel.app/

## Run locally

Use Node.js 24 or 26. No npm dependencies, database, Docker or Redis are required.

```sh
cd developer-portfolio
npm run dev
```

Open http://localhost:8000. The local development server serves the static portfolio and the `/api/chat` function. Without an API key, the assistant works as an explicitly labelled portfolio guide using curated public facts.

For local AI development, copy `.env.example` to `.env.local`, add a Gemini key privately and restart the server. `.env.local` is ignored by Git. Never paste a credential into an HTML or JavaScript file, commit it, or put it into a browser-visible variable.

## Verify

```sh
npm run check
npm test
```

The backend tests mock Gemini. They do not spend provider credits or establish that a particular production key, model or quota is available. The public projects linked from the portfolio have their own test suites; these portfolio tests do not verify those applications.

## Deployment

The connected Vercel project is `developer-portfolio`, with **Root Directory** set to `developer-portfolio` and the **Other** framework preset. The site uses ordinary static files plus a Node.js function at `api/chat.js`.

Configure these variables in Vercel for the environments where AI should be available:

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Server-only credential. Use a sensitive environment variable; never publish its value. |
| `GEMINI_MODEL` | Defaults to `gemini-3.5-flash-lite`; choose a currently supported model available to the key. |
| `ASSISTANT_AI_ENABLED` | Optional: set `false` to keep the portfolio guide while disabling model calls. |

Redeploy after changing an environment variable. The model’s free-tier availability and quotas depend on the connected Google project; an API key alone does not guarantee access or make every request free.

## Assistant behavior

- Questions are answered from the public facts in `lib/portfolio-knowledge.js`. Keep this file and the visible portfolio aligned when updating experience, projects, commercial terms or contact details.
- Specific contact questions return only the requested email, WhatsApp/phone number or LinkedIn URL. Generic contact requests show all available contact options. The widget answers these locally; the API also returns them before provider calls and AI request limits.
- Terms and conditions questions use a concise summary of the published `#terms` section, with focused replies for payment, refund/cancellation, revisions, ownership and support. They also work without Gemini. Keep the shared summaries aligned with the published terms when either changes.
- Certification questions, including casual wording such as “certification he did,” use the two published training certificates. Visitors can ask about NexSkill or WebEducatorz separately and open the supplied certificate files. Short follow-ups retain the certificate context. These answers are local and available without Gemini; unknown dates, degrees and other credentials are not invented.
- The browser uses `GET /api/chat` to discover the current mode and `POST /api/chat` for a question with a short conversation history.
- Gemini receives only the public portfolio context and the visitor’s bounded conversation. The assistant cannot browse, invoke tools, submit a lead, make a booking, send a message or agree commercial terms.
- Provider credentials stay on the server and are sent to Google in the request header. The client never receives them.
- Answers render as text. Navigation links come from an exact allowlist in the knowledge module, independently of model output.
- With no key, a provider error, a timeout or a request limit, visitors receive a clearly labelled guide response and useful project/contact links. The UI never presents this deterministic fallback as a live AI answer.
- Conversations stay in page memory, with no chat database or browser storage. The application does not log questions or provider bodies. Hosting and Google provider policies still apply.

### Usage controls

Questions, history, request size, response length and provider duration are capped. Each accepted AI request makes at most one model call, with no automatic retries, browsing or paid tool calls. Obvious off-topic and instruction-override requests use the guide without calling Gemini.

The in-memory rate limiter is **best effort per function instance**. It is not a global spend cap: autoscaling, multiple regions and redeployments do not share its counts. Configure suitable Google project quotas and billing controls before using a paid key. To pause model usage, set `ASSISTANT_AI_ENABLED=false` and redeploy.

## Portfolio content and inquiries

The [Games filter](https://developer-portfolio-pi-sooty.vercel.app/#games) shows Escape City, Shark Escape, Skyhop and Midnight Mart. Each Play link opens the published game in a new tab. The previews are 896 × 504 WebP screenshots in `games/`. Keep the card links in `index.html` and the guide links in `lib/portfolio-knowledge.js` in sync.

The featured projects are the Laravel business application, SHOP.CO API and Python multi-model chatbot. The small Flask endpoint is presented separately as a learning exercise. Personal projects are not presented as paid client deliveries, and unexecuted test sources are not advertised as passing results.

The inquiry builder helps visitors describe a role or project without overwriting their edited message. Email submissions are sent to the portfolio owner through the Resend API; WhatsApp still opens a draft. The assistant cannot send inquiries.\n\nSet sensitive RESEND_API_KEY (sending-only) and CONTACT_FROM (verified sender, e.g. Portfolio <inquiries@your-domain.example>) in Vercel preview and production before deploying. The API sends HTML and plain text, uses the visitor address as Reply-To, and adds a server-generated Pakistan timestamp. A successful response confirms provider acceptance, not inbox delivery. Verify actual receipt before production promotion. Basic spam controls include origin checking, bounded input, honeypot and best-effort per-instance rate limiting; this is not a global spam or spend cap. Configure provider quotas and consider a server-verified CAPTCHA or durable global limit for higher traffic. No submission database is used; email data is processed by the provider and inbox.

## Files

- `index.html`: primary content, existing base styles and essential page interactions.
- `enhancements.css` / `enhancements.js`: recruiter/client journeys, project presentation and inquiry preparation.
- `assistant.css` / `assistant.js`: responsive visitor assistant and accessible interactions.
- `lib/portfolio-knowledge.js`: public facts, guide answers and safe navigation links.
- `api/chat.js`: Gemini integration, validation, request limits and safe fallback.
- `tests/chat.test.js`: mocked backend and knowledge checks.
- `scripts/dev-server.js`: local development server; not a production entry point.

## Official API references

- https://aistudio.google.com/docs/models/gemini-3.5-flash-lite
- https://ai.google.dev/api/generate-content
- https://vercel.com/docs/functions/configuring-functions/runtime
