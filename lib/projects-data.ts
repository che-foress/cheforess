import type { ProjectCaseStudy } from "@/lib/projects-types";

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: "payunit-loyalty",
    slug: "payunit-loyalty-api",
    image: "/case-studies/pangea.png",
    category: "Backend & APIs",
    title: "PayUnit Loyalty Programme API",
    description:
      "Modular rewards ledger and merchant transaction service built to process points accrual, redemptions, and partner callbacks reliably.",
    techStack: ["NestJS", "Node.js", "PostgreSQL", "TypeScript"],
    focus: "API Architecture",
    myRole:
      "Backend Developer Intern — implemented NestJS feature modules, DTO payload validation, relational PostgreSQL interactions, and API endpoint testing.",
    duration: "2026 · Internship Collaboration (Common Factor)",
    status: "Completed",
    architectureSummary:
      "Structured NestJS modules with DTO payload validation, relational foreign-key constraints in PostgreSQL, and GitLab CI pipeline verification.",
    outcomeSummary:
      "Delivered consistent REST contracts shared cleanly across web and mobile client teams.",
    overview:
      "The PayUnit Loyalty Programme is a merchant-facing and customer-facing rewards platform developed collaboratively at Common Factor. Its goal is to let participating merchants reward customer activity with loyalty points and allow users to redeem points through structured, verifiable transactions without manual reconciliation.",
    problem:
      "Handling loyalty balances across multiple merchants creates serious data-integrity risks if points accrual, redemption deductions, and payment callbacks are not validated strictly. Without strong schema constraints and standardized REST DTO contracts, mobile and web clients quickly drift out of sync or allow inconsistent balance updates.",
    solution:
      "The backend was organized around domain-focused NestJS modules backed by PostgreSQL relational tables. Incoming requests are validated at the controller boundary using typed TypeScript DTOs before hitting transactional service methods that verify customer eligibility, merchant configuration, and ledger state transitions.",
    keyFeatures: [
      {
        title: "Points Accrual",
        description:
          "Computes and records earned loyalty points against eligible merchant transactions with deterministic balance tracking.",
      },
      {
        title: "Rewards Redemption",
        description:
          "Verifies sufficient balance and reward rules prior to committing point deductions inside transactional database flows.",
      },
      {
        title: "Merchant Transactions",
        description:
          "Tracks transaction lifecycles per merchant account so frontend dashboards can display reliable activity histories.",
      },
      {
        title: "Partner Callbacks",
        description:
          "Handles asynchronous confirmation callbacks from external payment flows to finalize pending loyalty events.",
      },
      {
        title: "Transaction Validation",
        description:
          "Enforces payload structure, referential integrity, and state rules before writing mutations to PostgreSQL.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Layered NestJS modular architecture connecting web and mobile clients to a transactional PostgreSQL ledger and partner callback handlers.",
      nodes: [
        {
          layer: "Client Interfaces",
          component: "Web & Mobile Clients",
          role: "Consume typed REST endpoints for loyalty balances, merchant activity, and redemptions.",
        },
        {
          layer: "Transport & Validation",
          component: "NestJS Controllers + DTO Pipes",
          role: "Parse payloads, enforce class-validator schemas, and guard authenticated routes.",
        },
        {
          layer: "Domain Logic",
          component: "Loyalty, Merchant & Callback Services",
          role: "Execute accrual/redemption rules, verify state transitions, and isolate domain boundaries.",
        },
        {
          layer: "Persistence",
          component: "PostgreSQL Relational Store",
          role: "Enforces foreign-key integrity across merchants, customers, rewards, and transaction ledgers.",
        },
      ],
      communication:
        "Web (Vite.js / React) and mobile (Flutter / React Native) clients communicate with the NestJS backend over JSON REST APIs with consistent response envelopes and error codes.",
      apiStructure: [
        "Feature-modular NestJS controllers grouped by merchants, loyalty accounts, rewards, and callbacks",
        "Strict request DTO validation at route boundaries using TypeScript interfaces and validation decorators",
        "Shared error shape and status semantics documented for frontend integration teams",
      ],
      databaseRelationships: [
        "Merchants link one-to-many to loyalty rules and recorded merchant transactions",
        "Customer loyalty accounts connect to immutable point-ledger entries for accruals and redemptions",
        "Relational foreign keys prevent orphaned transactions or unlinked reward claims",
      ],
      authAndSecurity:
        "Route guards restrict merchant administrative operations and validate request context before service execution.",
      externalIntegrations: [
        "Payment / partner callback endpoints for reconciling external transaction confirmations",
        "GitLab CI pipeline checks verifying TypeScript compilation and automated build health",
      ],
    },
    technicalContributions: [
      "Developed backend NestJS modules, controllers, and service methods for core loyalty and transaction workflows.",
      "Implemented DTO payload validation rules so malformed client payloads fail early with predictable error messages.",
      "Structured PostgreSQL entity relationships and queries to keep balance mutations traceable across tables.",
      "Collaborated with frontend engineers using Vite.js, React Native, and Flutter to align API contracts and resolve integration mismatches.",
      "Participated in GitLab merge request workflows, debugging endpoint edge cases surfaced during team QA.",
    ],
    challenges: [
      {
        challenge:
          "Asynchronous partner callbacks arriving out of order or referencing transactions already processed.",
        investigation:
          "Traced callback payloads alongside persisted transaction state transitions to identify duplicate or late state updates.",
        solution:
          "Added explicit state-transition checks in the service layer so already-finalized transactions cannot trigger repeat point awards.",
        lesson:
          "Never treat webhook or callback delivery as strictly once-and-in-order; always enforce idempotent state transitions in the database layer.",
      },
      {
        challenge:
          "Aligning REST payloads cleanly across web, Flutter, and React Native teams moving in parallel.",
        investigation:
          "Found minor shape assumptions differing between mobile and web consumers during endpoint integration.",
        solution:
          "Standardized DTO field naming, validation errors, and endpoint documentation before frontend screen binding.",
        lesson:
          "Early contract clarity saves hours of downstream integration debugging across multi-client teams.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Modular NestJS loyalty service with points accrual and redemption flows",
        "Typed DTO validation and relational PostgreSQL persistence",
        "Callback handling and documented REST endpoints for client integration",
      ],
      completedIntegrations: [
        "Integrated REST contracts with collaborative web and mobile frontends",
        "GitLab CI workflow checks on backend merge requests",
      ],
      deploymentStatus:
        "Delivered within the Common Factor internship team environment (internal repository; private production deployment).",
      futureImprovements: [
        "Automated replay testing for concurrent redemption race conditions",
        "Granular webhook audit dashboard for partner callback inspection",
      ],
    },
    videoIntro:
      "A recorded walkthrough covering the PayUnit Loyalty modular NestJS layout, relational ledger design, and how accrual, redemption, and callback validation operate end to end.",
    chapters: [
      { timestamp: "00:00", seconds: 0, title: "Project Introduction" },
      { timestamp: "01:30", seconds: 90, title: "The Problem" },
      { timestamp: "03:20", seconds: 200, title: "System Architecture" },
      { timestamp: "06:10", seconds: 370, title: "API Demonstration" },
      { timestamp: "09:00", seconds: 540, title: "Challenges & Lessons" },
    ],
    relatedSlugs: [
      "webhook-notification-bridge",
      "tenant-billing-portal",
      "realtime-inventory-sync",
    ],
  },
  {
    id: "maritime-rfq-ops",
    slug: "maritime-rfq-ops",
    image: "/case-studies/wintax.png",
    category: "Automation & Workflows",
    title: "Maritime RFQ & Quotation Pipeline",
    description:
      "Automated correspondence tracking and vessel supply quotation builder designed to replace manual spreadsheet handoffs.",
    techStack: ["Python", "Django", "PostgreSQL", "Next.js"],
    focus: "Workflow Automation",
    myRole:
      "Fullstack Developer — designed the data model, Django REST workflows, automated follow-up reminders, and Next.js operator dashboard.",
    duration: "Operations Tooling Build",
    status: "Completed",
    architectureSummary:
      "Django REST backend managing supplier line items, automated status reminders, and PDF-ready quotation exports for operations staff.",
    outcomeSummary:
      "Reduced repetitive email follow-ups and standardized vessel order turnaround tracking.",
    overview:
      "Built directly from real-world maritime mail and logistics coordination experience at Che Logistics Maritime Services. The system turns scattered vessel Requests for Quotations (RFQs), supplier price sheets, and delivery correspondence into one structured operational workflow.",
    problem:
      "Managing maritime RFQs through ad-hoc spreadsheets and email threads causes missed follow-ups, duplicated line-item entry across commercial quotations, and weak visibility into supplier response status when vessel port calls are time-critical.",
    solution:
      "Structured a Django and PostgreSQL workflow engine paired with a clean Next.js dashboard. Every incoming RFQ captures vessel reference, supply line items, assigned suppliers, quotation revisions, and SLA reminder dates in a single relational pipeline.",
    keyFeatures: [
      {
        title: "Structured RFQ Intake",
        description:
          "Captures vessel name, port schedule, and categorized supply items in normalized tables instead of copy-pasted sheets.",
      },
      {
        title: "Supplier Quote Comparison",
        description:
          "Tracks multiple vendor unit prices and lead times side by side before generating commercial client quotations.",
      },
      {
        title: "Automated Follow-Up Queue",
        description:
          "Flags pending supplier quotes approaching deadline so coordinators never miss port dispatch windows.",
      },
      {
        title: "Quotation Export & Status History",
        description:
          "Generates consistent commercial quotation summaries with clear revision states from Draft to Dispatched.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Next.js operator UI communicating with a Django REST API backed by PostgreSQL and a scheduled reminder worker.",
      nodes: [
        {
          layer: "Operator UI",
          component: "Next.js App Router Dashboard",
          role: "Provides searchable RFQ boards, line-item editors, and commercial quote previews.",
        },
        {
          layer: "Application API",
          component: "Django REST Framework",
          role: "Validates quotation calculations, enforces workflow transitions, and exposes filterable endpoints.",
        },
        {
          layer: "Automation Layer",
          component: "Deadline Reminder Job",
          role: "Scans pending supplier RFQs and surfaces overdue follow-ups automatically.",
        },
        {
          layer: "Database",
          component: "PostgreSQL",
          role: "Stores RFQs, line items, supplier responses, quotation versions, and delivery logs.",
        },
      ],
      communication:
        "Operators interact with the Next.js workspace over authenticated JSON endpoints served by Django REST Framework.",
      apiStructure: [
        "Resource endpoints for `/rfqs`, `/quotations`, `/suppliers`, and `/reminders`",
        "Server-side line-item total calculations to prevent client rounding drift",
      ],
      databaseRelationships: [
        "One RFQ maps to multiple supply line items and multiple vendor quote responses",
        "Each commercial quotation stores immutable line-item snapshots once marked sent",
      ],
      authAndSecurity:
        "Session/token role verification separating operations coordinators from read-only status viewers.",
      externalIntegrations: [
        "Structured email notification templates for outgoing supplier RFQ follow-ups",
      ],
    },
    technicalContributions: [
      "Modeled the entire domain schema based on prior first-hand experience handling maritime RFQs and vessel supply dispatches.",
      "Built Django models, serializers, permission classes, and server-side quotation total verification.",
      "Created the responsive Next.js operator interface for rapid line-item entry and supplier status filtering.",
    ],
    challenges: [
      {
        challenge:
          "Supplier price updates arriving mid-negotiation would overwrite historical sent quotation numbers.",
        investigation:
          "Recognized that referencing live mutable supplier prices from already-issued client quotes broke auditability.",
        solution:
          "Separated mutable vendor quote drafts from immutable commercial quotation snapshots generated at send time.",
        lesson:
          "Operational pricing tools need append/snapshot semantics rather than in-place mutation of historical quotes.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "End-to-end RFQ intake, supplier comparison, and commercial quote state machine",
        "Overdue supplier follow-up highlighting and clean printable quotation summaries",
      ],
      completedIntegrations: [
        "Django REST API integrated seamlessly with Next.js frontend and PostgreSQL",
      ],
      deploymentStatus:
        "Completed engineering build based on domain workflow specifications.",
      futureImprovements: [
        "Direct IMAP inbound email parsing to auto-link supplier PDFs to open RFQs",
      ],
    },
    chapters: [
      { timestamp: "00:00", seconds: 0, title: "Maritime Workflow Overview" },
      { timestamp: "01:45", seconds: 105, title: "Replacing Spreadsheet Handoffs" },
      { timestamp: "03:30", seconds: 210, title: "Django Schema & Snapshot Model" },
    ],
    relatedSlugs: [
      "ci-release-checklist-bot",
      "tenant-billing-portal",
      "payunit-loyalty-api",
    ],
  },
  {
    id: "cross-platform-field-client",
    slug: "cross-platform-field-client",
    image: "/case-studies/golf-orbit.png",
    category: "Cross-Platform Mobile",
    title: "Unified Field Operations Client",
    description:
      "Cross-platform mobile prototype synchronizing real-time task updates and offline-tolerant status logs with a central REST backend.",
    techStack: ["Flutter", "React Native", "TypeScript", "REST API"],
    focus: "Mobile Engineering",
    myRole:
      "Mobile & API Integration Engineer — implemented cross-platform UI views, local state persistence, and REST sync routines.",
    duration: "Cross-Platform Prototype",
    status: "Prototype",
    architectureSummary:
      "Shared API contract definitions paired with responsive mobile views and optimistic local state synchronization.",
    outcomeSummary:
      "Validated rapid feature parity across Android and web interfaces using one backend service.",
    overview:
      "A cross-platform engineering study and functional prototype evaluating shared REST API consumption across Flutter and React Native clients for field technicians working in intermittent connectivity environments.",
    problem:
      "Field operations teams often lose task status updates when mobile signal drops inside warehouses or port zones, leading to repeated uploads or conflicting task states.",
    solution:
      "Paired a single backend REST contract with optimistic local action queues on the client, reconciling pending status transitions sequentially when network connectivity returns.",
    keyFeatures: [
      {
        title: "Offline-Tolerant Action Queue",
        description:
          "Queues task status changes locally with client timestamps when connectivity is interrupted.",
      },
      {
        title: "Single Backend Contract",
        description:
          "Both Flutter and React Native builds target identical JSON response and validation shapes.",
      },
      {
        title: "Clear Sync State Indicators",
        description:
          "Displays pending, synced, and retryable states cleanly in the mobile task feed.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Cross-platform mobile clients syncing queued mutations to a stateless REST backend.",
      nodes: [
        {
          layer: "Mobile Client",
          component: "Flutter / React Native Views",
          role: "Render task lists, capture field updates, and show real-time sync indicators.",
        },
        {
          layer: "Local Cache",
          component: "Queued Mutation Store",
          role: "Persists unsent state updates safely across brief drops in connectivity.",
        },
        {
          layer: "Backend Sync",
          component: "REST Task Sync API",
          role: "Validates client timestamps, deduplicates retries, and commits authoritative task states.",
        },
      ],
      communication:
        "JSON over HTTPS with client-generated action IDs for safe retry handling.",
      apiStructure: [
        "GET `/tasks` for incremental feed refresh",
        "POST `/tasks/:id/events` accepting idempotent client event IDs",
      ],
      databaseRelationships: [
        "Tasks have ordered event histories keyed by unique client event IDs",
      ],
      authAndSecurity:
        "Bearer token session refresh with safe queue pause when tokens expire.",
      externalIntegrations: [],
    },
    technicalContributions: [
      "Built the mobile screen layouts and navigation flows in both Flutter and React Native.",
      "Implemented local retry queueing so intermittent network drops do not drop user edits.",
      "Verified API serialization edge cases across Dart and TypeScript models.",
    ],
    challenges: [
      {
        challenge:
          "Handling duplicate submissions when a user taps submit right as a weak cellular connection stalls.",
        investigation:
          "Simulated network timeouts mid-POST and observed the server receiving the original payload while the client assumed failure.",
        solution:
          "Attached a deterministic client UUID per mutation so repeated sync attempts become safe no-ops on the server.",
        lesson:
          "Mobile reliability starts with idempotent endpoints rather than hoping requests never time out.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Interactive task feed, detail drawer, and offline queue prototype",
        "Verified cross-platform parity against a unified JSON schema",
      ],
      completedIntegrations: [
        "REST API synchronization with idempotent retry keys",
      ],
      deploymentStatus:
        "Working engineering prototype used to benchmark mobile architecture trade-offs.",
      futureImprovements: [
        "Background OS sync scheduling for large photo attachments",
      ],
    },
    chapters: [
      { timestamp: "00:00", seconds: 0, title: "Prototype Goals" },
      { timestamp: "01:20", seconds: 80, title: "Offline Queue & Idempotency" },
    ],
    relatedSlugs: [
      "payunit-loyalty-api",
      "realtime-inventory-sync",
      "webhook-notification-bridge",
    ],
  },
  {
    id: "modular-portfolio-cms",
    slug: "modular-portfolio-cms",
    image: "/case-studies/workshop.png",
    category: "Fullstack Web",
    title: "Dynamic Portfolio & Journal CMS",
    description:
      "Tag-cached Next.js publishing platform managing expertise modules, custom technology logos, dev logs, and video episodes.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    focus: "Fullstack Systems",
    myRole:
      "Sole Fullstack Engineer & Designer — architected the Next.js App Router application, dashboard CMS actions, JSON stores, video player, and animations.",
    duration: "2026 · Ongoing Production System",
    status: "Completed",
    liveDemoUrl: "/expertise",
    architectureSummary:
      "Server Actions with Next.js Cache Components tag revalidation, atomic JSON persistence, and GSAP ScrollTrigger transitions.",
    outcomeSummary:
      "Enabled instant publishing and section reordering without hardcoding portfolio updates.",
    overview:
      "My personal engineering platform built to unify project case studies, customizable technical expertise modules, a structured Dev Logs journal, and a cinematic Video Journal — all editable through dedicated dashboard tools without manually touching source code.",
    problem:
      "Static developer portfolios go stale quickly because every new technology, dev log, or video reflection requires code edits and manual redeploys.",
    solution:
      "Built Next.js 16 Cache Components (`'use cache'` + `cacheTag` + `updateTag`) paired with atomic file-backed stores, upload endpoints for custom logos and video thumbnails, and Server Actions so dashboard changes reflect live immediately.",
    keyFeatures: [
      {
        title: "Tag-Cached CMS Stores",
        description:
          "Uses Next.js cache tags so public pages serve fast cached renders and refresh automatically after dashboard edits.",
      },
      {
        title: "Three-Level Case Study Experience",
        description:
          "Guides visitors smoothly from project cards -> slide-over quick view sidebar -> full architectural deep dives.",
      },
      {
        title: "Video Journal & Episode Detail Pages",
        description:
          "Supports YouTube, Vimeo, and native HTML5 video with accessible modal playback and dedicated `/journal/[slug]` URLs.",
      },
      {
        title: "Dev Logs & Expertise Manager",
        description:
          "Supports Problem -> Solution entries, custom SVG/PNG tech logo uploads, and reordering from `/dashboard/*`.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Next.js App Router SSR/PPR frontend backed by Server Actions, tagged server caches, and atomic local JSON stores.",
      nodes: [
        {
          layer: "Presentation",
          component: "React 19 + Motion + GSAP + Lenis",
          role: "Delivers smooth scrolling, staggered reveals, and responsive white editorial layouts.",
        },
        {
          layer: "Routing & Caching",
          component: "Next.js 16 Cache Components",
          role: "Streams Suspense boundaries and invalidates static routes selectively via cacheTag / updateTag.",
        },
        {
          layer: "Mutations & Uploads",
          component: "Server Actions + Route Handlers",
          role: "Validate form payloads and safely persist thumbnails, logos, and structured records.",
        },
        {
          layer: "Persistence",
          component: "Atomic Temp-Write JSON Stores",
          role: "Prevents partial file corruption during concurrent writes via temp file + atomic rename.",
        },
      ],
      communication:
        "Public views render from tagged server cache functions; dashboard mutations trigger Server Actions or typed JSON endpoints and immediately invalidate matching tags.",
      apiStructure: [
        "`/api/expertise` & `/api/expertise/upload-logo` for skills and custom icon management",
        "`/api/dev-logs` for Problem -> Solution engineering notes",
        "`/api/journal` & `/api/journal/upload-thumbnail` for Beyond the Code episodes",
      ],
      databaseRelationships: [
        "Expertise categories map cleanly to ordered technology badges and workflow explorations",
        "Video journal episodes resolve slugs cleanly to `/journal/[slug]` pages with prev/next/related links",
      ],
      authAndSecurity:
        "Path sanitization on uploaded assets and strict server-side type validation on all CMS mutations.",
      externalIntegrations: [
        "YouTube-nocookie and Vimeo privacy-enhanced video embedding alongside native HTML5 video",
      ],
    },
    technicalContributions: [
      "Engineered the end-to-end Next.js 16 application structure, custom components, and responsive design system.",
      "Implemented the Lenis smooth-scroll locking pattern across overlays, modals, and slide-over drawers.",
      "Built the custom HTML5/YouTube/Vimeo video player and multi-tier CMS data stores.",
    ],
    challenges: [
      {
        challenge:
          "Lenis smooth scroll intercepting wheel events over modals and slide-over drawers, causing the background website to scroll.",
        investigation:
          "Observed that Lenis attaches global wheel listeners on the window regardless of native CSS `overflow: hidden` on `body`.",
        solution:
          "Used `useLenis()` to pause smooth scrolling (`lenis.stop()`) while overlays are open and marked scrollable containers with `data-lenis-prevent` + `overscroll-contain`.",
        lesson:
          "When using custom smooth-scrolling libraries, overlay focus/scroll management must explicitly coordinate with the scroller instance.",
      },
      {
        challenge:
          "Next.js 16 Cache Components rejecting uncached dynamic data reads outside Suspense boundaries during `next build`.",
        investigation:
          "Inspected Next.js 16 build diagnostics showing strict PPR rules when accessing uncached params or dynamic stores.",
        solution:
          "Separated static shell wrappers from async body components wrapped in `<Suspense>` paired with `'use cache'` and `cacheTag`.",
        lesson:
          "Designing clean server boundaries from the start unlocks instant static shells without sacrificing dynamic CMS updates.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Live Expertise, Dev Logs, Video Journal, and 3-Level Case Studies architecture",
        "Zero-downtime Next.js production build verified across 30+ generated routes",
      ],
      completedIntegrations: [
        "GSAP ScrollTrigger, Motion animations, Lenis scrolling, and modular dashboard CMS routes",
      ],
      deploymentStatus:
        "Active portfolio platform currently running and maintained continuously.",
      futureImprovements: [
        "Consolidate Expertise, Dev Logs, Journal, and Projects under one unified dashboard shell",
      ],
    },
    chapters: [
      { timestamp: "00:00", seconds: 0, title: "Portfolio Architecture" },
      { timestamp: "02:00", seconds: 120, title: "Cache Components & CMS Stores" },
    ],
    relatedSlugs: [
      "payunit-loyalty-api",
      "tenant-billing-portal",
      "ci-release-checklist-bot",
    ],
  },
  {
    id: "webhook-notification-bridge",
    slug: "webhook-notification-bridge",
    image: "/case-studies/inkey-list.png",
    category: "Systems Integration",
    title: "Idempotent Webhook & Alert Bridge",
    description:
      "Event-ingestion service verifying third-party webhook signatures, deduplicating retries, and routing team alerts reliably.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Webhooks"],
    focus: "API Integration",
    myRole:
      "Backend Developer — designed HMAC verification middleware, MongoDB deduplication keys, and retry dispatch logic.",
    duration: "Systems Integration Module",
    status: "Completed",
    architectureSummary:
      "Fast HMAC signature verification, event-ID deduplication store, and asynchronous retry queue for downstream delivery.",
    outcomeSummary:
      "Eliminated duplicate alert triggers during upstream provider retry storms.",
    overview:
      "A lightweight event ingestion middleware built to sit between third-party SaaS/payment webhooks and internal team notification targets, ensuring external retries never trigger duplicate downstream actions.",
    problem:
      "Third-party webhook senders routinely retry delivery if downstream receivers respond slowly or experience transient errors, causing duplicate alerts and noisy incident channels.",
    solution:
      "Built an Express.js ingestion endpoint that validates raw-body HMAC signatures first, checks an indexed event-ID store in MongoDB atomically, acknowledges the upstream provider immediately, and dispatches alerts asynchronously.",
    keyFeatures: [
      {
        title: "Timing-Safe Signature Check",
        description:
          "Verifies raw request bodies against provider HMAC secrets using constant-time comparison.",
      },
      {
        title: "Atomic Event Deduplication",
        description:
          "Uses unique MongoDB index constraints on upstream event IDs to drop duplicate deliveries cleanly.",
      },
      {
        title: "Fast 2xx Acknowledgment",
        description:
          "Decouples downstream HTTP alert formatting from webhook acknowledgment timing.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Provider Webhooks -> Express Raw-Body Verifier -> MongoDB Unique Event Store -> Downstream Notification Dispatcher.",
      nodes: [
        {
          layer: "Ingress",
          component: "Express Raw-Body Middleware",
          role: "Captures unparsed byte stream before JSON parsing so HMAC hashes match exactly.",
        },
        {
          layer: "Deduplication",
          component: "MongoDB Event Index",
          role: "Enforces uniqueness on `(provider, eventId)` keys with TTL cleanup.",
        },
        {
          layer: "Dispatcher",
          component: "Retry-Aware Formatter",
          role: "Transforms verified event payloads into structured team alerts.",
        },
      ],
      communication:
        "HTTPS inbound webhooks verified via headers and dispatched downstream via asynchronous HTTP requests.",
      apiStructure: [
        "`POST /webhooks/:provider` with raw-body verification and fast JSON ack",
        "`GET /events/recent` for debugging delivery status",
      ],
      databaseRelationships: [
        "Indexed event records track `eventId`, `provider`, `status`, `attempts`, and expiration TTL",
      ],
      authAndSecurity:
        "Rejects unsigned or replay-expired timestamps using `crypto.timingSafeEqual`.",
      externalIntegrations: [
        "Outbound webhook notifications to internal team messaging channels",
      ],
    },
    technicalContributions: [
      "Configured Express raw-buffer capture alongside standard JSON routes without breaking body parsing.",
      "Implemented unique-key deduplication and bounded exponential retry backoff for downstream delivery.",
    ],
    challenges: [
      {
        challenge:
          "Express's global JSON middleware mutating whitespace before signature verification, invalidating valid HMAC hashes.",
        investigation:
          "Compared the raw request bytes against `JSON.stringify(req.body)` and noticed key-spacing differences.",
        solution:
          "Preserved `req.rawBody` via `express.json({ verify })` exclusively on webhook endpoints.",
        lesson:
          "Always verify cryptographic webhook signatures against the exact raw HTTP byte payload.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Signature-verified webhook receiver with atomic duplicate suppression",
        "Structured event log inspection for troubleshooting failed deliveries",
      ],
      completedIntegrations: [
        "Express.js ingestion pipeline connected to MongoDB unique indexes",
      ],
      deploymentStatus: "Completed backend integration service.",
      futureImprovements: [
        "Dead-letter replay button in dashboard UI",
      ],
    },
    relatedSlugs: [
      "payunit-loyalty-api",
      "realtime-inventory-sync",
      "ci-release-checklist-bot",
    ],
  },
  {
    id: "structured-llm-triage",
    slug: "structured-llm-triage",
    image: "/case-studies/hormel-foods.png",
    category: "AI & Intelligent Systems",
    title: "Structured Document Triage Engine",
    description:
      "AI-assisted classification pipeline extracting action items and urgency tags from inbound client requests into typed JSON schemas.",
    techStack: ["Python", "TypeScript", "Next.js", "LLM APIs"],
    focus: "AI Workflows",
    myRole:
      "AI Systems Engineer — built schema validation, confidence thresholds, and fallback routing into a clean Next.js review UI.",
    duration: "Applied AI Experiment",
    status: "Prototype",
    architectureSummary:
      "Schema-validated prompt pipeline paired with deterministic fallback routing and a human-in-the-loop review queue.",
    outcomeSummary:
      "Cut initial request categorization time while preserving strict schema guarantees.",
    overview:
      "An intelligent intake service exploring how LLM classification can assist operations coordinators without letting unstructured model text corrupt downstream databases.",
    problem:
      "Free-form client messages arrive with mixed urgency, missing references, and varied formatting. Calling raw LLM completions without schema enforcement produces unpredictable JSON keys and hallucinated categories.",
    solution:
      "Paired structured output constraints with strict runtime schema validation and confidence routing: high-confidence extractions pre-fill intake forms, while ambiguous requests route directly to human triage with highlighted uncertainty.",
    keyFeatures: [
      {
        title: "Strict JSON Schema Enforcement",
        description:
          "Validates every model response programmatically before persisting fields or suggesting tags.",
      },
      {
        title: "Confidence-Based Routing",
        description:
          "Routes low-confidence extractions straight to manual review instead of guessing silently.",
      },
      {
        title: "Human-in-the-Loop Override",
        description:
          "Operators confirm or adjust extracted urgency and category tags in one click.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Inbound Message -> Extraction Service (Python) -> Schema Validator -> Next.js Human Review Queue.",
      nodes: [
        {
          layer: "Intake",
          component: "Message Normalizer",
          role: "Strips email signatures and noise before inference.",
        },
        {
          layer: "Intelligence",
          component: "Python Classification Pipeline",
          role: "Requests structured JSON extraction constrained to allowed category enums.",
        },
        {
          layer: "Guardrail",
          component: "Deterministic Validator & Review UI",
          role: "Rejects invalid schemas and surfaces extracted fields to an operator for final confirmation.",
        },
      ],
      communication:
        "Next.js review client queries triage candidates from the Python FastAPI/service endpoint.",
      apiStructure: [
        "`POST /triage/analyze` returning typed category, urgency, summary, and validation status",
      ],
      databaseRelationships: [
        "Original message text stored alongside suggested extraction and operator-confirmed final classification",
      ],
      authAndSecurity:
        "API keys isolated strictly server-side; sensitive identifiers scrubbed before prompt dispatch.",
      externalIntegrations: ["Structured LLM inference API"],
    },
    technicalContributions: [
      "Designed the validation schema, fallback retry policy, and ambiguity threshold logic.",
      "Built the side-by-side original message + extracted fields verification interface.",
    ],
    challenges: [
      {
        challenge:
          "Occasional subtle enum drift where the model returned descriptive synonyms instead of exact category keys.",
        investigation:
          "Logged failed parses across varied real-world sample emails and spotted phrasing inconsistencies.",
        solution:
          "Enforced strict schema decoding paired with explicit enum validation and deterministic fallback to `Uncategorized`.",
        lesson:
          "Treat LLM outputs as untrusted external user input — validate at runtime before any persistence or UI assumption.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "End-to-end extraction + schema validation + human override prototype",
      ],
      completedIntegrations: [
        "Python extraction backend connected to Next.js triage view",
      ],
      deploymentStatus: "Functional AI workflow prototype.",
      futureImprovements: [
        "Evaluation dataset tracking classification accuracy over time",
      ],
    },
    relatedSlugs: [
      "maritime-rfq-ops",
      "modular-portfolio-cms",
      "webhook-notification-bridge",
    ],
  },
  {
    id: "tenant-billing-portal",
    slug: "tenant-billing-portal",
    image: "/case-studies/isntree.png",
    category: "Fullstack Web",
    title: "Multi-Tenant Merchant Dashboard",
    description:
      "Role-aware analytics and payout reconciliation workspace giving merchants clear visibility into settlements and user activity.",
    techStack: ["React", "TypeScript", "NestJS", "PostgreSQL"],
    focus: "Fullstack Systems",
    myRole:
      "Fullstack Engineer — implemented tenant-scoped query filters, pagination endpoints, and clean dashboard tables.",
    duration: "Fullstack Application Build",
    status: "Completed",
    architectureSummary:
      "Tenant-scoped database queries with NestJS guards and paginated React data tables for fast export.",
    outcomeSummary:
      "Simplified daily settlement checks with exportable filtered ledger views.",
    overview:
      "A merchant operations workspace designed so partner businesses can inspect settlement batches, filter customer ledger activity by date or status, and export reconciliation-ready CSV summaries cleanly.",
    problem:
      "Merchants operating across multiple locations struggle to reconcile daily settlements when transaction tools lack reliable date-range filtering, cursor pagination, or tenant-level data isolation.",
    solution:
      "Enforced tenant ownership checks inside reusable NestJS request guards so every database query inherits the caller's merchant scope automatically, feeding fast paginated React tables.",
    keyFeatures: [
      {
        title: "Tenant-Isolated Queries",
        description:
          "Guarantees every dashboard query filters strictly by authenticated merchant context.",
      },
      {
        title: "Filterable Ledger Tables",
        description:
          "Supports status, date-window, and reference search without slowing down page navigation.",
      },
      {
        title: "CSV Reconciliation Export",
        description:
          "Generates cleanly formatted transaction reports matching visible table filters.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "React Merchant Portal -> NestJS Tenant Guard & Query Service -> Indexed PostgreSQL Views.",
      nodes: [
        {
          layer: "Frontend",
          component: "React + TypeScript Workspace",
          role: "Manages filter query params, table pagination, and summary metric cards.",
        },
        {
          layer: "Backend Guard",
          component: "NestJS Auth & Tenant Scope",
          role: "Injects verified `merchantId` into every downstream service call.",
        },
        {
          layer: "Database",
          component: "PostgreSQL Composite Indexes",
          role: "Accelerates `(merchant_id, created_at DESC)` ledger lookups.",
        },
      ],
      communication:
        "Authenticated REST calls carrying query parameters for filtering and keyset/page pagination.",
      apiStructure: [
        "`GET /merchant/ledger` with date, status, and search query filters",
        "`GET /merchant/ledger/export` streaming CSV rows safely",
      ],
      databaseRelationships: [
        "Merchant tenants own users, settlement batches, and individual ledger entries",
      ],
      authAndSecurity:
        "Role checks prevent non-admin merchant members from initiating sensitive exports.",
      externalIntegrations: [],
    },
    technicalContributions: [
      "Added composite PostgreSQL indexing for merchant date-range filtering.",
      "Built the React URL-synced filter bar and accessible settlement detail table.",
    ],
    challenges: [
      {
        challenge:
          "Offset pagination slowing down noticeably when inspecting merchants with large historical ledgers.",
        investigation:
          "Inspected SQL query plans (`EXPLAIN ANALYZE`) showing full index scans on deep page offsets.",
        solution:
          "Added composite indexing on `(merchant_id, created_at DESC, id)` and bounded default query windows.",
        lesson:
          "Always verify query plans against realistic row volumes rather than tiny seed datasets.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Tenant-scoped settlement and transaction workspace with CSV export",
      ],
      completedIntegrations: [
        "React frontend connected to NestJS and indexed PostgreSQL ledger tables",
      ],
      deploymentStatus: "Completed fullstack web module.",
      futureImprovements: [
        "Saved custom filter presets per finance team member",
      ],
    },
    relatedSlugs: [
      "payunit-loyalty-api",
      "modular-portfolio-cms",
      "realtime-inventory-sync",
    ],
  },
  {
    id: "realtime-inventory-sync",
    slug: "realtime-inventory-sync",
    image: "/case-studies/virgin-voyages.png",
    category: "Backend & APIs",
    title: "Warehouse Stock Event Worker",
    description:
      "Concurrent stock reservation and reconciliation worker designed to prevent overselling during simultaneous checkouts.",
    techStack: ["Node.js", "PostgreSQL", "Docker", "TypeScript"],
    focus: "API Architecture",
    myRole:
      "Backend Engineer — wrote transactional row-locking stock queries, expiry cleanup jobs, and concurrency test scripts.",
    duration: "Backend Systems Build",
    status: "Completed",
    architectureSummary:
      "PostgreSQL transactional row locking with dead-letter recovery queues inside containerized worker processes.",
    outcomeSummary:
      "Maintained accurate stock counts under concurrent reservation test loads.",
    overview:
      "A focused backend service solving a classic distributed systems headache: preventing two simultaneous checkout requests from claiming the last unit of inventory at the exact same millisecond.",
    problem:
      "Naive read-then-write inventory checks (`SELECT quantity` followed by `UPDATE`) suffer race conditions under concurrent requests, letting stock drop negative and forcing manual order cancellations.",
    solution:
      "Replaced application-level balance checks with atomic conditional SQL updates (`WHERE available_qty >= $requested`) and row-level transactions inside PostgreSQL, paired with a containerized worker releasing expired checkout holds.",
    keyFeatures: [
      {
        title: "Atomic Stock Reservations",
        description:
          "Uses conditional PostgreSQL updates inside ACID transactions to block overselling completely.",
      },
      {
        title: "Expiring Hold Sweeper",
        description:
          "Automatically returns abandoned checkout reservations back to available stock.",
      },
      {
        title: "Dockerized Worker Setup",
        description:
          "Runs reproducible API and worker containers side by side with health checks.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "Checkout Requests -> Node/TypeScript API -> PostgreSQL Atomic Reservations <- Hold Expiry Worker.",
      nodes: [
        {
          layer: "Reservation API",
          component: "Node.js + TypeScript Service",
          role: "Creates time-bounded holds and commits confirmed inventory deductions.",
        },
        {
          layer: "Database Guarantees",
          component: "PostgreSQL Check Constraints + Transactions",
          role: "Enforces `available_qty >= 0` at the engine level.",
        },
        {
          layer: "Background Worker",
          component: "Scheduled Hold Reclaimer",
          role: "Releases unconfirmed reservations past their TTL cleanly.",
        },
      ],
      communication:
        "Stateless HTTP service containers sharing a transactional PostgreSQL instance via Docker Compose.",
      apiStructure: [
        "`POST /reservations` creating timed hold tokens",
        "`POST /reservations/:id/confirm` finalizing order deductions",
      ],
      databaseRelationships: [
        "SKU inventory rows relate one-to-many to timed reservation hold records",
      ],
      authAndSecurity:
        "Service-to-service API tokens guarding stock adjustment routes.",
      externalIntegrations: [],
    },
    technicalContributions: [
      "Implemented the conditional transaction queries and database check constraints.",
      "Wrote parallel `Promise.all` stress scripts in TypeScript to verify zero negative-stock outcomes under race conditions.",
    ],
    challenges: [
      {
        challenge:
          "Concurrent checkout requests passing validation simultaneously when stock stood at 1 unit remaining.",
        investigation:
          "Reproduced the race condition reliably by firing 20 parallel reservation requests against a single SKU.",
        solution:
          "Moved quantity verification directly into the `UPDATE ... WHERE available >= $qty RETURNING *` query inside a transaction.",
        lesson:
          "Let the relational database enforce numeric invariants atomically instead of checking stale values in application memory.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Atomic reservation endpoints, timed hold cleanup, and Docker environment",
      ],
      completedIntegrations: [
        "Containerized Node.js worker + PostgreSQL test suite",
      ],
      deploymentStatus: "Completed backend service with reproducible concurrency verification.",
      futureImprovements: [
        "Warehouse multi-location stock allocation routing",
      ],
    },
    relatedSlugs: [
      "payunit-loyalty-api",
      "webhook-notification-bridge",
      "cross-platform-field-client",
    ],
  },
  {
    id: "ci-release-checklist-bot",
    slug: "ci-release-checklist-bot",
    image: "/case-studies/beverage.png",
    category: "Automation & Workflows",
    title: "GitLab MR & Release Gatekeeper",
    description:
      "Automated CI pipeline script verifying migrations, test coverage, and environment variables before merging production releases.",
    techStack: ["GitLab CI", "Node.js", "Docker", "TypeScript"],
    focus: "Workflow Automation",
    myRole:
      "Automation Engineer — authored the Node verification CLI, Dockerized CI runner stage, and GitLab pipeline checks.",
    duration: "DevOps Tooling Utility",
    status: "Completed",
    architectureSummary:
      "Deterministic pre-merge CLI validation stage executing schema diff verification and build smoke checks in CI.",
    outcomeSummary:
      "Caught broken build configs and missing env keys prior to staging deployment.",
    overview:
      "A practical CI/CD automation gate built to stop avoidable deployment failures — like missing `.env.example` keys, uncompiled TypeScript files, or stale schema references — before merge requests reach staging branches.",
    problem:
      "Manual release checklists get skipped under deadline pressure, allowing missing environment variables or broken type definitions to surface only after staging builds fail.",
    solution:
      "Packaged a fast Node.js/TypeScript pre-flight verification script triggered inside GitLab CI stages that compares config schemas, validates typecheck + build health, and reports clear failure summaries directly in the job log.",
    keyFeatures: [
      {
        title: "Env Schema Parity Check",
        description:
          "Compares referenced environment keys across source files against documented template keys.",
      },
      {
        title: "Pre-Merge Build Smoke Gate",
        description:
          "Fails fast if TypeScript checks, linter rules, or bundle compilation break.",
      },
      {
        title: "Clear Actionable Output",
        description:
          "Prints exact file paths and missing configuration keys directly in CI logs.",
      },
    ],
    architectureSpec: {
      diagramSummary:
        "GitLab Merge Request -> Docker CI Runner -> Node Pre-Flight CLI -> Pass / Actionable Fail Report.",
      nodes: [
        {
          layer: "Trigger",
          component: "GitLab CI Merge Request Stage",
          role: "Executes automatically on merge requests targeting protected branches.",
        },
        {
          layer: "Verification CLI",
          component: "Node.js + TypeScript Gate Script",
          role: "Audits config keys, runs static type checks, and validates production builds.",
        },
        {
          layer: "Runtime",
          component: "Lightweight Node Docker Image",
          role: "Ensures consistent tool versions across local and CI environments.",
        },
      ],
      communication:
        "Exit-code and structured stdout logging consumed natively by GitLab CI pipeline statuses.",
      apiStructure: [
        "CLI flags `--check-env`, `--check-types`, `--check-all` with non-zero exit codes on drift",
      ],
      databaseRelationships: [],
      authAndSecurity:
        "Audits key existence only — never prints secret values into CI logs.",
      externalIntegrations: ["GitLab CI pipeline runner stages"],
    },
    technicalContributions: [
      "Built the static AST/regex environment key scanner and `.gitlab-ci.yml` stage definition.",
      "Zeroed out false-positive secret leaks by masking everything except key names in logs.",
    ],
    challenges: [
      {
        challenge:
          "Accidentally flagging optional feature-flag environment variables as hard deployment blockers.",
        investigation:
          "Reviewed which keys are mandatory at boot versus optional runtime integrations.",
        solution:
          "Split validation tiers into Required vs Optional annotated groups inside the schema manifest.",
        lesson:
          "Developer tooling only stays adopted when its warnings are high-signal and never noisy.",
      },
    ],
    resultsAndStatus: {
      implemented: [
        "Pre-merge CI verification script and containerized runner config",
      ],
      completedIntegrations: [
        "Integrated directly into GitLab CI merge request pipelines",
      ],
      deploymentStatus: "Completed internal developer workflow utility.",
      futureImprovements: [
        "Automatic MR summary comment posting the check table directly on GitLab",
      ],
    },
    relatedSlugs: [
      "modular-portfolio-cms",
      "maritime-rfq-ops",
      "payunit-loyalty-api",
    ],
  },
];

export function getAllProjects(): ProjectCaseStudy[] {
  return PROJECT_CASE_STUDIES;
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | null {
  return PROJECT_CASE_STUDIES.find((p) => p.slug === slug) ?? null;
}

export function getRelatedProjects(project: ProjectCaseStudy): ProjectCaseStudy[] {
  const mapped = project.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is ProjectCaseStudy => Boolean(item && item.id !== project.id));

  if (mapped.length >= 2) {
    return mapped.slice(0, 3);
  }

  const fallback = PROJECT_CASE_STUDIES.filter(
    (p) => p.id !== project.id && !mapped.some((m) => m.id === p.id)
  );
  return [...mapped, ...fallback].slice(0, 3);
}
