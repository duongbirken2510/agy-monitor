import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const APP_URI = "ui://agy-monitor/app.html";
const APP_MIME = "text/html;profile=mcp-app";
const VERSION = "1.3.1";

function parseArgs(argv) {
  const out = { dataDir: "", appHtml: "" };
  for (const arg of argv) {
    if (arg.startsWith("--data_dir=")) out.dataDir = arg.slice("--data_dir=".length);
    else if (arg.startsWith("--app_html=")) out.appHtml = arg.slice("--app_html=".length);
  }
  return out;
}

const cliArgs = parseArgs(process.argv.slice(2));
const home = os.homedir();
const hostname = os.hostname() || "local-mac";
const geminiRoot = path.join(home, ".gemini");
const brainDir = path.join(geminiRoot, "antigravity", "brain");
const cliDataDir = process.env.ANTIGRAVITY_CLI_DATA_DIR || path.join(geminiRoot, "antigravity-cli");
const pluginsDir = path.join(geminiRoot, "config", "plugins");
const skillsDir = path.join(geminiRoot, "config", "skills");
const defaultICloudSyncDir = path.join(
  home,
  "Library",
  "Mobile Documents",
  "com~apple~CloudDocs",
  "AgyMonitorSync"
);

const scriptDir = typeof __dirname !== "undefined" ? __dirname : process.cwd();
const pluginRoot = path.resolve(scriptDir, "..");
const dataDir =
  cliArgs.dataDir || path.join(geminiRoot, "antigravity", "plugin_data", "agy-monitor");
const appHtmlPath =
  cliArgs.appHtml || process.env.AGY_MONITOR_HTML || path.join(pluginRoot, "dist", "app.html");

const TIER_PRESETS = {
  Ultra: {
    gemini5h: 40_000_000,
    gemini7d: 400_000_000,
    partner5h: 15_000_000,
    partner7d: 150_000_000,
  },
  Pro: {
    gemini5h: 25_000_000,
    gemini7d: 250_000_000,
    partner5h: 8_000_000,
    partner7d: 80_000_000,
  },
  Plus: {
    gemini5h: 10_000_000,
    gemini7d: 80_000_000,
    partner5h: 0,
    partner7d: 0,
  },
  Free: {
    gemini5h: 5_000_000,
    gemini7d: 35_000_000,
    partner5h: 0,
    partner7d: 0,
  },
};

const sysLang = String(process.env.LANG || process.env.LC_ALL || "").toLowerCase();
const DEFAULT_PREFS = {
  lang: sysLang.startsWith("vi") ? "vi" : "en",
  currency: "USD",
  vndRate: 25500,
  budget5hTokens: 25_000_000,
  budgetWeeklyTokens: 250_000_000,
  contextWindowMax: 200_000,
  contextWarnTokens: 120_000,
  runwayWarnMinutes: 10,
  autoRefreshSec: 60,
  soundAlert: true,
  priceInputPerM: 1.25,
  priceCachePerM: 0.31,
  priceOutputPerM: 5.0,
  includeCli: true,
  hidePartnerQuota: false,
  quotaWindowView: "5h",
  syncEnabled: false,
  syncFolderPath: "",
};

function ensureDataDir() {
  try {
    fs.mkdirSync(dataDir, { recursive: true });
  } catch {
    // ignore
  }
}

function loadJsonFile(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonFile(filePath, data) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", { mode: 0o600 });
    return true;
  } catch {
    return false;
  }
}

function loadPrefs() {
  const raw = loadJsonFile(path.join(dataDir, "prefs.json"), null);
  return { ...DEFAULT_PREFS, ...(raw || {}) };
}

function savePrefs(partial) {
  const current = loadPrefs();
  const next = { ...current };
  if (partial && typeof partial === "object") {
    if (partial.lang === "vi" || partial.lang === "en") next.lang = partial.lang;
    if (partial.currency === "USD" || partial.currency === "VND") next.currency = partial.currency;
    if (partial.quotaWindowView === "5h" || partial.quotaWindowView === "7d") {
      next.quotaWindowView = partial.quotaWindowView;
    }
    if (typeof partial.includeCli === "boolean") next.includeCli = partial.includeCli;
    if (typeof partial.hidePartnerQuota === "boolean") {
      next.hidePartnerQuota = partial.hidePartnerQuota;
    }
    if (typeof partial.syncEnabled === "boolean") next.syncEnabled = partial.syncEnabled;
    if (typeof partial.soundAlert === "boolean") next.soundAlert = partial.soundAlert;
    if (typeof partial.syncFolderPath === "string") {
      next.syncFolderPath = partial.syncFolderPath.trim().slice(0, 400);
    }
    for (const key of [
      "vndRate",
      "budget5hTokens",
      "budgetWeeklyTokens",
      "contextWindowMax",
      "contextWarnTokens",
      "runwayWarnMinutes",
      "autoRefreshSec",
      "priceInputPerM",
      "priceCachePerM",
      "priceOutputPerM",
    ]) {
      if (partial[key] !== undefined) {
        const num = Number(partial[key]);
        if (Number.isFinite(num) && num >= 0) next[key] = num;
      }
    }
  }
  ensureDataDir();
  saveJsonFile(path.join(dataDir, "prefs.json"), next);
  return next;
}

// Local + Official ConversationService session annotations
function loadSessionAnnotations() {
  return loadJsonFile(path.join(dataDir, "session_annotations.json"), {});
}

function saveSessionAnnotations(map) {
  ensureDataDir();
  saveJsonFile(path.join(dataDir, "session_annotations.json"), map);
  return map;
}

async function tryOfficialConversationUpdate(conversationId, annotationsPatch) {
  const lsAddr = process.env.ANTIGRAVITY_LS_ADDRESS;
  const csrf = process.env.ANTIGRAVITY_CSRF_TOKEN;
  if (!lsAddr || !csrf || typeof fetch !== "function") return false;
  try {
    const res = await fetch(
      `http://${lsAddr}/product.v1.ConversationService/UpdateConversation`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Connect-Protocol-Version": "1",
          "x-antigravity-csrf-token": csrf,
        },
        body: JSON.stringify({ conversationId, annotations: annotationsPatch }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

async function organizeSessions(args = {}) {
  const ids = Array.isArray(args.conversationIds)
    ? args.conversationIds.map((x) => String(x || "").trim()).filter(Boolean)
    : args.conversationId
      ? [String(args.conversationId).trim()]
      : [];
  if (!ids.length) return { updated: 0, syncedLs: 0 };

  const store = loadSessionAnnotations();
  const op = String(args.operation || "");
  let updated = 0;
  let syncedLs = 0;

  for (const id of ids) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$/.test(id)) continue;
    const cur = store[id] || {
      title: "",
      starred: false,
      pinned: false,
      archived: false,
      tags: [],
    };
    const lsPatch = {};

    if (op === "star") {
      cur.starred = args.value !== undefined ? Boolean(args.value) : !cur.starred;
      lsPatch.starred = cur.starred;
    } else if (op === "pin") {
      cur.pinned = args.value !== undefined ? Boolean(args.value) : !cur.pinned;
      lsPatch.pinned = cur.pinned;
    } else if (op === "archive") {
      cur.archived = args.value !== undefined ? Boolean(args.value) : true;
      lsPatch.archived = cur.archived;
    } else if (op === "unarchive") {
      cur.archived = false;
      lsPatch.archived = false;
    } else if (op === "rename") {
      const newTitle = String(args.title || "").trim().slice(0, 140);
      cur.title = newTitle;
      if (newTitle) lsPatch.title = newTitle;
    } else if (op === "tag") {
      const rawTag = String(args.tag || "").trim().slice(0, 36);
      const tagsSet = new Set(Array.isArray(cur.tags) ? cur.tags : []);
      if (rawTag) {
        if (tagsSet.has(rawTag) && args.toggle) tagsSet.delete(rawTag);
        else tagsSet.add(rawTag);
      } else if (args.clearTags) {
        tagsSet.clear();
      }
      cur.tags = [...tagsSet].slice(0, 8);
      lsPatch.tags = cur.tags;
    }

    store[id] = cur;
    updated++;
    if (Object.keys(lsPatch).length > 0) {
      const ok = await tryOfficialConversationUpdate(id, lsPatch);
      if (ok) syncedLs++;
    }
  }

  saveSessionAnnotations(store);
  return { updated, syncedLs };
}

function defaultAccountEntry(prefs) {
  const isVi = prefs?.lang === "vi";
  return {
    id: "acc_default",
    name: os.userInfo()?.username || (isVi ? "Tài khoản chính" : "Primary Account"),
    email: "",
    tier: "Pro",
    tag: isVi ? "Chính" : "Primary",
    authUserIndex: 0,
    disabled: false,
    gemini5h: prefs?.budget5hTokens || TIER_PRESETS.Pro.gemini5h,
    gemini7d: prefs?.budgetWeeklyTokens || TIER_PRESETS.Pro.gemini7d,
    partner5h: TIER_PRESETS.Pro.partner5h,
    partner7d: TIER_PRESETS.Pro.partner7d,
    createdAt: new Date().toISOString(),
  };
}

function normalizeAccount(raw, idx = 0) {
  const tier = ["Ultra", "Pro", "Plus", "Free"].includes(raw?.tier) ? raw.tier : "Pro";
  const preset = TIER_PRESETS[tier];
  const cleanId =
    typeof raw?.id === "string" && /^[a-zA-Z0-9_-]{2,64}$/.test(raw.id)
      ? raw.id
      : `acc_${Date.now()}_${idx}`;
  const numOr = (val, def) => {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : def;
  };
  const authIdxRaw = Number(raw?.authUserIndex);
  const authUserIndex =
    Number.isInteger(authIdxRaw) && authIdxRaw >= 0 && authIdxRaw <= 15 ? authIdxRaw : 0;
  return {
    id: cleanId,
    name: String(raw?.name || `Tài khoản ${idx + 1}`).trim().slice(0, 80) || `Tài khoản ${idx + 1}`,
    email: String(raw?.email || "").trim().slice(0, 120),
    tier,
    tag: String(raw?.tag || "").trim().slice(0, 32),
    authUserIndex,
    disabled: Boolean(raw?.disabled),
    gemini5h: numOr(raw?.gemini5h, preset.gemini5h),
    gemini7d: numOr(raw?.gemini7d, preset.gemini7d),
    partner5h: numOr(raw?.partner5h, preset.partner5h),
    partner7d: numOr(raw?.partner7d, preset.partner7d),
    createdAt: raw?.createdAt || new Date().toISOString(),
  };
}

function loadAccountStore(prefs = loadPrefs()) {
  const fallback = {
    activeAccountId: "acc_default",
    switchedAtMs: 0,
    accounts: [defaultAccountEntry(prefs)],
    sessionAccountMap: {},
  };
  const raw = loadJsonFile(path.join(dataDir, "accounts.json"), null);
  if (!raw) return fallback;
  const accounts =
    Array.isArray(raw.accounts) && raw.accounts.length > 0
      ? raw.accounts.map((a, idx) => normalizeAccount(a, idx))
      : [defaultAccountEntry(prefs)];
  const validIds = new Set(accounts.map((a) => a.id));
  const activeAccountId = validIds.has(raw.activeAccountId) ? raw.activeAccountId : accounts[0].id;
  const sessionAccountMap =
    raw.sessionAccountMap && typeof raw.sessionAccountMap === "object"
      ? { ...raw.sessionAccountMap }
      : {};
  return {
    activeAccountId,
    switchedAtMs: Number(raw.switchedAtMs) || 0,
    accounts,
    sessionAccountMap,
  };
}

function saveAccountStore(store) {
  ensureDataDir();
  saveJsonFile(path.join(dataDir, "accounts.json"), store);
  return store;
}

function manageAccount(args = {}) {
  const prefs = loadPrefs();
  const store = loadAccountStore(prefs);
  const action = String(args.action || "");

  if (action === "upsert") {
    const payload = args.account && typeof args.account === "object" ? args.account : args;
    const tier = ["Ultra", "Pro", "Plus", "Free"].includes(payload.tier) ? payload.tier : "Pro";
    const preset = TIER_PRESETS[tier];
    const existingIdx = payload.id
      ? store.accounts.findIndex((a) => a.id === String(payload.id))
      : -1;
    if (existingIdx >= 0) {
      const prev = store.accounts[existingIdx];
      const tierChanged = payload.tier && payload.tier !== prev.tier;
      const updated = normalizeAccount({
        ...prev,
        ...payload,
        id: prev.id,
        tier,
        gemini5h:
          tierChanged && payload.gemini5h === undefined
            ? preset.gemini5h
            : payload.gemini5h ?? prev.gemini5h,
        gemini7d:
          tierChanged && payload.gemini7d === undefined
            ? preset.gemini7d
            : payload.gemini7d ?? prev.gemini7d,
        partner5h:
          tierChanged && payload.partner5h === undefined
            ? preset.partner5h
            : payload.partner5h ?? prev.partner5h,
        partner7d:
          tierChanged && payload.partner7d === undefined
            ? preset.partner7d
            : payload.partner7d ?? prev.partner7d,
      });
      store.accounts[existingIdx] = updated;
      if (payload.setActive && !updated.disabled) {
        store.activeAccountId = updated.id;
        store.switchedAtMs = Date.now();
      }
    } else {
      const id = `acc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const created = normalizeAccount({
        id,
        name: payload.name || "Tài khoản mới",
        email: payload.email || "",
        tier,
        tag: payload.tag || "",
        authUserIndex: payload.authUserIndex ?? store.accounts.length,
        disabled: Boolean(payload.disabled),
        gemini5h: payload.gemini5h !== undefined ? payload.gemini5h : preset.gemini5h,
        gemini7d: payload.gemini7d !== undefined ? payload.gemini7d : preset.gemini7d,
        partner5h: payload.partner5h !== undefined ? payload.partner5h : preset.partner5h,
        partner7d: payload.partner7d !== undefined ? payload.partner7d : preset.partner7d,
        createdAt: new Date().toISOString(),
      });
      store.accounts.push(created);
      if (payload.setActive && !created.disabled) {
        store.activeAccountId = created.id;
        store.switchedAtMs = Date.now();
      }
    }
    return saveAccountStore(store);
  }

  if (action === "set_active") {
    const targetId = String(args.accountId || "");
    const found = store.accounts.find((a) => a.id === targetId);
    if (found) {
      found.disabled = false;
      store.activeAccountId = found.id;
      store.switchedAtMs = Date.now();
      saveAccountStore(store);
    }
    return store;
  }

  if (action === "toggle_disable") {
    const targetId = String(args.accountId || "");
    const found = store.accounts.find((a) => a.id === targetId);
    if (found) {
      found.disabled = !found.disabled;
      if (found.disabled && store.activeAccountId === found.id) {
        const nextActive = store.accounts.find((a) => !a.disabled && a.id !== found.id);
        if (nextActive) {
          store.activeAccountId = nextActive.id;
          store.switchedAtMs = Date.now();
        } else {
          found.disabled = false;
        }
      }
      saveAccountStore(store);
    }
    return store;
  }

  if (action === "delete") {
    const targetId = String(args.accountId || "");
    if (store.accounts.length > 1) {
      const idx = store.accounts.findIndex((a) => a.id === targetId);
      if (idx >= 0) {
        store.accounts.splice(idx, 1);
        const fallbackId = store.accounts[0].id;
        if (store.activeAccountId === targetId) {
          store.activeAccountId = fallbackId;
          store.switchedAtMs = Date.now();
        }
        for (const [convId, accId] of Object.entries(store.sessionAccountMap)) {
          if (accId === targetId) store.sessionAccountMap[convId] = fallbackId;
        }
        saveAccountStore(store);
      }
    }
    return store;
  }

  if (action === "assign_session") {
    const convId = String(args.conversationId || "").trim();
    const targetId = String(args.accountId || "").trim();
    if (convId && store.accounts.some((a) => a.id === targetId)) {
      store.sessionAccountMap[convId] = targetId;
      saveAccountStore(store);
    }
    return store;
  }

  return store;
}

function classifyModelBucket(modelName) {
  const m = String(modelName || "").toLowerCase();
  if (
    m.includes("claude") ||
    m.includes("sonnet") ||
    m.includes("opus") ||
    m.includes("haiku") ||
    m.includes("gpt") ||
    m.includes("anthropic") ||
    m.includes("openai") ||
    /\bo[134](-|$)/.test(m)
  ) {
    return "partner";
  }
  return "gemini";
}

function stripJsonQuotes(val) {
  if (typeof val !== "string") return "";
  const trimmed = val.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  return trimmed;
}

function inferProjectFromPath(rawPath) {
  const raw = stripJsonQuotes(rawPath);
  if (!raw) return "";
  const p = raw.replace(/\\/g, "/");
  const isAbs = p.startsWith("/") || /^[A-Za-z]:\//.test(p);
  if (!isAbs) return "";
  if (
    p.includes("/.system_generated/") ||
    p.startsWith("/var/folders/") ||
    p.startsWith("/tmp/") ||
    p.startsWith("/private/var/") ||
    /\/AppData\/Local\/Temp\//i.test(p)
  ) {
    return "";
  }
  const normHome = home.replace(/\\/g, "/").replace(/\/$/, "");
  const pLower = p.toLowerCase();
  const homeLower = normHome.toLowerCase();

  if (pLower.startsWith(`${homeLower}/.gemini/config/plugins/`)) {
    const seg = p.slice(`${normHome}/.gemini/config/plugins/`.length).split("/")[0];
    return seg ? `plugin:${seg}` : "";
  }
  if (pLower.startsWith(`${homeLower}/.gemini/config/skills/`)) {
    const seg = p.slice(`${normHome}/.gemini/config/skills/`.length).split("/")[0];
    return seg ? `skill:${seg}` : "";
  }
  if (pLower.startsWith(`${homeLower}/.gemini/antigravity/scratch/`)) {
    const seg = p.slice(`${normHome}/.gemini/antigravity/scratch/`.length).split("/")[0];
    return seg || "";
  }
  if (pLower.startsWith(`${homeLower}/.gemini/`)) {
    return "";
  }
  if (pLower.startsWith(`${homeLower}/`)) {
    const rel = p.slice(normHome.length + 1).split("/");
    const top = rel[0] || "";
    if (!top || top === "Library" || top === "AppData" || top.startsWith(".")) return "";
    if (
      ["Projects", "Developer", "Desktop", "Documents", "Repos", "Workspace", "code", "source"].includes(
        top
      )
    ) {
      if (top === "source" && rel[1] === "repos" && rel[2]) return rel[2];
      return rel[1] || top;
    }
    return top;
  }
  // Secondary Windows drives like D:/Projects/MyApp or E:/LIVE-AIRPORT-TIKTOK
  const driveMatch = p.match(/^[A-Za-z]:\/([^/]+)(?:\/([^/]+))?/);
  if (driveMatch) {
    const first = driveMatch[1];
    const second = driveMatch[2];
    if (["Windows", "Program Files", "Program Files (x86)", "ProgramData", "Users"].includes(first)) {
      return "";
    }
    if (["Projects", "Developer", "Workspace", "Repos", "Code", "code"].includes(first) && second) {
      return second;
    }
    return first;
  }
  return "";
}

function detectExternalGeminiApiCommand(cmdRaw, tsMs, convId, sessionTitle) {
  const cmd = stripJsonQuotes(cmdRaw);
  if (!cmd) return null;
  // Ignore commands that only install, configure, or check help/whoami
  if (!/\bgemini-api\b/.test(cmd) && !cmd.includes("generativelanguage.googleapis.com")) {
    return null;
  }
  if (/\bgemini-api\s+(configure|whoami|auth|--help|models)\b/.test(cmd)) {
    return null;
  }
  let modality = "";
  let modelHint = "";
  if (/\bgemini-api\s+image\b/.test(cmd) || /nano-banana|flash-image|pro-image/.test(cmd)) {
    modality = "image";
    modelHint = "gemini-nano-banana / image";
  } else if (/\bgemini-api\s+video\b/.test(cmd) || /gemini-omni/.test(cmd)) {
    modality = "video";
    modelHint = "gemini-omni-1.2-flash";
  } else if (/\bgemini-api\s+music\b/.test(cmd) || /lyria/.test(cmd)) {
    modality = "music";
    modelHint = "lyria-3.5";
  } else if (/\bgemini-api\s+tts\b/.test(cmd) || /flash-tts/.test(cmd)) {
    modality = "tts";
    modelHint = "gemini-3.8-flash-tts";
  } else if (/\bgemini-api\s+(generate|analyze|transcribe|agent)\b/.test(cmd)) {
    modality = "text_analysis";
    modelHint = "gemini-api CLI";
  } else if (cmd.includes("generativelanguage.googleapis.com/v1beta/interactions") || cmd.includes(":generateContent")) {
    modality = "rest_api";
    modelHint = "generativelanguage REST";
  }
  if (!modality) return null;
  // Redact any inline key/secret before storing preview
  const safePreview = cmd
    .replace(/AQ\.[A-Za-z0-9_-]+/g, "AQ.***")
    .replace(/AIza[A-Za-z0-9_-]+/g, "AIza***")
    .replace(/\s+/g, " ")
    .slice(0, 120);
  return {
    ts: tsMs ? new Date(tsMs).toISOString() : "",
    tsMs: tsMs || 0,
    conversationId: convId,
    sessionTitle,
    modality,
    modelHint,
    preview: safePreview,
  };
}

function extractUserRequestText(raw) {
  if (typeof raw !== "string" || !raw) return "";
  const match = raw.match(/<USER_REQUEST>([\s\S]*?)<\/USER_REQUEST>/i);
  const body = match ? match[1] : raw;
  return body.trim();
}

function estimateCostUsd(inputTokens, cacheReadTokens, outputTokens, prefs) {
  return (
    (inputTokens / 1e6) * prefs.priceInputPerM +
    (cacheReadTokens / 1e6) * prefs.priceCachePerM +
    (outputTokens / 1e6) * prefs.priceOutputPerM
  );
}

const sessionCache = new Map();

function parseSessionTranscript(convId, transcriptPath, stat, source = "app") {
  const cacheKey = `${source}:${convId}`;
  const cached = sessionCache.get(cacheKey);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.data;
  }

  const text = fs.readFileSync(transcriptPath, "utf8");
  const lines = text.split("\n");
  let title = "";
  let createdAtMs = 0;
  let updatedAtMs = Math.floor(stat.mtimeMs);
  let requests = 0;
  let userTurns = 0;
  let inputTokens = 0;
  let cacheReadTokens = 0;
  let outputTokens = 0;
  let latestContextTokens = 0;
  let peakContextTokens = 0;
  let latestCacheReadTokens = 0;
  let latestInputTokens = 0;
  let cacheDrops = 0;
  let compactions = 0;
  let subagents = 0;
  let tpsSum = 0;
  let tpsCount = 0;
  let stepSecSum = 0;
  let stepSecCount = 0;

  const modelCounts = new Map();
  const modelMetrics = new Map();
  const toolCounts = new Map();
  const projectVotes = new Map();
  const dailyMap = new Map();
  const requestEvents = [];
  const searchableBlocks = [];
  const pendingSubagentSpawns = [];
  const childSubagents = [];
  const childIdSet = new Set();
  const externalApiEvents = [];

  let prevPlanner = null;
  let prevStepTs = 0;
  let lastKnownModel = "";
  let turnCounter = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }

    const ts = row.created_at ? Date.parse(row.created_at) : 0;
    if (Number.isFinite(ts) && ts > 0) {
      if (!createdAtMs || ts < createdAtMs) createdAtMs = ts;
      if (ts > updatedAtMs) updatedAtMs = ts;
    }

    if (row.type === "USER_INPUT" || row.source === "USER_EXPLICIT") {
      const clean = extractUserRequestText(row.content || "");
      if (clean) {
        userTurns++;
        turnCounter++;
        const oneLine = clean.replace(/\s+/g, " ").trim();
        if (!title) title = oneLine.slice(0, 110);
        searchableBlocks.push({
          turnIndex: turnCounter,
          stepIndex: row.step_index ?? i,
          kind: "user",
          text: clean.slice(0, 4000),
        });
      }
    }

    if (row.type === "GENERIC" && typeof row.content === "string") {
      const subMatch = row.content.match(
        /Created the following subagent:\s*\{[\s\S]*?"conversationId"\s*:\s*"([a-zA-Z0-9_-]+)"/
      );
      if (subMatch) {
        const childId = subMatch[1];
        const meta = pendingSubagentSpawns.shift() || { role: "Subagent", typeName: "subagent" };
        if (!childIdSet.has(childId)) {
          childIdSet.add(childId);
          childSubagents.push({
            conversationId: childId,
            role: meta.role,
            typeName: meta.typeName,
            spawnedAt: row.created_at || "",
          });
        }
      }
    }

    if (row.type === "SYSTEM_MESSAGE" && typeof row.content === "string") {
      const senderMatch = row.content.match(
        /sender=([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i
      );
      if (senderMatch) {
        const sid = senderMatch[1];
        if (sid !== convId && !childIdSet.has(sid)) {
          childIdSet.add(sid);
          childSubagents.push({
            conversationId: sid,
            role: "Worker / Subagent",
            typeName: "agent",
            spawnedAt: row.created_at || "",
          });
        }
      }
    }

    if (row.type === "PLANNER_RESPONSE") {
      requests++;
      if (row.model && String(row.model).trim()) {
        lastKnownModel = String(row.model).trim();
      }
      const model = lastKnownModel || "default";
      const bucket = classifyModelBucket(model);
      const inTok = Number(row.input_tokens) || 0;
      const cacheTok = Number(row.cache_read_tokens) || 0;
      const outTok = Number(row.output_tokens) || 0;
      const ctxTok = inTok + cacheTok;

      inputTokens += inTok;
      cacheReadTokens += cacheTok;
      outputTokens += outTok;
      latestContextTokens = ctxTok;
      latestCacheReadTokens = cacheTok;
      latestInputTokens = inTok;
      if (ctxTok > peakContextTokens) peakContextTokens = ctxTok;

      modelCounts.set(model, (modelCounts.get(model) || 0) + 1);
      const mm = modelMetrics.get(model) || {
        requests: 0,
        inputTokens: 0,
        cacheReadTokens: 0,
        outputTokens: 0,
        cacheDrops: 0,
        tpsSum: 0,
        tpsCount: 0,
        stepSecSum: 0,
        stepSecCount: 0,
      };
      mm.requests += 1;
      mm.inputTokens += inTok;
      mm.cacheReadTokens += cacheTok;
      mm.outputTokens += outTok;

      let isCacheDrop = false;
      let isCompacted = false;
      if (prevPlanner) {
        const dt = ts && prevPlanner.ts ? ts - prevPlanner.ts : 0;
        if (
          prevPlanner.model === model &&
          dt >= 0 &&
          dt <= 5 * 60 * 1000 &&
          prevPlanner.ctxTok >= 10_000 &&
          cacheTok < prevPlanner.ctxTok * 0.4 &&
          inTok > 8_000
        ) {
          isCacheDrop = true;
          cacheDrops++;
          mm.cacheDrops += 1;
        }
        if (
          prevPlanner.ctxTok >= 12_000 &&
          ctxTok > 0 &&
          ctxTok < prevPlanner.ctxTok * 0.65 &&
          prevPlanner.ctxTok - ctxTok >= 8_000
        ) {
          isCompacted = true;
          compactions++;
        }
      }

      let tps = 0;
      let stepSec = 0;
      if (ts && prevStepTs && ts > prevStepTs) {
        const deltaSec = (ts - prevStepTs) / 1000;
        if (deltaSec >= 0.25 && deltaSec <= 240) {
          stepSec = Math.round(deltaSec * 10) / 10;
          stepSecSum += stepSec;
          stepSecCount += 1;
          mm.stepSecSum += stepSec;
          mm.stepSecCount += 1;
          if (deltaSec >= 0.4 && deltaSec <= 120 && outTok > 0) {
            tps = Math.round((outTok / deltaSec) * 10) / 10;
            tpsSum += tps;
            tpsCount += 1;
            mm.tpsSum += tps;
            mm.tpsCount += 1;
          }
        }
      }
      modelMetrics.set(model, mm);

      const stepTools = [];
      if (Array.isArray(row.tool_calls)) {
        for (const tc of row.tool_calls) {
          const name = tc?.name ? String(tc.name) : "";
          if (!name) continue;
          stepTools.push(name);
          toolCounts.set(name, (toolCounts.get(name) || 0) + 1);

          const rawArgsObj = tc.args || tc.arguments || null;
          const argsText =
            typeof tc?.arguments_json === "string"
              ? tc.arguments_json
              : rawArgsObj
                ? JSON.stringify(rawArgsObj)
                : "";

          if (rawArgsObj && typeof rawArgsObj === "object") {
            const pathCandidate =
              rawArgsObj.Path || rawArgsObj.TargetFile || rawArgsObj.DirectoryPath || rawArgsObj.Cwd;
            if (pathCandidate) {
              const proj = inferProjectFromPath(String(pathCandidate));
              if (proj) projectVotes.set(proj, (projectVotes.get(proj) || 0) + 2);
            }
            if (rawArgsObj.CommandLine) {
              const cmdStr = stripJsonQuotes(String(rawArgsObj.CommandLine));
              const cdMatch = cmdStr.match(/\bcd\s+([^\s;&|]+)/);
              if (cdMatch) {
                const proj = inferProjectFromPath(cdMatch[1]);
                if (proj) projectVotes.set(proj, (projectVotes.get(proj) || 0) + 1);
              }
              const apiEv = detectExternalGeminiApiCommand(
                cmdStr,
                ts || updatedAtMs,
                convId,
                title || `Session ${convId.slice(0, 8)}`
              );
              if (apiEv) externalApiEvents.push(apiEv);
            }
          }

          if (name === "invoke_subagent") {
            subagents++;
            const role = stripJsonQuotes(String(rawArgsObj?.Role || "Subagent")).slice(0, 60);
            const typeName = stripJsonQuotes(String(rawArgsObj?.TypeName || "subagent")).slice(
              0,
              40
            );
            pendingSubagentSpawns.push({ role, typeName });
          } else if (name === "swarm") {
            const act = stripJsonQuotes(String(rawArgsObj?.action || ""));
            if (act === "add") {
              subagents++;
              const wName = stripJsonQuotes(String(rawArgsObj?.name || "worker"));
              pendingSubagentSpawns.push({ role: `@${wName}`, typeName: "swarm-worker" });
            }
          }

          if (argsText) {
            searchableBlocks.push({
              turnIndex: turnCounter || 1,
              stepIndex: row.step_index ?? i,
              kind: "tool",
              text: `${name}: ${argsText.slice(0, 2200)}`,
            });
          }
        }
      }

      if (typeof row.content === "string" && row.content.trim()) {
        searchableBlocks.push({
          turnIndex: turnCounter || 1,
          stepIndex: row.step_index ?? i,
          kind: "assistant",
          text: row.content.slice(0, 6000),
        });
      }

      const eventTs = ts || updatedAtMs;
      if (eventTs > 0) {
        const dayKey = new Date(eventTs).toISOString().slice(0, 10);
        const dm = dailyMap.get(dayKey) || { requests: 0, tokens: 0 };
        dm.requests += 1;
        dm.tokens += inTok + cacheTok + outTok;
        dailyMap.set(dayKey, dm);
      }

      requestEvents.push({
        stepIndex: row.step_index ?? requestEvents.length,
        ts: eventTs,
        model,
        bucket,
        inTok,
        cacheTok,
        outTok,
        ctxTok,
        tps,
        stepSec,
        tools: stepTools.slice(0, 4),
        cacheDrop: isCacheDrop,
        compacted: isCompacted,
      });

      prevPlanner = { ts, model, ctxTok };
    }

    if (ts > 0) prevStepTs = ts;
  }

  // Any remaining unmatched subagent spawns (e.g. built-in image-generator without separate transcript)
  for (const rem of pendingSubagentSpawns) {
    childSubagents.push({
      conversationId: "",
      role: rem.role,
      typeName: rem.typeName,
      spawnedAt: "",
    });
  }

  let primaryModel = "unknown";
  let bestCount = -1;
  for (const [m, c] of modelCounts.entries()) {
    if (c > bestCount) {
      bestCount = c;
      primaryModel = m;
    }
  }

  let project = "General / Chat";
  let bestProjScore = 0;
  for (const [pName, sc] of projectVotes.entries()) {
    if (sc > bestProjScore) {
      bestProjScore = sc;
      project = pName;
    }
  }

  if (!createdAtMs) createdAtMs = Math.floor(stat.birthtimeMs || stat.mtimeMs);
  if (!title) title = `${source === "cli" ? "CLI" : "Session"} ${convId.slice(0, 8)}`;

  const totalPromptTokens = inputTokens + cacheReadTokens;
  const cacheHitRate =
    totalPromptTokens > 0 ? Math.round((cacheReadTokens / totalPromptTokens) * 1000) / 10 : 0;

  const data = {
    id: convId,
    source,
    project,
    transcriptPath,
    title,
    createdAt: new Date(createdAtMs).toISOString(),
    updatedAt: new Date(updatedAtMs).toISOString(),
    createdAtMs,
    updatedAtMs,
    primaryModel,
    requests,
    userTurns,
    inputTokens,
    cacheReadTokens,
    outputTokens,
    totalTokens: totalPromptTokens + outputTokens,
    latestContextTokens,
    latestCacheReadTokens,
    latestInputTokens,
    peakContextTokens,
    cacheHitRate,
    cacheDrops,
    compactions,
    subagents,
    childSubagents,
    externalApiEvents,
    avgTps: tpsCount > 0 ? Math.round((tpsSum / tpsCount) * 10) / 10 : 0,
    avgStepSec: stepSecCount > 0 ? Math.round((stepSecSum / stepSecCount) * 10) / 10 : 0,
    modelMetrics: Object.fromEntries(modelMetrics),
    toolCounts: Object.fromEntries(toolCounts),
    dailyMap: Object.fromEntries(dailyMap),
    requestEvents,
    searchableBlocks,
  };

  sessionCache.set(cacheKey, { mtimeMs: stat.mtimeMs, size: stat.size, data });
  return data;
}

function findCliTranscriptFiles(rootDir, maxDepth = 4) {
  const results = [];
  if (!fs.existsSync(rootDir)) return results;
  function walk(dir, depth) {
    if (depth > maxDepth) return;
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name === "node_modules" || e.name === ".git" || e.name === "log") continue;
        walk(full, depth + 1);
      } else if (
        e.isFile() &&
        (e.name === "transcript.jsonl" ||
          (e.name.endsWith(".jsonl") && e.name !== "transcript_full.jsonl"))
      ) {
        results.push(full);
      }
    }
  }
  walk(rootDir, 0);
  return results;
}

function scanAllSessions(includeCli = true) {
  const sessions = [];
  const seenIds = new Set();

  if (fs.existsSync(brainDir)) {
    let entries = [];
    try {
      entries = fs.readdirSync(brainDir, { withFileTypes: true });
    } catch {
      entries = [];
    }
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const convId = entry.name;
      if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$/.test(convId)) continue;
      const transcriptPath = path.join(
        brainDir,
        convId,
        ".system_generated",
        "logs",
        "transcript.jsonl"
      );
      try {
        const stat = fs.statSync(transcriptPath);
        if (!stat.isFile()) continue;
        const parsed = parseSessionTranscript(convId, transcriptPath, stat, "app");
        sessions.push(parsed);
        seenIds.add(convId);
      } catch {
        // skip
      }
    }
  }

  if (includeCli && fs.existsSync(cliDataDir)) {
    const cliFiles = findCliTranscriptFiles(cliDataDir, 4);
    for (const file of cliFiles) {
      try {
        const stat = fs.statSync(file);
        if (!stat.isFile()) continue;
        const base = path.basename(file, ".jsonl");
        const parentName = path.basename(path.dirname(file));
        const rawId = base === "transcript" ? parentName : base;
        const convId = rawId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 120) || "cli_session";
        if (seenIds.has(convId)) continue;
        const parsed = parseSessionTranscript(convId, file, stat, "cli");
        if (parsed.requests > 0 || parsed.userTurns > 0) {
          sessions.push(parsed);
          seenIds.add(convId);
        }
      } catch {
        // skip
      }
    }
  }

  sessions.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  return sessions;
}

function resolveSessionAccounts(sessions, accountStore) {
  let dirty = false;
  const validIds = new Set(accountStore.accounts.map((a) => a.id));
  const fallbackId = accountStore.accounts[0]?.id || "acc_default";
  const activeId = validIds.has(accountStore.activeAccountId)
    ? accountStore.activeAccountId
    : fallbackId;

  for (const s of sessions) {
    const mapped = accountStore.sessionAccountMap[s.id];
    if (mapped && validIds.has(mapped)) continue;
    if (accountStore.switchedAtMs > 0 && s.createdAtMs >= accountStore.switchedAtMs) {
      accountStore.sessionAccountMap[s.id] = activeId;
    } else {
      accountStore.sessionAccountMap[s.id] = fallbackId;
    }
    dirty = true;
  }

  if (dirty) saveAccountStore(accountStore);
  return accountStore.sessionAccountMap;
}

function computeBucketWindow(events, cutoffMs, anchorMs, windowMs, budgetTokens) {
  let usedTokens = 0;
  let requests = 0;
  let oldestTs = 0;
  let newestTs = 0;
  let recent60mTokens = 0;
  const cutoff60m = anchorMs - 3600 * 1000;

  for (const ev of events) {
    if (ev.ts < cutoffMs) continue;
    const tok = ev.inTok + ev.cacheTok + ev.outTok;
    usedTokens += tok;
    requests += 1;
    if (ev.ts >= cutoff60m) recent60mTokens += tok;
    if (!oldestTs || ev.ts < oldestTs) oldestTs = ev.ts;
    if (!newestTs || ev.ts > newestTs) newestTs = ev.ts;
  }

  let remainingPct = 100;
  let usedPct = 0;
  if (budgetTokens > 0) {
    usedPct = Math.min(100, Math.round((usedTokens / budgetTokens) * 1000) / 10);
    remainingPct = Math.max(0, Math.min(100, Math.round((100 - usedPct) * 10) / 10));
  } else {
    usedPct = usedTokens > 0 ? 100 : 0;
    remainingPct = 0;
  }

  const remainingTokens = Math.max(0, budgetTokens - usedTokens);
  // Runway calculation based on last 60m burn rate
  const burnRatePerHour = recent60mTokens;
  const runwayMinutes =
    burnRatePerHour > 50_000 && budgetTokens > 0
      ? Math.round((remainingTokens / burnRatePerHour) * 60)
      : 0;

  const nextRecoveryMs = oldestTs > 0 ? Math.max(0, oldestTs + windowMs - anchorMs) : 0;
  const fullResetMs = newestTs > 0 ? Math.max(0, newestTs + windowMs - anchorMs) : 0;

  return {
    budgetTokens,
    usedTokens,
    remainingTokens,
    requests,
    usedPct,
    remainingPct,
    burnRatePerHour,
    runwayMinutes,
    nextRecoveryMs,
    fullResetMs,
  };
}

function buildAccountsSummary(sessions, accountStore, anchorMs) {
  const sessionAccountMap = resolveSessionAccounts(sessions, accountStore);
  const byAccountEvents = new Map();
  const byAccountStats = new Map();

  for (const acc of accountStore.accounts) {
    byAccountEvents.set(acc.id, { gemini: [], partner: [] });
    byAccountStats.set(acc.id, { sessions: 0, requests: 0, lastUsedMs: 0, totalTokens: 0 });
  }

  for (const s of sessions) {
    const accId = sessionAccountMap[s.id] || accountStore.activeAccountId;
    const bucketLists = byAccountEvents.get(accId);
    const st = byAccountStats.get(accId);
    if (!bucketLists || !st) continue;
    st.sessions += 1;
    st.requests += s.requests;
    st.totalTokens += s.totalTokens;
    if (s.updatedAtMs > st.lastUsedMs) st.lastUsedMs = s.updatedAtMs;
    for (const ev of s.requestEvents) {
      if (ev.bucket === "partner") bucketLists.partner.push(ev);
      else bucketLists.gemini.push(ev);
    }
  }

  const w5h = 5 * 3600 * 1000;
  const w7d = 7 * 86_400 * 1000;
  const cutoff5h = anchorMs - w5h;
  const cutoff7d = anchorMs - w7d;

  const d = new Date(anchorMs);
  const dowProgress = ((d.getDay() + (d.getHours() + d.getMinutes() / 60) / 24) / 7) * 100;
  const steadyPaceRemainingPct = Math.max(5, Math.min(95, Math.round(100 - dowProgress)));

  const tierCounts = { All: accountStore.accounts.length, Ultra: 0, Pro: 0, Plus: 0, Free: 0 };

  const rows = accountStore.accounts.map((acc) => {
    if (tierCounts[acc.tier] !== undefined) tierCounts[acc.tier] += 1;
    const lists = byAccountEvents.get(acc.id) || { gemini: [], partner: [] };
    const st = byAccountStats.get(acc.id) || {
      sessions: 0,
      requests: 0,
      lastUsedMs: 0,
      totalTokens: 0,
    };

    return {
      ...acc,
      isActive: acc.id === accountStore.activeAccountId,
      sessions: st.sessions,
      requests: st.requests,
      totalTokens: st.totalTokens,
      lastUsedAt: st.lastUsedMs > 0 ? new Date(st.lastUsedMs).toISOString() : "",
      lastUsedMs: st.lastUsedMs,
      steadyPaceRemainingPct,
      quota5h: {
        gemini: computeBucketWindow(lists.gemini, cutoff5h, anchorMs, w5h, acc.gemini5h),
        partner: computeBucketWindow(lists.partner, cutoff5h, anchorMs, w5h, acc.partner5h),
      },
      quota7d: {
        gemini: computeBucketWindow(lists.gemini, cutoff7d, anchorMs, w7d, acc.gemini7d),
        partner: computeBucketWindow(lists.partner, cutoff7d, anchorMs, w7d, acc.partner7d),
      },
    };
  });

  return {
    activeAccountId: accountStore.activeAccountId,
    tierCounts,
    tierPresets: TIER_PRESETS,
    rows,
  };
}

// Privacy-safe Multi-Device Sync (numbers only, zero conversation content)
function syncMultiDeviceData(localDailyTotals, prefs, forceExport = false) {
  const syncPath = prefs.syncFolderPath || "";
  const status = {
    enabled: Boolean(prefs.syncEnabled && syncPath),
    syncFolderPath: syncPath,
    defaultICloudPath: defaultICloudSyncDir,
    localDevice: hostname,
    peerDevices: [],
    peerTokensTotal: 0,
    peerRequestsTotal: 0,
    lastSyncedAt: "",
    error: "",
  };

  if (!syncPath || (!prefs.syncEnabled && !forceExport)) {
    return status;
  }

  try {
    fs.mkdirSync(syncPath, { recursive: true });
    const safeHost = hostname.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 48) || "mac";
    const myFile = path.join(syncPath, `agy_monitor_device_${safeHost}.json`);
    const payload = {
      schema: "agy-monitor-sync-v1",
      device: hostname,
      exportedAt: new Date().toISOString(),
      daily: Object.fromEntries(localDailyTotals),
    };
    fs.writeFileSync(myFile, JSON.stringify(payload, null, 2) + "\n", "utf8");
    status.lastSyncedAt = payload.exportedAt;

    const files = fs.readdirSync(syncPath);
    for (const f of files) {
      if (!f.startsWith("agy_monitor_device_") || !f.endsWith(".json")) continue;
      const full = path.join(syncPath, f);
      if (full === myFile) continue;
      try {
        const peer = JSON.parse(fs.readFileSync(full, "utf8"));
        if (peer?.schema !== "agy-monitor-sync-v1" || !peer.daily) continue;
        let pTok = 0;
        let pReq = 0;
        for (const [dayKey, dm] of Object.entries(peer.daily)) {
          const r = Number(dm?.requests) || 0;
          const t = Number(dm?.tokens) || 0;
          pReq += r;
          pTok += t;
          const cur = localDailyTotals.get(dayKey) || { requests: 0, tokens: 0 };
          cur.requests += r;
          cur.tokens += t;
          localDailyTotals.set(dayKey, cur);
        }
        status.peerDevices.push({
          device: String(peer.device || f),
          exportedAt: String(peer.exportedAt || ""),
          requests: pReq,
          tokens: pTok,
        });
        status.peerTokensTotal += pTok;
        status.peerRequestsTotal += pReq;
      } catch {
        // skip invalid peer file
      }
    }
  } catch (err) {
    status.error = String(err?.message || err);
  }

  return status;
}

function countCustomizations() {
  let pluginCount = 0;
  let skillCount = 0;
  const pluginNames = [];
  try {
    if (fs.existsSync(pluginsDir)) {
      for (const d of fs.readdirSync(pluginsDir, { withFileTypes: true })) {
        if (d.isDirectory() && !d.name.startsWith(".")) {
          pluginCount++;
          pluginNames.push(d.name);
        }
      }
    }
  } catch {
    // ignore
  }
  try {
    if (fs.existsSync(skillsDir)) {
      for (const d of fs.readdirSync(skillsDir, { withFileTypes: true })) {
        if (d.isDirectory() && !d.name.startsWith(".")) skillCount++;
      }
    }
  } catch {
    // ignore
  }
  return { pluginCount, skillCount, pluginNames: pluginNames.sort() };
}

function buildHeatmap53Weeks(dailyTotals, anchorMs) {
  const endDay = new Date(anchorMs);
  endDay.setUTCHours(0, 0, 0, 0);
  const dayOfWeek = endDay.getUTCDay();
  const endAligned = new Date(endDay.getTime() + (6 - dayOfWeek) * 86_400_000);
  const totalDays = 53 * 7;
  const startAligned = new Date(endAligned.getTime() - (totalDays - 1) * 86_400_000);
  const cells = [];
  let maxTokens = 0;
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(startAligned.getTime() + i * 86_400_000);
    const key = d.toISOString().slice(0, 10);
    const rec = dailyTotals.get(key) || { requests: 0, tokens: 0 };
    if (rec.tokens > maxTokens) maxTokens = rec.tokens;
    cells.push({
      date: key,
      requests: rec.requests,
      tokens: rec.tokens,
      dow: d.getUTCDay(),
      week: Math.floor(i / 7),
    });
  }
  return { cells, maxTokens };
}

function buildAgentTrees(sessions, prefs) {
  const byId = new Map(sessions.map((s) => [s.id, s]));
  const childIdsGlobal = new Set();
  for (const s of sessions) {
    for (const ch of s.childSubagents || []) {
      if (ch.conversationId) childIdsGlobal.add(ch.conversationId);
    }
  }

  const trees = [];
  for (const s of sessions) {
    if (!s.childSubagents || s.childSubagents.length === 0) continue;
    if (childIdsGlobal.has(s.id)) continue; // nested child shown under root
    let treeTokens = s.totalTokens;
    let treeCostUsd = estimateCostUsd(s.inputTokens, s.cacheReadTokens, s.outputTokens, prefs);

    const children = s.childSubagents.map((ch) => {
      const childSess = ch.conversationId ? byId.get(ch.conversationId) : null;
      if (childSess) {
        const cCost = estimateCostUsd(
          childSess.inputTokens,
          childSess.cacheReadTokens,
          childSess.outputTokens,
          prefs
        );
        treeTokens += childSess.totalTokens;
        treeCostUsd += cCost;
        return {
          conversationId: childSess.id,
          role: ch.role,
          typeName: ch.typeName,
          hasTranscript: true,
          requests: childSess.requests,
          totalTokens: childSess.totalTokens,
          avgTps: childSess.avgTps,
          cacheHitRate: childSess.cacheHitRate,
          costUsd: Math.round(cCost * 1000) / 1000,
        };
      }
      return {
        conversationId: ch.conversationId || "",
        role: ch.role,
        typeName: ch.typeName,
        hasTranscript: false,
        requests: 0,
        totalTokens: 0,
        avgTps: 0,
        cacheHitRate: 0,
        costUsd: 0,
      };
    });

    trees.push({
      parentId: s.id,
      parentTitle: s.title,
      project: s.project,
      updatedAt: s.updatedAt,
      parentTokens: s.totalTokens,
      parentRequests: s.requests,
      treeTokens,
      treeCostUsd: Math.round(treeCostUsd * 100) / 100,
      children,
    });
  }

  return trees.slice(0, 25);
}

function buildContextDoctor(sessions, annotationsMap, prefs) {
  const warnThreshold = prefs.contextWarnTokens || 120_000;
  const diagnoses = [];

  for (const s of sessions) {
    const ann = annotationsMap[s.id];
    if (ann?.archived) continue;
    const isBloated = s.latestContextTokens >= warnThreshold;
    const isDropProne = s.cacheDrops >= 3 && s.latestContextTokens >= 50_000;
    if (!isBloated && !isDropProne) continue;

    const severity =
      s.latestContextTokens >= 165_000 || s.cacheDrops >= 5 ? "high" : "medium";
    const bloatFactor = Math.max(1.2, Math.round((s.latestContextTokens / 25_000) * 10) / 10);

    diagnoses.push({
      conversationId: s.id,
      title: ann?.title || s.title,
      project: s.project,
      model: s.primaryModel,
      updatedAt: s.updatedAt,
      latestContextTokens: s.latestContextTokens,
      peakContextTokens: s.peakContextTokens,
      cacheHitRate: s.cacheHitRate,
      cacheDrops: s.cacheDrops,
      compactions: s.compactions,
      severity,
      bloatFactor,
    });
  }

  diagnoses.sort((a, b) => b.latestContextTokens - a.latestContextTokens);
  return diagnoses.slice(0, 15);
}

function buildDashboard({
  days = 30,
  modelFilter = "",
  sourceFilter = "",
  accountFilter = "",
  projectFilter = "",
  orgFilter = "active",
  search = "",
  fullText = false,
  anomalyOnly = false,
} = {}) {
  const prefs = loadPrefs();
  const accountStore = loadAccountStore(prefs);
  const annotationsMap = loadSessionAnnotations();
  const sessions = scanAllSessions(prefs.includeCli);

  let anchorMs = Date.now();
  for (const s of sessions) {
    if (s.updatedAtMs > anchorMs) anchorMs = s.updatedAtMs;
  }

  const accountsSummary = buildAccountsSummary(sessions, accountStore, anchorMs);
  const accountNameById = new Map(accountsSummary.rows.map((r) => [r.id, r.name]));
  const sessionAccountMap = accountStore.sessionAccountMap;

  const cutoff5h = anchorMs - 5 * 3600 * 1000;
  const cutoff7d = anchorMs - 7 * 86_400 * 1000;
  const cutoff60m = anchorMs - 3600 * 1000;
  const cutoffWindow = days > 0 ? anchorMs - days * 86_400 * 1000 : 0;

  const win5h = {
    requests: 0,
    inputTokens: 0,
    cacheReadTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    burn60mTokens: 0,
  };
  const win7d = {
    requests: 0,
    inputTokens: 0,
    cacheReadTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
  };

  const totals = {
    sessions: 0,
    appSessions: 0,
    cliSessions: 0,
    requests: 0,
    inputTokens: 0,
    cacheReadTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    cacheDrops: 0,
    compactions: 0,
    subagents: 0,
    costUsd: 0,
    savedByCacheUsd: 0,
    avgTps: 0,
    avgStepSec: 0,
  };

  let globalTpsSum = 0;
  let globalTpsCount = 0;
  let globalStepSum = 0;
  let globalStepCount = 0;

  const globalModels = new Map();
  const globalProjects = new Map();
  const globalTools = new Map();
  const dailyTotals = new Map();
  const recentAnomalyEvents = [];
  const allRequestRows = [];
  const allExternalApiEvents = [];

  const qSource = String(sourceFilter || "").trim().toLowerCase();
  const qAccount = String(accountFilter || "").trim();
  const qProject = String(projectFilter || "").trim();
  const qOrg = String(orgFilter || "active").trim();
  const qModel = String(modelFilter || "").trim();
  const qSearch = String(search || "").trim().toLowerCase();

  for (const s of sessions) {
    const sessAccId = sessionAccountMap[s.id] || accountStore.activeAccountId;
    const sessAccName = accountNameById.get(sessAccId) || "Default";
    const ann = annotationsMap[s.id] || {};
    const displayTitle = ann.title || s.title;

    for (const [dayKey, dm] of Object.entries(s.dailyMap)) {
      const cur = dailyTotals.get(dayKey) || { requests: 0, tokens: 0 };
      cur.requests += dm.requests;
      cur.tokens += dm.tokens;
      dailyTotals.set(dayKey, cur);
    }

    for (const apiEv of s.externalApiEvents || []) {
      allExternalApiEvents.push({ ...apiEv, sessionTitle: displayTitle });
    }

    for (const ev of s.requestEvents) {
      const evTok = ev.inTok + ev.cacheTok + ev.outTok;
      if (ev.ts >= cutoff5h) {
        win5h.requests += 1;
        win5h.inputTokens += ev.inTok;
        win5h.cacheReadTokens += ev.cacheTok;
        win5h.outputTokens += ev.outTok;
        win5h.totalTokens += evTok;
      }
      if (ev.ts >= cutoff60m) {
        win5h.burn60mTokens += evTok;
      }
      if (ev.ts >= cutoff7d) {
        win7d.requests += 1;
        win7d.inputTokens += ev.inTok;
        win7d.cacheReadTokens += ev.cacheTok;
        win7d.outputTokens += ev.outTok;
        win7d.totalTokens += evTok;
      }

      if ((ev.cacheDrop || ev.compacted) && recentAnomalyEvents.length < 40) {
        recentAnomalyEvents.push({
          conversationId: s.id,
          sessionTitle: displayTitle,
          project: s.project,
          source: s.source,
          accountId: sessAccId,
          accountName: sessAccName,
          ts: new Date(ev.ts).toISOString(),
          model: ev.model,
          type: ev.cacheDrop ? "cache_drop" : "compaction",
          inTok: ev.inTok,
          cacheTok: ev.cacheTok,
          ctxTok: ev.ctxTok,
        });
      }

      if (!cutoffWindow || ev.ts >= cutoffWindow) {
        if (qSource && s.source !== qSource) continue;
        if (qAccount && sessAccId !== qAccount) continue;
        if (qProject && s.project !== qProject) continue;
        if (qModel && ev.model !== qModel) continue;
        if (anomalyOnly && !ev.cacheDrop && !ev.compacted) continue;
        const hitPct = ev.ctxTok > 0 ? Math.round((ev.cacheTok / ev.ctxTok) * 1000) / 10 : 0;
        allRequestRows.push({
          conversationId: s.id,
          sessionTitle: displayTitle,
          project: s.project,
          source: s.source,
          accountId: sessAccId,
          accountName: sessAccName,
          stepIndex: ev.stepIndex,
          ts: new Date(ev.ts).toISOString(),
          tsMs: ev.ts,
          model: ev.model,
          bucket: ev.bucket,
          inTok: ev.inTok,
          cacheTok: ev.cacheTok,
          outTok: ev.outTok,
          ctxTok: ev.ctxTok,
          cacheHitRate: hitPct,
          tps: ev.tps,
          stepSec: ev.stepSec,
          tools: ev.tools,
          cacheDrop: ev.cacheDrop,
          compacted: ev.compacted,
        });
      }
    }

    if (cutoffWindow && s.updatedAtMs < cutoffWindow) continue;
    if (qSource && s.source !== qSource) continue;
    if (qAccount && sessAccId !== qAccount) continue;

    const sessCost = estimateCostUsd(s.inputTokens, s.cacheReadTokens, s.outputTokens, prefs);

    // Project aggregation (before projectFilter so project dropdown/table stays complete)
    const pm = globalProjects.get(s.project) || {
      project: s.project,
      sessions: 0,
      requests: 0,
      inputTokens: 0,
      cacheReadTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      cacheDrops: 0,
      subagents: 0,
      costUsd: 0,
      lastUpdatedAt: s.updatedAt,
      lastUpdatedMs: s.updatedAtMs,
    };
    pm.sessions += 1;
    pm.requests += s.requests;
    pm.inputTokens += s.inputTokens;
    pm.cacheReadTokens += s.cacheReadTokens;
    pm.outputTokens += s.outputTokens;
    pm.totalTokens += s.totalTokens;
    pm.cacheDrops += s.cacheDrops;
    pm.subagents += s.subagents;
    pm.costUsd += sessCost;
    if (s.updatedAtMs > pm.lastUpdatedMs) {
      pm.lastUpdatedMs = s.updatedAtMs;
      pm.lastUpdatedAt = s.updatedAt;
    }
    globalProjects.set(s.project, pm);

    if (qProject && s.project !== qProject) continue;

    totals.sessions += 1;
    if (s.source === "cli") totals.cliSessions += 1;
    else totals.appSessions += 1;
    totals.requests += s.requests;
    totals.inputTokens += s.inputTokens;
    totals.cacheReadTokens += s.cacheReadTokens;
    totals.outputTokens += s.outputTokens;
    totals.totalTokens += s.totalTokens;
    totals.cacheDrops += s.cacheDrops;
    totals.compactions += s.compactions;
    totals.subagents += s.subagents;
    totals.costUsd += sessCost;
    totals.savedByCacheUsd += Math.max(
      0,
      (s.cacheReadTokens / 1e6) * (prefs.priceInputPerM - prefs.priceCachePerM)
    );

    for (const [m, mm] of Object.entries(s.modelMetrics)) {
      const gm = globalModels.get(m) || {
        model: m,
        bucket: classifyModelBucket(m),
        requests: 0,
        userTurnsEst: 0,
        inputTokens: 0,
        cacheReadTokens: 0,
        outputTokens: 0,
        cacheDrops: 0,
        tpsSum: 0,
        tpsCount: 0,
        stepSecSum: 0,
        stepSecCount: 0,
      };
      gm.requests += mm.requests;
      gm.userTurnsEst += Math.max(1, Math.round((mm.requests / Math.max(1, s.requests)) * s.userTurns));
      gm.inputTokens += mm.inputTokens;
      gm.cacheReadTokens += mm.cacheReadTokens;
      gm.outputTokens += mm.outputTokens;
      gm.cacheDrops += mm.cacheDrops;
      gm.tpsSum += mm.tpsSum || 0;
      gm.tpsCount += mm.tpsCount || 0;
      gm.stepSecSum += mm.stepSecSum || 0;
      gm.stepSecCount += mm.stepSecCount || 0;
      globalTpsSum += mm.tpsSum || 0;
      globalTpsCount += mm.tpsCount || 0;
      globalStepSum += mm.stepSecSum || 0;
      globalStepCount += mm.stepSecCount || 0;
      globalModels.set(m, gm);
    }

    for (const [tName, count] of Object.entries(s.toolCounts)) {
      globalTools.set(tName, (globalTools.get(tName) || 0) + count);
    }
  }

  // Merge multi-device daily totals if enabled
  const syncStatus = syncMultiDeviceData(dailyTotals, prefs, false);

  allRequestRows.sort((a, b) => b.tsMs - a.tsMs);
  const filteredRequestRows = (
    qSearch
      ? allRequestRows.filter(
          (r) =>
            r.sessionTitle.toLowerCase().includes(qSearch) ||
            r.project.toLowerCase().includes(qSearch) ||
            r.model.toLowerCase().includes(qSearch) ||
            r.tools.some((t) => t.toLowerCase().includes(qSearch))
        )
      : allRequestRows
  ).slice(0, 100);

  const promptTotal = totals.inputTokens + totals.cacheReadTokens;
  const cacheHitRate =
    promptTotal > 0 ? Math.round((totals.cacheReadTokens / promptTotal) * 1000) / 10 : 0;

  // Personal Model Benchmark with composite score (0-100) & Cost/Turn
  const models = [...globalModels.values()]
    .map((gm) => {
      const pTok = gm.inputTokens + gm.cacheReadTokens;
      const hit = pTok > 0 ? Math.round((gm.cacheReadTokens / pTok) * 1000) / 10 : 0;
      const avgTps = gm.tpsCount > 0 ? Math.round((gm.tpsSum / gm.tpsCount) * 10) / 10 : 0;
      const avgStepSec =
        gm.stepSecCount > 0 ? Math.round((gm.stepSecSum / gm.stepSecCount) * 10) / 10 : 0;
      const costUsd = estimateCostUsd(gm.inputTokens, gm.cacheReadTokens, gm.outputTokens, prefs);
      const dropRatePer100 = gm.requests > 0 ? (gm.cacheDrops / gm.requests) * 100 : 0;
      // Score: 40% cache hit + 30% speed (normalized to 300 tok/s) + 30% stability (100 - dropRate*8)
      const hitScore = Math.min(100, hit);
      const speedScore = avgTps > 0 ? Math.min(100, (avgTps / 300) * 100) : 70;
      const stabilityScore = Math.max(0, 100 - dropRatePer100 * 10);
      const benchmarkScore = Math.round(hitScore * 0.4 + speedScore * 0.3 + stabilityScore * 0.3);
      const costPerTurnUsd =
        gm.userTurnsEst > 0 ? Math.round((costUsd / gm.userTurnsEst) * 1000) / 1000 : 0;

      return {
        model: gm.model,
        bucket: gm.bucket,
        requests: gm.requests,
        inputTokens: gm.inputTokens,
        cacheReadTokens: gm.cacheReadTokens,
        outputTokens: gm.outputTokens,
        cacheDrops: gm.cacheDrops,
        totalTokens: pTok + gm.outputTokens,
        cacheHitRate: hit,
        avgTps,
        avgStepSec,
        benchmarkScore,
        costPerTurnUsd,
        costUsd: Math.round(costUsd * 1000) / 1000,
      };
    })
    .sort((a, b) => b.totalTokens - a.totalTokens);

  const projects = [...globalProjects.values()]
    .map((pm) => {
      const pTok = pm.inputTokens + pm.cacheReadTokens;
      const hit = pTok > 0 ? Math.round((pm.cacheReadTokens / pTok) * 1000) / 10 : 0;
      return {
        ...pm,
        cacheHitRate: hit,
        costUsd: Math.round(pm.costUsd * 100) / 100,
      };
    })
    .sort((a, b) => b.totalTokens - a.totalTokens);

  const topTools = [...globalTools.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  const active = sessions[0] || null;
  const activeGauge = active
    ? {
        id: active.id,
        source: active.source,
        project: active.project,
        title: annotationsMap[active.id]?.title || active.title,
        model: active.primaryModel,
        updatedAt: active.updatedAt,
        latestContextTokens: active.latestContextTokens,
        latestCacheReadTokens: active.latestCacheReadTokens,
        latestInputTokens: active.latestInputTokens,
        peakContextTokens: active.peakContextTokens,
        cacheHitRate: active.cacheHitRate,
        cacheDrops: active.cacheDrops,
        compactions: active.compactions,
        avgTps: active.avgTps,
        avgStepSec: active.avgStepSec,
        requests: active.requests,
        needsCompact: active.latestContextTokens >= (prefs.contextWarnTokens || 120_000),
        sparkline: active.requestEvents.slice(-14).map((e) => ({
          ctxTok: e.ctxTok,
          outTok: e.outTok,
          tps: e.tps,
          cacheDrop: e.cacheDrop,
        })),
      }
    : null;

  // External Gemini API summary
  allExternalApiEvents.sort((a, b) => b.tsMs - a.tsMs);
  const extCounts = { total: allExternalApiEvents.length, image: 0, video: 0, music: 0, tts: 0, other: 0 };
  for (const ev of allExternalApiEvents) {
    if (extCounts[ev.modality] !== undefined) extCounts[ev.modality] += 1;
    else extCounts.other += 1;
  }

  const fullTextHits = new Map();
  const filteredSessions = sessions
    .filter((s) => {
      const sessAccId = sessionAccountMap[s.id] || accountStore.activeAccountId;
      const ann = annotationsMap[s.id] || {};
      const displayTitle = ann.title || s.title;

      if (qOrg === "active" && ann.archived) return false;
      if (qOrg === "archived" && !ann.archived) return false;
      if (qOrg === "starred" && !ann.starred && !ann.pinned) return false;

      if (cutoffWindow && s.updatedAtMs < cutoffWindow) return false;
      if (qSource && s.source !== qSource) return false;
      if (qAccount && sessAccId !== qAccount) return false;
      if (qProject && s.project !== qProject) return false;
      if (qModel && s.primaryModel !== qModel && !s.modelMetrics[qModel]) return false;
      if (anomalyOnly && s.cacheDrops === 0 && s.compactions === 0) return false;

      if (qSearch) {
        const tagText = Array.isArray(ann.tags) ? ann.tags.join(" ") : "";
        const titleHit =
          displayTitle.toLowerCase().includes(qSearch) ||
          s.project.toLowerCase().includes(qSearch) ||
          tagText.toLowerCase().includes(qSearch) ||
          s.id.toLowerCase().includes(qSearch);
        if (!fullText) return titleHit;
        const snippets = [];
        for (const blk of s.searchableBlocks) {
          const idx = blk.text.toLowerCase().indexOf(qSearch);
          if (idx >= 0) {
            const start = Math.max(0, idx - 48);
            const end = Math.min(blk.text.length, idx + qSearch.length + 72);
            const excerpt =
              (start > 0 ? "…" : "") +
              blk.text.slice(start, end).replace(/\s+/g, " ").trim() +
              (end < blk.text.length ? "…" : "");
            snippets.push({
              turnIndex: blk.turnIndex,
              stepIndex: blk.stepIndex,
              kind: blk.kind,
              excerpt,
            });
            if (snippets.length >= 3) break;
          }
        }
        if (!titleHit && snippets.length === 0) return false;
        if (snippets.length > 0) fullTextHits.set(s.id, snippets);
      }
      return true;
    })
    // Sort pinned first, then updatedAtMs desc
    .sort((a, b) => {
      const pa = annotationsMap[a.id]?.pinned ? 1 : 0;
      const pb = annotationsMap[b.id]?.pinned ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return b.updatedAtMs - a.updatedAtMs;
    })
    .slice(0, 60)
    .map((s) => {
      const sessAccId = sessionAccountMap[s.id] || accountStore.activeAccountId;
      const ann = annotationsMap[s.id] || {};
      return {
        id: s.id,
        source: s.source,
        project: s.project,
        accountId: sessAccId,
        accountName: accountNameById.get(sessAccId) || "Default",
        title: ann.title || s.title,
        starred: Boolean(ann.starred),
        pinned: Boolean(ann.pinned),
        archived: Boolean(ann.archived),
        tags: Array.isArray(ann.tags) ? ann.tags : [],
        updatedAt: s.updatedAt,
        primaryModel: s.primaryModel,
        requests: s.requests,
        userTurns: s.userTurns,
        latestContextTokens: s.latestContextTokens,
        peakContextTokens: s.peakContextTokens,
        inputTokens: s.inputTokens,
        cacheReadTokens: s.cacheReadTokens,
        outputTokens: s.outputTokens,
        totalTokens: s.totalTokens,
        cacheHitRate: s.cacheHitRate,
        cacheDrops: s.cacheDrops,
        compactions: s.compactions,
        subagents: s.subagents,
        avgTps: s.avgTps,
        avgStepSec: s.avgStepSec,
        needsCompact: s.latestContextTokens >= (prefs.contextWarnTokens || 120_000),
        snippets: fullTextHits.get(s.id) || [],
        costUsd:
          Math.round(
            estimateCostUsd(s.inputTokens, s.cacheReadTokens, s.outputTokens, prefs) * 1000
          ) / 1000,
      };
    });

  const activeAcc =
    accountsSummary.rows.find((r) => r.isActive) || accountsSummary.rows[0] || null;
  const eff5hBudget = activeAcc ? activeAcc.gemini5h : prefs.budget5hTokens;
  const eff7dBudget = activeAcc ? activeAcc.gemini7d : prefs.budgetWeeklyTokens;
  const activeUsed5h = activeAcc ? activeAcc.quota5h.gemini.usedTokens : win5h.totalTokens;
  const activeBurn60m = activeAcc ? activeAcc.quota5h.gemini.burnRatePerHour : win5h.burn60mTokens;
  const rem5hTokens = Math.max(0, eff5hBudget - activeUsed5h);
  const runwayMinutes5h =
    activeBurn60m > 50_000 && eff5hBudget > 0
      ? Math.round((rem5hTokens / activeBurn60m) * 60)
      : 0;
  const warnMins = Math.max(1, Number(prefs.runwayWarnMinutes) || 10);
  const activeRemPct = activeAcc ? activeAcc.quota5h.gemini.remainingPct : 100;
  const isRunwayCritical =
    (runwayMinutes5h > 0 && runwayMinutes5h <= warnMins) || activeRemPct <= 8;

  // Recommend best available backup account with highest remaining 5h Gemini quota
  const backupCandidates = accountsSummary.rows
    .filter((r) => !r.isActive && !r.disabled)
    .sort((a, b) => b.quota5h.gemini.remainingPct - a.quota5h.gemini.remainingPct);
  const recommendedBackup = backupCandidates[0]
    ? {
        id: backupCandidates[0].id,
        name: backupCandidates[0].name,
        email: backupCandidates[0].email,
        tier: backupCandidates[0].tier,
        authUserIndex: backupCandidates[0].authUserIndex ?? 0,
        remaining5hPct: backupCandidates[0].quota5h.gemini.remainingPct,
      }
    : null;

  return {
    version: VERSION,
    generatedAt: new Date().toISOString(),
    prefs,
    sync: syncStatus,
    accounts: accountsSummary,
    quotaAlert: {
      triggered: isRunwayCritical,
      warnThresholdMinutes: warnMins,
      runwayMinutes: runwayMinutes5h,
      remaining5hPct: activeRemPct,
      activeAccountId: activeAcc?.id || "acc_default",
      activeAccountName: activeAcc?.name || "Primary",
      recommendedBackup,
    },
    filters: {
      days,
      modelFilter: qModel,
      sourceFilter: qSource,
      accountFilter: qAccount,
      projectFilter: qProject,
      orgFilter: qOrg,
      search: qSearch,
      fullText: Boolean(fullText),
      anomalyOnly: Boolean(anomalyOnly),
    },
    win5h: {
      ...win5h,
      budgetTokens: eff5hBudget,
      remainingTokens: rem5hTokens,
      runwayMinutes: runwayMinutes5h,
      pct:
        eff5hBudget > 0
          ? Math.min(100, Math.round((win5h.totalTokens / eff5hBudget) * 1000) / 10)
          : 0,
    },
    win7d: {
      ...win7d,
      budgetTokens: eff7dBudget,
      pct:
        eff7dBudget > 0
          ? Math.min(100, Math.round((win7d.totalTokens / eff7dBudget) * 1000) / 10)
          : 0,
    },
    totals: {
      ...totals,
      cacheHitRate,
      avgTps: globalTpsCount > 0 ? Math.round((globalTpsSum / globalTpsCount) * 10) / 10 : 0,
      avgStepSec:
        globalStepCount > 0 ? Math.round((globalStepSum / globalStepCount) * 10) / 10 : 0,
      costUsd: Math.round(totals.costUsd * 100) / 100,
      savedByCacheUsd: Math.round(totals.savedByCacheUsd * 100) / 100,
    },
    activeGauge,
    contextDoctor: buildContextDoctor(sessions, annotationsMap, prefs),
    agentTrees: buildAgentTrees(sessions, prefs),
    externalApi: {
      counts: extCounts,
      events: allExternalApiEvents.slice(0, 30),
    },
    projects,
    models,
    topTools,
    customizations: countCustomizations(),
    heatmap: buildHeatmap53Weeks(dailyTotals, anchorMs),
    anomalies: recentAnomalyEvents.slice(0, 30),
    requests: filteredRequestRows,
    sessions: filteredSessions,
  };
}

function locateSessionById(conversationId) {
  const cleanId = String(conversationId || "").trim();
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$/.test(cleanId)) {
    throw new Error("Invalid conversationId");
  }
  const appPath = path.join(brainDir, cleanId, ".system_generated", "logs", "transcript.jsonl");
  if (fs.existsSync(appPath)) {
    return { cleanId, transcriptPath: appPath, source: "app" };
  }
  const all = scanAllSessions(true);
  const match = all.find((s) => s.id === cleanId);
  if (match && fs.existsSync(match.transcriptPath)) {
    return { cleanId, transcriptPath: match.transcriptPath, source: match.source };
  }
  throw new Error(`Transcript not found for ${cleanId}`);
}

function getSessionDetail(conversationId, turnLimit = 0) {
  const { cleanId, transcriptPath, source } = locateSessionById(conversationId);
  const stat = fs.statSync(transcriptPath);
  const summary = parseSessionTranscript(cleanId, transcriptPath, stat, source);
  const accountStore = loadAccountStore();
  const annotationsMap = loadSessionAnnotations();
  const ann = annotationsMap[cleanId] || {};
  const accountId = accountStore.sessionAccountMap[cleanId] || accountStore.activeAccountId;

  const lines = fs.readFileSync(transcriptPath, "utf8").split("\n");
  const turns = [];
  const steps = [];
  let currentTurn = null;
  let prevStepTs = 0;

  for (const line of lines) {
    if (!line) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    const ts = row.created_at ? Date.parse(row.created_at) : 0;

    if (row.type === "USER_INPUT" || row.source === "USER_EXPLICIT") {
      const reqText = extractUserRequestText(row.content || "");
      if (reqText) {
        currentTurn = {
          turnIndex: turns.length + 1,
          stepIndex: row.step_index ?? 0,
          createdAt: row.created_at || "",
          userText: reqText.replace(/\s+/g, " ").slice(0, 500),
          assistantPreview: "",
        };
        turns.push(currentTurn);
      }
    } else if (row.type === "PLANNER_RESPONSE") {
      const inTok = Number(row.input_tokens) || 0;
      const cacheTok = Number(row.cache_read_tokens) || 0;
      const outTok = Number(row.output_tokens) || 0;
      const tools = Array.isArray(row.tool_calls)
        ? row.tool_calls.map((t) => t?.name).filter(Boolean)
        : [];
      let tps = 0;
      if (ts && prevStepTs && ts > prevStepTs && outTok > 0) {
        const dSec = (ts - prevStepTs) / 1000;
        if (dSec >= 0.4 && dSec <= 120) tps = Math.round((outTok / dSec) * 10) / 10;
      }
      if (currentTurn && typeof row.content === "string" && row.content.trim()) {
        currentTurn.assistantPreview = row.content.replace(/\s+/g, " ").trim().slice(0, 360);
      }
      steps.push({
        stepIndex: row.step_index ?? steps.length,
        createdAt: row.created_at || "",
        model: String(row.model || summary.primaryModel || "unknown"),
        inTok,
        cacheTok,
        outTok,
        ctxTok: inTok + cacheTok,
        tps,
        tools,
        hasReply: Boolean(typeof row.content === "string" && row.content.trim()),
      });
    }
    if (ts > 0) prevStepTs = ts;
  }

  const selectedTurns = turnLimit > 0 ? turns.slice(0, turnLimit) : turns;
  const branchLines = [
    `Tiếp tục phiên làm việc được rẽ nhánh từ conversation://${cleanId} (${selectedTurns.length}/${turns.length} lượt):`,
    "",
    ...selectedTurns.slice(-8).map((t) => {
      const replyPart = t.assistantPreview ? `\n  → Kết quả chính: ${t.assistantPreview}` : "";
      return `- [Lượt ${t.turnIndex}] Yêu cầu: ${t.userText}${replyPart}`;
    }),
    "",
    "Hãy nắm ngữ cảnh trên và chờ hướng dẫn tiếp theo của tôi.",
  ];

  return {
    id: summary.id,
    source: summary.source,
    project: summary.project,
    accountId,
    title: ann.title || summary.title,
    starred: Boolean(ann.starred),
    pinned: Boolean(ann.pinned),
    archived: Boolean(ann.archived),
    tags: Array.isArray(ann.tags) ? ann.tags : [],
    updatedAt: summary.updatedAt,
    primaryModel: summary.primaryModel,
    requests: summary.requests,
    userTurns: summary.userTurns,
    latestContextTokens: summary.latestContextTokens,
    peakContextTokens: summary.peakContextTokens,
    cacheHitRate: summary.cacheHitRate,
    cacheDrops: summary.cacheDrops,
    compactions: summary.compactions,
    avgTps: summary.avgTps,
    avgStepSec: summary.avgStepSec,
    subagents: summary.subagents,
    toolCounts: summary.toolCounts,
    turns: turns.slice(-40),
    steps: steps.slice(-80),
    branchPrompt: branchLines.join("\n"),
  };
}

function exportSessionMarkdown(conversationId) {
  const { cleanId, transcriptPath, source } = locateSessionById(conversationId);
  const stat = fs.statSync(transcriptPath);
  const summary = parseSessionTranscript(cleanId, transcriptPath, stat, source);
  const annotationsMap = loadSessionAnnotations();
  const displayTitle = annotationsMap[cleanId]?.title || summary.title;
  const lines = fs.readFileSync(transcriptPath, "utf8").split("\n");

  const md = [
    `# ${displayTitle}`,
    "",
    `- **Conversation ID:** \`${summary.id}\` (\`conversation://${summary.id}\`)`,
    `- **Dự án:** \`${summary.project}\` • **Nguồn:** \`${summary.source.toUpperCase()}\` • **Model chính:** \`${summary.primaryModel}\``,
    `- **Cập nhật:** ${summary.updatedAt}`,
    `- **Thống kê:** ${summary.userTurns} lượt hỏi • ${summary.requests} requests • ${(summary.totalTokens / 1e6).toFixed(2)}M tokens (Cache Hit: ${summary.cacheHitRate}%, Tốc độ TB: ${summary.avgTps} tok/s)`,
    "",
    "---",
    "",
  ];

  let turnIdx = 0;
  for (const line of lines) {
    if (!line) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    if (row.type === "USER_INPUT" || row.source === "USER_EXPLICIT") {
      const reqText = extractUserRequestText(row.content || "");
      if (reqText) {
        turnIdx++;
        const tsLabel = row.created_at ? ` _(${row.created_at})_` : "";
        md.push(`## Lượt ${turnIdx} — Người dùng${tsLabel}`, "", reqText, "");
      }
    } else if (row.type === "PLANNER_RESPONSE") {
      const tools = Array.isArray(row.tool_calls)
        ? row.tool_calls.map((t) => t?.name).filter(Boolean)
        : [];
      if (tools.length > 0) {
        md.push(`> **Công cụ gọi:** ${tools.map((t) => `\`${t}\``).join(", ")}`, "");
      }
      if (typeof row.content === "string" && row.content.trim()) {
        md.push(
          `### Phản hồi Agent (\`${row.model || summary.primaryModel}\`)`,
          "",
          row.content.trim(),
          ""
        );
      }
    }
  }

  const markdown = md.join("\n");
  const slug =
    displayTitle
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "session";
  const datePrefix = new Date().toISOString().slice(0, 10);
  const fileName = `${datePrefix}-${slug}-${cleanId.slice(0, 8)}.md`;
  const exportsDir = path.join(dataDir, "exports");
  const filePath = path.join(exportsDir, fileName);

  try {
    fs.mkdirSync(exportsDir, { recursive: true });
    fs.writeFileSync(filePath, markdown, "utf8");
  } catch {
    // ignore
  }

  const normalizedUri =
    "file://" + (filePath.startsWith("/") ? filePath : "/" + filePath.replace(/\\/g, "/"));
  return {
    conversationId: cleanId,
    title: displayTitle,
    fileName,
    filePath,
    fileUri: normalizedUri,
    markdown,
  };
}

const PANE_META = {
  ui: {
    resourceUri: APP_URI,
    visibility: ["model", "app"],
  },
  "com.google.antigravity/ui": {
    entrypoints: [
      { type: "aux_pane", title: "Agy Monitor" },
      { type: "global", title: "Agy Monitor" },
    ],
  },
};

const APP_ONLY_META = {
  ui: {
    visibility: ["app"],
  },
};

const TOOLS = [
  {
    name: "open_monitor",
    title: "Agy Monitor",
    description:
      "Open the Agy Monitor v1.2 interactive dashboard: Quota Burn-Rate & Runway Predictor, Multi-Account Quota Tracker (Gemini vs Claude/GPT), Context Doctor, Project Breakdown, Subagent/Swarm Cost Tree, Batch Session Organizer, Model Benchmark, Multi-Device Sync, and Markdown Exporter.",
    inputSchema: {
      type: "object",
      properties: {
        days: {
          type: "number",
          description: "Number of days to aggregate (default 30, 0 for all time).",
        },
        tab: {
          type: "string",
          description:
            "Optional initial tab: overview, accounts, agents, sessions, requests, settings.",
        },
        conversationId: {
          type: "string",
          description: "Optional conversation ID to pre-select in the session inspector.",
        },
      },
    },
    _meta: PANE_META,
  },
  {
    name: "get_usage_summary",
    title: "Get Antigravity Usage, Runway, Project & Quota Summary",
    description:
      "Read-only summary of local Antigravity App + CLI token consumption, 5h & 7d quota runway, top projects, Context Doctor alerts, speed (tok/s), and model benchmark scores.",
    inputSchema: {
      type: "object",
      properties: {
        days: { type: "number", description: "Lookback window in days (default 30)." },
      },
    },
  },
  {
    name: "export_session_markdown",
    title: "Export Conversation to Markdown",
    description:
      "Exports a local Antigravity conversation transcript to a clean Markdown (.md) file in Agy Monitor exports folder and returns its file path.",
    inputSchema: {
      type: "object",
      properties: {
        conversationId: { type: "string", description: "Conversation ID to export." },
      },
      required: ["conversationId"],
    },
  },
  {
    name: "app_get_dashboard",
    title: "Refresh Dashboard Data",
    description: "App-only tool to query filtered dashboard metrics.",
    inputSchema: {
      type: "object",
      properties: {
        days: { type: "number" },
        modelFilter: { type: "string" },
        sourceFilter: { type: "string" },
        accountFilter: { type: "string" },
        projectFilter: { type: "string" },
        orgFilter: { type: "string" },
        search: { type: "string" },
        fullText: { type: "boolean" },
        anomalyOnly: { type: "boolean" },
      },
    },
    _meta: APP_ONLY_META,
  },
  {
    name: "app_manage_account",
    title: "Manage Tracked Account Profiles",
    description: "App-only tool to manage local account tracking profiles.",
    inputSchema: {
      type: "object",
      properties: {
        action: {
          type: "string",
          enum: ["upsert", "set_active", "toggle_disable", "delete", "assign_session"],
        },
        accountId: { type: "string" },
        conversationId: { type: "string" },
        account: { type: "object" },
        days: { type: "number" },
      },
      required: ["action"],
    },
    _meta: APP_ONLY_META,
  },
  {
    name: "app_organize_sessions",
    title: "Batch Organize Conversations",
    description:
      "App-only tool to star, pin, archive, unarchive, rename, or tag single or multiple conversations (syncs to ConversationService when available).",
    inputSchema: {
      type: "object",
      properties: {
        conversationIds: { type: "array", items: { type: "string" } },
        conversationId: { type: "string" },
        operation: {
          type: "string",
          enum: ["star", "pin", "archive", "unarchive", "rename", "tag"],
        },
        value: { type: "boolean" },
        title: { type: "string" },
        tag: { type: "string" },
        toggle: { type: "boolean" },
        clearTags: { type: "boolean" },
        days: { type: "number" },
        orgFilter: { type: "string" },
      },
      required: ["operation"],
    },
    _meta: APP_ONLY_META,
  },
  {
    name: "app_sync_now",
    title: "Export & Merge Multi-Device Telemetry",
    description:
      "App-only tool to export privacy-safe daily numbers to a cloud sync folder (e.g. iCloud Drive) and merge peer devices.",
    inputSchema: {
      type: "object",
      properties: {
        syncFolderPath: { type: "string" },
        syncEnabled: { type: "boolean" },
        days: { type: "number" },
      },
    },
    _meta: APP_ONLY_META,
  },
  {
    name: "app_get_session_detail",
    title: "Inspect Session Detail & Branch Prompt",
    description: "App-only tool to inspect step-by-step tokens, speed, and build a branch prompt.",
    inputSchema: {
      type: "object",
      properties: {
        conversationId: { type: "string" },
        turnLimit: { type: "number" },
      },
      required: ["conversationId"],
    },
    _meta: APP_ONLY_META,
  },
  {
    name: "app_export_markdown",
    title: "Export Conversation Markdown (App)",
    description: "App-only tool to export a session as Markdown and return file metadata + text.",
    inputSchema: {
      type: "object",
      properties: {
        conversationId: { type: "string" },
      },
      required: ["conversationId"],
    },
    _meta: APP_ONLY_META,
  },
  {
    name: "app_save_prefs",
    title: "Save Agy Monitor Preferences",
    description: "App-only tool to persist preferences and sync settings.",
    inputSchema: {
      type: "object",
      properties: {
        lang: { type: "string" },
        currency: { type: "string" },
        quotaWindowView: { type: "string" },
        includeCli: { type: "boolean" },
        hidePartnerQuota: { type: "boolean" },
        syncEnabled: { type: "boolean" },
        syncFolderPath: { type: "string" },
        vndRate: { type: "number" },
        budget5hTokens: { type: "number" },
        budgetWeeklyTokens: { type: "number" },
        contextWindowMax: { type: "number" },
        contextWarnTokens: { type: "number" },
        runwayWarnMinutes: { type: "number" },
        autoRefreshSec: { type: "number" },
        soundAlert: { type: "boolean" },
        priceInputPerM: { type: "number" },
        priceCachePerM: { type: "number" },
        priceOutputPerM: { type: "number" },
      },
    },
    _meta: APP_ONLY_META,
  },
];

const server = new Server(
  { name: "agy-monitor", version: VERSION },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS,
}));

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: APP_URI,
      name: "Agy Monitor Dashboard",
      description:
        "Interactive telemetry, quota runway, multi-account tracker, project breakdown, subagent tree, session organizer, and Markdown exporter for Antigravity.",
      mimeType: APP_MIME,
      _meta: {
        ui: {
          prefersBorder: false,
        },
      },
    },
  ],
}));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  if (request.params.uri !== APP_URI) {
    throw new Error(`Unknown resource URI: ${request.params.uri}`);
  }
  const html = fs.readFileSync(appHtmlPath, "utf8");
  return {
    contents: [
      {
        uri: APP_URI,
        mimeType: APP_MIME,
        text: html,
        _meta: {
          ui: {
            prefersBorder: false,
          },
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: rawArgs } = request.params;
  const args = rawArgs && typeof rawArgs === "object" ? rawArgs : {};

  if (
    name === "open_monitor" ||
    name === "open_powertools" ||
    name === "app_get_dashboard" ||
    name === "get_usage_summary"
  ) {
    const days = args.days !== undefined ? Number(args.days) : 30;
    const dashboard = buildDashboard({
      days: Number.isFinite(days) ? days : 30,
      modelFilter: args.modelFilter || "",
      sourceFilter: args.sourceFilter || "",
      accountFilter: args.accountFilter || "",
      projectFilter: args.projectFilter || "",
      orgFilter: args.orgFilter || "active",
      search: args.search || "",
      fullText: Boolean(args.fullText),
      anomalyOnly: Boolean(args.anomalyOnly),
    });

    const selectedSession = args.conversationId
      ? (() => {
          try {
            return getSessionDetail(args.conversationId);
          } catch {
            return null;
          }
        })()
      : null;

    const activeAcc =
      dashboard.accounts.rows.find((r) => r.isActive) || dashboard.accounts.rows[0];
    const runwayTxt =
      dashboard.win5h.runwayMinutes > 0
        ? ` | Runway 5h: ~${Math.floor(dashboard.win5h.runwayMinutes / 60)}h ${dashboard.win5h.runwayMinutes % 60}m`
        : " | Runway 5h: Safe (low burn)";
    const topProj = dashboard.projects[0]
      ? `Top Project: ${dashboard.projects[0].project} (${(dashboard.projects[0].totalTokens / 1e6).toFixed(2)}M tok)`
      : "";

    const summaryText = [
      `Agy Monitor v${VERSION} (${dashboard.filters.days || "All"}d): ${dashboard.totals.sessions} sessions, ${dashboard.totals.requests} requests.`,
      `Tokens: ${(dashboard.totals.totalTokens / 1e6).toFixed(2)}M | Cache Hit: ${dashboard.totals.cacheHitRate}% | Speed: ${dashboard.totals.avgTps} tok/s | Context Alerts: ${dashboard.contextDoctor.length} | Agent Trees: ${dashboard.agentTrees.length}.`,
      activeAcc
        ? `Active Profile [${activeAcc.name} - ${activeAcc.tier}]: Gemini 5h rem ${activeAcc.quota5h.gemini.remainingPct}% | Week rem ${activeAcc.quota7d.gemini.remainingPct}%${runwayTxt}.`
        : "",
      topProj,
    ]
      .filter(Boolean)
      .join("\n");

    return {
      content: [{ type: "text", text: summaryText }],
      structuredContent: {
        dashboard,
        initialTab: args.tab || "",
        selectedSession,
      },
    };
  }

  if (name === "app_manage_account") {
    manageAccount(args);
    const days = args.days !== undefined ? Number(args.days) : 30;
    const dashboard = buildDashboard({ days: Number.isFinite(days) ? days : 30 });
    return {
      content: [{ type: "text", text: "Account profiles updated." }],
      structuredContent: { dashboard },
    };
  }

  if (name === "app_organize_sessions") {
    const result = await organizeSessions(args);
    const days = args.days !== undefined ? Number(args.days) : 30;
    const dashboard = buildDashboard({
      days: Number.isFinite(days) ? days : 30,
      orgFilter: args.orgFilter || "active",
    });
    return {
      content: [{ type: "text", text: `Updated ${result.updated} sessions.` }],
      structuredContent: { result, dashboard },
    };
  }

  if (name === "app_sync_now") {
    if (args.syncFolderPath !== undefined || args.syncEnabled !== undefined) {
      savePrefs({
        syncFolderPath: args.syncFolderPath,
        syncEnabled: args.syncEnabled ?? true,
      });
    }
    const prefs = loadPrefs();
    const sessions = scanAllSessions(prefs.includeCli);
    const dailyTotals = new Map();
    for (const s of sessions) {
      for (const [dayKey, dm] of Object.entries(s.dailyMap)) {
        const cur = dailyTotals.get(dayKey) || { requests: 0, tokens: 0 };
        cur.requests += dm.requests;
        cur.tokens += dm.tokens;
        dailyTotals.set(dayKey, cur);
      }
    }
    const syncInfo = syncMultiDeviceData(dailyTotals, prefs, true);
    const dashboard = buildDashboard({
      days: args.days !== undefined ? Number(args.days) : 30,
    });
    return {
      content: [{ type: "text", text: "Multi-device sync completed." }],
      structuredContent: { sync: syncInfo, dashboard },
    };
  }

  if (name === "app_get_session_detail") {
    const detail = getSessionDetail(args.conversationId, Number(args.turnLimit) || 0);
    return {
      content: [{ type: "text", text: `Loaded session ${detail.id} (${detail.requests} requests)` }],
      structuredContent: { detail },
    };
  }

  if (name === "app_export_markdown" || name === "export_session_markdown") {
    const exported = exportSessionMarkdown(args.conversationId);
    return {
      content: [
        {
          type: "text",
          text: `Exported conversation "${exported.title}" to ${exported.filePath}`,
        },
      ],
      structuredContent: { exported },
    };
  }

  if (name === "app_save_prefs") {
    const saved = savePrefs(args);
    const dashboard = buildDashboard({ days: 30 });
    return {
      content: [{ type: "text", text: "Preferences saved." }],
      structuredContent: { prefs: saved, dashboard },
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  process.stderr.write(`[agy-monitor] Fatal error: ${err?.stack || err}\n`);
  process.exit(1);
});
