import {
  App,
  applyDocumentTheme,
  applyHostFonts,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";

const STRINGS = {
  vi: {
    subtitle: "Dự báo Đường băng Quota, Đa Hồ sơ, Cây Subagent/Swarm & Quản trị Phiên",
    refresh: "Làm mới",
    refreshing: "Đang tải…",
    tabOverview: "Tổng quan",
    tabAccounts: "Tài khoản & Quota",
    tabAgents: "Cây Agent & Bác sĩ",
    tabSessions: "Phiên & Tổ chức",
    tabRequests: "Nhật ký Request",
    tabSettings: "Cài đặt & Đồng bộ",
    ringQuotaTitle: "Vòng Hạn mức & Đường băng 5H",
    ring5h: "Chu kỳ 5h",
    ring7d: "Chu kỳ 7 ngày",
    runwaySafe: "✓ Nhịp đốt thấp — Đường băng an toàn",
    runwayLeft: "⏱ Dự báo chạm trần 5H sau:",
    burn60mLabel: "Đốt 60p qua:",
    urgentAlertPrefix: "🚨 CẢNH BÁO SẮP HẾT QUOTA",
    urgentAlertBody: "dự kiến chạm trần 5H rất sớm! Hãy nén ngữ cảnh hoặc chuyển sang tài khoản dự phòng.",
    switchNowToBtn: "⇄ Chuyển ngay sang",
    openSwitcherBtn: "⇄ Chuyển tài khoản",
    snooze15mBtn: "🔕 Ẩn 15p",
    switchRowBtn: "⇄ Chuyển TK",
    switchingBadge: "Đang dùng",
    openRemoteSlotBtn: "🌐 Mở Cloud /u/",
    dlgSwitcherTitle: "⇄ Chuyển đổi Tài khoản Nhanh",
    dlgSwitcherSub:
      "Chọn tài khoản bên dưới để chuyển bộ đếm Agy Monitor, tự động chép sẵn Email vào Clipboard và mở nhanh tab Cloud Remote (/u/N) hoặc đổi tài khoản dưới App:",
    switchStepsHeading: "Hướng dẫn hoàn tất chuyển phiên đăng nhập Antigravity:",
    switchStep1: "1. Đã tự động chép Email tài khoản mới vào Clipboard (chỉ cần nhấn Cmd+V / Ctrl+V khi đăng nhập).",
    switchStep2: "2. Trên Antigravity App: vào Settings (Cmd+, / Ctrl+,) → Account → Sign Out → Sign In bằng tài khoản vừa chọn (trên CLI gõ /logout).",
    switchStep3: "3. Hoặc bấm nút [🌐 Mở Cloud /u/N] bên dưới để làm việc tiếp ngay lập tức trên trình duyệt bằng tài khoản đó mà không cần đăng xuất App!",
    lblAuthIdx: "Vị trí tài khoản Google trên trình duyệt (/u/0, /u/1…)",
    warnMinsLabel: "Cảnh báo sớm trước khi cạn trần 5H (phút)",
    autoRefreshLabel: "Tự động kiểm tra hạn mức ngầm mỗi (giây, 0 = tắt)",
    soundAlertLabel: "Phát âm báo nhẹ khi chạm ngưỡng cảnh báo sớm (mặc định 10 phút)",
    switchedToast: "Đã chuyển sang hồ sơ mới & chép Email vào Clipboard!",
    reqs: "requests",
    contextTitle: "Ngữ cảnh Phiên gần nhất",
    doctorWarnInline: "🩺 Context đang phình lớn — nên gõ /compact hoặc rẽ nhánh sạch!",
    inspectBtn: "Chi tiết",
    ctxPeak: "Đỉnh Context",
    cacheReuse: "Trúng Cache",
    speedAvg: "Tốc độ TB",
    noData: "Chưa có dữ liệu trong khoảng thời gian này.",
    kpiTokens: "Tổng Token",
    kpiCacheHit: "Tỉ lệ Trúng Cache",
    kpiSaved: "Tiết kiệm nhờ Cache",
    kpiSpeed: "Tốc độ & Phản hồi",
    kpiStepAvg: "Trung bình mỗi bước",
    kpiSessions: "Phiên (App / CLI)",
    syncPeersWord: "máy đồng bộ",
    pluginsWord: "plugins",
    heatmapTitle: "Biểu đồ Nhiệt Hoạt động (53 tuần)",
    heatmapLess: "Ít",
    heatmapMore: "Nhiều",
    projectsTitle: "Xếp hạng Tiêu thụ theo Dự án / Workspace",
    colProject: "Dự án / Workspace",
    colSessionsCount: "Số phiên",
    modelsTitle: "Chấm điểm Hiệu quả Thực chiến theo Model (Benchmark)",
    toolsTitle: "Top Công cụ gọi nhiều nhất",
    colModel: "Model",
    colScore: "Điểm",
    colReqs: "Reqs",
    colTokens: "Tokens",
    colSpeed: "Tốc độ",
    colCacheHit: "Cache Hit",
    colCostTurn: "Giá / Lượt",
    colEstCost: "Tổng chi phí",
    // Accounts
    accSearchPh: "Tìm tài khoản, email, nhãn…",
    tierAll: "Tất cả",
    addAccountBtn: "+ Thêm hồ sơ",
    colAccount: "Tài khoản",
    colQuotaModel: "Quota model",
    win5hShort: "5H",
    winWeekShort: "Tuần",
    colLastUsed: "Dùng gần nhất",
    colActions: "Thao tác",
    activeBadge: "Đang hoạt động",
    pausedBadge: "Tạm dừng",
    chip5h: "5 giờ",
    chip7d: "7 ngày",
    neverUsed: "Chưa có phiên",
    actSetActive: "Đặt làm hồ sơ đang dùng (gắn phiên mới vào hồ sơ này)",
    actEdit: "Sửa hồ sơ & ngân sách hạn mức",
    actPause: "Tạm dừng / Bật lại hồ sơ",
    actDelete: "Xóa hồ sơ",
    accNote:
      "Chế độ 100% An toàn (Read-only): Không can thiệp macOS Keychain hay cổng gỡ lỗi nội bộ. Tỉ lệ % còn lại, đếm ngược và dự báo đường băng được tính từ nhật ký token thực tế của từng hồ sơ.",
    dlgAddTitle: "Thêm hồ sơ theo dõi tài khoản",
    dlgEditTitle: "Chỉnh sửa hồ sơ tài khoản",
    lblAccName: "Tên hiển thị",
    lblAccEmail: "Email (ghi chú)",
    lblAccTier: "Hạng gói",
    lblAccTag: "Nhãn phụ (vd: TKPhu, Chính)",
    lblGem5h: "Ngân sách Gemini 5H (tokens)",
    lblGem7d: "Ngân sách Gemini Tuần (tokens)",
    lblPart5h: "Ngân sách Claude/GPT 5H (tokens)",
    lblPart7d: "Ngân sách Claude/GPT Tuần (tokens)",
    lblSetActiveNow: "Đặt làm tài khoản đang hoạt động ngay",
    cancelBtn: "Hủy",
    saveAccBtn: "Lưu hồ sơ",
    // Agents, Doctor & External API
    doctorTitle: "🩺 Bác sĩ Ngữ cảnh (Context Doctor & Gợi ý /compact)",
    doctorEmpty: "Tất cả phiên đang mở đều có kích thước ngữ cảnh gọn nhẹ, tối ưu!",
    copyCompactBtn: "Chép /compact",
    treesTitle: "🌳 Cây Phả hệ Subagent & Biệt đội /swarm",
    treesEmpty: "Chưa ghi nhận phiên nào gọi Subagent hoặc /swarm trong khoảng thời gian này.",
    treeTotalLabel: "Tổng toàn nhánh:",
    extApiTitle: "🎨 Tách riêng Lệnh gọi Gemini API ngoài (AQ. Key / gemini-api CLI)",
    extApiEmpty: "Chưa có lệnh tạo ảnh/video/nhạc qua gemini-api CLI trong lịch sử gần đây.",
    anomaliesTitle: "Nhật ký Rớt Cache ngắn hạn (<5m) & Nén Context",
    anomaliesEmpty: "Tuyệt vời! Không phát hiện sự cố rớt cache hay nén ngữ cảnh nào.",
    badgeDrop: "Rớt Cache",
    badgeCompact: "Nén Context",
    // Sessions & Batch Organizer
    orgActive: "Đang mở",
    orgStarred: "⭐ Sao / 📌 Ghim",
    orgArchived: "📦 Lưu trữ",
    orgAll: "Tất cả",
    allProjects: "Mọi dự án",
    allSources: "Mọi nguồn",
    srcAppOnly: "Chỉ App",
    srcCliOnly: "Chỉ CLI",
    allAccounts: "Mọi tài khoản",
    allModels: "Mọi Model",
    searchPlaceholder: "Tìm phiên, dự án, nhãn, code hoặc lệnh…",
    fullTextLabel: "Tìm toàn văn",
    win7: "7 ngày",
    win30: "30 ngày",
    win90: "90 ngày",
    winAll: "Mọi lúc",
    anomalyOnly: "Chỉ lỗi Cache",
    batchSelected: "Đã chọn",
    batchStarBtn: "⭐ Sao",
    batchPinBtn: "📌 Ghim",
    batchTagBtn: "🏷 Nhãn",
    batchArchiveBtn: "📦 Lưu trữ",
    batchUnarchiveBtn: "📤 Bỏ lưu trữ",
    batchExportBtn: "⬇ Xuất .md",
    batchClearBtn: "Bỏ chọn",
    colSession: "Phiên hội thoại",
    colContext: "Context cuối",
    colUpdated: "Cập nhật",
    sessionsCaption: "Danh sách phiên hội thoại",
    inspectorTitle: "Trình phân tích, Rẽ nhánh & Xuất phiên",
    closeBtn: "Đóng",
    assignAccLabel: "Hồ sơ tài khoản:",
    turnSelectLabel: "Rẽ nhánh tới lượt:",
    allTurns: "Toàn bộ các lượt",
    branchNewBtn: "Rẽ nhánh sang Phiên mới",
    attachCtxBtn: "Đính kèm vào ô Chat",
    exportMdBtn: "⬇ Xuất Markdown (.md)",
    copyBranchBtn: "Chép Prompt bàn giao",
    copyLinkBtn: "Chép Link phiên",
    stepTimeline: "Diễn biến Context & Cache qua từng bước",
    dlgRenameTitle: "Đổi tên & Gắn nhãn Hội thoại",
    lblNewTitle: "Tiêu đề hiển thị",
    lblNewTag: "Thêm nhãn (vd: QuanTrong, Video)",
    // Requests
    reqSearchPh: "Lọc theo tên phiên, dự án, model hoặc công cụ…",
    colSource: "Nguồn",
    colOutTok: "Output",
    colStatusTools: "Trạng thái / Công cụ",
    // Settings & Sync
    settingsTitle: "Cấu hình Agy Monitor v1.2",
    langLabel: "Ngôn ngữ giao diện",
    currencyLabel: "Đơn vị tiền tệ tham khảo",
    vndRateLabel: "Tỷ giá USD → VND",
    budget5hLabel: "Ngân sách 5 giờ mặc định (tokens)",
    budget7dLabel: "Ngân sách 7 ngày mặc định (tokens)",
    ctxMaxLabel: "Trần cửa sổ Context hiển thị",
    ctxWarnLabel: "Ngưỡng cảnh báo Bác sĩ Ngữ cảnh (tokens)",
    priceInLabel: "Giá Input / 1M tokens ($)",
    priceCacheLabel: "Giá Cache Read / 1M tokens ($)",
    priceOutLabel: "Giá Output / 1M tokens ($)",
    includeCliLabel: "Gộp dữ liệu sử dụng từ agy CLI (~/.gemini/antigravity-cli)",
    hidePartnerLabel: "Ẩn thanh hạn mức Claude / GPT trong bảng Tài khoản",
    saveBtn: "Lưu cài đặt",
    syncTitle: "☁️ Đồng bộ Thống kê Đa máy An toàn Quyền riêng tư (iCloud / Google Drive)",
    syncDesc:
      "Chỉ xuất các con số tổng hợp theo ngày (tuyệt đối KHÔNG chứa nội dung chat, đường dẫn tệp hay khóa bí mật) để gộp biểu đồ sử dụng giữa nhiều máy Mac.",
    syncEnableLabel: "Tự động xuất & gộp thống kê từ thư mục đồng bộ",
    syncPathLabel: "Đường dẫn thư mục đám mây dùng chung",
    useICloudBtn: "Điền nhanh iCloud Drive",
    syncNowBtn: "🔄 Đồng bộ & Gộp dữ liệu ngay",
    copied: "Đã sao chép vào Clipboard!",
    branchedOk: "Đã tạo phiên hội thoại nhánh mới!",
    attachedOk: "Đã đính kèm ngữ cảnh vào khung chat!",
    exportedOk: "Đã xuất Markdown:",
    savedMsg: "Đã lưu cấu hình!",
    accSavedMsg: "Đã cập nhật hồ sơ!",
    orgSavedMsg: "Đã cập nhật tổ chức phiên!",
    syncedOkMsg: "Đã đồng bộ dữ liệu đa máy!",
  },
  en: {
    subtitle: "Quota Runway Predictor, Multi-Account, Subagent Tree & Session Organizer",
    refresh: "Refresh",
    refreshing: "Loading…",
    tabOverview: "Overview",
    tabAccounts: "Accounts & Quota",
    tabAgents: "Agent Tree & Doctor",
    tabSessions: "Sessions & Organizer",
    tabRequests: "Requests",
    tabSettings: "Settings & Sync",
    ringQuotaTitle: "Quota Rings & 5H Runway",
    ring5h: "Rolling 5h",
    ring7d: "Rolling 7d",
    runwaySafe: "✓ Low burn rate — Runway safe",
    runwayLeft: "⏱ Est. 5H depletion in:",
    burn60mLabel: "Last 60m burn:",
    urgentAlertPrefix: "🚨 LOW QUOTA RUNWAY WARNING",
    urgentAlertBody: "is projected to deplete its 5H quota soon! Compact context or switch to a backup profile.",
    switchNowToBtn: "⇄ Switch now to",
    openSwitcherBtn: "⇄ Switch Account",
    snooze15mBtn: "🔕 Snooze 15m",
    switchRowBtn: "⇄ Switch",
    switchingBadge: "Active",
    openRemoteSlotBtn: "🌐 Open Cloud /u/",
    dlgSwitcherTitle: "⇄ Quick Account Switcher",
    dlgSwitcherSub:
      "Select a profile below to switch Agy Monitor tracking, auto-copy its email to your clipboard, and jump to Cloud Remote (/u/N) or sign in locally:",
    switchStepsHeading: "Complete your Antigravity session switch:",
    switchStep1: "1. Target account email has been copied to your clipboard (press Cmd+V / Ctrl+V during OAuth sign-in).",
    switchStep2: "2. In Antigravity App: open Settings (Cmd+, / Ctrl+,) → Account → Sign Out → Sign In (or run /logout in agy CLI).",
    switchStep3: "3. Or click [🌐 Open Cloud /u/N] below to continue working immediately in a browser tab under that Google account without signing out locally!",
    lblAuthIdx: "Browser Google Account slot index (/u/0, /u/1…)",
    warnMinsLabel: "Early 5H depletion warning threshold (minutes)",
    autoRefreshLabel: "Auto-check quota interval while open (seconds, 0 = off)",
    soundAlertLabel: "Play gentle chime when 10-minute warning triggers",
    switchedToast: "Switched active profile & copied email to Clipboard!",
    reqs: "requests",
    contextTitle: "Latest Session Context",
    doctorWarnInline: "🩺 Context is bloated — consider /compact or branching!",
    inspectBtn: "Inspect",
    ctxPeak: "Peak Context",
    cacheReuse: "Cache Hit",
    speedAvg: "Avg Speed",
    noData: "No data in this time range.",
    kpiTokens: "Total Tokens",
    kpiCacheHit: "Cache Hit Rate",
    kpiSaved: "Saved via Cache",
    kpiSpeed: "Throughput & Step",
    kpiStepAvg: "Average step time",
    kpiSessions: "Sessions (App / CLI)",
    syncPeersWord: "synced peers",
    pluginsWord: "plugins",
    heatmapTitle: "Activity Heatmap (53 Weeks)",
    heatmapLess: "Less",
    heatmapMore: "More",
    projectsTitle: "Token & Cost Breakdown by Project / Workspace",
    colProject: "Project / Workspace",
    colSessionsCount: "Sessions",
    modelsTitle: "Personal Model Efficiency Benchmark",
    toolsTitle: "Top Invoked Tools",
    colModel: "Model",
    colScore: "Score",
    colReqs: "Reqs",
    colTokens: "Tokens",
    colSpeed: "Speed",
    colCacheHit: "Cache Hit",
    colCostTurn: "Cost / Turn",
    colEstCost: "Total Cost",
    accSearchPh: "Search accounts, email, tags…",
    tierAll: "All",
    addAccountBtn: "+ Add Profile",
    colAccount: "Account",
    colQuotaModel: "Model Quota",
    win5hShort: "5H",
    winWeekShort: "Week",
    colLastUsed: "Last Used",
    colActions: "Actions",
    activeBadge: "Active",
    pausedBadge: "Paused",
    chip5h: "5h",
    chip7d: "7d",
    neverUsed: "No sessions yet",
    actSetActive: "Set as active tracking profile",
    actEdit: "Edit profile & quota budgets",
    actPause: "Pause / Resume profile",
    actDelete: "Delete profile",
    accNote:
      "100% Safe Mode (Read-only): Never touches macOS Keychain or internal CDP ports. Remaining %, countdowns, and runway are computed from local token logs.",
    dlgAddTitle: "Add Account Tracking Profile",
    dlgEditTitle: "Edit Account Profile",
    lblAccName: "Display Name",
    lblAccEmail: "Email (note)",
    lblAccTier: "Plan Tier",
    lblAccTag: "Custom Tag (e.g. Backup, Work)",
    lblGem5h: "Gemini 5H Budget (tokens)",
    lblGem7d: "Gemini Weekly Budget (tokens)",
    lblPart5h: "Claude/GPT 5H Budget (tokens)",
    lblPart7d: "Claude/GPT Weekly Budget (tokens)",
    lblSetActiveNow: "Set as currently active profile",
    cancelBtn: "Cancel",
    saveAccBtn: "Save Profile",
    doctorTitle: "🩺 Context Doctor & /compact Advisor",
    doctorEmpty: "All active sessions have healthy, compact context sizes!",
    copyCompactBtn: "Copy /compact",
    treesTitle: "🌳 Subagent & /swarm Cost Trees",
    treesEmpty: "No subagent or /swarm trees recorded in this period.",
    treeTotalLabel: "Tree Total:",
    extApiTitle: "🎨 External Gemini API Tracker (AQ. Key / gemini-api CLI)",
    extApiEmpty: "No external gemini-api CLI media calls detected recently.",
    anomaliesTitle: "Short-Interval Cache Drops (<5m) & Compactions",
    anomaliesEmpty: "Clean run! No short-interval cache drops or compactions detected.",
    badgeDrop: "Cache Drop",
    badgeCompact: "Compacted",
    orgActive: "Active",
    orgStarred: "⭐ Starred / 📌 Pinned",
    orgArchived: "📦 Archived",
    orgAll: "All",
    allProjects: "All Projects",
    allSources: "All Sources",
    srcAppOnly: "App Only",
    srcCliOnly: "CLI Only",
    allAccounts: "All Accounts",
    allModels: "All Models",
    searchPlaceholder: "Search sessions, projects, tags, code, commands…",
    fullTextLabel: "Full-text",
    win7: "7 days",
    win30: "30 days",
    win90: "90 days",
    winAll: "All time",
    anomalyOnly: "Cache Drops only",
    batchSelected: "Selected",
    batchStarBtn: "⭐ Star",
    batchPinBtn: "📌 Pin",
    batchTagBtn: "🏷 Tag",
    batchArchiveBtn: "📦 Archive",
    batchUnarchiveBtn: "📤 Unarchive",
    batchExportBtn: "⬇ Export .md",
    batchClearBtn: "Clear",
    colSession: "Conversation",
    colContext: "Latest Context",
    colUpdated: "Updated",
    sessionsCaption: "Conversation sessions list",
    inspectorTitle: "Session Inspector, Branching & Export",
    closeBtn: "Close",
    assignAccLabel: "Account profile:",
    turnSelectLabel: "Branch up to turn:",
    allTurns: "All turns",
    branchNewBtn: "Branch to New Session",
    attachCtxBtn: "Attach to Composer",
    exportMdBtn: "⬇ Export Markdown (.md)",
    copyBranchBtn: "Copy Handoff Prompt",
    copyLinkBtn: "Copy Session Link",
    stepTimeline: "Step-by-Step Context & Cache Timeline",
    dlgRenameTitle: "Rename & Tag Conversation",
    lblNewTitle: "Custom Title",
    lblNewTag: "Add Tag (e.g. Important, Release)",
    reqSearchPh: "Filter by session, project, model, or tool…",
    colSource: "Source",
    colOutTok: "Output",
    colStatusTools: "Status / Tools",
    settingsTitle: "Agy Monitor v1.2 Settings",
    langLabel: "Interface Language",
    currencyLabel: "Reference Currency",
    vndRateLabel: "USD → VND Rate",
    budget5hLabel: "Default 5h Budget (tokens)",
    budget7dLabel: "Default 7d Budget (tokens)",
    ctxMaxLabel: "Context Gauge Ceiling",
    ctxWarnLabel: "Context Doctor Warning Threshold (tokens)",
    priceInLabel: "Input Price / 1M tokens ($)",
    priceCacheLabel: "Cache Read Price / 1M tokens ($)",
    priceOutLabel: "Output Price / 1M tokens ($)",
    includeCliLabel: "Merge agy CLI usage (~/.gemini/antigravity-cli)",
    hidePartnerLabel: "Hide Claude / GPT bar in Accounts table",
    saveBtn: "Save Settings",
    syncTitle: "☁️ Privacy-Safe Multi-Device Sync (iCloud / Google Drive)",
    syncDesc:
      "Exports anonymized daily token/request totals only (zero prompts, paths, or secrets) to merge activity heatmaps across Macs.",
    syncEnableLabel: "Automatically export & merge telemetry from sync folder",
    syncPathLabel: "Shared Cloud Folder Path",
    useICloudBtn: "Use iCloud Drive Path",
    syncNowBtn: "🔄 Sync & Merge Now",
    copied: "Copied to Clipboard!",
    branchedOk: "Started new branched conversation!",
    attachedOk: "Attached context to chat composer!",
    exportedOk: "Exported Markdown:",
    savedMsg: "Preferences saved!",
    accSavedMsg: "Account profile updated!",
    orgSavedMsg: "Session organization updated!",
    syncedOkMsg: "Multi-device telemetry synced!",
  },
};

const app = new App({ name: "Agy Monitor", version: "1.3.1" }, {});

const state = {
  loading: false,
  dashboard: null,
  activeTab: "overview",
  days: 30,
  modelFilter: "",
  sourceFilter: "",
  accountFilter: "",
  projectFilter: "",
  orgFilter: "active",
  search: "",
  fullText: false,
  anomalyOnly: false,
  accSearch: "",
  accTierFilter: "All",
  quotaWindow: "5h",
  selectedIds: new Set(),
  selectedDetail: null,
  selectedTurnLimit: 0,
  editingAccount: null,
  renamingSession: null,
  lastSwitchedAccount: null,
  snoozedUntilMs: 0,
  lastChimeAccountId: "",
  autoTimer: null,
  toast: "",
  toastTimer: null,
  capabilities: {},
};

function t(key) {
  const lang = state.dashboard?.prefs?.lang === "en" ? "en" : "vi";
  return STRINGS[lang][key] || STRINGS.vi[key] || key;
}

function esc(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtTok(n) {
  const v = Number(n) || 0;
  if (v >= 1e9) return `${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return String(Math.round(v));
}

function fmtMoney(usd, decimals = 2) {
  const prefs = state.dashboard?.prefs || {};
  const val = Number(usd) || 0;
  if (prefs.currency === "VND") {
    const vnd = Math.round(val * (prefs.vndRate || 25500));
    return `${vnd.toLocaleString("vi-VN")}₫`;
  }
  return `$${val.toFixed(decimals)}`;
}

function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
}

function fmtCountdown(ms) {
  const totalMin = Math.floor((Number(ms) || 0) / 60000);
  if (totalMin <= 0) return "";
  const days = Math.floor(totalMin / 1440);
  const hours = Math.floor((totalMin % 1440) / 60);
  const mins = totalMin % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

function fmtMinutes(mins) {
  const m = Math.round(Number(mins) || 0);
  if (m <= 0) return "";
  if (m >= 1440) return `~${Math.floor(m / 1440)}d ${Math.floor((m % 1440) / 60)}h`;
  if (m >= 60) return `~${Math.floor(m / 60)}h ${m % 60}m`;
  return `~${m}m`;
}

function showToast(msg) {
  state.toast = msg;
  if (state.toastTimer) clearTimeout(state.toastTimer);
  const el = document.getElementById("toast-banner");
  if (el) {
    el.textContent = msg;
    el.hidden = !msg;
  }
  state.toastTimer = setTimeout(() => {
    state.toast = "";
    const banner = document.getElementById("toast-banner");
    if (banner) banner.hidden = true;
  }, 3800);
}

function renderDualRings(pct7d, pct5h) {
  const rOut = 44;
  const cOut = 2 * Math.PI * rOut;
  const offOut = cOut * (1 - Math.min(100, pct7d) / 100);
  const rIn = 31;
  const cIn = 2 * Math.PI * rIn;
  const offIn = cIn * (1 - Math.min(100, pct5h) / 100);
  return `
    <svg viewBox="0 0 110 110" class="ring-svg" aria-hidden="true">
      <circle cx="55" cy="55" r="${rOut}" class="ring-track" stroke-width="8" fill="none" />
      <circle cx="55" cy="55" r="${rOut}" class="ring-7d" stroke-width="8" fill="none"
        stroke-dasharray="${cOut.toFixed(1)}" stroke-dashoffset="${offOut.toFixed(1)}"
        transform="rotate(-90 55 55)" stroke-linecap="round" />
      <circle cx="55" cy="55" r="${rIn}" class="ring-track" stroke-width="8" fill="none" />
      <circle cx="55" cy="55" r="${rIn}" class="ring-5h" stroke-width="8" fill="none"
        stroke-dasharray="${cIn.toFixed(1)}" stroke-dashoffset="${offIn.toFixed(1)}"
        transform="rotate(-90 55 55)" stroke-linecap="round" />
      <text x="55" y="52" text-anchor="middle" class="ring-center-big">${Math.round(pct5h)}%</text>
      <text x="55" y="66" text-anchor="middle" class="ring-center-sub">5h</text>
    </svg>
  `;
}

function renderContextRing(used, max) {
  const pct = max > 0 ? Math.min(100, (used / max) * 100) : 0;
  const r = 38;
  const c = 2 * Math.PI * r;
  const off = c * (1 - pct / 100);
  const cls = pct >= 85 ? "ring-danger" : pct >= 60 ? "ring-warn" : "ring-ok";
  return `
    <svg viewBox="0 0 96 96" class="ctx-svg" aria-hidden="true">
      <circle cx="48" cy="48" r="${r}" class="ring-track" stroke-width="8" fill="none" />
      <circle cx="48" cy="48" r="${r}" class="${cls}" stroke-width="8" fill="none"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
        transform="rotate(-90 48 48)" stroke-linecap="round" />
      <text x="48" y="46" text-anchor="middle" class="ring-center-big">${Math.round(pct)}%</text>
      <text x="48" y="60" text-anchor="middle" class="ring-center-sub">${fmtTok(used)}</text>
    </svg>
  `;
}

function renderSparkline(points) {
  if (!points || !points.length) return "";
  const w = 180;
  const h = 38;
  const maxV = Math.max(1, ...points.map((p) => p.ctxTok || 0));
  const stepX = points.length > 1 ? (w - 8) / (points.length - 1) : 0;
  const coords = points.map((p, idx) => ({
    x: 4 + idx * stepX,
    y: h - 5 - ((p.ctxTok || 0) / maxV) * (h - 10),
    drop: p.cacheDrop,
  }));
  const d = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const dots = coords
    .map(
      (c) =>
        `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.drop ? 3.4 : 2}" class="${
          c.drop ? "spark-drop" : "spark-dot"
        }" />`
    )
    .join("");
  return `
    <svg viewBox="0 0 ${w} ${h}" class="spark-svg" aria-hidden="true">
      <path d="${d}" fill="none" class="spark-line" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    </svg>
  `;
}

function renderHeatmap(hm, syncInfo) {
  if (!hm || !Array.isArray(hm.cells) || !hm.cells.length) return "";
  const maxT = Math.max(1, hm.maxTokens || 1);
  const cells = hm.cells
    .map((c) => {
      let lvl = 0;
      if (c.tokens > 0) {
        const ratio = c.tokens / maxT;
        lvl = ratio > 0.75 ? 4 : ratio > 0.4 ? 3 : ratio > 0.15 ? 2 : 1;
      }
      const tip = `${c.date}: ${c.requests} ${t("reqs")} (${fmtTok(c.tokens)} tokens)`;
      return `<div class="hm-cell hm-l${lvl}" title="${esc(tip)}" style="grid-column:${
        c.week + 1
      };grid-row:${c.dow + 1}"></div>`;
    })
    .join("");
  const peerBadge =
    syncInfo?.peerDevices?.length > 0
      ? `<span class="pill pill-ok">+${syncInfo.peerDevices.length} ${esc(
          t("syncPeersWord")
        )}</span>`
      : "";

  return `
    <div class="card">
      <div class="card-head">
        <div class="acc-name-line">
          <h2 class="card-title">${esc(t("heatmapTitle"))}</h2>
          ${peerBadge}
        </div>
        <div class="hm-legend">
          <span>${esc(t("heatmapLess"))}</span>
          <span class="hm-cell hm-l0"></span>
          <span class="hm-cell hm-l1"></span>
          <span class="hm-cell hm-l2"></span>
          <span class="hm-cell hm-l3"></span>
          <span class="hm-cell hm-l4"></span>
          <span>${esc(t("heatmapMore"))}</span>
        </div>
      </div>
      <div class="hm-scroll">
        <div class="hm-grid">${cells}</div>
      </div>
    </div>
  `;
}

function renderOverviewPanel(db) {
  const prefs = db.prefs;
  const g = db.activeGauge;
  const maxTool = Math.max(1, ...(db.topTools || []).map((x) => x.count));

  const rwMins = db.win5h.runwayMinutes || 0;
  const rwBanner =
    rwMins > 0 && rwMins <= 300
      ? `<div class="runway-banner runway-warn">
          <span>${esc(t("runwayLeft"))} <strong>${esc(fmtMinutes(rwMins))}</strong></span>
          <span>${esc(t("burn60mLabel"))} ${fmtTok(db.win5h.burn60mTokens)}/h</span>
        </div>`
      : `<div class="runway-banner runway-ok">
          <span>${esc(t("runwaySafe"))}</span>
          <span>${esc(t("burn60mLabel"))} ${fmtTok(db.win5h.burn60mTokens)}/h</span>
        </div>`;

  const gaugeHtml = g
    ? `
      <div class="gauge-box">
        ${renderContextRing(g.latestContextTokens, prefs.contextWindowMax || 200000)}
        <div class="gauge-meta">
          <div class="gauge-session-title" title="${esc(g.title)}">${esc(g.title)}</div>
          <div class="gauge-sub"><span class="pill pill-src">${esc(g.source)}</span> <code>${esc(
            g.project
          )}</code> • ${esc(g.model)}</div>
          <div class="gauge-stats-row">
            <span>${esc(t("ctxPeak"))}: <strong>${fmtTok(g.peakContextTokens)}</strong></span>
            <span>${esc(t("cacheReuse"))}: <strong>${g.cacheHitRate}%</strong></span>
            ${
              g.avgTps > 0
                ? `<span>${esc(t("speedAvg"))}: <strong>${g.avgTps} tok/s</strong></span>`
                : ""
            }
          </div>
          ${renderSparkline(g.sparkline)}
        </div>
      </div>
      ${g.needsCompact ? `<div class="doctor-alert-inline">${esc(t("doctorWarnInline"))}</div>` : ""}
    `
    : `<p class="muted">${esc(t("noData"))}</p>`;

  const projectRows = (db.projects || [])
    .slice(0, 10)
    .map(
      (p) => `
      <tr>
        <th scope="row">
          <button type="button" class="proj-link-btn" data-filter-project="${esc(p.project)}">📁 ${esc(
            p.project
          )}</button>
        </th>
        <td>${p.sessions}</td>
        <td>${p.requests}</td>
        <td>${fmtTok(p.totalTokens)}</td>
        <td><span class="pill ${p.cacheHitRate >= 70 ? "pill-ok" : "pill-warn"}">${
          p.cacheHitRate
        }%</span></td>
        <td>${fmtMoney(p.costUsd)}</td>
      </tr>
    `
    )
    .join("");

  const modelRows = (db.models || [])
    .map(
      (m) => `
      <tr>
        <th scope="row">${esc(m.model)}</th>
        <td>
          <span class="score-bar-wrap">
            <strong>${m.benchmarkScore}</strong>
            <span class="score-mini-track"><span class="score-mini-fill" style="inline-size:${
              m.benchmarkScore
            }%"></span></span>
          </span>
        </td>
        <td>${m.avgTps > 0 ? `${m.avgTps} tok/s` : "—"}</td>
        <td><span class="pill ${m.cacheHitRate >= 70 ? "pill-ok" : "pill-warn"}">${
          m.cacheHitRate
        }%</span></td>
        <td>${fmtTok(m.totalTokens)}</td>
        <td>${fmtMoney(m.costPerTurnUsd, 3)}</td>
        <td>${fmtMoney(m.costUsd)}</td>
      </tr>
    `
    )
    .join("");

  const toolBars = (db.topTools || [])
    .slice(0, 8)
    .map((item) => {
      const w = Math.max(4, Math.round((item.count / maxTool) * 100));
      return `
        <div class="tool-bar-row">
          <div class="tool-bar-label"><code>${esc(item.name)}</code><span>${item.count}</span></div>
          <div class="tool-bar-track"><div class="tool-bar-fill" style="inline-size:${w}%"></div></div>
        </div>
      `;
    })
    .join("");

  return `
    <div class="panel-inner">
      <div class="hero-grid">
        <div class="card">
          <div class="card-head">
            <h2 class="card-title">${esc(t("ringQuotaTitle"))}</h2>
            <button type="button" class="btn btn-sm" data-goto-tab="accounts">${esc(
              t("tabAccounts")
            )} →</button>
          </div>
          <div class="gauge-box">
            ${renderDualRings(db.win7d.pct, db.win5h.pct)}
            <div class="gauge-meta">
              <div class="quota-line">
                <span class="dot dot-5h"></span>
                <div>
                  <div class="quota-label">${esc(t("ring5h"))}: <strong>${fmtTok(
                    db.win5h.totalTokens
                  )}</strong> / ${fmtTok(db.win5h.budgetTokens)}</div>
                  <div class="quota-sub">${db.win5h.requests} ${esc(t("reqs"))} (${db.win5h.pct}%)</div>
                </div>
              </div>
              <div class="quota-line">
                <span class="dot dot-7d"></span>
                <div>
                  <div class="quota-label">${esc(t("ring7d"))}: <strong>${fmtTok(
                    db.win7d.totalTokens
                  )}</strong> / ${fmtTok(db.win7d.budgetTokens)}</div>
                  <div class="quota-sub">${db.win7d.requests} ${esc(t("reqs"))} (${db.win7d.pct}%)</div>
                </div>
              </div>
            </div>
          </div>
          ${rwBanner}
        </div>

        <div class="card">
          <div class="card-head">
            <h2 class="card-title">${esc(t("contextTitle"))}</h2>
            ${
              g
                ? `<button type="button" class="btn btn-sm" data-inspect-id="${esc(g.id)}">${esc(
                    t("inspectBtn")
                  )}</button>`
                : ""
            }
          </div>
          ${gaugeHtml}
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">${esc(t("kpiTokens"))}</div>
          <div class="kpi-val">${fmtTok(db.totals.totalTokens)}</div>
          <div class="kpi-sub">In ${fmtTok(db.totals.inputTokens)} • Cache ${fmtTok(
            db.totals.cacheReadTokens
          )} • Out ${fmtTok(db.totals.outputTokens)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${esc(t("kpiCacheHit"))}</div>
          <div class="kpi-val">${db.totals.cacheHitRate}%</div>
          <div class="kpi-sub">${esc(t("kpiSaved"))}: <strong>${fmtMoney(
            db.totals.savedByCacheUsd
          )}</strong></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${esc(t("kpiSpeed"))}</div>
          <div class="kpi-val">${db.totals.avgTps > 0 ? `${db.totals.avgTps} tok/s` : "—"}</div>
          <div class="kpi-sub">${esc(t("kpiStepAvg"))}: <strong>${
            db.totals.avgStepSec > 0 ? `${db.totals.avgStepSec}s` : "—"
          }</strong></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${esc(t("kpiSessions"))}</div>
          <div class="kpi-val">${db.totals.appSessions} / ${db.totals.cliSessions}</div>
          <div class="kpi-sub">${db.projects.length} dự án • ${
            db.customizations.pluginCount
          } ${esc(t("pluginsWord"))}</div>
        </div>
      </div>

      ${renderHeatmap(db.heatmap, db.sync)}

      <div class="card">
        <h2 class="card-title">${esc(t("projectsTitle"))}</h2>
        <div tabindex="0" role="region" aria-label="${esc(t("projectsTitle"))}" class="table-wrapper">
          <table style="--label-2:'${esc(t("colSessionsCount"))}';--label-3:'${esc(
            t("colReqs")
          )}';--label-4:'${esc(t("colTokens"))}';--label-5:'${esc(
            t("colCacheHit")
          )}';--label-6:'${esc(t("colEstCost"))}'">
            <thead>
              <tr>
                <th>${esc(t("colProject"))}</th>
                <th>${esc(t("colSessionsCount"))}</th>
                <th>${esc(t("colReqs"))}</th>
                <th>${esc(t("colTokens"))}</th>
                <th>${esc(t("colCacheHit"))}</th>
                <th>${esc(t("colEstCost"))}</th>
              </tr>
            </thead>
            <tbody>${projectRows || `<tr><td colspan="6">${esc(t("noData"))}</td></tr>`}</tbody>
          </table>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <h2 class="card-title">${esc(t("modelsTitle"))}</h2>
          <div tabindex="0" role="region" aria-label="${esc(t("modelsTitle"))}" class="table-wrapper">
            <table style="--label-2:'${esc(t("colScore"))}';--label-3:'${esc(
              t("colSpeed")
            )}';--label-4:'${esc(t("colCacheHit"))}';--label-5:'${esc(
              t("colTokens")
            )}';--label-6:'${esc(t("colCostTurn"))}'">
              <thead>
                <tr>
                  <th>${esc(t("colModel"))}</th>
                  <th>${esc(t("colScore"))}</th>
                  <th>${esc(t("colSpeed"))}</th>
                  <th>${esc(t("colCacheHit"))}</th>
                  <th>${esc(t("colTokens"))}</th>
                  <th>${esc(t("colCostTurn"))}</th>
                  <th>${esc(t("colEstCost"))}</th>
                </tr>
              </thead>
              <tbody>${modelRows || `<tr><td colspan="7">${esc(t("noData"))}</td></tr>`}</tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h2 class="card-title">${esc(t("toolsTitle"))}</h2>
          <div class="tools-list">${toolBars || `<p class="muted">${esc(t("noData"))}</p>`}</div>
        </div>
      </div>
    </div>
  `;
}

function renderSingleQuotaBar(label, kindClass, metric, isWeekly, pacePct) {
  const hasBudget = metric.budgetTokens > 0;
  const rem = hasBudget ? Math.round(metric.remainingPct) : 0;
  const cd = metric.usedTokens > 0 ? fmtCountdown(metric.fullResetMs || metric.nextRecoveryMs) : "";
  const winChip = isWeekly ? t("chip7d") : t("chip5h");
  const tip = hasBudget
    ? `${label} (${winChip}): Còn lại ${metric.remainingPct}% | Đã dùng ${fmtTok(
        metric.usedTokens
      )} / ${fmtTok(metric.budgetTokens)} (${metric.requests} reqs)`
    : `${label}: Không có hạn mức trên gói này`;
  const paceTick =
    isWeekly && hasBudget && pacePct > 0
      ? `<span class="qbar-pace-tick" style="inset-inline-start:${pacePct}%" title="Mốc nhịp độ đều 7 ngày: ${pacePct}%"></span>`
      : "";

  return `
    <div class="qbar ${kindClass}" title="${esc(tip)}">
      <div class="qbar-fill" style="inline-size:${hasBudget ? rem : 0}%"></div>
      ${paceTick}
      <span class="qbar-left">
        <span>${esc(label)}</span>
        ${metric.usedTokens > 0 ? `<span class="qbar-window-chip">${esc(winChip)}</span>` : ""}
      </span>
      <span class="qbar-right">
        ${cd ? `<span class="qbar-countdown">${esc(cd)}</span>` : ""}
        <span>${hasBudget ? `${rem}%` : "—"}</span>
      </span>
    </div>
  `;
}

function renderAccountsPanel(db) {
  const accData = db.accounts || { rows: [], tierCounts: {} };
  const counts = accData.tierCounts || { All: 0, Ultra: 0, Pro: 0, Plus: 0, Free: 0 };
  const isWeekly = state.quotaWindow === "7d";
  const hidePartner = Boolean(db.prefs?.hidePartnerQuota);
  const q = state.accSearch.trim().toLowerCase();

  const filtered = (accData.rows || []).filter((r) => {
    if (state.accTierFilter !== "All" && r.tier !== state.accTierFilter) return false;
    if (q) {
      const hay = `${r.name} ${r.email} ${r.tag} ${r.tier}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const tierButtons = [
    { key: "All", label: `${t("tierAll")} ${counts.All ?? 0}` },
    { key: "Ultra", label: `Ultra ${counts.Ultra ?? 0}` },
    { key: "Pro", label: `Pro ${counts.Pro ?? 0}` },
    { key: "Plus", label: `Plus ${counts.Plus ?? 0}` },
    { key: "Free", label: `Free ${counts.Free ?? 0}` },
  ]
    .map(
      (b) =>
        `<button type="button" class="tier-filter-btn" data-tier-filter="${b.key}" aria-pressed="${
          state.accTierFilter === b.key ? "true" : "false"
        }">${esc(b.label)}</button>`
    )
    .join("");

  const rowsHtml = filtered
    .map((r, idx) => {
      const initial = (r.name || "A").trim().charAt(0).toUpperCase();
      const qObj = isWeekly ? r.quota7d : r.quota5h;
      const gemBar = renderSingleQuotaBar(
        "Gemini",
        "qbar-gemini",
        qObj.gemini,
        isWeekly,
        r.steadyPaceRemainingPct
      );
      const partBar =
        !hidePartner && (r.partner5h > 0 || r.partner7d > 0 || qObj.partner.usedTokens > 0)
          ? renderSingleQuotaBar(
              "Claude / GPT",
              "qbar-partner",
              qObj.partner,
              isWeekly,
              r.steadyPaceRemainingPct
            )
          : "";

      const rw = r.quota5h?.gemini?.runwayMinutes || 0;
      const rwSub =
        rw > 0 && rw <= 360 ? ` • ⏱ Runway ${fmtMinutes(rw)}` : "";

      const lastUsedHtml = r.isActive
        ? `<div><strong>${esc(t("activeBadge"))}${esc(rwSub)}</strong></div><div class="sess-meta">${
            r.lastUsedAt ? fmtDate(r.lastUsedAt) : esc(t("neverUsed"))
          } • ${r.sessions} phiên</div>`
        : r.lastUsedAt
          ? `<div><strong>${fmtDate(r.lastUsedAt)}</strong></div><div class="sess-meta">${
              r.sessions
            } phiên • ${fmtTok(r.totalTokens)}</div>`
          : `<span class="muted">${esc(t("neverUsed"))}</span>`;

      const rowCls = [r.isActive ? "row-active" : "", r.disabled ? "row-disabled" : ""]
        .filter(Boolean)
        .join(" ");

      return `
        <tr class="${rowCls}">
          <th scope="row">
            <div class="acc-cell">
              <span class="acc-avatar av-${idx % 4}" aria-hidden="true">${esc(initial)}</span>
              <div class="acc-info">
                <div class="acc-name-line">
                  <span class="acc-name">${esc(r.name)}</span>
                  ${r.email ? `<span class="acc-email">${esc(r.email)}</span>` : ""}
                </div>
                <div class="acc-badges">
                  <span class="tier-badge tier-${esc(r.tier)}">${esc(r.tier)}</span>
                  ${
                    r.isActive
                      ? `<span class="status-active-pill">${esc(t("activeBadge"))}</span>`
                      : ""
                  }
                  ${r.disabled ? `<span class="tag-pill">${esc(t("pausedBadge"))}</span>` : ""}
                  ${r.tag ? `<span class="tag-pill">🏷 ${esc(r.tag)}</span>` : ""}
                </div>
              </div>
            </div>
          </th>
          <td>
            <div class="quota-stack">
              ${gemBar}
              ${partBar}
            </div>
          </td>
          <td>${lastUsedHtml}</td>
          <td>
            <div class="btn-row">
              <button type="button" class="btn btn-sm ${r.isActive ? "" : "btn-primary"}" data-acc-switch="${esc(
                r.id
              )}" title="${esc(t("actSetActive"))}" ${r.isActive ? "disabled" : ""}>${esc(
                r.isActive ? t("switchingBadge") : t("switchRowBtn")
              )}</button>
              <button type="button" class="btn btn-sm" data-open-remote-slot="${
                r.authUserIndex ?? 0
              }" title="https://antigravity.google.com/u/${r.authUserIndex ?? 0}/remote">🌐 /u/${
                r.authUserIndex ?? 0
              }</button>
              <button type="button" class="icon-btn" data-acc-edit="${esc(r.id)}" title="${esc(
                t("actEdit")
              )}" aria-label="${esc(t("actEdit"))}">✎</button>
              <button type="button" class="icon-btn" data-acc-pause="${esc(r.id)}" title="${esc(
                t("actPause")
              )}" aria-label="${esc(t("actPause"))}">⊘</button>
              <button type="button" class="icon-btn" data-acc-del="${esc(r.id)}" title="${esc(
                t("actDelete")
              )}" aria-label="${esc(t("actDelete"))}" ${
                (accData.rows || []).length <= 1 ? "disabled" : ""
              }>🗑</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="panel-inner">
      <div class="card">
        <div class="acc-toolbar">
          <div class="acc-search-wrap">
            <input type="search" id="input-acc-search" value="${esc(
              state.accSearch
            )}" placeholder="${esc(t("accSearchPh"))}" aria-label="${esc(t("accSearchPh"))}" />
          </div>
          <div class="tier-pills" role="group" aria-label="Tier filter">
            ${tierButtons}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-add-account">${esc(
            t("addAccountBtn")
          )}</button>
        </div>

        <div tabindex="0" role="region" aria-label="${esc(t("tabAccounts"))}" class="table-wrapper">
          <table style="--label-2:'${esc(t("colQuotaModel"))}';--label-3:'${esc(
            t("colLastUsed")
          )}';--label-4:'${esc(t("colActions"))}'">
            <thead>
              <tr>
                <th>${esc(t("colAccount"))}</th>
                <th>
                  <span>${esc(t("colQuotaModel"))}</span>
                  <span class="seg-toggle" role="group" aria-label="Quota window">
                    <button type="button" class="seg-btn" data-qwin="5h" aria-pressed="${
                      !isWeekly ? "true" : "false"
                    }">${esc(t("win5hShort"))}</button>
                    <button type="button" class="seg-btn" data-qwin="7d" aria-pressed="${
                      isWeekly ? "true" : "false"
                    }">${esc(t("winWeekShort"))}</button>
                  </span>
                </th>
                <th>${esc(t("colLastUsed"))}</th>
                <th>${esc(t("colActions"))}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml || `<tr><td colspan="4">${esc(t("noData"))}</td></tr>`}</tbody>
          </table>
        </div>
      </div>

      <div class="acc-note-banner">ℹ️ ${esc(t("accNote"))}</div>
    </div>
  `;
}

function renderAgentsAndDoctorPanel(db) {
  const docs = db.contextDoctor || [];
  const docHtml = docs.length
    ? `<div class="doctor-grid">${docs
        .map(
          (d) => `
          <div class="doctor-card ${d.severity === "high" ? "sev-high" : ""}">
            <div class="acc-name-line">
              <strong>${esc(d.title)}</strong>
            </div>
            <div class="sess-meta">📁 ${esc(d.project)} • <code>${esc(
              d.model
            )}</code> • Context <strong>${fmtTok(d.latestContextTokens)}</strong> (x${
              d.bloatFactor
            } tải) • Drops: ${d.cacheDrops}</div>
            <div class="btn-row">
              <button type="button" class="btn btn-sm btn-primary" data-inspect-id="${esc(
                d.conversationId
              )}">${esc(t("inspectBtn"))} / Rẽ nhánh</button>
              <button type="button" class="btn btn-sm" data-copy-compact="/compact">${esc(
                t("copyCompactBtn")
              )}</button>
            </div>
          </div>
        `
        )
        .join("")}</div>`
    : `<p class="muted">${esc(t("doctorEmpty"))}</p>`;

  const trees = db.agentTrees || [];
  const treesHtml = trees.length
    ? `<div class="tree-list">${trees
        .map((tr) => {
          const kids = tr.children
            .map(
              (ch) => `
              <div class="tree-child-row">
                <div>
                  <span class="pill pill-src">${esc(ch.typeName)}</span>
                  <strong>${esc(ch.role)}</strong>
                  ${ch.conversationId ? `<code class="muted">(${esc(ch.conversationId.slice(0, 8))})</code>` : ""}
                </div>
                <div class="acc-name-line">
                  ${
                    ch.hasTranscript
                      ? `<span>${ch.requests} reqs • <strong>${fmtTok(
                          ch.totalTokens
                        )}</strong> • ${fmtMoney(ch.costUsd)}</span>
                         <button type="button" class="btn btn-sm" data-inspect-id="${esc(
                           ch.conversationId
                         )}">${esc(t("inspectBtn"))}</button>`
                      : `<span class="muted">Built-in tool agent</span>`
                  }
                </div>
              </div>
            `
            )
            .join("");

          return `
            <div class="tree-card">
              <div class="tree-parent-head">
                <div>
                  <strong>${esc(tr.parentTitle)}</strong>
                  <div class="sess-meta">📁 ${esc(tr.project)} • Phiên mẹ: ${fmtTok(
                    tr.parentTokens
                  )} (${tr.parentRequests} reqs) • ${tr.children.length} subagents</div>
                </div>
                <div class="acc-name-line">
                  <span class="pill pill-ok">${esc(t("treeTotalLabel"))} ${fmtTok(
                    tr.treeTokens
                  )} (${fmtMoney(tr.treeCostUsd)})</span>
                  <button type="button" class="btn btn-sm" data-inspect-id="${esc(
                    tr.parentId
                  )}">${esc(t("inspectBtn"))}</button>
                </div>
              </div>
              <div class="tree-children">${kids}</div>
            </div>
          `;
        })
        .join("")}</div>`
    : `<p class="muted">${esc(t("treesEmpty"))}</p>`;

  const ext = db.externalApi || { counts: { total: 0 }, events: [] };
  const extHtml =
    ext.counts.total > 0
      ? `
        <div class="ext-kpi-row">
          <span class="ext-chip">Tổng gọi: <strong>${ext.counts.total}</strong></span>
          <span class="ext-chip">🖼 Ảnh: <strong>${ext.counts.image || 0}</strong></span>
          <span class="ext-chip">🎬 Video: <strong>${ext.counts.video || 0}</strong></span>
          <span class="ext-chip">🎵 Nhạc: <strong>${ext.counts.music || 0}</strong></span>
          <span class="ext-chip">🗣 TTS: <strong>${ext.counts.tts || 0}</strong></span>
          <span class="ext-chip">🔌 REST/CLI: <strong>${ext.counts.other || 0}</strong></span>
        </div>
        <div class="anomaly-list">
          ${ext.events
            .slice(0, 10)
            .map(
              (ev) => `
              <div class="anomaly-item">
                <div class="anomaly-main">
                  <span class="pill pill-src">${esc(ev.modality)}</span>
                  <code>${esc(ev.preview)}</code>
                </div>
                <span class="muted">${fmtDate(ev.ts)}</span>
              </div>
            `
            )
            .join("")}
        </div>
      `
      : `<p class="muted">${esc(t("extApiEmpty"))}</p>`;

  const list = db.anomalies || [];
  const anomalyItems = list.length
    ? list
        .slice(0, 15)
        .map(
          (a) => `
        <div class="anomaly-item">
          <div class="anomaly-main">
            <span class="pill ${a.type === "cache_drop" ? "pill-danger" : "pill-warn"}">
              ${esc(a.type === "cache_drop" ? t("badgeDrop") : t("badgeCompact"))}
            </span>
            <strong>${esc(a.sessionTitle)}</strong>
            <span class="muted">${fmtDate(a.ts)} • ${esc(a.project)} • ${esc(a.model)}</span>
          </div>
          <div class="anomaly-right">
            <span>Context ${fmtTok(a.ctxTok)}</span>
            <button type="button" class="btn btn-sm" data-inspect-id="${esc(
              a.conversationId
            )}">${esc(t("inspectBtn"))}</button>
          </div>
        </div>
      `
        )
        .join("")
    : `<p class="muted">${esc(t("anomaliesEmpty"))}</p>`;

  return `
    <div class="panel-inner">
      <div class="card">
        <h2 class="card-title">${esc(t("doctorTitle"))}</h2>
        ${docHtml}
      </div>

      <div class="card">
        <h2 class="card-title">${esc(t("treesTitle"))}</h2>
        ${treesHtml}
      </div>

      <div class="card">
        <h2 class="card-title">${esc(t("extApiTitle"))}</h2>
        ${extHtml}
      </div>

      <div class="card">
        <h2 class="card-title">${esc(t("anomaliesTitle"))}</h2>
        <div class="anomaly-list">${anomalyItems}</div>
      </div>
    </div>
  `;
}

function renderSessionInspector(detail, db) {
  if (!detail) return "";
  const canMsg = Boolean(state.capabilities?.message);
  const canCtx = Boolean(state.capabilities?.updateModelContext);

  const accOpts = (db.accounts?.rows || [])
    .map(
      (a) =>
        `<option value="${esc(a.id)}" ${detail.accountId === a.id ? "selected" : ""}>${esc(
          a.name
        )} (${esc(a.tier)})</option>`
    )
    .join("");

  const turnOpts = [
    `<option value="0" ${state.selectedTurnLimit === 0 ? "selected" : ""}>${esc(
      t("allTurns")
    )} (${detail.turns.length})</option>`,
    ...detail.turns.map(
      (tr) =>
        `<option value="${tr.turnIndex}" ${
          state.selectedTurnLimit === tr.turnIndex ? "selected" : ""
        }>#${tr.turnIndex}: ${esc(tr.userText.slice(0, 56))}</option>`
    ),
  ].join("");

  const maxCtx = Math.max(1, ...detail.steps.map((s) => s.ctxTok || 0));
  const stepBars = detail.steps
    .slice(-18)
    .map((s) => {
      const w = Math.max(4, Math.round(((s.ctxTok || 0) / maxCtx) * 100));
      const cPct = s.ctxTok > 0 ? Math.round((s.cacheTok / s.ctxTok) * 100) : 0;
      return `
        <div class="step-row">
          <span class="step-idx">#${s.stepIndex}</span>
          <div class="step-bar-wrap" title="Context: ${fmtTok(s.ctxTok)} | Cache: ${fmtTok(
            s.cacheTok
          )} (${cPct}%) | Out: ${fmtTok(s.outTok)}${s.tps > 0 ? ` | ${s.tps} tok/s` : ""}">
            <div class="step-bar-total" style="inline-size:${w}%">
              <div class="step-bar-cache" style="inline-size:${cPct}%"></div>
            </div>
          </div>
          <span class="step-val">${fmtTok(s.ctxTok)}</span>
        </div>
      `;
    })
    .join("");

  return `
    <div class="card inspector-card">
      <div class="card-head">
        <div>
          <h2 class="card-title">${esc(t("inspectorTitle"))}</h2>
          <div class="inspector-sub">📁 <code>${esc(detail.project)}</code> • <code>${esc(
            detail.id
          )}</code> • ${esc(detail.primaryModel)} • Cache Hit ${detail.cacheHitRate}%</div>
        </div>
        <button type="button" class="btn btn-sm" id="btn-close-inspector">${esc(
          t("closeBtn")
        )}</button>
      </div>

      <div class="branch-controls">
        <div class="field-inline">
          <label class="field-inline">
            <span>${esc(t("assignAccLabel"))}</span>
            <select id="select-session-account">${accOpts}</select>
          </label>
          <label class="field-inline">
            <span>${esc(t("turnSelectLabel"))}</span>
            <select id="select-turn-limit">${turnOpts}</select>
          </label>
        </div>

        <div class="btn-row">
          ${
            canMsg
              ? `<button type="button" class="btn btn-primary" id="btn-branch-new">${esc(
                  t("branchNewBtn")
                )}</button>`
              : ""
          }
          ${
            canCtx
              ? `<button type="button" class="btn" id="btn-attach-ctx">${esc(
                  t("attachCtxBtn")
                )}</button>`
              : ""
          }
          <button type="button" class="btn" data-export-md="${esc(detail.id)}">${esc(
            t("exportMdBtn")
          )}</button>
          <button type="button" class="btn" id="btn-copy-branch">${esc(
            t("copyBranchBtn")
          )}</button>
          <button type="button" class="btn" id="btn-copy-link">${esc(t("copyLinkBtn"))}</button>
        </div>
      </div>

      <textarea class="branch-preview" id="branch-prompt-box" rows="5" readonly>${esc(
        detail.branchPrompt
      )}</textarea>

      <div class="step-section">
        <h3 class="sub-heading">${esc(t("stepTimeline"))}</h3>
        <div class="steps-list">${stepBars}</div>
      </div>
    </div>
  `;
}

function renderSessionsPanel(db) {
  const projOpts = [
    `<option value="">${esc(t("allProjects"))}</option>`,
    ...(db.projects || []).map(
      (p) =>
        `<option value="${esc(p.project)}" ${
          state.projectFilter === p.project ? "selected" : ""
        }>${esc(p.project)}</option>`
    ),
  ].join("");

  const modelOpts = [
    `<option value="">${esc(t("allModels"))}</option>`,
    ...(db.models || []).map(
      (m) =>
        `<option value="${esc(m.model)}" ${
          state.modelFilter === m.model ? "selected" : ""
        }>${esc(m.model)}</option>`
    ),
  ].join("");

  const orgButtons = [
    { key: "active", label: t("orgActive") },
    { key: "starred", label: t("orgStarred") },
    { key: "archived", label: t("orgArchived") },
    { key: "all", label: t("orgAll") },
  ]
    .map(
      (b) =>
        `<button type="button" class="tier-filter-btn" data-org-filter="${b.key}" aria-pressed="${
          state.orgFilter === b.key ? "true" : "false"
        }">${esc(b.label)}</button>`
    )
    .join("");

  const selCount = state.selectedIds.size;
  const batchBarHtml =
    selCount > 0
      ? `
      <div class="batch-bar">
        <strong>${esc(t("batchSelected"))}: ${selCount}</strong>
        <div class="btn-row">
          <button type="button" class="btn btn-sm" data-batch-op="star">${esc(
            t("batchStarBtn")
          )}</button>
          <button type="button" class="btn btn-sm" data-batch-op="pin">${esc(
            t("batchPinBtn")
          )}</button>
          <button type="button" class="btn btn-sm" id="btn-batch-tag">${esc(
            t("batchTagBtn")
          )}</button>
          ${
            state.orgFilter === "archived"
              ? `<button type="button" class="btn btn-sm" data-batch-op="unarchive">${esc(
                  t("batchUnarchiveBtn")
                )}</button>`
              : `<button type="button" class="btn btn-sm" data-batch-op="archive">${esc(
                  t("batchArchiveBtn")
                )}</button>`
          }
          <button type="button" class="btn btn-sm" id="btn-batch-export">${esc(
            t("batchExportBtn")
          )}</button>
          <button type="button" class="btn btn-sm" id="btn-batch-clear">${esc(
            t("batchClearBtn")
          )}</button>
        </div>
      </div>
    `
      : "";

  const rows = (db.sessions || [])
    .map((s) => {
      const checked = state.selectedIds.has(s.id) ? "checked" : "";
      const tagPills = (s.tags || [])
        .map((tg) => `<span class="tag-pill">🏷 ${esc(tg)}</span>`)
        .join(" ");
      const snippetsHtml =
        s.snippets && s.snippets.length
          ? `<div class="snippet-list">${s.snippets
              .map(
                (sn) =>
                  `<div class="snippet-item"><strong>#${sn.turnIndex} (${esc(
                    sn.kind
                  )}):</strong> ${esc(sn.excerpt)}</div>`
              )
              .join("")}</div>`
          : "";

      return `
        <tr>
          <th scope="row">
            <div class="acc-name-line">
              <input type="checkbox" data-sess-check="${esc(
                s.id
              )}" ${checked} aria-label="Select session" />
              ${s.pinned ? `<span title="Đã ghim">📌</span>` : ""}
              ${s.starred ? `<span title="Đã gắn sao">⭐</span>` : ""}
              <div class="sess-title" title="${esc(s.title)}">${esc(s.title)}</div>
            </div>
            <div class="sess-meta">📁 ${esc(s.project)} • <code>${esc(
              s.id.slice(0, 8)
            )}</code> • ${esc(s.accountName)} ${tagPills}</div>
            ${snippetsHtml}
          </th>
          <td>${s.requests}</td>
          <td>${fmtTok(s.latestContextTokens)}${s.needsCompact ? " 🩺" : ""}</td>
          <td>${s.avgTps > 0 ? `${s.avgTps} tok/s` : "—"}</td>
          <td><span class="pill ${s.cacheHitRate >= 70 ? "pill-ok" : "pill-warn"}">${
            s.cacheHitRate
          }%</span></td>
          <td>${fmtDate(s.updatedAt)}</td>
          <td>
            <div class="btn-row">
              <button type="button" class="icon-btn" data-quick-star="${esc(
                s.id
              )}" title="Star">${s.starred ? "⭐" : "☆"}</button>
              <button type="button" class="icon-btn" data-open-rename="${esc(
                s.id
              )}" title="Đổi tên / Nhãn">✎</button>
              <button type="button" class="btn btn-sm" data-inspect-id="${esc(s.id)}">${esc(
                t("inspectBtn")
              )}</button>
              <button type="button" class="btn btn-sm" data-export-md="${esc(
                s.id
              )}" title="${esc(t("exportMdBtn"))}">⬇</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="panel-inner">
      ${renderSessionInspector(state.selectedDetail, db)}

      <div class="card">
        <div class="acc-toolbar">
          <div class="org-pills" role="group" aria-label="Session status">
            ${orgButtons}
          </div>
          <label class="check-label">
            <input type="checkbox" id="check-select-all" ${
              db.sessions.length > 0 && db.sessions.every((s) => state.selectedIds.has(s.id))
                ? "checked"
                : ""
            } />
            <span>Chọn tất cả (${db.sessions.length})</span>
          </label>
        </div>

        ${batchBarHtml}

        <div class="filter-bar">
          <input type="search" id="input-search" value="${esc(
            state.search
          )}" placeholder="${esc(t("searchPlaceholder"))}" />
          <label class="check-label">
            <input type="checkbox" id="check-fulltext" ${state.fullText ? "checked" : ""} />
            <span>${esc(t("fullTextLabel"))}</span>
          </label>
          <select id="select-project">${projOpts}</select>
          <select id="select-model">${modelOpts}</select>
          <select id="select-days">
            <option value="7" ${state.days === 7 ? "selected" : ""}>${esc(t("win7"))}</option>
            <option value="30" ${state.days === 30 ? "selected" : ""}>${esc(t("win30"))}</option>
            <option value="90" ${state.days === 90 ? "selected" : ""}>${esc(t("win90"))}</option>
            <option value="0" ${state.days === 0 ? "selected" : ""}>${esc(t("winAll"))}</option>
          </select>
        </div>

        <div tabindex="0" role="region" aria-labelledby="sessions-table-caption" class="table-wrapper">
          <table style="--label-2:'${esc(t("colReqs"))}';--label-3:'${esc(
            t("colContext")
          )}';--label-4:'${esc(t("colSpeed"))}';--label-5:'${esc(
            t("colCacheHit")
          )}';--label-6:'${esc(t("colUpdated"))}'">
            <caption id="sessions-table-caption" class="sr-only">${esc(
              t("sessionsCaption")
            )}</caption>
            <thead>
              <tr>
                <th>${esc(t("colSession"))}</th>
                <th>${esc(t("colReqs"))}</th>
                <th>${esc(t("colContext"))}</th>
                <th>${esc(t("colSpeed"))}</th>
                <th>${esc(t("colCacheHit"))}</th>
                <th>${esc(t("colUpdated"))}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>${rows || `<tr><td colspan="7">${esc(t("noData"))}</td></tr>`}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderRequestsPanel(db) {
  const projOpts = [
    `<option value="">${esc(t("allProjects"))}</option>`,
    ...(db.projects || []).map(
      (p) =>
        `<option value="${esc(p.project)}" ${
          state.projectFilter === p.project ? "selected" : ""
        }>${esc(p.project)}</option>`
    ),
  ].join("");

  const modelOpts = [
    `<option value="">${esc(t("allModels"))}</option>`,
    ...(db.models || []).map(
      (m) =>
        `<option value="${esc(m.model)}" ${
          state.modelFilter === m.model ? "selected" : ""
        }>${esc(m.model)}</option>`
    ),
  ].join("");

  const rows = (db.requests || [])
    .map((r) => {
      const badges = [];
      if (r.cacheDrop) {
        badges.push(`<span class="pill pill-danger">${esc(t("badgeDrop"))}</span>`);
      }
      if (r.compacted) {
        badges.push(`<span class="pill pill-warn">${esc(t("badgeCompact"))}</span>`);
      }
      if (r.tools && r.tools.length) {
        badges.push(`<code>${esc(r.tools.slice(0, 2).join(", "))}</code>`);
      }
      const speedTxt =
        r.tps > 0
          ? `${r.tps} tok/s${r.stepSec > 0 ? ` (${r.stepSec}s)` : ""}`
          : r.stepSec > 0
            ? `${r.stepSec}s`
            : "—";

      return `
        <tr>
          <th scope="row">
            <div class="sess-title" title="${esc(r.sessionTitle)}">${esc(r.sessionTitle)}</div>
            <div class="sess-meta">${fmtDate(r.ts)} • 📁 ${esc(r.project)} • ${esc(
              r.accountName
            )}</div>
          </th>
          <td><span class="pill pill-src">${esc(r.source)}</span></td>
          <td><code>${esc(r.model)}</code></td>
          <td>${fmtTok(r.ctxTok)}</td>
          <td>${fmtTok(r.outTok)}</td>
          <td><span class="pill ${r.cacheHitRate >= 70 ? "pill-ok" : "pill-warn"}">${
            r.cacheHitRate
          }%</span></td>
          <td>${esc(speedTxt)}</td>
          <td>
            <div class="btn-row">
              ${badges.join(" ") || `<span class="muted">—</span>`}
              <button type="button" class="btn btn-sm" data-inspect-id="${esc(
                r.conversationId
              )}">${esc(t("inspectBtn"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="panel-inner">
      <div class="card">
        <div class="filter-bar">
          <input type="search" id="req-input-search" value="${esc(
            state.search
          )}" placeholder="${esc(t("reqSearchPh"))}" />
          <select id="req-select-project">${projOpts}</select>
          <select id="req-select-model">${modelOpts}</select>
          <label class="check-label">
            <input type="checkbox" id="req-check-anomaly" ${state.anomalyOnly ? "checked" : ""} />
            <span>${esc(t("anomalyOnly"))}</span>
          </label>
        </div>

        <div tabindex="0" role="region" aria-label="${esc(t("tabRequests"))}" class="table-wrapper">
          <table style="--label-2:'${esc(t("colSource"))}';--label-3:'${esc(
            t("colModel")
          )}';--label-4:'Context';--label-5:'${esc(t("colOutTok"))}';--label-6:'${esc(
            t("colCacheHit")
          )}'">
            <thead>
              <tr>
                <th>${esc(t("colSession"))}</th>
                <th>${esc(t("colSource"))}</th>
                <th>${esc(t("colModel"))}</th>
                <th>Context</th>
                <th>${esc(t("colOutTok"))}</th>
                <th>${esc(t("colCacheHit"))}</th>
                <th>${esc(t("colSpeed"))}</th>
                <th>${esc(t("colStatusTools"))}</th>
              </tr>
            </thead>
            <tbody>${rows || `<tr><td colspan="8">${esc(t("noData"))}</td></tr>`}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderSettingsPanel(db) {
  const p = db.prefs;
  const sync = db.sync || {};
  const peerList = (sync.peerDevices || [])
    .map(
      (pd) =>
        `<span class="ext-chip">💻 <strong>${esc(pd.device)}</strong>: ${fmtTok(pd.tokens)} (${
          pd.requests
        } reqs)</span>`
    )
    .join(" ");

  return `
    <div class="panel-inner">
      <div class="card">
        <h2 class="card-title">${esc(t("settingsTitle"))}</h2>
        <div id="prefs-form" class="settings-grid">
          <label class="field">
            <span>${esc(t("langLabel"))}</span>
            <select name="lang">
              <option value="vi" ${p.lang === "vi" ? "selected" : ""}>Tiếng Việt</option>
              <option value="en" ${p.lang === "en" ? "selected" : ""}>English</option>
            </select>
          </label>
          <label class="field">
            <span>${esc(t("currencyLabel"))}</span>
            <select name="currency">
              <option value="USD" ${p.currency === "USD" ? "selected" : ""}>USD ($)</option>
              <option value="VND" ${p.currency === "VND" ? "selected" : ""}>VND (₫)</option>
            </select>
          </label>
          <label class="field">
            <span>${esc(t("vndRateLabel"))}</span>
            <input type="number" name="vndRate" min="1000" step="100" value="${p.vndRate || 25500}" />
          </label>
          <label class="field">
            <span>${esc(t("budget5hLabel"))}</span>
            <input type="number" name="budget5hTokens" min="10000" step="100000" value="${
              p.budget5hTokens
            }" />
          </label>
          <label class="field">
            <span>${esc(t("budget7dLabel"))}</span>
            <input type="number" name="budgetWeeklyTokens" min="100000" step="500000" value="${
              p.budgetWeeklyTokens
            }" />
          </label>
          <label class="field">
            <span>${esc(t("ctxMaxLabel"))}</span>
            <select name="contextWindowMax">
              <option value="200000" ${p.contextWindowMax === 200000 ? "selected" : ""}>200K tokens</option>
              <option value="1000000" ${p.contextWindowMax === 1000000 ? "selected" : ""}>1M tokens</option>
              <option value="2000000" ${p.contextWindowMax === 2000000 ? "selected" : ""}>2M tokens</option>
            </select>
          </label>
          <label class="field">
            <span>${esc(t("ctxWarnLabel"))}</span>
            <input type="number" name="contextWarnTokens" min="30000" step="10000" value="${
              p.contextWarnTokens || 120000
            }" />
          </label>
          <label class="field">
            <span>${esc(t("priceInLabel"))}</span>
            <input type="number" name="priceInputPerM" min="0" step="0.01" value="${
              p.priceInputPerM
            }" />
          </label>
          <label class="field">
            <span>${esc(t("priceCacheLabel"))}</span>
            <input type="number" name="priceCachePerM" min="0" step="0.01" value="${
              p.priceCachePerM
            }" />
          </label>
          <label class="field">
            <span>${esc(t("priceOutLabel"))}</span>
            <input type="number" name="priceOutputPerM" min="0" step="0.01" value="${
              p.priceOutputPerM
            }" />
          </label>
          <label class="field">
            <span>${esc(t("warnMinsLabel"))}</span>
            <input type="number" name="runwayWarnMinutes" min="1" max="120" step="1" value="${
              p.runwayWarnMinutes ?? 10
            }" />
          </label>
          <label class="field">
            <span>${esc(t("autoRefreshLabel"))}</span>
            <input type="number" name="autoRefreshSec" min="0" max="600" step="10" value="${
              p.autoRefreshSec ?? 60
            }" />
          </label>
          <label class="check-label settings-actions">
            <input type="checkbox" name="soundAlert" ${p.soundAlert !== false ? "checked" : ""} />
            <span>${esc(t("soundAlertLabel"))}</span>
          </label>
          <label class="check-label settings-actions">
            <input type="checkbox" name="includeCli" ${p.includeCli !== false ? "checked" : ""} />
            <span>${esc(t("includeCliLabel"))}</span>
          </label>
          <label class="check-label settings-actions">
            <input type="checkbox" name="hidePartnerQuota" ${p.hidePartnerQuota ? "checked" : ""} />
            <span>${esc(t("hidePartnerLabel"))}</span>
          </label>

          <div class="sync-card-box settings-actions">
            <div>
              <strong>${esc(t("syncTitle"))}</strong>
              <div class="sess-meta">${esc(t("syncDesc"))}</div>
            </div>
            <label class="check-label">
              <input type="checkbox" name="syncEnabled" id="chk-sync-enabled" ${
                p.syncEnabled ? "checked" : ""
              } />
              <span>${esc(t("syncEnableLabel"))}</span>
            </label>
            <label class="field">
              <span>${esc(t("syncPathLabel"))}</span>
              <input type="text" name="syncFolderPath" id="inp-sync-path" value="${esc(
                p.syncFolderPath || ""
              )}" placeholder="${esc(sync.defaultICloudPath || "")}" />
            </label>
            <div class="btn-row">
              <button type="button" class="btn btn-sm" id="btn-icloud-preset" data-icloud="${esc(
                sync.defaultICloudPath || ""
              )}">${esc(t("useICloudBtn"))}</button>
              <button type="button" class="btn btn-sm" id="btn-sync-now">${esc(
                t("syncNowBtn")
              )}</button>
            </div>
            ${peerList ? `<div class="ext-kpi-row">${peerList}</div>` : ""}
          </div>

          <div class="settings-actions">
            <button type="button" id="btn-prefs-save" class="btn btn-primary">${esc(t("saveBtn"))}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAccountDialog(db) {
  const presets = db.accounts?.tierPresets || {
    Ultra: { gemini5h: 40000000, gemini7d: 400000000, partner5h: 15000000, partner7d: 150000000 },
    Pro: { gemini5h: 25000000, gemini7d: 250000000, partner5h: 8000000, partner7d: 80000000 },
    Plus: { gemini5h: 10000000, gemini7d: 80000000, partner5h: 0, partner7d: 0 },
    Free: { gemini5h: 5000000, gemini7d: 35000000, partner5h: 0, partner7d: 0 },
  };
  const ed = state.editingAccount || {
    id: "",
    name: "",
    email: "",
    tier: "Ultra",
    tag: "",
    gemini5h: presets.Ultra.gemini5h,
    gemini7d: presets.Ultra.gemini7d,
    partner5h: presets.Ultra.partner5h,
    partner7d: presets.Ultra.partner7d,
    setActive: true,
  };
  const isEdit = Boolean(ed.id);

  return `
    <dialog id="account-dialog" closedby="any" aria-labelledby="account-dialog-title">
      <h1 id="account-dialog-title" class="dialog-title">${esc(
        isEdit ? t("dlgEditTitle") : t("dlgAddTitle")
      )}</h1>
      <div id="account-form">
        <input type="hidden" id="acc-f-id" value="${esc(ed.id || "")}" />
        <div class="dialog-grid">
          <label class="field">
            <span>${esc(t("lblAccName"))}</span>
            <input type="text" id="acc-f-name" required maxlength="80" autofocus value="${esc(
              ed.name || ""
            )}" placeholder="Alex Developer" />
          </label>
          <label class="field">
            <span>${esc(t("lblAccEmail"))}</span>
            <input type="email" id="acc-f-email" maxlength="120" value="${esc(
              ed.email || ""
            )}" placeholder="alex@example.com" />
          </label>
          <label class="field">
            <span>${esc(t("lblAccTier"))}</span>
            <select id="dlg-tier-select">
              <option value="Ultra" ${ed.tier === "Ultra" ? "selected" : ""}>Ultra</option>
              <option value="Pro" ${ed.tier === "Pro" ? "selected" : ""}>Pro</option>
              <option value="Plus" ${ed.tier === "Plus" ? "selected" : ""}>Plus</option>
              <option value="Free" ${ed.tier === "Free" ? "selected" : ""}>Free</option>
            </select>
          </label>
          <label class="field">
            <span>${esc(t("lblAccTag"))}</span>
            <input type="text" id="acc-f-tag" maxlength="32" value="${esc(
              ed.tag || ""
            )}" placeholder="Work / Backup" />
          </label>
          <label class="field">
            <span>${esc(t("lblAuthIdx"))}</span>
            <input type="number" id="acc-f-authidx" min="0" max="15" step="1" value="${
              ed.authUserIndex ?? 0
            }" />
          </label>
          <label class="field">
            <span>${esc(t("lblGem5h"))}</span>
            <input type="number" id="dlg-gem5h" min="0" step="100000" value="${
              ed.gemini5h ?? presets.Pro.gemini5h
            }" />
          </label>
          <label class="field">
            <span>${esc(t("lblGem7d"))}</span>
            <input type="number" id="dlg-gem7d" min="0" step="500000" value="${
              ed.gemini7d ?? presets.Pro.gemini7d
            }" />
          </label>
          <label class="field">
            <span>${esc(t("lblPart5h"))}</span>
            <input type="number" id="dlg-part5h" min="0" step="100000" value="${
              ed.partner5h ?? presets.Pro.partner5h
            }" />
          </label>
          <label class="field">
            <span>${esc(t("lblPart7d"))}</span>
            <input type="number" id="dlg-part7d" min="0" step="500000" value="${
              ed.partner7d ?? presets.Pro.partner7d
            }" />
          </label>
          <label class="check-label dialog-full">
            <input type="checkbox" id="acc-f-setactive" ${ed.isActive || !isEdit ? "checked" : ""} />
            <span>${esc(t("lblSetActiveNow"))}</span>
          </label>
        </div>
        <div class="dialog-footer">
          <button type="button" class="btn" id="btn-dlg-cancel">${esc(t("cancelBtn"))}</button>
          <button type="button" id="btn-acc-save" class="btn btn-primary">${esc(
            t("saveAccBtn")
          )}</button>
        </div>
      </div>
    </dialog>
  `;
}

function renderRenameTagDialog() {
  const rs = state.renamingSession || { ids: [], title: "", isBatchTag: false };
  return `
    <dialog id="rename-dialog" closedby="any" aria-labelledby="rename-dialog-title">
      <h1 id="rename-dialog-title" class="dialog-title">${esc(t("dlgRenameTitle"))}</h1>
      <div id="rename-form">
        <div class="dialog-grid">
          ${
            !rs.isBatchTag
              ? `<label class="field dialog-full">
                  <span>${esc(t("lblNewTitle"))}</span>
                  <input type="text" id="ren-f-title" maxlength="140" autofocus value="${esc(
                    rs.title || ""
                  )}" />
                </label>`
              : ""
          }
          <label class="field dialog-full">
            <span>${esc(t("lblNewTag"))}</span>
            <input type="text" id="ren-f-tag" maxlength="36" ${rs.isBatchTag ? "autofocus" : ""} placeholder="QuanTrong" />
          </label>
        </div>
        <div class="dialog-footer">
          <button type="button" class="btn" id="btn-rename-cancel">${esc(t("cancelBtn"))}</button>
          <button type="button" id="btn-rename-save" class="btn btn-primary">${esc(t("saveBtn"))}</button>
        </div>
      </div>
    </dialog>
  `;
}

function playAlertChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [587.33, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.27);
    });
  } catch {
    // ignore audio block
  }
}

function renderUrgentQuotaBanner(db) {
  const qa = db.quotaAlert;
  if (!qa || !qa.triggered) return "";
  if (Date.now() < state.snoozedUntilMs) return "";

  const rwLabel = qa.runwayMinutes > 0 ? ` (~${qa.runwayMinutes}m)` : "";
  const backup = qa.recommendedBackup;
  const switchBtn = backup
    ? `<button type="button" class="btn btn-sm btn-danger" data-acc-switch="${esc(
        backup.id
      )}">${esc(t("switchNowToBtn"))} ${esc(backup.name)} (${Math.round(
        backup.remaining5hPct
      )}%)</button>`
    : `<button type="button" class="btn btn-sm btn-danger" id="btn-banner-open-switcher">${esc(
        t("openSwitcherBtn")
      )}</button>`;

  return `
    <section class="urgent-quota-banner" role="alert">
      <div class="urgent-quota-text">
        <span class="urgent-quota-title">${esc(t("urgentAlertPrefix"))}${esc(rwLabel)}:</span>
        <strong>[${esc(qa.activeAccountName)}]</strong> (5H: <strong>${qa.remaining5hPct}%</strong>) ${esc(
          t("urgentAlertBody")
        )}
      </div>
      <div class="btn-row">
        ${switchBtn}
        <button type="button" class="btn btn-sm" data-copy-compact="/compact">${esc(
          t("copyCompactBtn")
        )}</button>
        <button type="button" class="btn btn-sm" id="btn-snooze-alert">${esc(
          t("snooze15mBtn")
        )}</button>
      </div>
    </section>
  `;
}

function renderQuickSwitcherDialog(db) {
  const rows = db.accounts?.rows || [];
  const items = rows
    .map((r) => {
      const rem5h = Math.round(r.quota5h?.gemini?.remainingPct ?? 100);
      const rem7d = Math.round(r.quota7d?.gemini?.remainingPct ?? 100);
      return `
        <div class="switch-acc-item ${r.isActive ? "is-current" : ""}">
          <div>
            <div class="acc-name-line">
              <strong>${esc(r.name)}</strong>
              <span class="tier-badge tier-${esc(r.tier)}">${esc(r.tier)}</span>
              ${r.isActive ? `<span class="status-active-pill">${esc(t("activeBadge"))}</span>` : ""}
              ${r.tag ? `<span class="tag-pill">🏷 ${esc(r.tag)}</span>` : ""}
            </div>
            <div class="sess-meta">${r.email ? `${esc(r.email)} • ` : ""}Gemini 5H: <strong>${rem5h}%</strong> • Week: <strong>${rem7d}%</strong></div>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm ${
              r.isActive ? "" : "btn-primary"
            }" data-acc-switch="${esc(r.id)}" ${r.isActive ? "disabled" : ""}>${esc(
              r.isActive ? t("switchingBadge") : t("switchRowBtn")
            )}</button>
            <button type="button" class="btn btn-sm" data-open-remote-slot="${
              r.authUserIndex ?? 0
            }">${esc(t("openRemoteSlotBtn"))}${r.authUserIndex ?? 0}</button>
          </div>
        </div>
      `;
    })
    .join("");

  const sw = state.lastSwitchedAccount;
  const stepsBox = `
    <div class="switch-steps-box">
      <strong>${esc(t("switchStepsHeading"))}</strong>
      ${sw?.email ? `<div>✓ Email: <code>${esc(sw.email)}</code></div>` : ""}
      <div>${esc(t("switchStep1"))}</div>
      <div>${esc(t("switchStep2"))}</div>
      <div>${esc(t("switchStep3"))}</div>
    </div>
  `;

  return `
    <dialog id="switcher-dialog" closedby="any" aria-labelledby="switcher-dialog-title">
      <h1 id="switcher-dialog-title" class="dialog-title">${esc(t("dlgSwitcherTitle"))}</h1>
      <p class="sess-meta">${esc(t("dlgSwitcherSub"))}</p>
      <div class="switch-acc-list">${items}</div>
      ${stepsBox}
      <div class="dialog-footer">
        <button type="button" class="btn" id="btn-switcher-add">${esc(t("addAccountBtn"))}</button>
        <button type="button" class="btn btn-primary" id="btn-switcher-close">${esc(
          t("closeBtn")
        )}</button>
      </div>
    </dialog>
  `;
}

function render() {
  const root = document.getElementById("app-root");
  if (!root) return;
  const db = state.dashboard;
  if (!db) {
    root.innerHTML = `<div class="loading-box">${esc(t("refreshing"))}</div>`;
    return;
  }

  const activeAcc =
    (db.accounts?.rows || []).find((r) => r.isActive) || db.accounts?.rows?.[0] || null;
  const isCrit = Boolean(db.quotaAlert?.triggered);

  const accCount = db.accounts?.rows?.length || 1;
  const agentAlertCount = (db.contextDoctor?.length || 0) + (db.agentTrees?.length || 0);
  const reqCount = db.requests?.length || 0;

  const tabDefs = [
    { id: "overview", label: t("tabOverview") },
    { id: "accounts", label: `${t("tabAccounts")} (${accCount})` },
    { id: "agents", label: `${t("tabAgents")} (${agentAlertCount})` },
    { id: "sessions", label: `${t("tabSessions")} (${db.sessions.length})` },
    { id: "requests", label: `${t("tabRequests")} (${reqCount})` },
    { id: "settings", label: t("tabSettings") },
  ];

  const tabsHtml = tabDefs
    .map((tab) => {
      const sel = state.activeTab === tab.id;
      return `<button type="button" role="tab" id="tab-${tab.id}" data-tab="${
        tab.id
      }" aria-selected="${sel ? "true" : "false"}" ${sel ? "focusgroupstart" : ""}>${esc(
        tab.label
      )}</button>`;
    })
    .join("");

  root.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <span class="brand-badge" aria-hidden="true">📡</span>
        <div>
          <h1 class="brand-title">Agy Monitor <span class="ver-pill">v${esc(
            db.version || "1.3.0"
          )}</span></h1>
          <p class="brand-sub">${esc(t("subtitle"))}</p>
        </div>
      </div>
      <div class="topbar-actions">
        <div id="toast-banner" class="toast" ${state.toast ? "" : "hidden"}>${esc(state.toast)}</div>
        <button type="button" class="btn btn-switch-pill" id="btn-top-switcher" title="${esc(
          t("openSwitcherBtn")
        )}">
          <span class="${isCrit ? "dot-live-danger" : "dot-live-ok"}"></span>
          <span>⇄ ${esc(activeAcc ? activeAcc.name : t("openSwitcherBtn"))}</span>
        </button>
        <button type="button" class="btn" id="btn-lang-quick">${
          db.prefs.lang === "en" ? "VI" : "EN"
        }</button>
        <button type="button" class="btn btn-primary" id="btn-refresh" ${
          state.loading ? "disabled" : ""
        }>
          ${esc(state.loading ? t("refreshing") : t("refresh"))}
        </button>
      </div>
    </header>

    ${renderUrgentQuotaBanner(db)}

    <div class="tabs-shell">
      <div class="tablist" role="tablist" focusgroup="tablist nomemory" aria-label="Agy Monitor Sections">
        ${tabsHtml}
      </div>

      <div class="panels-stack">
        <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" ${
          state.activeTab === "overview" ? 'tabindex="0"' : "hidden"
        }>
          ${renderOverviewPanel(db)}
        </div>
        <div role="tabpanel" id="panel-accounts" aria-labelledby="tab-accounts" ${
          state.activeTab === "accounts" ? 'tabindex="0"' : "hidden"
        }>
          ${renderAccountsPanel(db)}
        </div>
        <div role="tabpanel" id="panel-agents" aria-labelledby="tab-agents" ${
          state.activeTab === "agents" ? 'tabindex="0"' : "hidden"
        }>
          ${renderAgentsAndDoctorPanel(db)}
        </div>
        <div role="tabpanel" id="panel-sessions" aria-labelledby="tab-sessions" ${
          state.activeTab === "sessions" ? 'tabindex="0"' : "hidden"
        }>
          ${renderSessionsPanel(db)}
        </div>
        <div role="tabpanel" id="panel-requests" aria-labelledby="tab-requests" ${
          state.activeTab === "requests" ? 'tabindex="0"' : "hidden"
        }>
          ${renderRequestsPanel(db)}
        </div>
        <div role="tabpanel" id="panel-settings" aria-labelledby="tab-settings" ${
          state.activeTab === "settings" ? 'tabindex="0"' : "hidden"
        }>
          ${renderSettingsPanel(db)}
        </div>
      </div>
    </div>

    ${renderAccountDialog(db)}
    ${renderRenameTagDialog()}
    ${renderQuickSwitcherDialog(db)}
  `;

  bindEvents();
}

function handleIncomingDashboard(nextDb) {
  if (!nextDb) return;
  state.dashboard = nextDb;
  if (nextDb.prefs?.quotaWindowView) {
    state.quotaWindow = nextDb.prefs.quotaWindowView;
  }
  syncAutoRefreshTimer(nextDb.prefs?.autoRefreshSec);
  const qa = nextDb.quotaAlert;
  if (
    qa?.triggered &&
    Date.now() >= state.snoozedUntilMs &&
    nextDb.prefs?.soundAlert !== false &&
    state.lastChimeAccountId !== qa.activeAccountId
  ) {
    state.lastChimeAccountId = qa.activeAccountId;
    playAlertChime();
  } else if (!qa?.triggered) {
    state.lastChimeAccountId = "";
  }
}

function syncAutoRefreshTimer(secRaw) {
  if (state.autoTimer) {
    clearInterval(state.autoTimer);
    state.autoTimer = null;
  }
  const sec = Number(secRaw ?? 60);
  if (Number.isFinite(sec) && sec >= 15) {
    state.autoTimer = setInterval(() => {
      if (!state.loading && !document.querySelector("dialog[open]")) {
        refreshDashboard(true);
      }
    }, sec * 1000);
  }
}

async function refreshDashboard(silent = false) {
  if (!silent) {
    state.loading = true;
    render();
  }
  try {
    const res = await app.callServerTool({
      name: "app_get_dashboard",
      arguments: {
        days: state.days,
        modelFilter: state.modelFilter,
        sourceFilter: state.sourceFilter,
        accountFilter: state.accountFilter,
        projectFilter: state.projectFilter,
        orgFilter: state.orgFilter,
        search: state.search,
        fullText: state.fullText,
        anomalyOnly: state.anomalyOnly,
      },
    });
    if (res?.structuredContent?.dashboard) {
      handleIncomingDashboard(res.structuredContent.dashboard);
    }
  } catch (err) {
    if (!silent) showToast(String(err?.message || err));
  } finally {
    state.loading = false;
    render();
  }
}

async function loadSessionDetail(conversationId, turnLimit = 0) {
  try {
    const res = await app.callServerTool({
      name: "app_get_session_detail",
      arguments: { conversationId, turnLimit },
    });
    if (res?.structuredContent?.detail) {
      state.selectedDetail = res.structuredContent.detail;
      state.selectedTurnLimit = turnLimit;
      state.activeTab = "sessions";
      render();
    }
  } catch (err) {
    showToast(String(err?.message || err));
  }
}

async function exportSessionAsMarkdown(conversationId) {
  try {
    const res = await app.callServerTool({
      name: "app_export_markdown",
      arguments: { conversationId },
    });
    const exp = res?.structuredContent?.exported;
    if (!exp) return;
    try {
      const blob = new Blob([exp.markdown], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = exp.fileName || "session.md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch {
      await copyText(exp.markdown);
    }
    showToast(`${t("exportedOk")} ${exp.fileName}`);
  } catch (err) {
    showToast(String(err?.message || err));
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("copied"));
  } catch {
    const ta = document.getElementById("branch-prompt-box");
    if (ta) {
      ta.select();
      document.execCommand("copy");
      showToast(t("copied"));
    }
  }
}

function showDialogSafe(dlg) {
  if (!dlg) return;
  try {
    if (typeof dlg.showModal === "function") {
      dlg.showModal();
      return;
    }
  } catch {
    // fallback if modal top-layer restricted
  }
  dlg.setAttribute("open", "");
}

function closeDialogSafe(dlg) {
  if (!dlg) return;
  try {
    if (dlg.open && typeof dlg.close === "function") {
      dlg.close("");
      return;
    }
  } catch {
    // fallback
  }
  dlg.removeAttribute("open");
}

function openSwitcherModal() {
  render();
  showDialogSafe(document.getElementById("switcher-dialog"));
}

async function performAccountSwitch(targetId) {
  const targetObj = (state.dashboard?.accounts?.rows || []).find((r) => r.id === targetId);
  const res = await app.callServerTool({
    name: "app_manage_account",
    arguments: { action: "set_active", accountId: targetId, days: state.days },
  });
  if (targetObj?.email) {
    try {
      await navigator.clipboard.writeText(targetObj.email);
    } catch {
      // ignore clipboard restriction
    }
  }
  state.lastSwitchedAccount = targetObj || null;
  state.snoozedUntilMs = 0;
  if (res?.structuredContent?.dashboard) {
    handleIncomingDashboard(res.structuredContent.dashboard);
  }
  showToast(t("switchedToast"));
  openSwitcherModal();
}

async function openCloudRemoteSlot(slotIdx) {
  const idx = Math.max(0, Math.min(15, Number(slotIdx) || 0));
  const url = `https://antigravity.google.com/u/${idx}/remote`;
  if (state.capabilities?.openLinks) {
    try {
      await app.openLink({ url });
      return;
    } catch {
      // fallback below
    }
  }
  await copyText(url);
}

function openAccountModal(accountObj) {
  state.editingAccount = accountObj || null;
  render();
  showDialogSafe(document.getElementById("account-dialog"));
}

function openRenameModal(ids, currentTitle, isBatchTag) {
  state.renamingSession = { ids, title: currentTitle || "", isBatchTag: Boolean(isBatchTag) };
  render();
  showDialogSafe(document.getElementById("rename-dialog"));
}

function bindDialogLightDismiss(dlg) {
  if (!dlg) return;
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dlg.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dlg.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dlg.close();
    });
  }
}

function bindEvents() {
  document.querySelectorAll('[role="tab"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      render();
      document
        .getElementById(`tab-${state.activeTab}`)
        ?.scrollIntoView?.({ block: "nearest", inline: "nearest", container: "nearest" });
    });
  });

  document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.gotoTab;
      render();
    });
  });

  document.querySelectorAll("[data-filter-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.projectFilter = btn.dataset.filterProject;
      state.activeTab = "sessions";
      refreshDashboard();
    });
  });

  document.querySelectorAll("[data-copy-compact]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copyCompact));
  });

  ["overview", "accounts", "agents", "sessions", "requests", "settings"].forEach((id) => {
    document.getElementById(`panel-${id}`)?.addEventListener("beforematch", () => {
      state.activeTab = id;
      render();
    });
  });

  document.getElementById("btn-refresh")?.addEventListener("click", () => refreshDashboard());

  document.getElementById("btn-lang-quick")?.addEventListener("click", async () => {
    const nextLang = state.dashboard?.prefs?.lang === "en" ? "vi" : "en";
    const res = await app.callServerTool({ name: "app_save_prefs", arguments: { lang: nextLang } });
    if (res?.structuredContent?.dashboard) {
      state.dashboard = res.structuredContent.dashboard;
      render();
    }
  });

  // Accounts controls
  document.getElementById("input-acc-search")?.addEventListener("input", (e) => {
    state.accSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const el = document.getElementById("input-acc-search");
    if (el) {
      el.focus();
      try {
        el.setSelectionRange(pos, pos);
      } catch {
        // ignore
      }
    }
  });

  document.querySelectorAll("[data-tier-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.accTierFilter = btn.dataset.tierFilter;
      render();
    });
  });

  document.querySelectorAll("[data-qwin]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const w = btn.dataset.qwin;
      state.quotaWindow = w;
      render();
      try {
        await app.callServerTool({ name: "app_save_prefs", arguments: { quotaWindowView: w } });
      } catch {
        // ignore
      }
    });
  });

  document.getElementById("btn-add-account")?.addEventListener("click", () => openAccountModal(null));

  document.querySelectorAll("[data-acc-edit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = state.dashboard?.accounts?.rows?.find((r) => r.id === btn.dataset.accEdit);
      if (found) openAccountModal(found);
    });
  });

  document.getElementById("btn-top-switcher")?.addEventListener("click", () => openSwitcherModal());
  document
    .getElementById("btn-banner-open-switcher")
    ?.addEventListener("click", () => openSwitcherModal());

  document.getElementById("btn-snooze-alert")?.addEventListener("click", () => {
    state.snoozedUntilMs = Date.now() + 15 * 60 * 1000;
    render();
  });

  const swDlg = document.getElementById("switcher-dialog");
  bindDialogLightDismiss(swDlg);
  document.getElementById("btn-switcher-close")?.addEventListener("click", () => closeDialogSafe(swDlg));
  document.getElementById("btn-switcher-add")?.addEventListener("click", () => {
    closeDialogSafe(swDlg);
    openAccountModal(null);
  });

  document.querySelectorAll("[data-acc-switch]").forEach((btn) => {
    btn.addEventListener("click", () => performAccountSwitch(btn.dataset.accSwitch));
  });

  document.querySelectorAll("[data-open-remote-slot]").forEach((btn) => {
    btn.addEventListener("click", () => openCloudRemoteSlot(btn.dataset.openRemoteSlot));
  });

  document.querySelectorAll("[data-acc-pause]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const res = await app.callServerTool({
        name: "app_manage_account",
        arguments: { action: "toggle_disable", accountId: btn.dataset.accPause, days: state.days },
      });
      if (res?.structuredContent?.dashboard) {
        state.dashboard = res.structuredContent.dashboard;
        render();
      }
    });
  });

  document.querySelectorAll("[data-acc-del]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const res = await app.callServerTool({
        name: "app_manage_account",
        arguments: { action: "delete", accountId: btn.dataset.accDel, days: state.days },
      });
      if (res?.structuredContent?.dashboard) {
        state.dashboard = res.structuredContent.dashboard;
        render();
        showToast(t("accSavedMsg"));
      }
    });
  });

  // Account Modal
  const accDlg = document.getElementById("account-dialog");
  bindDialogLightDismiss(accDlg);
  document.getElementById("btn-dlg-cancel")?.addEventListener("click", () => closeDialogSafe(accDlg));

  document.getElementById("dlg-tier-select")?.addEventListener("change", (e) => {
    const preset = state.dashboard?.accounts?.tierPresets?.[e.target.value];
    if (preset) {
      const g5 = document.getElementById("dlg-gem5h");
      const g7 = document.getElementById("dlg-gem7d");
      const p5 = document.getElementById("dlg-part5h");
      const p7 = document.getElementById("dlg-part7d");
      if (g5) g5.value = String(preset.gemini5h);
      if (g7) g7.value = String(preset.gemini7d);
      if (p5) p5.value = String(preset.partner5h);
      if (p7) p7.value = String(preset.partner7d);
    }
  });

  const submitAccountModal = async () => {
    const nameVal = String(document.getElementById("acc-f-name")?.value || "").trim();
    if (!nameVal) {
      document.getElementById("acc-f-name")?.focus();
      return;
    }
    const payload = {
      id: String(document.getElementById("acc-f-id")?.value || "").trim() || undefined,
      name: nameVal,
      email: String(document.getElementById("acc-f-email")?.value || "").trim(),
      tier: String(document.getElementById("dlg-tier-select")?.value || "Pro"),
      tag: String(document.getElementById("acc-f-tag")?.value || "").trim(),
      authUserIndex: Number(document.getElementById("acc-f-authidx")?.value || 0),
      gemini5h: Number(document.getElementById("dlg-gem5h")?.value || 0),
      gemini7d: Number(document.getElementById("dlg-gem7d")?.value || 0),
      partner5h: Number(document.getElementById("dlg-part5h")?.value || 0),
      partner7d: Number(document.getElementById("dlg-part7d")?.value || 0),
      setActive: Boolean(document.getElementById("acc-f-setactive")?.checked),
    };
    closeDialogSafe(accDlg);
    state.editingAccount = null;
    const res = await app.callServerTool({
      name: "app_manage_account",
      arguments: { action: "upsert", account: payload, days: state.days },
    });
    if (res?.structuredContent?.dashboard) {
      handleIncomingDashboard(res.structuredContent.dashboard);
      render();
      showToast(t("accSavedMsg"));
    }
  };

  document.getElementById("btn-acc-save")?.addEventListener("click", submitAccountModal);
  document.getElementById("account-form")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitAccountModal();
    }
  });

  // Batch Organizer & Rename/Tag Dialog
  const renDlg = document.getElementById("rename-dialog");
  bindDialogLightDismiss(renDlg);
  document.getElementById("btn-rename-cancel")?.addEventListener("click", () => closeDialogSafe(renDlg));

  document.querySelectorAll("[data-org-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.orgFilter = btn.dataset.orgFilter;
      state.selectedIds.clear();
      refreshDashboard();
    });
  });

  document.querySelectorAll("[data-sess-check]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const id = chk.dataset.sessCheck;
      if (chk.checked) state.selectedIds.add(id);
      else state.selectedIds.delete(id);
      render();
    });
  });

  document.getElementById("check-select-all")?.addEventListener("change", (e) => {
    if (e.target.checked) {
      (state.dashboard?.sessions || []).forEach((s) => state.selectedIds.add(s.id));
    } else {
      state.selectedIds.clear();
    }
    render();
  });

  document.getElementById("btn-batch-clear")?.addEventListener("click", () => {
    state.selectedIds.clear();
    render();
  });

  document.querySelectorAll("[data-batch-op]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ids = [...state.selectedIds];
      if (!ids.length) return;
      const op = btn.dataset.batchOp;
      const res = await app.callServerTool({
        name: "app_organize_sessions",
        arguments: {
          conversationIds: ids,
          operation: op,
          days: state.days,
          orgFilter: state.orgFilter,
        },
      });
      if (op === "archive" || op === "unarchive") state.selectedIds.clear();
      if (res?.structuredContent?.dashboard) {
        state.dashboard = res.structuredContent.dashboard;
        render();
        showToast(t("orgSavedMsg"));
      }
    });
  });

  document.getElementById("btn-batch-tag")?.addEventListener("click", () => {
    const ids = [...state.selectedIds];
    if (ids.length) openRenameModal(ids, "", true);
  });

  document.getElementById("btn-batch-export")?.addEventListener("click", async () => {
    const ids = [...state.selectedIds].slice(0, 10);
    for (const id of ids) {
      await exportSessionAsMarkdown(id);
    }
  });

  document.querySelectorAll("[data-quick-star]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const res = await app.callServerTool({
        name: "app_organize_sessions",
        arguments: {
          conversationId: btn.dataset.quickStar,
          operation: "star",
          days: state.days,
          orgFilter: state.orgFilter,
        },
      });
      if (res?.structuredContent?.dashboard) {
        state.dashboard = res.structuredContent.dashboard;
        render();
      }
    });
  });

  document.querySelectorAll("[data-open-rename]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openRename;
      const sess = (state.dashboard?.sessions || []).find((x) => x.id === id);
      openRenameModal([id], sess?.title || "", false);
    });
  });

  const submitRenameModal = async () => {
    const rs = state.renamingSession;
    if (!rs || !rs.ids?.length) return;
    const newTitle = String(document.getElementById("ren-f-title")?.value || "").trim();
    const newTag = String(document.getElementById("ren-f-tag")?.value || "").trim();
    closeDialogSafe(renDlg);
    state.renamingSession = null;

    if (!rs.isBatchTag && newTitle) {
      await app.callServerTool({
        name: "app_organize_sessions",
        arguments: {
          conversationIds: rs.ids,
          operation: "rename",
          title: newTitle,
          days: state.days,
          orgFilter: state.orgFilter,
        },
      });
    }
    if (newTag) {
      await app.callServerTool({
        name: "app_organize_sessions",
        arguments: {
          conversationIds: rs.ids,
          operation: "tag",
          tag: newTag,
          days: state.days,
          orgFilter: state.orgFilter,
        },
      });
    }
    await refreshDashboard();
    showToast(t("orgSavedMsg"));
  };

  document.getElementById("btn-rename-save")?.addEventListener("click", submitRenameModal);
  document.getElementById("rename-form")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitRenameModal();
    }
  });

  // Inspector & Markdown Export
  document.querySelectorAll("[data-inspect-id]").forEach((btn) => {
    btn.addEventListener("click", () => loadSessionDetail(btn.dataset.inspectId, 0));
  });

  document.querySelectorAll("[data-export-md]").forEach((btn) => {
    btn.addEventListener("click", () => exportSessionAsMarkdown(btn.dataset.exportMd));
  });

  document.getElementById("btn-close-inspector")?.addEventListener("click", () => {
    state.selectedDetail = null;
    render();
  });

  document.getElementById("select-session-account")?.addEventListener("change", async (e) => {
    if (!state.selectedDetail) return;
    const targetAccId = e.target.value;
    const res = await app.callServerTool({
      name: "app_manage_account",
      arguments: {
        action: "assign_session",
        conversationId: state.selectedDetail.id,
        accountId: targetAccId,
        days: state.days,
      },
    });
    if (res?.structuredContent?.dashboard) {
      state.dashboard = res.structuredContent.dashboard;
      state.selectedDetail.accountId = targetAccId;
      render();
      showToast(t("accSavedMsg"));
    }
  });

  document.getElementById("select-turn-limit")?.addEventListener("change", (e) => {
    if (state.selectedDetail) {
      loadSessionDetail(state.selectedDetail.id, Number(e.target.value) || 0);
    }
  });

  document.getElementById("btn-copy-branch")?.addEventListener("click", () => {
    if (state.selectedDetail?.branchPrompt) copyText(state.selectedDetail.branchPrompt);
  });

  document.getElementById("btn-copy-link")?.addEventListener("click", () => {
    if (state.selectedDetail?.id) {
      copyText(`[${state.selectedDetail.title}](conversation://${state.selectedDetail.id})`);
    }
  });

  document.getElementById("btn-branch-new")?.addEventListener("click", async () => {
    if (!state.selectedDetail?.branchPrompt) return;
    try {
      await app.sendMessage({
        role: "user",
        content: [{ type: "text", text: state.selectedDetail.branchPrompt }],
        _meta: { "com.google.antigravity/message": { target: "new" } },
      });
      showToast(t("branchedOk"));
    } catch (err) {
      showToast(String(err?.message || err));
    }
  });

  document.getElementById("btn-attach-ctx")?.addEventListener("click", async () => {
    if (!state.selectedDetail?.branchPrompt) return;
    try {
      await app.updateModelContext({
        content: [{ type: "text", text: state.selectedDetail.branchPrompt }],
      });
      showToast(t("attachedOk"));
    } catch (err) {
      showToast(String(err?.message || err));
    }
  });

  // Filters
  document.getElementById("input-search")?.addEventListener("change", (e) => {
    state.search = e.target.value;
    refreshDashboard();
  });
  document.getElementById("check-fulltext")?.addEventListener("change", (e) => {
    state.fullText = e.target.checked;
    refreshDashboard();
  });
  document.getElementById("select-project")?.addEventListener("change", (e) => {
    state.projectFilter = e.target.value;
    refreshDashboard();
  });
  document.getElementById("select-model")?.addEventListener("change", (e) => {
    state.modelFilter = e.target.value;
    refreshDashboard();
  });
  document.getElementById("select-days")?.addEventListener("change", (e) => {
    state.days = Number(e.target.value);
    refreshDashboard();
  });

  document.getElementById("req-input-search")?.addEventListener("change", (e) => {
    state.search = e.target.value;
    refreshDashboard();
  });
  document.getElementById("req-select-project")?.addEventListener("change", (e) => {
    state.projectFilter = e.target.value;
    refreshDashboard();
  });
  document.getElementById("req-select-model")?.addEventListener("change", (e) => {
    state.modelFilter = e.target.value;
    refreshDashboard();
  });
  document.getElementById("req-check-anomaly")?.addEventListener("change", (e) => {
    state.anomalyOnly = e.target.checked;
    refreshDashboard();
  });

  // Settings & Sync
  document.getElementById("btn-icloud-preset")?.addEventListener("click", (e) => {
    const inp = document.getElementById("inp-sync-path");
    const chk = document.getElementById("chk-sync-enabled");
    if (inp && e.target.dataset.icloud) inp.value = e.target.dataset.icloud;
    if (chk) chk.checked = true;
  });

  document.getElementById("btn-sync-now")?.addEventListener("click", async () => {
    const inp = document.getElementById("inp-sync-path");
    const chk = document.getElementById("chk-sync-enabled");
    const syncPath = inp ? inp.value.trim() : "";
    const res = await app.callServerTool({
      name: "app_sync_now",
      arguments: {
        syncFolderPath: syncPath,
        syncEnabled: chk ? chk.checked : true,
        days: state.days,
      },
    });
    if (res?.structuredContent?.dashboard) {
      state.dashboard = res.structuredContent.dashboard;
      render();
      showToast(t("syncedOkMsg"));
    }
  });

  document.getElementById("btn-prefs-save")?.addEventListener("click", async () => {
    const rootForm = document.getElementById("prefs-form");
    if (!rootForm) return;
    const val = (name, def = "") => rootForm.querySelector(`[name="${name}"]`)?.value ?? def;
    const chk = (name) => Boolean(rootForm.querySelector(`[name="${name}"]`)?.checked);
    const payload = {
      lang: String(val("lang", "vi")),
      currency: String(val("currency", "USD")),
      vndRate: Number(val("vndRate", 25500)),
      budget5hTokens: Number(val("budget5hTokens", 25000000)),
      budgetWeeklyTokens: Number(val("budgetWeeklyTokens", 250000000)),
      contextWindowMax: Number(val("contextWindowMax", 200000)),
      contextWarnTokens: Number(val("contextWarnTokens", 120000)),
      runwayWarnMinutes: Number(val("runwayWarnMinutes", 10)),
      autoRefreshSec: Number(val("autoRefreshSec", 60)),
      soundAlert: chk("soundAlert"),
      priceInputPerM: Number(val("priceInputPerM", 1.25)),
      priceCachePerM: Number(val("priceCachePerM", 0.31)),
      priceOutputPerM: Number(val("priceOutputPerM", 5)),
      includeCli: chk("includeCli"),
      hidePartnerQuota: chk("hidePartnerQuota"),
      syncEnabled: chk("syncEnabled"),
      syncFolderPath: String(val("syncFolderPath", "")).trim(),
    };
    const res = await app.callServerTool({ name: "app_save_prefs", arguments: payload });
    if (res?.structuredContent?.dashboard) {
      handleIncomingDashboard(res.structuredContent.dashboard);
      render();
      showToast(t("savedMsg"));
    }
  });
}

function applyHostCtx(ctx) {
  if (!ctx) return;
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.dataset.theme = ctx.theme;
    document.documentElement.style.colorScheme = ctx.theme === "dark" ? "dark" : "light";
  }
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx.styles?.css?.fonts) applyHostFonts(ctx.styles.css.fonts);
}

app.ontoolinput = () => {
  state.loading = true;
  render();
};

app.ontoolresult = (result) => {
  state.loading = false;
  const sc = result?.structuredContent;
  if (sc?.dashboard) {
    handleIncomingDashboard(sc.dashboard);
  }
  if (
    sc?.initialTab &&
    ["overview", "accounts", "agents", "sessions", "requests", "settings"].includes(sc.initialTab)
  ) {
    state.activeTab = sc.initialTab;
  }
  if (sc?.selectedSession) {
    state.selectedDetail = sc.selectedSession;
    state.activeTab = "sessions";
  }
  render();
};

app.onhostcontextchanged = (ctx) => applyHostCtx(ctx);

async function boot() {
  await app.connect();
  state.capabilities = app.getHostCapabilities() || {};
  applyHostCtx(app.getHostContext());
  if (!state.dashboard) await refreshDashboard();
}

boot().catch((err) => {
  const root = document.getElementById("app-root");
  if (root) {
    root.innerHTML = `<div class="loading-box">Error: ${esc(err?.message || err)}</div>`;
  }
});
