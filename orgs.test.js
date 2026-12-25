// Round 271: organisations, client workspaces, roles, invitations, tasks, white-label and tenant isolation.
// Runs the real service (functions/lib/org-service.js) against an in-memory store.
const assert = require("assert");
const O = require("../functions/orgs.js");
const P = require("../functions/plans.js");
const { makeOrgApi } = require("../functions/lib/org-service.js");
const { makeDb } = require("./fake-firestore.js");

let f = 0; const results = [];
const ck = async (n, fn) => { try { await fn(); console.log("PASS " + n); } catch (e) { f++; console.log("FAIL " + n + " — " + String(e.message).split("\n")[0]); } };
const rejects = async (p, code, re) => { try { await p; } catch (e) { if (code && e.code !== code) throw new Error(`expected ${code}, got ${e.code}: ${e.message}`); if (re && !re.test(e.message)) throw new Error("message: " + e.message); return; } throw new Error("expected a rejection (" + code + ")"); };

let NOW = Date.UTC(2026, 11, 8);
const auth = (uid, email, verified = true) => ({ uid, token: { email, email_verified: verified, name: uid } });

function setup(ownerPlan = "growth") {
  const db = makeDb();
  const api = makeOrgApi({ db, now: () => NOW, effectiveLimits: (u, t) => P.effectiveLimits(u, t) });
  const call = (a, action, args) => api(a, { action, args });
  const user = (uid, plan, extra) => db.collection("users").doc(uid).set({ plan, subscriptionStatus: plan === "free" ? undefined : "active", planExpiresAt: NOW + 30 * 864e5, ...(extra || {}) });
  return { db, call, user, ownerPlan };
}
async function agency(plan = "growth") {
  const S = setup(plan);
  const A = { own: auth("uOwner01", "owner@agency.com"), adm: auth("uAdmin01", "admin@agency.com"), ana: auth("uAnalyst1", "ana@agency.com"), vie: auth("uViewer01", "view@agency.com"), cli: auth("uClient01", "boss@client-a.com"), cliB: auth("uClientB1", "boss@client-b.com"), out: auth("uOutsider", "x@other.com") };
  await S.user("uOwner01", plan);
  const { orgId } = await S.call(A.own, "createOrg", { name: "Acme Agency" });
  const { workspaceId: wsA } = await S.call(A.own, "createWorkspace", { orgId, name: "Client A", domain: "client-a.com" });
  const { workspaceId: wsB } = await S.call(A.own, "createWorkspace", { orgId, name: "Client B", domain: "https://www.client-b.com/" });
  const join = async (who, role, ws) => { const { link } = await S.call(A.own, "invite", { orgId, email: who.token.email, role, workspaceIds: ws }); const t = decodeURIComponent(link.split("t=")[1]); return S.call(who, "acceptInvite", { orgId, token: t }); };
  await join(A.adm, "admin"); await join(A.ana, "analyst"); await join(A.vie, "viewer");
  await join(A.cli, "client", [wsA]); await join(A.cliB, "client", [wsB]);
  return { ...S, A, orgId, wsA, wsB, join };
}

(async () => {
  await ck("roles: permission matrix ranks and client scoping", () => {
    assert(O.can({ role: "admin" }, "member.invite")); assert(!O.can({ role: "manager" }, "member.invite"));
    assert(O.can({ role: "client", workspaceIds: ["w1aaaa"] }, "workspace.view", "w1aaaa")); assert(!O.can({ role: "client", workspaceIds: ["w1aaaa"] }, "workspace.view", "w2bbbb"));
    assert(!O.can({ role: "client", workspaceIds: [] }, "task.create", "w1aaaa")); assert(!O.can({ role: "nobody" }, "org.view")); assert(!O.can({ role: "owner" }, "made.up"));
  });
  await ck("roles: nobody can hand out owner; admins can't promote to admin", () => {
    assert(!O.canAssign("owner", null, "owner")); assert(O.canAssign("owner", "viewer", "admin")); assert(!O.canAssign("admin", "viewer", "admin"));
    assert(O.canAssign("admin", "viewer", "manager")); assert(!O.canAssign("admin", "owner", "viewer")); assert(!O.canAssign("analyst", null, "analyst"));
  });
  await ck("entitlements: follow the owner's effective plan, expired plans fall to free", () => {
    assert.strictEqual(O.entitlements(P.effectiveLimits({ plan: "growth", subscriptionStatus: "active", planExpiresAt: NOW + 1e9 }, NOW)).clientPortal, true);
    const lapsed = O.entitlements(P.effectiveLimits({ plan: "growth", subscriptionStatus: "active", planExpiresAt: NOW - 1000 }, NOW));
    assert.strictEqual(lapsed.plan, "free"); assert.strictEqual(lapsed.whiteLabel, false); assert.strictEqual(lapsed.seats, 1);
    assert.strictEqual(O.entitlements(P.effectiveLimits({ plan: "enterprise", customLimits: { seats: 40 } }, NOW), { customLimits: { seats: 40 } }).seats, 40);
  });
  await ck("invites: token stored only as a hash; expiry, reuse and wrong email are refused", () => {
    const { token, hash } = O.newInviteToken(); assert(token.length >= 30); assert.strictEqual(O.hashToken(token), hash); assert.notStrictEqual(token, hash);
    const inv = { status: "pending", email: "a@b.com", expiresAtMs: NOW + 1000 };
    assert(O.inviteState(inv, NOW, "A@B.com").ok); assert.strictEqual(O.inviteState(inv, NOW + 2000, "a@b.com").why, "expired");
    assert.strictEqual(O.inviteState({ ...inv, status: "accepted" }, NOW, "a@b.com").why, "accepted"); assert.strictEqual(O.inviteState(inv, NOW, "c@d.com").why, "email");
  });
  await ck("cleaners: domain, email, https-only logo, brand colour", () => {
    assert.strictEqual(O.cleanDomain("https://www.Example.co.uk/path"), "example.co.uk"); assert.strictEqual(O.cleanDomain("localhost"), null); assert.strictEqual(O.cleanDomain("javascript:alert(1)"), null);
    assert(!O.cleanWorkspace({ name: "X", domain: "x.com", logoUrl: "http://x.com/a.png" }).ok); assert(!O.cleanWorkspace({ name: "X", domain: "x.com", logoUrl: "javascript:1" }).ok);
    assert(!O.cleanBrand({ color: "red" }).ok); assert(O.cleanBrand({ color: "#3563E9", template: "executive" }).ok); assert(!O.cleanBrand({ template: "x" }).ok);
  });

  const G = await agency();
  const { call, A, orgId, wsA, wsB, db } = G;

  await ck("org: owner sees agency overview with real counts (no scores yet = null, not 0)", async () => {
    const o = await call(A.own, "overview", { orgId });
    assert.strictEqual(o.overview.clients, 2); assert.strictEqual(o.overview.avgScore, null); assert.strictEqual(o.overview.unscored, 2); assert.strictEqual(o.seatsUsed, 4);
  });
  await ck("tenant isolation: an outsider can't read or change another organisation", async () => {
    await rejects(call(A.out, "overview", { orgId }), "permission-denied");
    await rejects(call(A.out, "getWorkspace", { orgId, workspaceId: wsA }), "permission-denied");
    await rejects(call(A.out, "createWorkspace", { orgId, name: "Mine", domain: "mine.com" }), "permission-denied");
    await rejects(call(A.out, "members", { orgId }), "permission-denied");
  });
  await ck("tenant isolation: a second agency's members can't touch the first", async () => {
    await G.user("uOther001", "growth"); const o2 = await call(auth("uOther001", "o@two.com"), "createOrg", { name: "Second" });
    await rejects(call(auth("uOther001", "o@two.com"), "getWorkspace", { orgId, workspaceId: wsA }), "permission-denied");
    await rejects(call(A.own, "getWorkspace", { orgId: o2.orgId, workspaceId: wsA }), "permission-denied");
  });
  await ck("client portal: client sees only their workspace, never internal notes or the other client", async () => {
    await call(A.ana, "setNotes", { orgId, workspaceId: wsA, text: "Internal: client slow to pay" });
    const v = await call(A.cli, "getWorkspace", { orgId, workspaceId: wsA });
    assert.strictEqual(v.notes, null); assert(!("createdBy" in v.workspace)); assert.strictEqual(v.role, "client");
    await rejects(call(A.cli, "getWorkspace", { orgId, workspaceId: wsB }), "permission-denied");
    const ov = await call(A.cli, "overview", { orgId }); assert.deepStrictEqual(ov.workspaces.map((w) => w.id), [wsA]); assert(!("members" in ov));
    await rejects(call(A.cli, "members", { orgId }), "permission-denied"); await rejects(call(A.cli, "audit", { orgId }), "permission-denied");
    const staff = await call(A.ana, "getWorkspace", { orgId, workspaceId: wsA }); assert(/slow to pay/.test(staff.notes));
  });
  await ck("reports: only your own report can be assigned, and only to the matching client domain", async () => {
    await db.collection("reports").doc("repA00001").set({ ownerId: "uAnalyst1", url: "https://www.client-a.com/", status: "complete", overallScore: 64, createdAt: NOW - 864e5, categories: [{ findings: [{ status: "fail" }, { status: "pass" }] }] });
    await db.collection("reports").doc("repA00002").set({ ownerId: "uAnalyst1", url: "https://client-a.com/", status: "complete", overallScore: 71, createdAt: NOW, categories: [] });
    await db.collection("reports").doc("repX00001").set({ ownerId: "uOutsider", url: "https://client-a.com/", status: "complete", overallScore: 50, createdAt: NOW });
    await rejects(call(A.ana, "assignReport", { orgId, workspaceId: wsB, reportId: "repA00001" }), "failed-precondition", /client-a\.com/);
    await rejects(call(A.ana, "assignReport", { orgId, workspaceId: wsA, reportId: "repX00001" }), "permission-denied");
    await rejects(call(A.vie, "assignReport", { orgId, workspaceId: wsA, reportId: "repA00001" }), "permission-denied");
    await call(A.ana, "assignReport", { orgId, workspaceId: wsA, reportId: "repA00001" }); await call(A.ana, "assignReport", { orgId, workspaceId: wsA, reportId: "repA00002" });
    const o = await call(A.own, "overview", { orgId }); const row = o.overview.rows.find((r) => r.id === wsA);
    assert.strictEqual(row.latestScore, 71); assert.strictEqual(row.previousScore, 64); assert.strictEqual(o.overview.improved, 1);
  });
  await ck("sharing: reports stay hidden from the client until a manager shares them", async () => {
    let v = await call(A.cli, "getWorkspace", { orgId, workspaceId: wsA }); assert.strictEqual(v.reports.length, 0);
    await rejects(call(A.ana, "shareReport", { orgId, reportId: "repA00002", clientVisible: true }), "permission-denied");
    await call(A.own, "shareReport", { orgId, reportId: "repA00002", clientVisible: true });
    v = await call(A.cli, "getWorkspace", { orgId, workspaceId: wsA }); assert.deepStrictEqual(v.reports.map((r) => r.id), ["repA00002"]);
    const n = (await db.collection("users").doc("uClient01").collection("notifications").get()).docs.map((d) => d.data());
    assert(n.some((x) => x.kind === "report.shared")); assert(!(await db.collection("users").doc("uClientB1").collection("notifications").get()).docs.length);
    await rejects(call(A.cliB, "getWorkspace", { orgId, workspaceId: wsA }), "permission-denied");
  });
  let taskId;
  await ck("tasks: resolved is not verified; verify needs a manager and evidence; ignore needs a reason", async () => {
    ({ taskId } = await call(A.ana, "createTask", { orgId, workspaceId: wsA, title: "Fix missing meta descriptions", priority: "high", reportId: "repA00002", assigneeUid: "uAnalyst1", clientVisible: true }));
    await call(A.ana, "updateTask", { orgId, taskId, status: "in_progress" });
    await rejects(call(A.ana, "updateTask", { orgId, taskId, status: "verified", evidence: "checked" }), "failed-precondition", /manager/);
    await call(A.ana, "updateTask", { orgId, taskId, status: "resolved" });
    await rejects(call(A.own, "updateTask", { orgId, taskId, status: "verified" }), "failed-precondition", /evidence/);
    await call(A.own, "updateTask", { orgId, taskId, status: "verified", evidence: "Re-scan on 9 Dec shows every page has a description." });
    const t = (await db.collection("orgs").doc(orgId).collection("tasks").doc(taskId).get()).data();
    assert.strictEqual(t.status, "verified"); assert.strictEqual(t.verifiedBy, "uOwner01"); assert(t.history.length >= 4);
    const { taskId: t2 } = await call(A.ana, "createTask", { orgId, workspaceId: wsA, title: "Internal only" });
    await rejects(call(A.ana, "updateTask", { orgId, taskId: t2, status: "ignored" }), "failed-precondition", /why/);
  });
  await ck("tasks: client can comment on shared tasks, can't change status or see internal ones", async () => {
    await call(A.cli, "updateTask", { orgId, taskId, comment: "Thanks, looks good" });
    await rejects(call(A.cli, "updateTask", { orgId, taskId, status: "open" }), "permission-denied");
    const v = await call(A.cli, "getWorkspace", { orgId, workspaceId: wsA });
    assert.deepStrictEqual(v.tasks.map((t) => t.title), ["Fix missing meta descriptions"]); assert(!("history" in v.tasks[0])); assert.strictEqual(v.tasks[0].comments[0].client, true);
    await rejects(call(A.cliB, "updateTask", { orgId, taskId, comment: "sneaky" }), "permission-denied");
  });
  await ck("team: admins can't promote to admin or touch the owner; nobody changes their own role", async () => {
    await rejects(call(A.adm, "setRole", { orgId, uid: "uViewer01", role: "admin" }), "permission-denied");
    await rejects(call(A.adm, "setRole", { orgId, uid: "uOwner01", role: "viewer" }), "permission-denied");
    await rejects(call(A.adm, "setRole", { orgId, uid: "uAdmin01", role: "manager" }), "failed-precondition");
    await call(A.adm, "setRole", { orgId, uid: "uViewer01", role: "manager" });
    await rejects(call(A.adm, "removeMember", { orgId, uid: "uOwner01" }), "failed-precondition");
    await rejects(call(A.ana, "removeMember", { orgId, uid: "uViewer01" }), "permission-denied");
  });
  await ck("team: seat limit counts staff and pending invites, not clients", async () => {
    await call(A.own, "invite", { orgId, email: "fifth@agency.com", role: "analyst" });
    await rejects(call(A.own, "invite", { orgId, email: "sixth@agency.com", role: "analyst" }), "resource-exhausted", /5 team seats/);
    const m = await call(A.own, "members", { orgId }), pend = m.invites.find((i) => i.email === "fifth@agency.com");
    await call(A.own, "revokeInvite", { orgId, inviteId: pend.id });
    await call(A.own, "invite", { orgId, email: "another@client-a.com", role: "client", workspaceIds: [wsA] });
  });
  await ck("invites: link works once, for the invited email only, and must be verified", async () => {
    await call(A.own, "removeMember", { orgId, uid: "uViewer01" });
    const { link } = await call(A.own, "invite", { orgId, email: "new@agency.com", role: "viewer" }), tok = decodeURIComponent(link.split("t=")[1]);
    await rejects(call(auth("uNew00001", "new@agency.com", false), "acceptInvite", { orgId, token: tok }), "failed-precondition", /Verify/);
    await rejects(call(auth("uWrong001", "wrong@agency.com"), "acceptInvite", { orgId, token: tok }), "failed-precondition", /sent to/);
    await call(auth("uNew00001", "new@agency.com"), "acceptInvite", { orgId, token: tok });
    await rejects(call(auth("uNew00002", "new@agency.com"), "acceptInvite", { orgId, token: tok }), "failed-precondition", /already been used/);
    const stored = (await db.collection("orgs").doc(orgId).collection("invites").get()).docs.map((d) => d.id);
    assert(!stored.includes(tok)); assert(stored.every((id) => /^[a-f0-9]{64}$/.test(id)));
  });
  await ck("invites: expire after 7 days", async () => {
    await call(A.own, "removeMember", { orgId, uid: "uNew00001" });
    const { link } = await call(A.own, "invite", { orgId, email: "late@agency.com", role: "viewer" }), tok = decodeURIComponent(link.split("t=")[1]);
    NOW += 8 * 864e5; await rejects(call(auth("uLate0001", "late@agency.com"), "acceptInvite", { orgId, token: tok }), "failed-precondition", /expired/); NOW -= 8 * 864e5;
  });
  await ck("white-label: Growth can brand; a lapsed plan can't, and clients only see the brand when allowed", async () => {
    await call(A.adm, "setBrand", { orgId, brand: { name: "Acme SEO", color: "#3563E9", footer: "Prepared by Acme SEO", template: "executive" } });
    const v = await call(A.cli, "getWorkspace", { orgId, workspaceId: wsA }); assert.strictEqual(v.org.brand.name, "Acme SEO");
    await rejects(call(A.ana, "setBrand", { orgId, brand: { name: "x" } }), "permission-denied");
    await db.collection("users").doc("uOwner01").set({ planExpiresAt: NOW - 1000 }, { merge: true });
    await rejects(call(A.adm, "setBrand", { orgId, brand: { name: "y" } }), "failed-precondition", /Growth/);
    const v2 = await call(A.cli, "getWorkspace", { orgId, workspaceId: wsA }); assert.deepStrictEqual(v2.org.brand, {});
    await rejects(call(A.own, "createWorkspace", { orgId, name: "Third", domain: "third.com" }), "resource-exhausted");
    await db.collection("users").doc("uOwner01").set({ planExpiresAt: NOW + 30 * 864e5 }, { merge: true });
  });
  await ck("white-label PDF: org reports carry the agency brand to team and client; others are refused", async () => {
    const b = await call(A.cli, "reportBrand", { reportId: "repA00002", forExport: true }); assert.strictEqual(b.whiteLabel, true); assert.strictEqual(b.brand.name, "Acme SEO"); assert.strictEqual(b.client.domain, "client-a.com");
    await rejects(call(A.cliB, "reportBrand", { reportId: "repA00002" }), "permission-denied");
    await rejects(call(A.cli, "reportBrand", { reportId: "repA00001" }), "not-found");
    await rejects(call(A.out, "reportBrand", { reportId: "repA00002" }), "permission-denied");
  });
  await ck("audit log: records actor, action, target; admins only", async () => {
    const r = await call(A.adm, "audit", { orgId }); const acts = r.rows.map((x) => x.action);
    for (const a of ["org.create", "workspace.create", "member.invite", "member.join", "member.role", "report.assign", "report.share.client", "task.update", "org.brand", "report.export"]) assert(acts.includes(a), a);
    assert(r.rows.every((x) => x.actorUid && x.atMs)); assert(!JSON.stringify(r.rows).includes("t="));
    await rejects(call(A.ana, "audit", { orgId }), "permission-denied");
  });
  await ck("ownership: transfer only to an admin; old owner becomes admin", async () => {
    await rejects(call(A.adm, "transferOwnership", { orgId, uid: "uAdmin01" }), "permission-denied");
    await rejects(call(A.own, "transferOwnership", { orgId, uid: "uAnalyst1" }), "failed-precondition");
    await call(A.own, "transferOwnership", { orgId, uid: "uAdmin01" });
    const m = await call(A.adm, "members", { orgId }); assert.strictEqual(m.members.find((x) => x.uid === "uAdmin01").role, "owner"); assert.strictEqual(m.members.find((x) => x.uid === "uOwner01").role, "admin");
  });
  await ck("free plan: one seat, one workspace, no client portal or white-label", async () => {
    const F = setup("free"); await F.user("uFree0001", "free"); const me = auth("uFree0001", "f@free.com");
    const { orgId: o } = await F.call(me, "createOrg", { name: "Solo" });
    await F.call(me, "createWorkspace", { orgId: o, name: "One", domain: "one.com" });
    await rejects(F.call(me, "createWorkspace", { orgId: o, name: "Two", domain: "two.com" }), "resource-exhausted");
    await rejects(F.call(me, "invite", { orgId: o, email: "c@x.com", role: "client", workspaceIds: ["auto000002"] }), "failed-precondition", /Growth/);
    await rejects(F.call(me, "invite", { orgId: o, email: "t@x.com", role: "analyst" }), "resource-exhausted");
    await rejects(F.call(me, "setBrand", { orgId: o, brand: { name: "x" } }), "failed-precondition");
    await rejects(F.call(me, "createOrg", { name: "Again" }), "already-exists");
  });
  await ck("input: unknown actions, bad ids and missing auth are refused", async () => {
    await rejects(call(A.own, "__proto__", {}), "invalid-argument"); await rejects(call(A.own, "constructor", {}), "invalid-argument");
    await rejects(call(A.own, "overview", { orgId: "../x" }), "invalid-argument"); await rejects(call(null, "overview", { orgId }), "unauthenticated");
  });
  console.log(f ? `${f} FAILED` : "ALL PASS");
  process.exit(f ? 1 : 0);
})();
