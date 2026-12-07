"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Clock,
  Copy,
  Folder,
  FolderOpen,
  Globe,
  History,
  KeyRound,
  Loader2,
  Play,
  Shield,
} from "lucide-react";
import {
  ENVIRONMENTS,
  INITIAL_HISTORY,
  WORKSPACE_REQUESTS,
  type EnvironmentKey,
  type HistoryRecord,
  type HttpMethod,
  type WorkspaceRequest,
} from "./data";
import {
  EASE_OUT_EXPO,
  EASE_SNAPPY,
  poseRevealVariants,
  SPRING_FOLLOW_THROUGH,
  tactileButtonMotion,
  VIEWPORT_ONCE,
} from "./motion";
import { MethodBadge, SectionHeader } from "./Primitives";

const HTTP_METHODS: HttpMethod[] = ["GET", "POST", "PUT", "PATCH", "DELETE"];
type SidebarTab = "collections" | "history";
type RequestTab = "params" | "headers" | "auth" | "body";
type ResponseTab = "body" | "headers";

export function ProductPreview() {
  const [selectedEnv, setSelectedEnv] = useState<EnvironmentKey>("production");
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("collections");
  const [selectedReqId, setSelectedReqId] = useState<string>(WORKSPACE_REQUESTS[0].id);
  const [overrideMethod, setOverrideMethod] = useState<HttpMethod | null>(null);
  const [requestTab, setRequestTab] = useState<RequestTab>("params");
  const [responseTab, setResponseTab] = useState<ResponseTab>("body");
  const [disabledParams, setDisabledParams] = useState<Record<string, boolean>>({
    "req-list-users:role": true,
  });
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    Users: true,
    Auth: true,
    Projects: true,
  });
  const [isSending, setIsSending] = useState(false);
  const [executionCount, setExecutionCount] = useState(0);
  const [lastLatency, setLastLatency] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryRecord[]>(INITIAL_HISTORY);

  const env = ENVIRONMENTS[selectedEnv];

  const activeRequest: WorkspaceRequest = useMemo(
    () =>
      WORKSPACE_REQUESTS.find((req) => req.id === selectedReqId) ??
      WORKSPACE_REQUESTS[0],
    [selectedReqId]
  );

  const activeMethod = overrideMethod ?? activeRequest.method;

  const groupedFolders = useMemo(() => {
    const groups: Record<string, WorkspaceRequest[]> = {};
    for (const req of WORKSPACE_REQUESTS) {
      if (!groups[req.folder]) groups[req.folder] = [];
      groups[req.folder].push(req);
    }
    return groups;
  }, []);

  const enabledQueryString = useMemo(() => {
    const activeParams = activeRequest.params.filter(
      (p) => !(disabledParams[`${activeRequest.id}:${p.key}`] ?? !p.enabled)
    );
    if (activeParams.length === 0) return "";
    return (
      "?" +
      activeParams
        .map((p) => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`)
        .join("&")
    );
  }, [activeRequest, disabledParams]);

  const resolvedResponseBody = useMemo(
    () => activeRequest.responseBody.replace("{{ENV}}", env.id),
    [activeRequest.responseBody, env.id]
  );

  const displayedLatency = lastLatency ?? activeRequest.responseTimeMs;

  const handleSelectRequest = (req: WorkspaceRequest) => {
    setSelectedReqId(req.id);
    setOverrideMethod(null);
    setLastLatency(null);
    setRequestTab(req.body ? "body" : req.params.length > 0 ? "params" : "headers");
    setResponseTab("body");
  };

  const handleToggleParam = (key: string, defaultEnabled: boolean) => {
    const mapKey = `${activeRequest.id}:${key}`;
    setDisabledParams((prev) => {
      const currentlyDisabled = prev[mapKey] ?? !defaultEnabled;
      return { ...prev, [mapKey]: !currentlyDisabled };
    });
  };

  const handleSendRequest = () => {
    if (isSending) return;
    setIsSending(true);

    setTimeout(() => {
      const jitter = Math.floor(Math.random() * 19) - 9;
      const measuredMs = Math.max(42, activeRequest.responseTimeMs + jitter);
      setLastLatency(measuredMs);
      setExecutionCount((c) => c + 1);

      const newRecord: HistoryRecord = {
        id: `hist-${Date.now()}`,
        method: activeMethod,
        path: `${activeRequest.path}${enabledQueryString}`,
        status: activeRequest.responseStatus,
        durationMs: measuredMs,
        timestamp: "Just now",
      };
      setHistory((prev) => [newRecord, ...prev.slice(0, 5)]);
      setIsSending(false);
    }, 340);
  };

  const handleCopyResponse = async () => {
    try {
      await navigator.clipboard.writeText(resolvedResponseBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <section
      id="workspace"
      className="relative py-20 sm:py-24 lg:py-28 bg-soft-bone border-y border-border-light"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Workspace preview"
          title="Built for speed, clarity, and daily API flow"
          description="Try the interactive APIHub workspace below. Switch endpoints, change environments, toggle query params, and fire a live simulated request."
        />

        {/* Interactive Application Frame */}
        <motion.div
          variants={poseRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="rounded-[18px] bg-surface border border-border-light panel-bevel overflow-hidden"
        >
          {/* Application Title Bar & Environment Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-soft-bone border-b border-border-light">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-border-light border border-graphite-subtle/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-border-light border border-graphite-subtle/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-ignition" />
              </div>
              <div className="h-4 w-px bg-border-light hidden sm:block" />
              <span className="text-[12px] font-mono text-graphite-muted truncate">
                Workspace /{" "}
                <strong className="text-graphite font-medium">Payments Core API</strong>
              </span>
            </div>

            {/* Environment Selector */}
            <div
              className="flex items-center gap-1 p-1 rounded-[9px] bg-bone/75 border border-border-light"
              role="group"
              aria-label="Active environment"
            >
              <Globe
                className="w-3.5 h-3.5 text-graphite-muted ml-2 mr-1 hidden sm:block"
                aria-hidden="true"
              />
              {(Object.keys(ENVIRONMENTS) as EnvironmentKey[]).map((key) => {
                const item = ENVIRONMENTS[key];
                const isActive = selectedEnv === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedEnv(key)}
                    className={`relative px-2.5 py-1 rounded-[6px] text-[11px] font-mono font-medium transition-colors focus-ring ${
                      isActive
                        ? "text-graphite"
                        : "text-graphite-muted hover:text-graphite"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="preview-env-pill"
                        transition={SPRING_FOLLOW_THROUGH}
                        className="absolute inset-0 rounded-[6px] bg-surface border border-border-light shadow-[0_1px_2px_rgba(23,24,27,0.06)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: item.dotColor }}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">{item.label}</span>
                      <span className="sm:hidden">{item.shortLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Workspace Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
            {/* Left Sidebar: Collections & History */}
            <aside className="lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-border-light bg-soft-bone/65 flex flex-col">
              {/* Sidebar Tabs */}
              <div className="grid grid-cols-2 border-b border-border-light px-2 pt-2 gap-1 bg-surface/50">
                {(
                  [
                    { id: "collections", label: "Collections", icon: Folder },
                    { id: "history", label: `History (${history.length})`, icon: History },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = sidebarTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSidebarTab(tab.id)}
                      className={`relative pb-2.5 pt-1.5 px-2 flex items-center justify-center gap-1.5 text-[12px] font-medium transition-colors focus-ring ${
                        active
                          ? "text-graphite"
                          : "text-graphite-muted hover:text-graphite"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                      {active && (
                        <motion.span
                          layoutId="preview-sidebar-underline"
                          transition={SPRING_FOLLOW_THROUGH}
                          className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-ignition"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Sidebar Body */}
              <div className="p-3 flex-1 overflow-y-auto workspace-scroll max-h-[260px] lg:max-h-[490px]">
                <AnimatePresence mode="wait">
                  {sidebarTab === "collections" ? (
                    <motion.div
                      key="collections"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{ duration: 0.16, ease: EASE_SNAPPY }}
                      className="space-y-2"
                    >
                      {Object.entries(groupedFolders).map(([folderName, requests]) => {
                        const isOpen = openFolders[folderName] ?? true;
                        return (
                          <div key={folderName}>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenFolders((prev) => ({
                                  ...prev,
                                  [folderName]: !isOpen,
                                }))
                              }
                              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-[7px] text-[12px] font-medium text-graphite hover:bg-surface transition-colors focus-ring"
                            >
                              <ChevronRight
                                className={`w-3.5 h-3.5 text-graphite-muted transition-transform duration-150 ${
                                  isOpen ? "rotate-90" : ""
                                }`}
                                aria-hidden="true"
                              />
                              {isOpen ? (
                                <FolderOpen
                                  className="w-3.5 h-3.5 text-ignition"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Folder
                                  className="w-3.5 h-3.5 text-graphite-muted"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{folderName}</span>
                              <span className="ml-auto text-[10px] font-mono text-graphite-muted">
                                {requests.length}
                              </span>
                            </button>

                            {isOpen && (
                              <div className="mt-1 ml-3 pl-2.5 border-l border-border-light space-y-1">
                                {requests.map((req) => {
                                  const isSelected = req.id === activeRequest.id;
                                  return (
                                    <button
                                      key={req.id}
                                      type="button"
                                      onClick={() => handleSelectRequest(req)}
                                      className={`w-full flex items-center gap-2 px-2 py-2 rounded-[7px] text-left transition-colors focus-ring ${
                                        isSelected
                                          ? "bg-orange-pale border border-orange-border text-graphite"
                                          : "border border-transparent text-graphite-muted hover:text-graphite hover:bg-surface"
                                      }`}
                                    >
                                      <MethodBadge method={req.method} compact />
                                      <span className="text-[12px] truncate">
                                        {req.name}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="history"
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.16, ease: EASE_SNAPPY }}
                      className="space-y-1.5"
                    >
                      {history.map((item, idx) => (
                        <motion.div
                          key={item.id}
                          initial={idx === 0 ? { opacity: 0, y: -6 } : false}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                          className="p-2.5 rounded-[8px] bg-surface border border-border-light"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <MethodBadge method={item.method} compact />
                            <span className="text-[11px] font-mono text-[#15803D] font-medium tabular-nums">
                              {item.status} | {item.durationMs}ms
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-graphite truncate">
                            {item.path}
                          </div>
                          <div className="text-[10px] font-mono text-graphite-muted mt-1 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                            <span>{item.timestamp}</span>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </aside>

            {/* Right Main Area: Request Builder + Response Viewer */}
            <div className="lg:col-span-8 xl:col-span-9 flex flex-col min-w-0 bg-surface">
              {/* URL Bar + Method Selector + Send */}
              <div className="p-4 sm:p-5 border-b border-border-light bg-surface">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {/* Method Selector */}
                  <div className="flex items-center gap-1 p-1 rounded-[9px] bg-soft-bone border border-border-light overflow-x-auto">
                    {HTTP_METHODS.map((method) => {
                      const active = activeMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setOverrideMethod(method)}
                          className={`relative px-2 py-1 rounded-[6px] text-[11px] font-mono font-semibold transition-colors focus-ring shrink-0 ${
                            active
                              ? "text-graphite bg-surface border border-border-light shadow-[0_1px_2px_rgba(23,24,27,0.06)]"
                              : "text-graphite-muted hover:text-graphite"
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>

                  {/* URL Display with live env variable resolution */}
                  <div className="flex-1 min-w-0 h-10 px-3 rounded-[9px] bg-soft-bone border border-border-light flex items-center gap-1.5 overflow-x-auto workspace-scroll">
                    <span className="text-[12px] font-mono px-1.5 py-0.5 rounded bg-orange-pale text-ignition border border-orange-border shrink-0">
                      {env.baseUrl}
                    </span>
                    <span className="text-[13px] font-mono text-graphite whitespace-nowrap">
                      {activeRequest.path}
                      <span className="text-graphite-muted">{enabledQueryString}</span>
                    </span>
                  </div>

                  {/* Send CTA (Ignition Orange) */}
                  <motion.button
                    type="button"
                    onClick={handleSendRequest}
                    disabled={isSending}
                    {...tactileButtonMotion}
                    className="h-10 px-5 rounded-[9px] bg-ignition hover:bg-ignition-hover active:bg-ignition-active text-white font-medium text-[13px] inline-flex items-center justify-center gap-2 border border-ignition shadow-[0_1px_2px_rgba(23,24,27,0.12)] shrink-0 focus-ring disabled:opacity-75"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Sending</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Send</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Request Configuration Tabs */}
                <div className="mt-4 flex items-center gap-1 border-b border-border-light overflow-x-auto">
                  {(
                    [
                      { id: "params", label: `Params (${activeRequest.params.length})` },
                      { id: "headers", label: `Headers (${activeRequest.headers.length})` },
                      { id: "auth", label: "Auth" },
                      { id: "body", label: "Body" },
                    ] as const
                  ).map((tab) => {
                    const active = requestTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setRequestTab(tab.id)}
                        className={`relative px-3 py-2 text-[12px] font-medium whitespace-nowrap transition-colors focus-ring ${
                          active
                            ? "text-graphite"
                            : "text-graphite-muted hover:text-graphite"
                        }`}
                      >
                        {tab.label}
                        {active && (
                          <motion.span
                            layoutId="preview-req-tab"
                            transition={SPRING_FOLLOW_THROUGH}
                            className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-ignition"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Request Config Tab Body */}
                <div className="mt-3 min-h-[112px]">
                  <AnimatePresence mode="wait">
                    {requestTab === "params" && (
                      <motion.div
                        key="params"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                      >
                        {activeRequest.params.length === 0 ? (
                          <p className="text-[12px] font-mono text-graphite-muted py-4">
                            No query parameters configured for this endpoint.
                          </p>
                        ) : (
                          <div className="space-y-1.5">
                            {activeRequest.params.map((param) => {
                              const isDisabled =
                                disabledParams[`${activeRequest.id}:${param.key}`] ??
                                !param.enabled;
                              return (
                                <div
                                  key={param.key}
                                  className="grid grid-cols-12 items-center gap-2 px-3 py-1.5 rounded-[7px] bg-soft-bone border border-border-light text-[12px] font-mono"
                                >
                                  <div className="col-span-5 flex items-center gap-2 min-w-0">
                                    <input
                                      type="checkbox"
                                      checked={!isDisabled}
                                      onChange={() =>
                                        handleToggleParam(param.key, param.enabled)
                                      }
                                      aria-label={`Toggle parameter ${param.key}`}
                                      className="accent-ignition rounded cursor-pointer"
                                    />
                                    <span
                                      className={`truncate ${
                                        isDisabled
                                          ? "text-graphite-subtle line-through"
                                          : "text-graphite"
                                      }`}
                                    >
                                      {param.key}
                                    </span>
                                  </div>
                                  <div className="col-span-7 text-ignition truncate">
                                    {param.value}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {requestTab === "headers" && (
                      <motion.div
                        key="headers"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                        className="space-y-1.5"
                      >
                        {activeRequest.headers.map((header) => (
                          <div
                            key={header.key}
                            className="grid grid-cols-12 gap-2 px-3 py-1.5 rounded-[7px] bg-soft-bone border border-border-light text-[12px] font-mono"
                          >
                            <span className="col-span-5 text-graphite-muted truncate">
                              {header.key}
                            </span>
                            <span className="col-span-7 text-graphite truncate">
                              {header.value.replace("{{TOKEN}}", env.token)}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {requestTab === "auth" && (
                      <motion.div
                        key="auth"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                        className="p-3 rounded-[9px] bg-soft-bone border border-border-light flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-[8px] bg-orange-pale border border-orange-border flex items-center justify-center text-ignition">
                            <Shield className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="text-[12px] font-medium text-graphite">
                              {activeRequest.authType}
                            </div>
                            <div className="text-[11px] font-mono text-graphite-muted">
                              Supported in Beta: No Auth | Bearer Token | Basic Auth
                            </div>
                          </div>
                        </div>
                        {activeRequest.authType === "Bearer Token" && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] bg-surface border border-border-light text-[11px] font-mono text-graphite">
                            <KeyRound className="w-3 h-3 text-ignition" aria-hidden="true" />
                            <span>Bearer {env.token}</span>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {requestTab === "body" && (
                      <motion.div
                        key="body"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                      >
                        <pre className="p-3 rounded-[9px] bg-soft-bone border border-border-light text-[12px] font-mono text-graphite overflow-x-auto leading-relaxed">
                          {activeRequest.body ??
                            `// ${activeMethod} requests typically use query parameters instead of a JSON body.`}
                        </pre>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Execution Signal Divider */}
              <div className="relative h-0.5 bg-border-light overflow-hidden">
                <AnimatePresence>
                  {isSending && (
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.34, ease: "easeInOut" }}
                      className="absolute inset-y-0 w-1/2 bg-ignition"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Response Viewer */}
              <div className="p-4 sm:p-5 bg-soft-bone/45 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-mono font-medium uppercase tracking-wider text-graphite-muted">
                      Response
                    </span>
                    <div className="flex items-center gap-1">
                      {(["body", "headers"] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setResponseTab(tab)}
                          className={`px-2.5 py-1 rounded-[6px] text-[11px] font-medium capitalize transition-colors focus-ring ${
                            responseTab === tab
                              ? "bg-surface text-graphite border border-border-light shadow-[0_1px_2px_rgba(23,24,27,0.05)]"
                              : "text-graphite-muted hover:text-graphite"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Response Telemetry Badges */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <motion.span
                      key={`${activeRequest.id}-${executionCount}`}
                      initial={{ scale: 0.92, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={SPRING_FOLLOW_THROUGH}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] bg-[#ECFDF3] border border-[#BBF7D0] text-[#15803D] text-[11px] font-mono font-semibold tabular-nums"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
                      {activeRequest.responseStatus} {activeRequest.responseStatusText}
                    </motion.span>
                    <span className="px-2 py-1 rounded-[7px] bg-surface border border-border-light text-[11px] font-mono text-graphite tabular-nums">
                      {displayedLatency} ms
                    </span>
                    <span className="px-2 py-1 rounded-[7px] bg-surface border border-border-light text-[11px] font-mono text-graphite-muted tabular-nums">
                      {activeRequest.responseSize}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyResponse}
                      aria-label="Copy response JSON"
                      className="h-7 px-2.5 rounded-[7px] bg-surface hover:bg-soft-bone border border-border-light text-[11px] font-mono text-graphite inline-flex items-center gap-1.5 transition-colors focus-ring"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-[#15803D]" aria-hidden="true" />
                          <span className="text-[#15803D]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Response Body / Headers Output */}
                <div className="flex-1 rounded-[11px] bg-soft-bone border border-border-light p-3.5 overflow-x-auto workspace-scroll">
                  {responseTab === "body" ? (
                    <pre className="text-[12px] sm:text-[13px] font-mono leading-[1.65] text-graphite">
                      <code>{resolvedResponseBody}</code>
                    </pre>
                  ) : (
                    <div className="space-y-1.5">
                      {activeRequest.responseHeaders.map((h) => (
                        <div
                          key={h.key}
                          className="grid grid-cols-12 gap-2 text-[12px] font-mono py-1 border-b border-border-light last:border-0"
                        >
                          <span className="col-span-4 text-ignition truncate">
                            {h.key}
                          </span>
                          <span className="col-span-8 text-graphite break-all">
                            {h.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
