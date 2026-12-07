export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type EnvironmentKey = "development" | "staging" | "production";

export interface EnvironmentConfig {
  id: EnvironmentKey;
  label: string;
  shortLabel: string;
  baseUrl: string;
  token: string;
  dotColor: string;
}

export interface RequestParam {
  key: string;
  value: string;
  enabled: boolean;
}

export interface RequestHeader {
  key: string;
  value: string;
}

export interface WorkspaceRequest {
  id: string;
  folder: string;
  name: string;
  method: HttpMethod;
  path: string;
  authType: "Bearer Token" | "Basic Auth" | "No Auth";
  params: RequestParam[];
  headers: RequestHeader[];
  body?: string;
  responseStatus: number;
  responseStatusText: string;
  responseTimeMs: number;
  responseSize: string;
  responseHeaders: RequestHeader[];
  responseBody: string;
}

export interface HistoryRecord {
  id: string;
  method: HttpMethod;
  path: string;
  status: number;
  durationMs: number;
  timestamp: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  availability: "beta" | "upcoming";
  roadmapVersion?: string;
  accentHex: string;
}

export interface LifecycleStage {
  id: string;
  order: string;
  title: string;
  tagline: string;
  description: string;
  availability: "beta" | "upcoming";
  roadmapVersion?: string;
  accentHex: string;
  inputArtifact: string;
  outputArtifact: string;
  sampleCode: string[];
}

export interface WorkflowStep {
  step: number;
  number: string;
  title: string;
  description: string;
  detailLabel: string;
  snippet: string;
}

export const ENVIRONMENTS: Record<EnvironmentKey, EnvironmentConfig> = {
  development: {
    id: "development",
    label: "Development",
    shortLabel: "DEV",
    baseUrl: "http://localhost:4000",
    token: "dev_tok_98a4f2",
    dotColor: "#15803D",
  },
  staging: {
    id: "staging",
    label: "Staging",
    shortLabel: "STG",
    baseUrl: "https://staging.example.com",
    token: "stg_tok_41c9b0",
    dotColor: "#B45309",
  },
  production: {
    id: "production",
    label: "Production",
    shortLabel: "PROD",
    baseUrl: "https://api.example.com",
    token: "live_tok_77e1d8",
    dotColor: "#FF5A1F",
  },
};

export const WORKSPACE_REQUESTS: WorkspaceRequest[] = [
  {
    id: "req-list-users",
    folder: "Users",
    name: "List workspace users",
    method: "GET",
    path: "/v1/users",
    authType: "Bearer Token",
    params: [
      { key: "page", value: "1", enabled: true },
      { key: "limit", value: "20", enabled: true },
      { key: "role", value: "developer", enabled: false },
    ],
    headers: [
      { key: "Authorization", value: "Bearer {{TOKEN}}" },
      { key: "Accept", value: "application/json" },
    ],
    responseStatus: 200,
    responseStatusText: "OK",
    responseTimeMs: 118,
    responseSize: "1.42 KB",
    responseHeaders: [
      { key: "content-type", value: "application/json; charset=utf-8" },
      { key: "x-request-id", value: "req_01J9K7X2M8" },
      { key: "cache-control", value: "private, max-age=60" },
    ],
    responseBody: `{
  "status": "success",
  "environment": "{{ENV}}",
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 42
  },
  "data": [
    {
      "id": "usr_0192a",
      "name": "Elena Rostova",
      "role": "backend_engineer",
      "active": true
    },
    {
      "id": "usr_0192b",
      "name": "Marcus Vance",
      "role": "fullstack_lead",
      "active": true
    }
  ]
}`,
  },
  {
    id: "req-auth-login",
    folder: "Auth",
    name: "Authenticate session",
    method: "POST",
    path: "/v1/auth/login",
    authType: "No Auth",
    params: [],
    headers: [
      { key: "Content-Type", value: "application/json" },
      { key: "X-Client", value: "apihub-web" },
    ],
    body: `{
  "email": "elena@acme.dev",
  "password": "redacted-password"
}`,
    responseStatus: 201,
    responseStatusText: "Created",
    responseTimeMs: 146,
    responseSize: "640 B",
    responseHeaders: [
      { key: "content-type", value: "application/json; charset=utf-8" },
      { key: "set-cookie", value: "apihub_sid=HttpOnly; Secure; SameSite=Lax" },
    ],
    responseBody: `{
  "authenticated": true,
  "user": {
    "id": "usr_0192a",
    "email": "elena@acme.dev"
  },
  "session": {
    "expiresIn": 86400,
    "tokenType": "Bearer"
  }
}`,
  },
  {
    id: "req-update-user",
    folder: "Users",
    name: "Replace user profile",
    method: "PUT",
    path: "/v1/users/usr_0192a",
    authType: "Bearer Token",
    params: [],
    headers: [
      { key: "Authorization", value: "Bearer {{TOKEN}}" },
      { key: "Content-Type", value: "application/json" },
    ],
    body: `{
  "name": "Elena Rostova",
  "timezone": "UTC",
  "notifications": true
}`,
    responseStatus: 200,
    responseStatusText: "OK",
    responseTimeMs: 132,
    responseSize: "512 B",
    responseHeaders: [
      { key: "content-type", value: "application/json; charset=utf-8" },
      { key: "x-request-id", value: "req_01J9K8A9Q4" },
    ],
    responseBody: `{
  "updated": true,
  "user": {
    "id": "usr_0192a",
    "name": "Elena Rostova",
    "timezone": "UTC",
    "updatedAt": "2026-12-07T13:45:00Z"
  }
}`,
  },
  {
    id: "req-patch-env",
    folder: "Projects",
    name: "Patch collection flags",
    method: "PATCH",
    path: "/v1/projects/core-api",
    authType: "Basic Auth",
    params: [{ key: "validate", value: "true", enabled: true }],
    headers: [
      { key: "Authorization", value: "Basic ZGV2OmFwaWh1Yg==" },
      { key: "Content-Type", value: "application/json" },
    ],
    body: `{
  "defaultEnvironment": "staging",
  "strictTls": true
}`,
    responseStatus: 200,
    responseStatusText: "OK",
    responseTimeMs: 94,
    responseSize: "418 B",
    responseHeaders: [
      { key: "content-type", value: "application/json; charset=utf-8" },
    ],
    responseBody: `{
  "projectId": "core-api",
  "defaultEnvironment": "staging",
  "strictTls": true,
  "revision": 14
}`,
  },
  {
    id: "req-delete-session",
    folder: "Auth",
    name: "Revoke stale session",
    method: "DELETE",
    path: "/v1/sessions/ses_8841",
    authType: "Bearer Token",
    params: [],
    headers: [{ key: "Authorization", value: "Bearer {{TOKEN}}" }],
    responseStatus: 204,
    responseStatusText: "No Content",
    responseTimeMs: 76,
    responseSize: "0 B",
    responseHeaders: [
      { key: "x-request-id", value: "req_01J9K9P1Z0" },
    ],
    responseBody: `// 204 No Content: Session ses_8841 revoked cleanly.`,
  },
];

export const INITIAL_HISTORY: HistoryRecord[] = [
  {
    id: "hist-1",
    method: "GET",
    path: "/v1/users?page=1&limit=20",
    status: 200,
    durationMs: 118,
    timestamp: "12s ago",
  },
  {
    id: "hist-2",
    method: "POST",
    path: "/v1/auth/login",
    status: 201,
    durationMs: 146,
    timestamp: "2m ago",
  },
  {
    id: "hist-3",
    method: "PATCH",
    path: "/v1/projects/core-api",
    status: 200,
    durationMs: 94,
    timestamp: "8m ago",
  },
];

export const BETA_CAPABILITIES: CapabilityItem[] = [
  {
    id: "request-builder",
    title: "API Request Builder",
    summary:
      "Compose GET, POST, PUT, PATCH, and DELETE requests with typed query parameters, headers, JSON bodies, and inline auth.",
    details: [
      "5 core HTTP verbs with semantic indicators",
      "Dynamic query parameter and header editors",
      "JSON, form, and raw request payloads",
    ],
    availability: "beta",
    accentHex: "#FF5A1F",
  },
  {
    id: "collections",
    title: "Collections Management",
    summary:
      "Keep every endpoint structured under Projects, Collections, Folders, and Requests with quick duplicate, move, and rename actions.",
    details: [
      "Nested folder hierarchy per project",
      "Save, duplicate, rename, and move requests",
      "Instant jump between saved endpoints",
    ],
    availability: "beta",
    accentHex: "#17181B",
  },
  {
    id: "environments",
    title: "Environment Variables",
    summary:
      "Write requests once with {{BASE_URL}} and {{TOKEN}}, then switch seamlessly across Development, Staging, and Production.",
    details: [
      "Live {{VARIABLE}} resolution preview",
      "Isolated dev, staging and production scopes",
      "Secret-aware token handling",
    ],
    availability: "beta",
    accentHex: "#15803D",
  },
  {
    id: "response-viewer",
    title: "Response Viewer",
    summary:
      "Inspect HTTP status codes, execution latency, payload size, response headers, and formatted JSON in a crisp, readable inspector.",
    details: [
      "Status code, ms timing and byte size telemetry",
      "Formatted JSON with collapsible structure",
      "One-click copy and header inspection",
    ],
    availability: "beta",
    accentHex: "#17181B",
  },
  {
    id: "authentication",
    title: "Authentication",
    summary:
      "Configure No Auth, Bearer Token, or Basic Auth directly per request, backed by secure HTTP-only cookie workspace sessions.",
    details: [
      "No Auth, Bearer Token and Basic Auth",
      "Environment-linked token injection",
      "Persistent, protected workspace routes",
    ],
    availability: "beta",
    accentHex: "#FF5A1F",
  },
  {
    id: "history",
    title: "Request History",
    summary:
      "Every execution is automatically captured with its method, endpoint, status, and duration so you can reopen or re-run in one click.",
    details: [
      "Automatic execution timeline",
      "One-click re-run from history",
      "Clean history management and clearing",
    ],
    availability: "beta",
    accentHex: "#626262",
  },
];

export const ROADMAP_CAPABILITIES: CapabilityItem[] = [
  {
    id: "api-testing",
    title: "API Testing",
    summary:
      "Write status, schema, and latency assertions organized into repeatable test cases and automated suites.",
    details: ["Declarative assertions", "Suite execution reports"],
    availability: "upcoming",
    roadmapVersion: "V1.1 Planned",
    accentHex: "#17181B",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    summary:
      "Extract response tokens, chain multi-step requests, and connect API flows in a node-based visual editor.",
    details: ["Response variable extraction", "Visual node-based chaining"],
    availability: "upcoming",
    roadmapVersion: "V1.2-V1.3 Planned",
    accentHex: "#FF5A1F",
  },
  {
    id: "api-mocking",
    title: "API Mocking",
    summary:
      "Spin up configurable mock endpoints and environments so frontend and backend teams ship in parallel.",
    details: ["Configurable mock responses", "Dedicated mock environments"],
    availability: "upcoming",
    roadmapVersion: "V1.4 Planned",
    accentHex: "#17181B",
  },
  {
    id: "documentation",
    title: "Documentation",
    summary:
      "Generate clean endpoint reference docs and live examples directly from your saved collections.",
    details: ["Synced endpoint reference", "Interactive payload examples"],
    availability: "upcoming",
    roadmapVersion: "V1.5 Planned",
    accentHex: "#626262",
  },
  {
    id: "monitoring",
    title: "Monitoring",
    summary:
      "Run scheduled background health checks with latency metrics, uptime tracking, and failure alerts.",
    details: ["Scheduled worker checks", "Latency charts and alerts"],
    availability: "upcoming",
    roadmapVersion: "V2 Planned",
    accentHex: "#FF5A1F",
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: "build",
    order: "01",
    title: "Build",
    tagline: "Design and execute requests",
    description:
      "Construct HTTP requests with methods, query parameters, headers, auth, and JSON bodies. Bind {{BASE_URL}} variables and organize endpoints inside project collections.",
    availability: "beta",
    accentHex: "#FF5A1F",
    inputArtifact: "Endpoint Spec + Env Vars",
    outputArtifact: "Saved Collection Request",
    sampleCode: [
      "GET {{BASE_URL}}/v1/users?limit=20",
      "Authorization: Bearer {{TOKEN}}",
      "Saved in Core API / Users / List Users",
    ],
  },
  {
    id: "test",
    order: "02",
    title: "Test",
    tagline: "Verify contracts and payloads",
    description:
      "Inspect status codes, latency, and JSON responses immediately in Beta, evolving into automated assertions, test cases, and suite reports in V1.1.",
    availability: "upcoming",
    roadmapVersion: "V1.1 Suites",
    accentHex: "#17181B",
    inputArtifact: "Saved Collection Request",
    outputArtifact: "Verified Test Report",
    sampleCode: [
      "expect(res.status).toBe(200)",
      "expect(res.timeMs).toBeLessThan(250)",
      "expect(res.body.data).toBeArray()",
    ],
  },
  {
    id: "automate",
    order: "03",
    title: "Automate",
    tagline: "Chain multi-step API flows",
    description:
      "Pass tokens and IDs between requests visually by connecting POST /login into GET /profile and GET /users/{{userId}} without brittle glue scripts.",
    availability: "upcoming",
    roadmapVersion: "V1.2-V1.3",
    accentHex: "#FF5A1F",
    inputArtifact: "Verified Requests",
    outputArtifact: "Chained API Workflow",
    sampleCode: [
      "POST /login -> extract token",
      "GET /profile -> extract userId",
      "GET /users/{{userId}} -> 200 OK",
    ],
  },
  {
    id: "mock",
    order: "04",
    title: "Mock",
    tagline: "Unblock parallel development",
    description:
      "Serve predictable mock endpoints with configurable status codes and response bodies before backend services are deployed.",
    availability: "upcoming",
    roadmapVersion: "V1.4",
    accentHex: "#17181B",
    inputArtifact: "Request and Response Schema",
    outputArtifact: "Live Mock Endpoint",
    sampleCode: [
      "MOCK https://mock.apihub.dev/v1/users",
      "Status: 200 OK (Simulated 45ms)",
      "Latency and edge cases configurable",
    ],
  },
  {
    id: "document",
    order: "05",
    title: "Document",
    tagline: "Keep references always in sync",
    description:
      "Generate clean endpoint documentation directly from your collections, headers, and real response examples with zero stale wikis.",
    availability: "upcoming",
    roadmapVersion: "V1.5",
    accentHex: "#626262",
    inputArtifact: "Collections + Examples",
    outputArtifact: "Synced API Reference",
    sampleCode: [
      "## GET /v1/users",
      "Auth: Bearer Token | Env: Production",
      "Auto-synced from Core API collection",
    ],
  },
  {
    id: "monitor",
    order: "06",
    title: "Monitor",
    tagline: "Track uptime and latency continuously",
    description:
      "Schedule recurring checks via background workers to monitor availability, p95 response times, and trigger alerts on regressions.",
    availability: "upcoming",
    roadmapVersion: "V2",
    accentHex: "#FF5A1F",
    inputArtifact: "Production Endpoints",
    outputArtifact: "Uptime Metrics and Alerts",
    sampleCode: [
      "Schedule: every 5m (Worker Queue)",
      "Uptime: 99.98% | Avg: 112ms",
      "Alert rule: status >= 500 -> Notify",
    ],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    number: "01",
    title: "Create or organize a project",
    description:
      "Group related services into isolated projects that hold your collections, environments, and team boundaries.",
    detailLabel: "Project Workspace",
    snippet: `project: "Payments Core API"\ncollections: ["Auth", "Users", "Invoices"]\ndefaultEnv: "development"`,
  },
  {
    step: 2,
    number: "02",
    title: "Build an API request",
    description:
      "Choose your HTTP verb (GET, POST, PUT, PATCH, DELETE) and target URL inside a distraction-free builder.",
    detailLabel: "Request Line",
    snippet: `POST {{BASE_URL}}/v1/auth/login\nContent-Type: application/json`,
  },
  {
    step: 3,
    number: "03",
    title: "Configure params, headers and auth",
    description:
      "Attach query parameters, custom headers, request body payloads, and Bearer, Basic, or No Auth credentials.",
    detailLabel: "Request Configuration",
    snippet: `params:  { page: "1", limit: "20" }\nauth:    Bearer {{TOKEN}}\nheaders: { Accept: "application/json" }`,
  },
  {
    step: 4,
    number: "04",
    title: "Send the request",
    description:
      "Execute requests cleanly with automatic environment variable resolution and automatic execution history logging.",
    detailLabel: "Execution Pipeline",
    snippet: `> Resolving {{BASE_URL}} -> https://api.example.com\n> Dispatching GET /v1/users...\n> Completed in 118ms`,
  },
  {
    step: 5,
    number: "05",
    title: "Inspect the response",
    description:
      "Verify HTTP status, response time, payload size, headers, and collapsible formatted JSON without leaving the screen.",
    detailLabel: "Response Telemetry",
    snippet: `HTTP/1.1 200 OK   118 ms   1.42 KB\n{\n  "status": "success",\n  "count": 42\n}`,
  },
  {
    step: 6,
    number: "06",
    title: "Save requests into collections",
    description:
      "Persist configured requests into collections and nested folders. Rename, duplicate, or move endpoints as your API grows.",
    detailLabel: "Collection Tree",
    snippet: `Payments Core API\n  Users/\n    [GET] List workspace users\n    [PUT] Replace user profile`,
  },
  {
    step: 7,
    number: "07",
    title: "Reuse environments and variables",
    description:
      "Switch from Development to Staging or Production in one click. Every {{BASE_URL}} and {{TOKEN}} updates across your workspace.",
    detailLabel: "Environment Switch",
    snippet: `DEV  -> http://localhost:4000\nSTG  -> https://staging.example.com\nPROD -> https://api.example.com`,
  },
];

export const FOOTER_GROUPS = {
  Product: [
    { label: "Workspace Preview", href: "#workspace" },
    { label: "API Lifecycle", href: "#lifecycle" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Beta Access", href: "#get-started" },
  ],
  Features: [
    { label: "Request Builder", href: "#features" },
    { label: "Collections", href: "#features" },
    { label: "Environments", href: "#features" },
    { label: "Request History", href: "#features" },
    { label: "Upcoming Roadmap", href: "#roadmap" },
  ],
  Resources: [
    { label: "Documentation", modalKey: "documentation" },
    { label: "Architecture", modalKey: "architecture" },
    { label: "Changelog", modalKey: "changelog" },
    { label: "System Status", modalKey: "status" },
  ],
  Company: [
    { label: "About APIHub", modalKey: "about" },
    { label: "Product Vision", href: "#lifecycle" },
    { label: "Engineering", modalKey: "architecture" },
    { label: "Contact", modalKey: "contact" },
  ],
  Legal: [
    { label: "Privacy Policy", modalKey: "privacy" },
    { label: "Terms of Service", modalKey: "terms" },
    { label: "Security", modalKey: "security" },
  ],
} as const;
