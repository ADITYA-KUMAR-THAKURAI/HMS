/* ============================================================
   Hackathon Management System — Shared app logic + mock data
   Frontend only. State persists in localStorage.
   ============================================================ */

/* ---------------- Mock data ---------------- */
const DB = {
  users: [
    { id: 1, name: "Aarav Sharma", email: "aarav@dev.io", role: "participant", teamId: 1 },
    { id: 2, name: "Priya Nair", email: "priya@dev.io", role: "participant", teamId: 1 },
    { id: 3, name: "Rohan Verma", email: "rohan@dev.io", role: "participant", teamId: 2 },
    { id: 4, name: "Dr. Meera Iyer", email: "meera@judge.io", role: "judge" },
    { id: 5, name: "Kabir Malhotra", email: "kabir@org.io", role: "organizer" },
    { id: 6, name: "Ananya Rao", email: "ananya@mentor.io", role: "mentor" },
  ],
  hackathons: [
    {
      id: 1, title: "CodeSprint 2026", tagline: "Build AI for social good",
      status: "registration", mode: "Hybrid", location: "Bengaluru + Online",
      start: "2026-02-14", end: "2026-02-16", regDeadline: "2026-02-10",
      theme: "AI & Sustainability", prize: "₹5,00,000", teamSize: "2-4",
      registered: 842, capacity: 1200, featured: true,
      tracks: ["AI/ML", "Climate", "Health"],
      desc: "A 36-hour sprint to build intelligent solutions for a greener, healthier planet. Open to all skill levels with mentorship, workshops and recruiter sessions.",
    },
    {
      id: 2, title: "FinTech Forge", tagline: "Reimagine money",
      status: "ongoing", mode: "Online", location: "Online",
      start: "2026-01-20", end: "2026-01-22", regDeadline: "2026-01-15",
      theme: "Finance & Payments", prize: "₹3,00,000", teamSize: "2-4",
      registered: 1204, capacity: 1500, featured: true,
      tracks: ["Payments", "Security", "Open Banking"],
      desc: "Create the next generation of financial products. Battle it out across 48 hours with live judging and instant payouts.",
    },
    {
      id: 3, title: "GreenGrid Hack", tagline: "Power a cleaner tomorrow",
      status: "upcoming", mode: "In-person", location: "Pune",
      start: "2026-03-05", end: "2026-03-07", regDeadline: "2026-02-28",
      theme: "Clean Energy", prize: "₹2,00,000", teamSize: "2-4",
      registered: 210, capacity: 600, featured: false,
      tracks: ["Energy", "IoT", "Mobility"],
      desc: "Hack the energy transition. Build tools for smart grids, EV adoption and energy equity.",
    },
    {
      id: 4, title: "HealthHack", tagline: "Code that cares",
      status: "completed", mode: "Hybrid", location: "Delhi + Online",
      start: "2025-11-10", end: "2025-11-12", regDeadline: "2025-11-05",
      theme: "Healthcare", prize: "₹4,00,000", teamSize: "2-4",
      registered: 1500, capacity: 1500, featured: false,
      tracks: ["Diagnostics", "Telehealth", "Wearables"],
      desc: "A flagship healthcare hackathon connecting engineers with clinicians to build accessible care.",
    },
  ],
  teams: [
    { id: 1, name: "Pixel Pioneers", hackathonId: 1, members: [1, 2], looking: 1, project: "EcoTrack" },
    { id: 2, name: "Byte Me", hackathonId: 1, members: [3], looking: 2, project: null },
  ],
  submissions: [
    { id: 1, teamId: 1, hackathonId: 1, title: "EcoTrack", track: "Climate", repo: "github.com/pixelpioneers/ecotrack", demo: "youtu.be/ecotrack", status: "submitted", score: null, submittedAt: "2026-02-16T09:20:00" },
  ],
  schedule: [
    { id: 1, hackathonId: 1, day: "Day 1", time: "09:00", title: "Check-in & Team Formation", type: "event" },
    { id: 2, hackathonId: 1, day: "Day 1", time: "11:00", title: "Opening Keynote", type: "talk" },
    { id: 3, hackathonId: 1, day: "Day 1", time: "13:00", title: "Hacking Begins", type: "milestone" },
    { id: 4, hackathonId: 1, day: "Day 2", time: "15:00", title: "Mentor Office Hours", type: "event" },
    { id: 5, hackathonId: 1, day: "Day 3", time: "10:00", title: "Submissions Close", type: "milestone" },
    { id: 6, hackathonId: 1, day: "Day 3", time: "14:00", title: "Demo & Awards", type: "event" },
  ],
  leaderboard: [
    { rank: 1, team: "Null Pointers", hackathon: "FinTech Forge", score: 96, prize: "₹1,50,000" },
    { rank: 2, team: "Stack Overflows", hackathon: "FinTech Forge", score: 92, prize: "₹1,00,000" },
    { rank: 3, team: "Pixel Pioneers", hackathon: "CodeSprint 2026", score: 89, prize: "₹75,000" },
    { rank: 4, team: "Byte Me", hackathon: "CodeSprint 2026", score: 84, prize: "₹50,000" },
    { rank: 5, team: "Ctrl Alt Elite", hackathon: "HealthHack", score: 81, prize: "₹25,000" },
  ],
  mentorSessions: [
    { id: 1, mentorId: 6, teamId: 1, hackathonId: 1, topic: "Model selection for EcoTrack", status: "upcoming", when: "2026-02-15T14:00", notes: "Review dataset bias and shortlist models." },
    { id: 2, mentorId: 6, teamId: 2, hackathonId: 1, topic: "Pitch deck review", status: "completed", when: "2026-02-14T16:30", notes: "Tightened problem statement and demo flow." },
    { id: 3, mentorId: 6, teamId: null, hackathonId: 1, topic: "Office hours (open)", status: "open", when: "2026-02-15T15:00", notes: "Drop-in help for any team on AI/ML tracks." },
  ],
};

/* ---------------- Persistence ---------------- */
const LS = {
  get(key, fallback) {
    try { const v = localStorage.getItem("hms_" + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, val) { localStorage.setItem("hms_" + key, JSON.stringify(val)); },
  remove(key) { localStorage.removeItem("hms_" + key); },
};

/* ---------------- Auth ---------------- */
const Auth = {
  current() { return LS.get("user", null); },
  login(email, role) {
    const user = DB.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || {
      id: Date.now(), name: email.split("@")[0], email, role: role || "participant",
    };
    LS.set("user", user);
    return user;
  },
  logout() { LS.remove("user"); location.href = "login.html"; },
  require() {
    const u = Auth.current();
    if (!u) { location.href = "login.html"; return null; }
    return u;
  },
};

/* ---------------- Helpers ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now() + Math.floor(Math.random() * 1000);

function toast(msg, type = "info") {
  let wrap = $(".toast-wrap");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 200); }, 2600);
}

function statusBadge(status) {
  const map = {
    registration: ["Registration Open", "badge-success"],
    ongoing: ["Ongoing", "badge-warning"],
    upcoming: ["Upcoming", "badge-primary"],
    completed: ["Completed", "badge"],
    submitted: ["Submitted", "badge-primary"],
    under_review: ["Under Review", "badge-warning"],
    accepted: ["Accepted", "badge-success"],
    rejected: ["Rejected", "badge-danger"],
  };
  const [label, cls] = map[status] || [status, "badge"];
  return `<span class="badge ${cls}">${esc(label)}</span>`;
}

function fmtDate(d) {
  if (!d) return "";
  const dt = new Date(d + (d.length === 10 ? "T00:00:00" : ""));
  return dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function daysUntil(d) {
  const diff = new Date(d + "T00:00:00") - new Date();
  return Math.ceil(diff / 86400000);
}

/* ---------------- Shared chrome ---------------- */
function renderPublicNav(active) {
  const u = Auth.current();
  const links = [
    ["index.html", "Home"],
    ["hackathons.html", "Hackathons"],
    ["leaderboard.html", "Leaderboard"],
    ["results.html", "Results"],
    ["schedule.html", "Schedule"],
  ];
  return `
  <nav class="navbar">
    <div class="container">
      <a class="brand" href="index.html"><span class="logo">H</span> HACKITUP</a>
      <div class="nav-links">
        ${links.map(([href, label]) => `<a href="${href}" class="${active === href ? "active" : ""}">${label}</a>`).join("")}
      </div>
      <div class="nav-right">
        ${u
          ? `<a class="btn btn-ghost btn-sm" href="dashboard.html">Dashboard</a>
             <button class="btn btn-soft btn-sm" onclick="Auth.logout()">Logout</button>`
          : `<a class="btn btn-ghost btn-sm" href="login.html">Login</a>
             <a class="btn btn-primary btn-sm" href="register.html">Sign Up</a>`}
      </div>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container row-between">
      <div class="row">
        <a class="brand" href="index.html"><span class="logo">H</span> HACKITUP</a>
        <span class="muted">© 2026 HACKITUP. All rights reserved.</span>
      </div>
      <div class="row">
        <a href="hackathons.html">Hackathons</a>
        <a href="leaderboard.html">Leaderboard</a>
        <a href="schedule.html">Schedule</a>
      </div>
    </div>
  </footer>`;
}

function mountChrome(active) {
  const h = $("#site-header");
  if (h) h.innerHTML = renderPublicNav(active);
  const f = $("#site-footer");
  if (f) f.innerHTML = renderFooter();
}

/* ---------------- Sidebar for app pages ---------------- */
function renderSidebar(active, role) {
  const u = Auth.current() || { name: "Guest", role: "participant" };
  const links = [
    ["dashboard.html", "▦", "Dashboard"],
    ["hackathons.html", "⚑", "Hackathons"],
    ["teams.html", "👥", "My Team"],
    ["submission.html", "📦", "Submission"],
    ["leaderboard.html", "🏆", "Leaderboard"],
    ["results.html", "📈", "Results"],
    ["schedule.html", "🗓", "Schedule"],
    ["profile.html", "◯", "Profile"],
  ];
  if (role === "organizer") {
    links.splice(4, 0, ["events.html", "🗂", "Events"]);
  }
  if (role === "judge") {
    links.splice(4, 0, ["judging.html", "⚖", "Judging"]);
  }
  if (role === "mentor") {
    links.splice(4, 0, ["mentoring.html", "🧭", "Mentoring"]);
  }
  return `
  <aside class="sidebar">
    <a class="brand" href="index.html"><span class="logo">H</span> HACKITUP</a>
    ${links.map(([href, ico, label]) => `
      <a class="side-link ${active === href ? "active" : ""}" href="${href}">
        <span class="ico">${ico}</span>${label}
      </a>`).join("")}
    <div style="margin-top:auto; padding-top:1rem;">
      <div class="row" style="gap:.6rem;">
        <div class="avatar">${esc(u.name.charAt(0).toUpperCase())}</div>
        <div style="min-width:0;">
          <div style="font-weight:600; font-size:.9rem;">${esc(u.name)}</div>
          <div class="muted" style="font-size:.78rem; text-transform:capitalize;">${esc(u.role)}</div>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm btn-block mt-2" onclick="Auth.logout()">Logout</button>
    </div>
  </aside>`;
}

function mountAppShell(active, title, bodyHtml, opts = {}) {
  const u = Auth.require();
  if (!u) return;
  const role = opts.role || u.role;
  document.body.innerHTML = `
    <div class="app-shell">
      <div id="sidebar-mount">${renderSidebar(active, role)}</div>
      <div class="main-area">
        <div class="topbar">
          <div>
            <h3 style="margin:0;">${esc(title)}</h3>
            <span class="muted" style="font-size:.82rem;">${esc(opts.subtitle || "Welcome back, " + u.name)}</span>
          </div>
          <div class="row">
            <a class="btn btn-ghost btn-sm" href="index.html">View Site</a>
          </div>
        </div>
        <div class="page-pad">${bodyHtml}</div>
      </div>
    </div>`;
}

/* expose */
window.DB = DB; window.LS = LS; window.Auth = Auth;
window.$ = $; window.$$ = $$; window.esc = esc; window.uid = uid;
window.toast = toast; window.statusBadge = statusBadge; window.fmtDate = fmtDate; window.daysUntil = daysUntil;
window.mountChrome = mountChrome; window.mountAppShell = mountAppShell; window.renderSidebar = renderSidebar;