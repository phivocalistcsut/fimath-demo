"use strict";

const { courses, questions, levels, formats } = FimathBank;
const { isAnswered, isCorrect } = FimathProgress;
const gradeList = [6, 7, 8, 9];
const views = {
  "tong-quan": ["Tổng quan", "home"],
  "luyen-tap": ["Luyện tập", "book"],
  "de-kiem-tra": ["Đề kiểm tra", "clipboard"],
  "tien-do": ["Tiến độ", "chart"]
};
const pathIcons = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 21v-7h6v7"/>',
  book: '<path d="M12 6c-2-2-5-3-9-2v14c4-1 7 0 9 2 2-2 5-3 9-2V4c-4-1-7 0-9 2Zm0 0v14"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1" fill="white"/><path d="M9 12h6m-6 4h6"/>',
  chart: '<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>',
  spark: '<path d="M12 2c.8 5.4 3.6 8.2 9 9-5.4.9-8.2 3.7-9 9-.9-5.3-3.7-8.1-9-9 5.3-.8 8.1-3.6 9-9Zm7 13v6m-3-3h6"/>',
  hash: '<path d="M5 9h14M4 15h14M10 4 7 20m10-16-3 16"/>',
  divide: '<path d="M5 12h14"/><circle cx="12" cy="6" r="1"/><circle cx="12" cy="18" r="1"/>',
  plusMinus: '<path d="M4 9h8M8 5v8m5 5h7m-2-14L6 21"/>',
  fraction: '<path d="m4 20 16-16"/><circle cx="7" cy="7" r="2.3"/><circle cx="17" cy="17" r="2.3"/>',
  percent: '<path d="m5 19 14-14"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  shapes: '<path d="M7.5 3.5 2.5 12h10Z"/><rect x="12" y="13" width="8.5" height="8.5" rx="1.1"/>',
  angle: '<path d="M21 19H4L17 5m-7 8a8 8 0 0 1 3 6"/>',
  root: '<path d="m3 13 4 1 3 6 4-15h7"/>',
  function: '<path d="M18 4c-2-1-4-.3-4.6 2.4l-2.8 11.2C10 20.3 8 21 6 20m3-9h9"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Zm0 9 8-4.5M12 12 4 7.5m8 4.5v9"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  circle: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12h8.5"/><circle cx="12" cy="12" r=".6"/>',
  user: '<circle cx="12" cy="8" r="3.1"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  cloud: '<path d="M7 18h11a4 4 0 0 0 .6-8A6 6 0 0 0 7 8.5 4.8 4.8 0 0 0 7 18Z"/><path d="m9 13 2 2 4-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bulb: '<path d="M9 18h6m-5 3h4M8 15c0-1.5-2-2.4-2-5a6 6 0 0 1 12 0c0 2.6-2 3.5-2 5Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  trophy: '<path d="M8 3h8v6a4 4 0 0 1-8 0Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 3h8m-6-3h4"/>'
};

const icon = (name, small = false) =>
  `<svg class="icon${small ? " icon--sm" : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pathIcons[name] ?? ""}</svg>`;
const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const main = document.getElementById("main");
const sidebar = document.getElementById("sidebar");
const topbar = document.getElementById("topbar");
const dialog = document.getElementById("dialog");
const formatNumber = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 8, useGrouping: false });
const dateFormat = new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeStyle: "short" });
const routes = [...Object.keys(views), "bai-lam", "ket-qua"];

function readSaved(uid) {
  try { return JSON.parse(localStorage.getItem(FimathProgress.keyFor(uid))) ?? {}; }
  catch { return {}; }
}

function loadProfile(uid) {
  const saved = readSaved(uid);
  return {
    grade: gradeList.includes(saved.grade) ? saved.grade : 6,
    practice: saved.practice ?? {},
    sessions: saved.sessions ?? {},
    active: saved.active ?? null,
    results: saved.results ?? {},
    resultId: saved.resultId ?? null
  };
}

const cloudEnabled = Boolean(window.FimathFirebaseConfig);
const cloud = { enabled: cloudEnabled, resolving: cloudEnabled, user: null, actions: null, status: "" };
let state = loadProfile();
let showProgressOnSignIn = false;
const defaultFilters = () => ({ level: "all", type: "all", skill: "all" });
let filters = defaultFilters();
let reviewOnlyWrong = false;
let route = getRoute();
let menuOpen = false;
let dialogAccept = null;
let storageAvailable = true;

function persist() {
  try { localStorage.setItem(FimathProgress.keyFor(cloud.user?.uid), JSON.stringify(state)); }
  catch { storageAvailable = false; }
}

function setCloudStatus(status) {
  cloud.status = status;
  for (const element of document.querySelectorAll("[data-sync-status]")) element.textContent = status;
}

function changeCloudUser(user) {
  cloud.resolving = false;
  const currentUid = cloud.user?.uid;
  if (currentUid !== user?.uid) {
    persist();
    state = loadProfile(user?.uid);
    filters = defaultFilters();
    reviewOnlyWrong = false;
  }
  cloud.user = user;
  if (showProgressOnSignIn && user) {
    showProgressOnSignIn = false;
    go("tien-do");
  } else {
    render();
  }
}

function receiveCloudProgress(uid, progress) {
  if (cloud.user?.uid !== uid || !FimathProgress.merge(state, progress)) return;
  persist();
  if (route === "bai-lam" || dialog.open) renderChrome();
  else render();
}

window.FimathAccount = {
  attach(actions) {
    cloud.actions = actions;
    render();
  },
  changeUser: changeCloudUser,
  status: setCloudStatus,
  receive: receiveCloudProgress,
  read(uid) {
    return cloud.user?.uid === uid ? FimathProgress.localProgress(state) : null;
  }
};

function getRoute() {
  const hash = location.hash.slice(1);
  return routes.includes(hash) ? hash : "tong-quan";
}

function go(next) {
  closeMenu(false);
  if (location.hash !== `#${next}`) history.pushState(null, "", `#${next}`);
  route = next;
  render();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function routeChanged() {
  const next = getRoute();
  if (next === route) return;
  closeMenu(false);
  route = next;
  render();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
window.addEventListener("popstate", routeChanged);
window.addEventListener("hashchange", routeChanged);

function allPractice(grade = state.grade) {
  return courses[grade].topics.flatMap(item => item.practice);
}

function gradeStats(grade = state.grade) {
  const ids = allPractice(grade);
  const tried = ids.filter(id => state.practice[id]).length;
  const correct = ids.filter(id => state.practice[id]?.correct).length;
  return { tried, correct, total: ids.length };
}

function resultHistory(grade = state.grade) {
  return Object.values(state.results).filter(item => item.grade === grade && item.mode === "exam")
    .sort((a, b) => b.finished - a.finished);
}

function bestExam(exam) {
  return resultHistory().filter(item => item.item === exam.id).sort((a, b) => b.correct - a.correct)[0];
}

function activeView() {
  if (views[route]) return route;
  const mode = route === "bai-lam" ? state.sessions[state.active]?.mode : state.results[state.resultId]?.mode;
  return mode === "exam" ? "de-kiem-tra" : "luyen-tap";
}

function progressBar(count, total, label) {
  return `<span class="progress" role="progressbar" aria-label="${escape(label)}" aria-valuenow="${count}" aria-valuemin="0" aria-valuemax="${total}"><span style="width:${count / total * 100}%"></span></span>`;
}

function renderChrome() {
  const current = activeView();
  const stats = gradeStats();
  sidebar.innerHTML = `
    <a class="brand" href="#tong-quan" data-action="view" data-view="tong-quan">
      <span class="brand-mark" aria-hidden="true">ƒ</span><span class="brand-name">Fi<span>math</span></span>
    </a>
    <nav aria-label="Các mục học tập" class="nav-group">
      <p class="nav-label">HỌC TẬP</p>
      ${Object.entries(views).map(([id, [label, image]]) => `<a class="nav-item ${current === id ? "is-active" : ""}" href="#${id}" data-action="view" data-view="${id}" ${current === id ? 'aria-current="page"' : ""}>${icon(image)}${label}</a>`).join("")}
    </nav>
    <nav aria-label="Chọn lớp" class="nav-group">
      <p class="nav-label">CHƯƠNG TRÌNH</p>
      ${gradeList.map(grade => `<button class="nav-item nav-grade ${grade === state.grade ? "is-active" : ""}" type="button" data-action="grade" data-grade="${grade}" aria-pressed="${grade === state.grade}"><span class="grade-mini ${courses[grade].color}" aria-hidden="true">${grade}</span>Lớp ${grade}</button>`).join("")}
    </nav>
    <button type="button" class="aside-progress" data-action="view" data-view="tien-do">
      <strong>${icon("target", true)} Tiến độ lớp ${state.grade}</strong>
      ${progressBar(stats.correct, stats.total, "Số câu luyện tập trả lời đúng")}
      <span>${stats.correct}/${stats.total} câu đã làm đúng</span>
    </button>`;

  topbar.innerHTML = `
    <div class="crumbs">
      <button type="button" class="menu-toggle" data-action="menu" aria-label="Mở menu" aria-controls="sidebar" aria-expanded="${menuOpen}">${icon("menu")}</button>
      <a class="mobile-brand brand-name" href="#tong-quan" data-action="view" data-view="tong-quan">Fi<span>math</span></a>
      ${icon(views[current][1], true)} <span class="crumb-view">${views[current][0]}</span><span aria-hidden="true">/</span><strong>Lớp ${state.grade}</strong>
    </div>
    <div class="top-actions">
      <button type="button" class="status-pill" data-action="view" data-view="tien-do" aria-label="Xem tiến độ lớp ${state.grade}">${icon("spark", true)} ${stats.correct} câu đúng</button>
      ${cloud.enabled ? `<button class="account-button" type="button" data-action="${cloud.user || !cloud.actions ? "account-panel" : "sign-in"}" aria-label="${cloud.user ? "Tài khoản Google" : "Đăng nhập bằng Google"}">${icon("user", true)} <span>${cloud.user ? "Tài khoản" : "Đăng nhập"}</span></button>` : ""}
    </div>`;
}

const footer = () => '<footer class="footer">Fimath Demo · Luyện Toán lớp 6–9</footer>';
const linkButton = (view, text, style = "primary", image) =>
  `<a href="#${view}" class="button ${style}" data-action="view" data-view="${view}">${image ? icon(image, true) : ""}${text}</a>`;
const sectionHead = (title, description, action = "") =>
  `<div class="section-head"><div><h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</div>${action}</div>`;
const intro = (title, description) =>
  `<div class="page-intro"><h1>${title}</h1><p>${description}</p></div>`;

function gradeCards() {
  return `<div class="grades">${gradeList.map(grade => {
    const item = courses[grade];
    const selected = grade === state.grade;
    return `<button class="grade-card ${selected ? "is-active" : ""}" type="button" data-action="grade" data-grade="${grade}" aria-pressed="${selected}">
      <span class="grade-number ${item.color}" aria-hidden="true">${grade}</span>
      <span><strong>Lớp ${grade}</strong><small>${item.summary}</small></span>
      ${selected ? `<span class="grade-check">${icon("checkCircle", true)}</span>` : ""}
    </button>`;
  }).join("")}</div>`;
}

function practiceIds(item, useFilters) {
  return item.practice.filter(id => {
    const question = questions[id];
    return !useFilters || (filters.level === "all" || Number(filters.level) === question.level)
      && (filters.type === "all" || filters.type === question.type)
      && (filters.skill === "all" || filters.skill === question.skill);
  });
}

function topicCard(item, ids) {
  const correct = ids.filter(id => state.practice[id]?.correct).length;
  return `<button class="topic-card" type="button" data-action="practice" data-id="${item.id}">
    <span class="topic-icon ${item.color}">${icon(item.icon)}</span>
    <strong>${item.title}</strong><span class="summary">${item.summary}</span>
    <span class="topic-meta">${icon(correct === ids.length ? "checkCircle" : "book", true)}
      ${correct ? `${correct}/${ids.length} câu đúng` : `${ids.length} câu hỏi`}</span>
  </button>`;
}

function homePage() {
  const course = courses[state.grade];
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <div class="hero-kicker">${icon("spark", true)} BẢN DEMO · TOÁN LỚP 6–9</div>
      <h1 id="hero-title">Chinh phục Toán<br><span>mỗi ngày.</span></h1>
      <p>Luyện theo chuyên đề, xem gợi ý khi gặp câu khó và thử sức với đề giữa kỳ, cuối kỳ. Vào học ngay, không cần tài khoản.</p>
      ${linkButton("luyen-tap", "Bắt đầu luyện tập", "white", "book")}
    </div>
    <img class="hero-art" src="hero.png" width="1536" height="1024" alt="">
  </section>
  <section class="section" aria-label="Chọn lớp">
    ${sectionHead("Chọn lớp của em", "")}
    ${gradeCards()}
  </section>
  <section class="section" aria-label="Chuyên đề luyện tập">
    ${sectionHead(`Chuyên đề lớp ${state.grade}`, "Bắt đầu từ chủ đề em muốn ôn lại.", linkButton("luyen-tap", "Xem tất cả", "text"))}
    <div class="topics">${course.topics.slice(0, 6).map(item => topicCard(item, item.practice)).join("")}</div>
  </section>
  <section class="section exam-banner">
    <div><span class="topic-icon violet">${icon("clipboard")}</span><span><h2>Bộ đề Toán lớp ${state.grade}</h2><p>${course.exams.length} đề có tính giờ, chấm điểm và lời giải từng câu.</p></span></div>
    ${linkButton("de-kiem-tra", "Xem bộ đề")}
  </section>${footer()}`;
}

function selectOptions(items, value, all) {
  return `<option value="all">${all}</option>${items.map(([id, label]) => `<option value="${escape(id)}" ${String(id) === value ? "selected" : ""}>${escape(label)}</option>`).join("")}`;
}

function practicePage() {
  const course = courses[state.grade];
  const selections = course.topics.map(item => ({ item, ids: practiceIds(item, true) })).filter(entry => entry.ids.length);
  const count = selections.reduce((total, { ids }) => total + ids.length, 0);
  const skills = [...new Set(course.topics.flatMap(topic => topic.practice.map(id => questions[id].skill)).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second, "vi"));
  return `${intro(`Luyện tập Toán lớp ${state.grade}`, "Chọn chuyên đề rồi làm từng câu. Em có thể xem gợi ý trước khi kiểm tra đáp án.")}
    ${gradeCards()}
    <section class="filters" aria-label="Lọc câu hỏi">
      <label class="field">Mức độ<select name="level" data-filter="level">${selectOptions(levels.map((label, id) => [id, label]), filters.level, "Tất cả mức độ")}</select></label>
      <label class="field">Kiểu trả lời<select name="type" data-filter="type">${selectOptions(Object.entries(formats), filters.type, "Tất cả kiểu trả lời")}</select></label>
      <label class="field field-skill">Dạng toán<select name="skill" data-filter="skill">${selectOptions(skills.map(skill => [skill, skill]), filters.skill, "Tất cả dạng toán")}</select></label>
      <span class="filter-count">${count} câu hỏi · ${selections.length} chuyên đề</span>
    </section>
    ${count ? `<div class="topics">${selections.map(({ item, ids }) => topicCard(item, ids)).join("")}</div>`
      : '<div class="surface empty"><h2>Không tìm thấy câu hỏi</h2><p>Em có thể thử bộ lọc khác.</p><button class="button subtle" type="button" data-action="reset-filters">Xóa bộ lọc</button></div>'}
    <details class="exam-sources">
      <summary>Đề gốc và phân tích dạng bài</summary>
      <ul>${[...course.exams].reverse().flatMap(examReferences).map(reference =>
        `<li>${examSourceLink(reference)}
          ${reference.coverage ? `<ul class="source-coverage">${reference.coverage.map(({ sourcePart, skill }) =>
            `<li><span>${escape(sourcePart)}</span> ${escape(skill)}</li>`).join("")}</ul>` : ""}
        </li>`).join("")}</ul>
    </details>
    ${footer()}`;
}

function sessionKey(mode, item, grade, ids) {
  return mode === "exam" ? `exam:${item}` : `practice:${grade}:${item}:${ids.join(",")}`;
}

function examSourceLink(reference, label = reference.label) {
  return `<a class="exam-source" href="${escape(reference.url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
}

function examReferences(exam) {
  return exam.references ?? (exam.reference ? [exam.reference] : []);
}

function examPage() {
  const orderedExams = [...courses[state.grade].exams].sort((a, b) => examReferences(b).length - examReferences(a).length);
  return `${intro(`Đề kiểm tra Toán lớp ${state.grade}`, "Làm đề trong thời gian quy định. Sau khi nộp, em sẽ thấy điểm và lời giải chi tiết.")}
    ${gradeCards()}
    <section class="section exam-grid" aria-label="Bộ đề kiểm tra">
      ${orderedExams.map(exam => {
        const best = bestExam(exam);
        const key = sessionKey("exam", exam.id, state.grade);
        const draft = state.sessions[key];
        const label = draft ? (draft.deadline > Date.now() ? "Tiếp tục làm đề" : "Xem kết quả") : best ? "Làm lại đề" : "Bắt đầu làm đề";
        const references = examReferences(exam);
        return `<article class="exam-card">
          <span class="topic-icon violet">${icon("clipboard")}</span><h2>${exam.title}</h2><p>${exam.summary}</p>
          <div class="meta-row"><span>${icon("book", true)} ${exam.ids.length} câu</span><span>${icon("clock", true)} ${exam.minutes} phút</span></div>
          ${references.length ? `<ul class="exam-card-sources" aria-label="Các đề gốc">${references.map(reference =>
            `<li>${examSourceLink(reference)}</li>`).join("")}</ul>` : ""}
          ${best ? `<span class="best-score">Điểm cao nhất ${scoreText(best)}/10</span>` : ""}
          <button type="button" class="button primary" data-action="exam" data-id="${exam.id}">${label}</button>
        </article>`;
      }).join("")}
    </section>${footer()}`;
}

function hasGuestProgress() {
  const extra = FimathProgress.newProgress(state, FimathProgress.localProgress(readSaved()));
  return Boolean(Object.keys(extra.practice).length || extra.exams.length);
}

function accountPanel() {
  if (!cloud.enabled) return "";
  const user = cloud.user;
  const initialStatus = user ? "Đang kết nối để đồng bộ tiến độ…" : "Đăng nhập để xem kết quả luyện tập và lịch sử làm đề trên các thiết bị.";
  return `<section class="surface account-panel" id="account-panel" aria-labelledby="account-title">
    <span class="topic-icon violet">${icon("cloud")}</span>
    <div>
      <h2 id="account-title">${user ? "Đồng bộ tiến độ" : "Lưu tiến độ bằng tài khoản Google"}</h2>
      ${user ? `<p class="account-name">${escape(user.displayName || user.email || "Tài khoản Google")}</p>` : ""}
      <p role="status" data-sync-status>${escape(cloud.status || initialStatus)}</p>
      <div class="account-actions">
        ${user ? `${hasGuestProgress() ? '<button type="button" class="button primary" data-action="import-progress">Gộp tiến độ đã lưu trên máy</button>' : ""}
          <button type="button" class="button outline" data-action="retry-sync">Đồng bộ lại</button>
          <button type="button" class="button text" data-action="sign-out">Đăng xuất</button>`
          : `<button type="button" class="button primary" data-action="sign-in" ${cloud.actions ? "" : "disabled"}>${icon("user", true)} Đăng nhập bằng Google</button>`}
      </div>
    </div>
  </section>`;
}

function progressPage() {
  const stats = gradeStats();
  const recent = resultHistory();
  const details = cloud.user ? "Kết quả luyện tập và lịch sử làm đề được đồng bộ theo tài khoản. Bài đang làm lưu trên thiết bị này."
    : storageAvailable ? "Tiến độ được lưu trên trình duyệt này." : "Trình duyệt đang chặn lưu dữ liệu. Tiến độ chỉ có trong phiên hiện tại.";
  return `${intro(`Tiến độ Toán lớp ${state.grade}`, details)}
    ${accountPanel()}
    ${gradeCards()}
    <section class="section stats-grid" aria-label="Tiến độ chung">
      <article class="stat-card"><span class="topic-icon violet">${icon("book")}</span><strong>${stats.tried}/${stats.total}</strong><p>Câu luyện tập đã làm</p></article>
      <article class="stat-card"><span class="topic-icon mint">${icon("checkCircle")}</span><strong>${stats.correct}</strong><p>Câu luyện tập từng làm đúng</p></article>
      <article class="stat-card"><span class="topic-icon peach">${icon("trophy")}</span><strong>${recent.length}</strong><p>Lượt làm đề đã lưu</p></article>
    </section>
    <section class="section surface"><h2>Tiến độ theo chuyên đề</h2><div class="progress-list">
      ${courses[state.grade].topics.map(item => {
        const correct = item.practice.filter(id => state.practice[id]?.correct).length;
        return `<div class="progress-item"><strong>${item.title}</strong>${progressBar(correct, item.practice.length, item.title)}<span>${correct}/${item.practice.length} đúng</span></div>`;
      }).join("")}
    </div></section>
    <section class="section surface"><h2>Lịch sử làm đề</h2>
      ${recent.length ? `<ul class="history">${recent.map(item => `<li>
        <div><b>${escape(item.title)} · ${scoreText(item)}/10</b><br><time datetime="${new Date(item.finished).toISOString()}">${dateFormat.format(item.finished)}</time></div>
        <button class="button outline" type="button" data-action="review" data-id="${escape(item.id)}">Xem bài làm</button>
      </li>`).join("")}</ul>` : "<p>Em chưa nộp đề tổng ôn nào ở lớp này.</p>"}
    </section>${footer()}`;
}

function answerText(question) {
  return question.type === "number" ? question.display ?? formatNumber.format(question.answer) : question.answer;
}

function feedback(question, answer, withFocus = false) {
  const attempted = isAnswered(question, answer);
  const correct = isCorrect(question, answer);
  const status = correct ? "Chính xác!" : attempted ? "Chưa chính xác" : "Chưa trả lời";
  return `<div class="feedback ${correct ? "correct" : attempted ? "wrong" : ""}" ${withFocus ? 'id="feedback" tabindex="-1"' : ""}>
    <strong>${icon(correct ? "checkCircle" : attempted ? "close" : "book", true)} ${status}</strong>
    ${attempted && !correct ? `<p>Em trả lời <b>${escape(answer)}</b>.</p>` : ""}
    <p>Đáp án <b>${escape(answerText(question))}</b></p>
    <p><b>Cách giải.</b> ${escape(question.solution)}</p>
    ${question.reference ? `<p class="question-source">Nguồn dạng bài · ${examSourceLink(question.reference,
      `${question.reference.school}, ${question.reference.sourcePart}`)}</p>` : ""}
  </div>`;
}

function optionMarkup(question, selected, checked) {
  return `<div class="options" role="group" aria-label="Các đáp án">${question.options.map((option, index) => {
    const chosen = option === selected;
    const correct = checked && option === question.answer;
    const wrong = checked && chosen && !correct;
    return `<button type="button" class="option ${chosen ? "is-selected" : ""} ${correct ? "is-correct" : ""} ${wrong ? "is-wrong" : ""}" data-action="option" data-index="${index}" aria-pressed="${chosen}" ${checked ? "disabled" : ""}>
      <span class="option-marker" aria-hidden="true">${question.type === "truth" ? icon(index === 0 ? "check" : "close", true) : "ABCD"[index]}</span>
      <span>${escape(option)}</span>${correct || wrong ? `<span class="option-state">${icon(correct ? "check" : "close", true)}</span>` : ""}
    </button>`;
  }).join("")}</div>`;
}

function numberMarkup(answer, checked) {
  return `<div class="numeric">
    <label for="numeric-answer">Đáp án của em</label>
    <input id="numeric-answer" type="text" autocomplete="off" spellcheck="false" maxlength="48" placeholder="Nhập số" value="${escape(answer)}" aria-describedby="numeric-help numeric-error" ${checked ? "disabled" : ""}>
    <small id="numeric-help">Ví dụ: −3, 0,5 hoặc 1/2.</small>
    <small class="input-error" id="numeric-error" hidden>Em hãy nhập một số, phân số hoặc tỉ lệ phần trăm hợp lệ.</small>
  </div>`;
}

function answeredCount(session) {
  return session.ids.filter(id => isAnswered(questions[id], session.answers[id])).length;
}

function timerLabel(deadline) {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
}

function sessionPage(session) {
  const exam = session.mode === "exam";
  const examKind = exam && courses[session.grade].exams.find(item => item.id === session.item)?.kind;
  const examLabel = examKind === "review" ? "Ôn tập theo đề trường" : examKind ? "Luyện theo đề học kỳ" : "Kiểm tra cuối khóa";
  const page = exam ? "de-kiem-tra" : "luyen-tap";
  const question = questions[session.ids[session.index]];
  const answer = session.answers[question.id];
  const checked = Boolean(session.checked[question.id]);
  const openedHint = Boolean(session.hints[question.id]);
  const total = session.ids.length;
  const checkedCount = Object.keys(session.checked ?? {}).length;
  return `<div class="session-top">${linkButton(page, exam ? "Về bộ đề" : "Về chuyên đề", "text")}
    ${exam ? `<div class="timer">${icon("clock", true)} <span id="timer" aria-label="Thời gian còn lại">${timerLabel(session.deadline)}</span></div>` : ""}
  </div>
  <div class="session-title"><h1>${escape(session.title)}</h1><p>Lớp ${session.grade} · ${exam ? examLabel : "Luyện tập theo chuyên đề"}</p></div>
  <div class="session-grid">
    <section class="surface question-card" aria-labelledby="question-prompt">
      <div class="question-top"><strong>Câu ${session.index + 1} trên ${total}</strong><span class="badge">${formats[question.type]}</span><span class="badge level-${question.level}">${levels[question.level]}</span>${question.skill ? `<span class="badge badge-skill">${escape(question.skill)}</span>` : ""}</div>
      <h2 id="question-prompt" class="prompt" tabindex="-1">${escape(question.prompt)}</h2>
      ${question.type === "number" ? numberMarkup(answer, checked) : optionMarkup(question, answer, checked)}
      ${openedHint ? `<div id="hint-text" class="hint"><strong>${icon("bulb", true)} Gợi ý</strong><p>${escape(question.hint)}</p></div>` : ""}
      ${checked ? feedback(question, answer, true) : ""}
      <div class="session-actions">
        <button class="button outline" type="button" data-action="hint" aria-expanded="${openedHint}" ${openedHint ? 'aria-controls="hint-text"' : ""}>${icon("bulb", true)}${openedHint ? "Ẩn gợi ý" : "Xem gợi ý"}</button>
        <div>
          <button class="button outline" type="button" data-action="jump" data-index="${session.index - 1}" ${session.index === 0 ? "disabled" : ""}>Câu trước</button>
          ${!exam && !checked ? `<button id="check-answer" class="button primary" type="button" data-action="check" ${!isAnswered(question, answer) ? "disabled" : ""}>Kiểm tra đáp án</button>`
            : `<button class="button primary" type="button" data-action="${session.index < total - 1 ? "jump" : "submit"}" data-index="${session.index + 1}">${session.index < total - 1 ? "Câu tiếp theo" : exam ? "Nộp bài" : "Xem kết quả"}</button>`}
        </div>
      </div>
    </section>
    <aside class="surface palette" aria-label="Điều hướng câu hỏi">
      <h2>Danh sách câu</h2><p id="answer-count">${exam ? answeredCount(session) + " đã trả lời" : checkedCount + " đã kiểm tra"} / ${total}</p>
      ${progressBar(exam ? answeredCount(session) : checkedCount, total, exam ? "Số câu đã trả lời" : "Số câu đã kiểm tra")}
      <div class="palette-grid">
        ${session.ids.map((id, index) => {
          const answered = isAnswered(questions[id], session.answers[id]);
          return `<button type="button" class="question-jump ${index === session.index ? "is-current" : ""} ${answered ? "has-answer" : ""}" data-action="jump" data-index="${index}" data-question="${id}" aria-label="Câu ${index + 1}${answered ? ", đã trả lời" : ""}" ${index === session.index ? 'aria-current="step"' : ""}>${index + 1}</button>`;
        }).join("")}
      </div>
      <button class="button subtle" type="button" data-action="submit">${exam ? "Nộp bài" : "Kết thúc luyện tập"}</button>
    </aside>
  </div>${footer()}`;
}

function scoreText(result) {
  return formatNumber.format(Math.round(result.correct / result.ids.length * 100) / 10);
}

function resultPage(result) {
  const exam = result.mode === "exam";
  const total = result.ids.length;
  const page = exam ? "de-kiem-tra" : "luyen-tap";
  const title = exam ? "Kết quả bài kiểm tra" : "Kết quả luyện tập";
  const rows = result.ids.map((id, index) => {
    const question = questions[id];
    const answer = result.answers[id];
    const correct = isCorrect(question, answer);
    if (reviewOnlyWrong && correct) return "";
    return `<details class="review"><summary><span>${index + 1}</span><span>${escape(question.prompt)}</span>${icon("down", true)}</summary>
      <div class="review-body">${feedback(question, answer)}</div></details>`;
  }).join("");
  return `<div class="session-top">${linkButton(page, exam ? "Về bộ đề" : "Về chuyên đề", "text")}</div>
    <section class="result-hero"><div><h1>${title}</h1><p>Lớp ${result.grade} · ${escape(result.title)}</p>
      <p>${result.correct}/${total} câu đúng · ${result.unanswered} câu bỏ trống${result.reason === "time" ? " · Đã hết thời gian" : ""}</p></div>
      <span class="score">${icon("trophy")}<strong>${exam ? scoreText(result) : result.correct}</strong> / ${exam ? "10 điểm" : `${total} câu`}</span>
    </section>
    ${sectionHead("Đáp án và lời giải", "Mở từng câu để xem cách giải.")}
    <div class="result-controls" role="group" aria-label="Lọc câu đã làm">
      <button class="button ${reviewOnlyWrong ? "outline" : "subtle"}" type="button" data-action="review-filter" data-filter="all" aria-pressed="${!reviewOnlyWrong}">Tất cả câu</button>
      <button class="button ${reviewOnlyWrong ? "subtle" : "outline"}" type="button" data-action="review-filter" data-filter="wrong" aria-pressed="${reviewOnlyWrong}">Câu cần ôn lại</button>
      <button class="button outline" type="button" data-action="retry">Làm lại</button>
    </div>
    ${rows ? `<div class="review-list">${rows}</div>` : '<div class="surface empty"><h2>Em đã làm đúng tất cả các câu.</h2></div>'}
    ${footer()}`;
}

function render() {
  if (cloud.resolving && (route === "bai-lam" || route === "ket-qua")) {
    renderChrome();
    main.innerHTML = intro("Đang mở bài làm…", "Fimath đang kiểm tra tài khoản Google.");
    return;
  }
  const session = state.sessions[state.active];
  const result = state.results[state.resultId];
  if (route === "bai-lam" && session?.mode === "exam" && Date.now() >= session.deadline) {
    complete(session, "time");
    return;
  }
  if (route === "bai-lam" && session) state.grade = session.grade;
  if (route === "ket-qua" && result) state.grade = result.grade;
  renderChrome();
  const pages = {
    "tong-quan": homePage,
    "luyen-tap": practicePage,
    "de-kiem-tra": examPage,
    "tien-do": progressPage,
    "bai-lam": () => session ? sessionPage(session) : intro("Em chưa có bài đang làm", linkButton("luyen-tap", "Chọn chuyên đề")),
    "ket-qua": () => result ? resultPage(result) : intro("Chưa có kết quả để xem", linkButton("tien-do", "Xem tiến độ"))
  };
  main.innerHTML = pages[route]();
  tick();
}

function changeGrade(grade, trigger) {
  if (!gradeList.includes(grade)) return;
  const next = activeView();
  state.grade = grade;
  filters = defaultFilters();
  persist();
  if (route === "bai-lam" || route === "ket-qua") {
    go(next);
    return;
  }
  const group = trigger.closest(".sidebar") ? sidebar : main;
  const wasOpen = menuOpen;
  closeMenu(false);
  render();
  if (!wasOpen) group.querySelector(`[data-action="grade"][data-grade="${grade}"]`)?.focus({ preventScroll: true });
  else topbar.querySelector(".menu-toggle")?.focus();
}

function showDialog(title, description, label, onAccept) {
  dialogAccept = onAccept;
  dialog.innerHTML = `<form method="dialog"><h2 id="dialog-title">${title}</h2><p>${description}</p><div class="session-actions">
    <button class="button outline" value="cancel" autofocus>Hủy</button><button class="button primary" value="accept">${label}</button>
  </div></form>`;
  dialog.returnValue = "";
  dialog.showModal();
}
dialog.addEventListener("close", () => {
  const action = dialogAccept;
  dialogAccept = null;
  if (dialog.returnValue === "accept") action?.();
});

function begin(mode, item, title, ids, minutes) {
  const grade = state.grade;
  const key = sessionKey(mode, item, grade, ids);
  const enter = () => {
    if (mode === "practice" && !state.sessions[key]) {
      const previousIds = ids.filter(id => !questions[id].reference);
      const legacyIds = previousIds.filter(id => !questions[id].skill);
      const oldKey = [previousIds, legacyIds].map(list => sessionKey(mode, item, grade, list))
        .find(candidate => candidate !== key && state.sessions[candidate]);
      if (oldKey) {
        state.sessions[key] = { ...state.sessions[oldKey], key };
        delete state.sessions[oldKey];
      }
    }
    state.sessions[key] ??= {
      key, mode, item, title, ids, grade, index: 0, answers: {}, hints: {}, checked: {},
      deadline: mode === "exam" ? Date.now() + minutes * 60000 : null
    };
    state.active = key;
    persist();
    go("bai-lam");
  };
  if (mode !== "exam" || state.sessions[key]) return enter();
  showDialog(`${title} · Lớp ${grade}`,
    `Em có ${minutes} phút để làm ${ids.length} câu. Đồng hồ bắt đầu khi em chọn Bắt đầu và tiếp tục chạy nếu em rời trang. Em có thể đổi đáp án trước khi nộp bài.`,
    "Bắt đầu", enter);
}

function markPractice(question, answer) {
  state.practice[question.id] = { correct: Boolean(state.practice[question.id]?.correct || isCorrect(question, answer)) };
}

function importGuestProgress() {
  const uid = cloud.user?.uid;
  if (!uid || !hasGuestProgress()) return;
  showDialog("Gộp tiến độ đã lưu trên máy?",
    "Fimath sẽ thêm kết quả luyện tập và các đề đã nộp trên trình duyệt này vào tài khoản Google đang đăng nhập.",
    "Gộp tiến độ", () => {
      if (cloud.user?.uid !== uid) return;
      FimathProgress.merge(state, FimathProgress.localProgress(readSaved()));
      persist();
      cloud.actions.queue();
      render();
    });
}

function complete(session, reason) {
  if (!state.sessions[session.key]) return;
  if (dialog.open) {
    dialogAccept = null;
    dialog.close("time");
  }
  const finished = Date.now();
  const id = globalThis.crypto?.randomUUID?.() ?? `${finished}-${Math.random().toString(36).slice(2)}`;
  const correct = session.ids.filter(id => isCorrect(questions[id], session.answers[id])).length;
  const unanswered = session.ids.length - answeredCount(session);
  if (session.mode === "practice") for (const id of session.ids) {
    if (isAnswered(questions[id], session.answers[id])) markPractice(questions[id], session.answers[id]);
  }
  state.results[id] = {
    id, title: session.title, item: session.item, mode: session.mode, grade: session.grade,
    answers: session.answers, ids: session.ids, correct, unanswered, finished, reason
  };
  const olderPractice = Object.values(state.results).filter(item => item.mode === "practice" && item.id !== id);
  for (const entry of olderPractice) delete state.results[entry.id];
  delete state.sessions[session.key];
  state.active = null;
  state.resultId = id;
  reviewOnlyWrong = false;
  persist();
  cloud.actions?.queue();
  go("ket-qua");
}

function submit(session) {
  const exam = session.mode === "exam";
  if (exam && Date.now() >= session.deadline) return complete(session, "time");
  const left = session.ids.length - answeredCount(session);
  if (!exam && !left) return complete(session, "manual");
  showDialog(exam ? "Nộp bài kiểm tra?" : "Kết thúc lượt luyện tập?",
    `${left ? `Em còn ${left} câu chưa trả lời. ` : ""}Sau khi ${exam ? "nộp bài" : "kết thúc"}, em sẽ xem được kết quả và lời giải từng câu.`,
    exam ? "Nộp bài" : "Xem kết quả", () => complete(session, exam && Date.now() >= session.deadline ? "time" : "manual"));
}

function refreshAnswerWidgets(session, question) {
  const answer = session.answers[question.id];
  const answered = isAnswered(question, answer);
  const checkButton = document.getElementById("check-answer");
  if (checkButton) checkButton.disabled = !answered;
  for (const button of main.querySelectorAll(".option")) {
    const selected = question.options[Number(button.dataset.index)] === answer;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  }
  const jump = main.querySelector(`[data-question="${question.id}"]`);
  jump?.classList.toggle("has-answer", answered);
  jump?.setAttribute("aria-label", `Câu ${session.index + 1}${answered ? ", đã trả lời" : ""}`);
  if (session.mode === "exam") {
    const count = answeredCount(session);
    document.getElementById("answer-count").textContent = `${count} đã trả lời / ${session.ids.length}`;
    const bar = main.querySelector(".palette .progress");
    bar.setAttribute("aria-valuenow", String(count));
    bar.firstElementChild.style.width = `${count / session.ids.length * 100}%`;
  }
}

function tick() {
  if (cloud.resolving) return;
  const session = state.sessions[state.active];
  if (route !== "bai-lam" || session?.mode !== "exam") return;
  if (Date.now() >= session.deadline) {
    complete(session, "time");
    return;
  }
  const timer = document.getElementById("timer");
  if (timer) {
    timer.textContent = timerLabel(session.deadline);
    timer.parentElement.classList.toggle("is-urgent", session.deadline - Date.now() < 60000);
  }
}

function expireIfNeeded(session) {
  if (cloud.resolving || route !== "bai-lam" || session?.mode !== "exam" || Date.now() < session.deadline) return false;
  complete(session, "time");
  return true;
}

function openMenu() {
  menuOpen = true;
  document.body.classList.add("menu-open");
  topbar.querySelector(".menu-toggle")?.setAttribute("aria-expanded", "true");
  sidebar.querySelector(".brand")?.focus();
}

function closeMenu(restore = true) {
  if (!menuOpen) return;
  menuOpen = false;
  document.body.classList.remove("menu-open");
  const menu = topbar.querySelector(".menu-toggle");
  menu?.setAttribute("aria-expanded", "false");
  if (restore) menu?.focus();
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button || button.disabled) return;
  const { action, view, id, grade, index, filter } = button.dataset;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const session = state.sessions[state.active];
  if (expireIfNeeded(session)) return;
  const question = session ? questions[session.ids[session.index]] : null;
  switch (action) {
    case "view": go(view); break;
    case "grade": changeGrade(Number(grade), button); break;
    case "menu": openMenu(); break;
    case "close-menu": closeMenu(); break;
    case "practice": {
      const item = courses[state.grade].topics.find(topic => topic.id === id);
      begin("practice", id, item.title, practiceIds(item, route === "luyen-tap"));
      break;
    }
    case "exam": {
      const exam = courses[state.grade].exams.find(item => item.id === id);
      begin("exam", id, exam.title, exam.ids, exam.minutes);
      break;
    }
    case "option":
      if (!question || session.checked[question.id]) break;
      session.answers[question.id] = question.options[Number(index)];
      persist();
      refreshAnswerWidgets(session, question);
      break;
    case "hint":
      session.hints[question.id] = !session.hints[question.id];
      persist();
      render();
      main.querySelector('[data-action="hint"]')?.focus({ preventScroll: true });
      break;
    case "check":
      if (!question || session.mode !== "practice" || session.checked[question.id]
        || !isAnswered(question, session.answers[question.id])) break;
      session.checked[question.id] = true;
      markPractice(question, session.answers[question.id]);
      persist();
      cloud.actions?.queue();
      render();
      document.getElementById("feedback")?.focus();
      break;
    case "jump":
      if (!session || Number(index) < 0 || Number(index) >= session.ids.length) break;
      session.index = Number(index);
      persist();
      render();
      document.getElementById("question-prompt")?.focus();
      break;
    case "submit": if (session) submit(session); break;
    case "review":
      if (!state.results[id]) break;
      state.resultId = id;
      reviewOnlyWrong = false;
      persist();
      go("ket-qua");
      break;
    case "review-filter":
      reviewOnlyWrong = filter === "wrong";
      render();
      main.querySelector(`[data-filter="${filter}"]`)?.focus({ preventScroll: true });
      break;
    case "retry": {
      const result = state.results[state.resultId];
      if (!result) break;
      const exam = courses[result.grade].exams.find(item => item.id === result.item);
      begin(result.mode, result.item, result.title, result.ids, exam?.minutes);
      break;
    }
    case "reset-filters":
      filters = defaultFilters();
      render();
      main.querySelector('[data-filter="level"]')?.focus();
      break;
    case "account-panel": go("tien-do"); break;
    case "sign-in":
      if (!cloud.actions || cloud.user) break;
      showProgressOnSignIn = true;
      if (route !== "tien-do") go("tien-do");
      cloud.actions.signIn();
      break;
    case "sign-out": cloud.actions?.signOut(); break;
    case "retry-sync": cloud.actions?.retry(); break;
    case "import-progress": importGuestProgress(); break;
  }
});

document.addEventListener("change", event => {
  const input = event.target;
  if (!input.matches("select[data-filter]")) return;
  const name = input.dataset.filter;
  filters[name] = input.value;
  render();
  main.querySelector(`[data-filter="${name}"]`)?.focus({ preventScroll: true });
});

document.addEventListener("input", event => {
  const input = event.target;
  if (input.id !== "numeric-answer") return;
  const session = state.sessions[state.active];
  if (expireIfNeeded(session)) return;
  const question = questions[session.ids[session.index]];
  const valid = isAnswered(question, input.value);
  const error = Boolean(input.value.trim()) && !valid;
  session.answers[question.id] = input.value;
  input.setAttribute("aria-invalid", String(error));
  document.getElementById("numeric-error").hidden = !error;
  persist();
  refreshAnswerWidgets(session, question);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuOpen) closeMenu();
  if (event.key === "Enter" && event.target.id === "numeric-answer") {
    const check = document.getElementById("check-answer");
    if (check && !check.disabled) check.click();
  }
});

render();
setInterval(tick, 500);
