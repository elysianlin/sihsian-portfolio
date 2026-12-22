// 報告頁：依照網址的 ?id= 找出是哪一篇，再把資料填進 report.html
import { loadData, renderList, escapeHtml as esc, twoDigits, courseCode } from "./utils.js";
import { setupLayout } from "./layout.js";

const learningItem = (text, index) => `
  <li class="flex items-start gap-4">
    <span class="mt-[2px] flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-300 bg-background-50 font-heading text-[11px] text-primary-600">${twoDigits(index + 1)}</span>
    <p class="text-[15px] leading-[1.85] text-foreground-800">${esc(text)}</p>
  </li>`;

const techniqueTag = (text) => `
  <span class="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-secondary-300 bg-background-50 px-3 py-1.5 text-[11.5px] text-secondary-900"><i class="ri-flask-line text-accent-700" aria-hidden="true"></i>${esc(text)}</span>`;

const relatedCard = (report) => `
  <a href="report.html?id=${encodeURIComponent(report.id)}" class="group flex items-center gap-4 border border-primary-200/80 bg-background-50 px-4 py-4 transition-colors hover:border-primary-400">
    <div class="h-16 w-20 shrink-0 overflow-hidden bg-secondary-100">
      <img src="${esc(report.image)}" alt="${esc(report.imageAlt)}" title="${esc(report.title)}" class="h-full w-full object-cover object-top">
    </div>
    <div class="min-w-0">
      <p class="text-[9px] uppercase tracking-[0.18em] text-primary-600">${esc(courseCode(report.course))}</p>
      <p class="mt-1 truncate font-heading text-lg text-foreground-950">${esc(report.title)}</p>
    </div>
    <i class="ri-arrow-right-line ml-auto shrink-0 text-foreground-500 transition-transform group-hover:translate-x-1"></i>
  </a>`;

const notFound = `
  <div class="flex items-center justify-center px-4 py-24">
    <div class="max-w-md border border-primary-200 bg-background-50 px-8 py-10 text-center">
      <p class="font-script text-2xl text-primary-600">nothing on this page</p>
      <h1 class="mt-2 font-heading text-3xl text-foreground-950">Report not found</h1>
      <p class="mt-3 text-sm leading-relaxed text-foreground-700">This report may have been renamed. Head back to the project list to see every write-up currently published.</p>
      <a href="index.html#projects" class="mt-6 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-background-50">All lab reports <i class="ri-arrow-right-line"></i></a>
    </div>
  </div>`;

function showReport(report, reports) {
  document.title = `${report.title} — Sih-Sian Lin`;

  // data-field="title" 的元素填入 report.title，以此類推
  const fields = { ...report, code: courseCode(report.course) };
  document.querySelectorAll("[data-field]").forEach((element) => {
    element.textContent = fields[element.dataset.field];
  });

  const image = document.querySelector("[data-image]");
  image.src = report.image;
  image.alt = report.imageAlt;
  image.title = `${report.title} — laboratory report`;

  // 還沒有 PDF 的報告，就把按鈕藏起來
  document.querySelectorAll("[data-pdf-link]").forEach((link) => {
    if (report.pdf) link.href = report.pdf;
    else link.hidden = true;
  });

  renderList("learnings", report.learnings, learningItem);
  renderList("techniques", report.techniques, techniqueTag);
  renderList("related", reports.filter((other) => other.id !== report.id).slice(0, 2), relatedCard);
}

// ---------- 開始執行 ----------

setupLayout();

const reports = await loadData("reports");
const id = new URLSearchParams(location.search).get("id");
const report = reports.find((item) => item.id === id);

if (report) showReport(report, reports);
else document.querySelector("[data-report]").innerHTML = notFound;
