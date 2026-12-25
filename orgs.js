// Round 271: organisations, client workspaces, teams and tasks. Pure logic only (no Firebase imports), so it can be
// unit-tested with plain node (tests/orgs.test.js). The callable in handlers/orgs.js and lib/org-service.js use it,
// and firestore.rules mirrors the same role rules for reads. Every write goes through the callable.
const crypto = require("crypto");

/** Roles, highest first. "client" is an outside person who only sees the workspaces they are given. */
const ROLES = {
  owner: { rank: 6, label: "Owner", staff: true },
  admin: { rank: 5, label: "Administrator", staff: true },
  manager: { rank: 4, label: "Manager", staff: true },
  analyst: { rank: 3, label: "Analyst", staff: true },
  viewer: { rank: 2, label: "Viewer", staff: true },
  client: { rank: 1, label: "Client", staff: false }
};

/** Permission matrix: the lowest role that may do each action. One table, used by every check. */
const MIN_ROLE = {
  "org.view": "client", "org.rename": "admin", "org.brand": "admin", "org.delete": "owner", "org.transfer": "owner",
  "member.list": "viewer", "member.invite": "admin", "member.role": "admin", "member.remove": "admin",
  "audit.view": "admin", "usage.view": "manager",
  "workspace.view": "client", "workspace.create": "manager", "workspace.update": "manager", "workspace.archive": "admin", "workspace.notes": "analyst",
  "report.assign": "analyst", "report.share": "manager", "report.view": "client",
  "task.view": "client", "task.create": "analyst", "task.update": "analyst", "task.verify": "manager", "task.comment": "client"
};
const rank = (r) => (ROLES[r] ? ROLES[r].rank : 0);
const isStaff = (r) => !!(ROLES[r] && ROLES[r].staff);

/** member = { role, workspaceIds }. ws = workspace id the action targets (clients are limited to theirs). */
function can(member, action, ws) {
  if (!member || !ROLES[member.role] || !MIN_ROLE[action]) return false;
  if (rank(member.role) < rank(MIN_ROLE[action])) return false;
  if (member.role === "client" && ws !== undefined) return Array.isArray(member.workspaceIds) && member.workspaceIds.includes(ws);
  if (member.role === "client" && /^workspace\.|^report\.|^task\./.test(action) && ws === undefined) return false;
  return true;
}

/** An actor can only hand out or change roles below their own (the owner can make admins). Ownership moves only by transfer. */
function canAssign(actorRole, fromRole, toRole) {
  if (!ROLES[toRole] || toRole === "owner") return false;
  if (fromRole === "owner") return false;
  if (actorRole === "owner") return true;
  return rank(actorRole) > rank(toRole) && (fromRole == null || rank(actorRole) > rank(fromRole));
}

/** Organisation entitlements from the owner's effective plan limits (Plans.effectiveLimits). Kept in one place so plan
 *  checks are not scattered. Seats and client workspaces are configurable here; Enterprise can override per account. */
const ORG_PLAN = {
  free: { seats: 1, clientWorkspaces: 1, clientPortal: false, auditLog: false },
  starter: { seats: 2, clientWorkspaces: 1, clientPortal: false, auditLog: false },
  growth: { seats: 5, clientWorkspaces: 6, clientPortal: true, auditLog: true },
  enterprise: { seats: 25, clientWorkspaces: 50, clientPortal: true, auditLog: true }
};
function entitlements(eff, user) {
  const plan = eff && ORG_PLAN[eff.plan] ? eff.plan : "free", base = ORG_PLAN[plan];
  const out = { plan, seats: base.seats, clientWorkspaces: Math.max(base.clientWorkspaces, plan === "free" ? 1 : (eff && eff.websites) || 1), clientPortal: base.clientPortal, auditLog: base.auditLog, whiteLabel: !!(eff && eff.whiteLabel), expired: !!(eff && eff.expired) };
  if (plan === "enterprise" && user && user.customLimits) for (const k of ["seats", "clientWorkspaces"]) { const v = Number(user.customLimits[k]); if (isFinite(v) && v > 0) out[k] = v; }
  return out;
}

// ---------- input cleaning ----------
const txt = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[A-Za-z]{2,24}$/;
const ID_RE = /^[A-Za-z0-9_-]{6,64}$/;
function cleanEmail(v) { const e = txt(v, 254).toLowerCase(); return EMAIL_RE.test(e) ? e : null; }
function cleanDomain(v) {
  let s = txt(v, 253).toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/:\d+$/, "").replace(/^www\./, "");
  return /^(?=.{3,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(s) ? s : null;
}
function cleanUrl(v) { const s = txt(v, 500); if (!s) return ""; try { const u = new URL(s); return u.protocol === "https:" ? u.href : null; } catch { return null; } }
function cleanWorkspace(d, partial) {
  const out = {}, err = (m) => ({ ok: false, error: m });
  if (!partial || "name" in d) { const n = txt(d.name, 80); if (!n) return err("Give the client a name."); out.name = n; }
  if (!partial || "domain" in d) { if (d.domain === "" && partial) out.domain = ""; else { const dm = cleanDomain(d.domain); if (!dm) return err("Enter the client's website, for example example.com."); out.domain = dm; } }
  if ("description" in d) out.description = txt(d.description, 500);
  if ("logoUrl" in d) { const u = cleanUrl(d.logoUrl); if (u === null) return err("The logo must be an https:// image address."); out.logoUrl = u; }
  if ("contact" in d) {
    const c = d.contact || {}, em = c.email ? cleanEmail(c.email) : "";
    if (em === null) return err("The contact email doesn't look right.");
    out.contact = { name: txt(c.name, 80), email: em || "", phone: txt(c.phone, 40) };
  }
  return { ok: true, value: out };
}
function cleanBrand(b) {
  b = b || {}; const out = {};
  if ("name" in b) out.name = txt(b.name, 80);
  if ("color" in b) { if (b.color && !/^#[0-9a-fA-F]{6}$/.test(b.color)) return { ok: false, error: "Brand colour must look like #3563E9." }; out.color = b.color || ""; }
  if ("logoUrl" in b) { const u = cleanUrl(b.logoUrl); if (u === null) return { ok: false, error: "The logo must be an https:// image address." }; out.logoUrl = u; }
  for (const [k, n] of [["contact", 160], ["footer", 200], ["reportTitle", 120], ["coverNote", 400]]) if (k in b) out[k] = txt(b[k], n);
  if ("template" in b) { if (!TEMPLATES.includes(b.template)) return { ok: false, error: "Unknown report template." }; out.template = b.template; }
  return { ok: true, value: out };
}
const TEMPLATES = ["standard", "executive", "technical"];

// ---------- invitations ----------
const INVITE_DAYS = 7, DAY = 864e5;
/** A random token for the link (shown once) and its SHA-256 hash (the only thing stored). */
function newInviteToken() { const token = crypto.randomBytes(24).toString("base64url"); return { token, hash: hashToken(token) }; }
function hashToken(t) { return crypto.createHash("sha256").update(String(t)).digest("hex"); }
function inviteState(inv, nowMs, email) {
  if (!inv) return { ok: false, why: "not-found", message: "This invitation link isn't valid." };
  if (inv.status !== "pending") return { ok: false, why: inv.status, message: inv.status === "accepted" ? "This invitation has already been used." : "This invitation was withdrawn." };
  if (!(inv.expiresAtMs > nowMs)) return { ok: false, why: "expired", message: "This invitation has expired. Ask for a new one." };
  if (email && inv.email && String(email).toLowerCase() !== inv.email) return { ok: false, why: "email", message: `This invitation was sent to ${inv.email}. Sign in with that address to accept it.` };
  return { ok: true };
}

// ---------- tasks ----------
const TASK_STATUS = ["open", "assigned", "in_progress", "resolved", "verified", "ignored"];
const PRIORITY = ["critical", "high", "medium", "low"];
/** Who may move a task to a status. "verified" needs a manager and evidence (a note or a re-scan that no longer shows it). */
function taskTransition(member, task, to, info) {
  if (!TASK_STATUS.includes(to)) return { ok: false, error: "Unknown status." };
  if (member.role === "client") return { ok: false, error: "Clients can comment on tasks but not change their status." };
  if (to === "verified") {
    if (!can(member, "task.verify")) return { ok: false, error: "Only a manager or above can verify a fix." };
    if (task.status !== "resolved") return { ok: false, error: "Mark the task resolved before verifying it." };
    if (!(info && (txt(info.evidence, 1000) || info.recheckReportId))) return { ok: false, error: "Add the evidence (what you checked) or link the re-scan that confirms it." };
  }
  if (to === "ignored" && !txt(info && info.reason, 300)) return { ok: false, error: "Say why this is being ignored, so the decision stays traceable." };
  if (to === "assigned" && !(info && info.assigneeUid)) return { ok: false, error: "Choose who the task is assigned to." };
  return { ok: true };
}
function cleanTask(d) {
  const title = txt(d.title, 240); if (!title) return { ok: false, error: "Give the task a title." };
  const priority = PRIORITY.includes(d.priority) ? d.priority : "medium";
  const due = d.due && /^\d{4}-\d{2}-\d{2}$/.test(d.due) ? d.due : "";
  return { ok: true, value: { title, priority, due, notes: txt(d.notes, 2000), findingId: txt(d.findingId, 300), reportId: ID_RE.test(String(d.reportId || "")) ? d.reportId : "", url: txt(d.url, 500), clientVisible: d.clientVisible === true } };
}

// ---------- views: what a client may see ----------
/** Workspace fields a client may read. Internal notes live in a separate staff-only document anyway. */
function clientWorkspaceView(ws) { const { name, domain, logoUrl, description, contact } = ws || {}; return { name, domain, logoUrl: logoUrl || "", description: description || "", contact: contact || {} }; }

/** Agency dashboard numbers, computed only from records that exist. Missing scores stay null, never 0. */
function overview(workspaces, reports, tasks, nowMs) {
  const live = workspaces.filter((w) => !w.archived), byWs = {};
  for (const w of live) byWs[w.id] = { id: w.id, name: w.name, domain: w.domain, reports: 0, latestScore: null, previousScore: null, latestAt: null, critical: null, openTasks: 0, overdue: 0 };
  const sorted = [...reports].sort((a, b) => (a.atMs || 0) - (b.atMs || 0));
  for (const r of sorted) {
    const w = byWs[r.workspaceId]; if (!w) continue; w.reports++;
    if (r.status === "complete" && r.score != null) { w.previousScore = w.latestScore; w.latestScore = r.score; w.latestAt = r.atMs || null; w.critical = r.failCount != null ? r.failCount : w.critical; }
  }
  const today = new Date(nowMs).toISOString().slice(0, 10);
  for (const t of tasks) { const w = byWs[t.workspaceId]; if (!w) continue; if (!["resolved", "verified", "ignored"].includes(t.status)) { w.openTasks++; if (t.due && t.due < today) w.overdue++; } }
  const rows = Object.values(byWs), scored = rows.filter((r) => r.latestScore != null);
  return {
    clients: rows.length, reports: reports.filter((r) => byWs[r.workspaceId]).length,
    avgScore: scored.length ? Math.round(scored.reduce((s, r) => s + r.latestScore, 0) / scored.length) : null,
    improved: scored.filter((r) => r.previousScore != null && r.latestScore > r.previousScore).length,
    declined: scored.filter((r) => r.previousScore != null && r.latestScore < r.previousScore).length,
    openTasks: rows.reduce((s, r) => s + r.openTasks, 0), overdue: rows.reduce((s, r) => s + r.overdue, 0),
    unscored: rows.length - scored.length, rows
  };
}

module.exports = { ROLES, MIN_ROLE, rank, isStaff, can, canAssign, ORG_PLAN, entitlements, txt, cleanEmail, cleanDomain, cleanUrl, cleanWorkspace, cleanBrand, TEMPLATES,
  INVITE_DAYS, DAY, newInviteToken, hashToken, inviteState, TASK_STATUS, PRIORITY, taskTransition, cleanTask, clientWorkspaceView, overview, ID_RE };
