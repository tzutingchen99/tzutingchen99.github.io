/* ─── Dictionary ──────────────────────────────────────────
 * Two locales: `en` (default) and `zh` (繁體中文).
 * Keys map to either textContent (data-i18n) or innerHTML (data-i18n-html).
 * ─────────────────────────────────────────────────────── */
const I18N = {
  en: {
    "strip.cv": "CV",
    "strip.name": "Lucy",
    "strip.role": "QA Engineer",
    "strip.cv_year": "CV / 2026",
    "strip.built": "HTML + CSS",
    "strip.end": "END",

    "hero.name": "Lucy",
    "hero.tag": "QA Engineer, Automation, AI-assisted Testing.",

    "meta.based.label": "Based in",
    "meta.based.value": "Taipei, TW",
    "meta.work.label": "Working at",
    "meta.work.value": "BitoPro",

    "block.about": "About",
    "about.p1":
      "QA engineer at <strong>BitoPro</strong>. Joined as an intern in 2021 and grew into the role over five years — from running test cases, to designing the automation that runs them.",
    "about.p2":
      "My day-to-day spans web, app, and API automation, k6 performance scenarios, and lately, AI-assisted tools that handle the repetitive parts of testing. I care about tests that hold up over time — ones written to assert intent, not implementation.",

    "block.stack": "Stack",
    "stack.auto.label": "Automation",
    "stack.api.label": "API & Contract",
    "stack.perf.label": "Performance",
    "stack.ai.label": "AI tooling",
    "stack.data.label": "Data",

    "block.experience": "Experience",
    "role.now": "Now",
    "role.current.title": "QA Engineer",
    "role.current.org": "BitoPro · Taipei",
    "role.current.b1": "Improved the Robot Framework test architecture.",
    "role.current.b2":
      "Designed k6 performance scenarios for the matching engine.",
    "role.current.b3":
      "Worked across teams on release quality — release checklists and sign-off rounds across web, app, and API surfaces.",
    "role.current.b4":
      "Built internal QA tools on Claude Code & MCP — spec review and automated Jenkins test runs.",
    "role.junior.title": "Junior QA Engineer",
    "role.junior.org": "BitoPro · Taipei",
    "role.junior.b1":
      "Led project testing, including the creation of test plans and error tracking.",
    "role.junior.b2":
      "Designed and implemented web and app UI automation test cases with Robot Framework.",
    "role.junior.b3":
      "Expanded test suite with regression test cases to ensure comprehensive coverage.",
    "role.junior.b4":
      "Executed tests encompassing integration and exploratory testing.",
    "role.junior.b5":
      "Implemented daily build tests in Jenkins for ongoing validation, reducing manual test efforts by approximately two hours per test case.",
    "role.intern.title": "QA Intern",
    "role.intern.org": "BitoPro · Taipei",
    "role.intern.b1":
      "Acted as a bridge between engineering departments.",
    "role.intern.b2":
      "Designed 80% of test cases for BitoEx and BitoPro web applications.",
    "role.intern.b3":
      "Executed regression tests before each new version release.",

    "block.education": "Education",
    "edu.ncnu":
      "<strong>National Chi Nan University</strong><br>B.B.A. in Information Management",

    "block.contact": "Contact",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "contact.linkedin": "LinkedIn",
    "contact.threads": "Threads",
    "contact.notes": "QA Notes",

    "export.print": "Print",
    "export.pdf": "PDF",
  },

  zh: {
    "strip.cv": "履歷",
    "strip.name": "Lucy",
    "strip.role": "QA 工程師",
    "strip.cv_year": "履歷 / 2026",
    "strip.built": "HTML + CSS",
    "strip.end": "完",

    "hero.name": "Lucy",
    "hero.tag": "QA 工程師．自動化．AI 輔助測試",

    "meta.based.label": "所在地",
    "meta.based.value": "台北",
    "meta.work.label": "任職於",
    "meta.work.value": "幣託科技 BitoPro",

    "block.about": "關於",
    "about.p1":
      "在 <strong>幣託科技 BitoPro</strong> 擔任 QA 工程師。2021 年從實習生加入，五年來一路成長到現職——從執行測試案例，到設計運行這些測試的自動化架構。",
    "about.p2":
      "日常工作橫跨 Web、App、API 的自動化測試、k6 效能情境，以及近期用 AI 輔助處理測試中比較重複的部分。我看重那些能撐得住時間的測試——驗的是意圖，不是實作細節。",

    "block.stack": "技術棧",
    "stack.auto.label": "自動化",
    "stack.api.label": "API 測試",
    "stack.perf.label": "效能測試",
    "stack.ai.label": "AI 工具",
    "stack.data.label": "資料",

    "block.experience": "經歷",
    "role.now": "至今",
    "role.current.title": "QA 工程師",
    "role.current.org": "幣託科技 BitoPro · 台北",
    "role.current.b1": "改進 Robot Framework 測試架構。",
    "role.current.b2": "為撮合引擎設計 k6 效能情境。",
    "role.current.b3":
      "跨團隊協作 release 品質把關，包含上線檢查清單與 Web / App / API 三端 sign-off。",
    "role.current.b4":
      "在 Claude Code 與 MCP 上打造內部 QA 工具——Spec 審查、自動觸發 Jenkins 測試。",
    "role.junior.title": "Junior QA 工程師",
    "role.junior.org": "幣託科技 BitoPro · 台北",
    "role.junior.b1": "主導專案測試，包含制定測試計畫與錯誤追蹤。",
    "role.junior.b2":
      "以 Robot Framework 設計並實作 Web 與 App 的 UI 自動化測試案例。",
    "role.junior.b3": "擴充回歸測試案例，補齊測試套件覆蓋廣度。",
    "role.junior.b4": "執行整合測試與探索性測試。",
    "role.junior.b5":
      "在 Jenkins 上建置每日 build 測試，每個測試案例約節省 2 小時人工驗證時間。",
    "role.intern.title": "QA 實習生",
    "role.intern.org": "幣託科技 BitoPro · 台北",
    "role.intern.b1": "擔任各工程部門之間的溝通橋樑。",
    "role.intern.b2":
      "設計 BitoEx 與 BitoPro 網站約 80% 的測試案例。",
    "role.intern.b3": "新版本上線前執行回歸測試。",

    "block.education": "學歷",
    "edu.ncnu": "<strong>國立暨南國際大學</strong><br>資訊管理學系",

    "block.contact": "聯絡方式",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "contact.linkedin": "LinkedIn",
    "contact.threads": "Threads",
    "contact.notes": "QA 筆記",

    "export.print": "列印",
    "export.pdf": "PDF",
  },
};

/* ─── Apply ─────────────────────────────────────────────── */
function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;

  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.body.dataset.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key in dict) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key in dict) el.innerHTML = dict[key];
  });

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.setAttribute("aria-current", isActive ? "true" : "false");
  });

  updateDurations(lang);
}

/* ─── Duration calc (yrs / months between two YYYY-MM) ───── */
function monthsBetween(startISO, endISO) {
  const [sy, sm] = startISO.split("-").map(Number);
  const end = endISO ? endISO.split("-").map(Number) : null;
  const now = end ? { y: end[0], m: end[1] } : (() => {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1 };
  })();
  return Math.max(0, (now.y - sy) * 12 + (now.m - sm));
}

function formatDuration(months, lang) {
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  if (lang === "zh") {
    if (yrs === 0) return `${mos} 個月`;
    if (mos === 0) return `${yrs} 年`;
    return `${yrs} 年 ${mos} 個月`;
  }
  if (yrs === 0) return `${mos} mos`;
  if (mos === 0) return yrs === 1 ? `1 yr` : `${yrs} yrs`;
  const yrLabel = yrs === 1 ? "yr" : "yrs";
  return `${yrs} ${yrLabel} ${mos} mos`;
}

function updateDurations(lang) {
  document.querySelectorAll(".role__duration").forEach((el) => {
    const start = el.dataset.start;
    if (!start) return;
    const end = el.dataset.end || null;
    const months = monthsBetween(start, end);
    el.textContent = formatDuration(months, lang);
  });
}

/* ─── Detect initial language ───────────────────────────── */
function detectLang() {
  const saved = localStorage.getItem("cv-lang");
  if (saved === "en" || saved === "zh") return saved;

  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("zh")) return "zh";
  return "en";
}

/* ─── Theme ─────────────────────────────────────────────── */
function applyTheme(theme) {
  if (theme !== "light" && theme !== "dark") theme = "light";
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll(".theme__btn").forEach((btn) => {
    btn.setAttribute(
      "aria-current",
      btn.dataset.theme === theme ? "true" : "false"
    );
  });
}

function currentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/* ─── Init ──────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  applyLang(detectLang());
  applyTheme(currentTheme()); // theme already set by inline script — sync button state

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      localStorage.setItem("cv-lang", lang);
      applyLang(lang);
    });
  });

  document.querySelectorAll(".theme__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.theme;
      localStorage.setItem("cv-theme", theme);
      applyTheme(theme);
    });
  });

  document.querySelectorAll(".export__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.export;
      if (action === "print") window.print();
      else if (action === "pdf") downloadPdf();
    });
  });
});

function downloadPdf() {
  if (typeof html2pdf === "undefined") {
    alert("PDF library is still loading, please try again in a moment.");
    return;
  }
  const lang = document.body.dataset.lang || "en";
  const filename = lang === "zh" ? "lucy-cv-zh.pdf" : "lucy-cv-en.pdf";

  // PDF 一律走 light theme，避免暗色背景被截進去
  const prevTheme = document.documentElement.dataset.theme;
  document.documentElement.dataset.theme = "light";

  const opts = {
    margin: 8,
    filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: getComputedStyle(document.documentElement)
        .getPropertyValue("--paper")
        .trim() || "#f5f3ea",
      ignoreElements: (el) =>
        !!(el.classList && (
          el.classList.contains("lang") ||
          el.classList.contains("theme") ||
          el.classList.contains("export")
        )),
    },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["css", "legacy"] },
  };

  html2pdf()
    .set(opts)
    .from(document.querySelector(".grid"))
    .save()
    .then(() => {
      document.documentElement.dataset.theme = prevTheme;
    })
    .catch((e) => {
      document.documentElement.dataset.theme = prevTheme;
      console.error("PDF generation failed", e);
      alert("PDF generation failed: " + (e.message || e));
    });
}
