// 首頁：讀取 data 資料夾的 JSON，產生跑馬燈、經歷、報告卡片、技能和課程
import { loadData, renderList, escapeHtml as esc, twoDigits, courseCode } from "./utils.js";
import { setupLayout } from "./layout.js";
import { setupContactForm } from "./contact.js";

// ---------- 每一種資料的樣板 ----------

const marqueeItem = (text) => `
  <span class="flex items-center">
    <span class="whitespace-nowrap px-5 text-[10px] uppercase tracking-[0.26em] text-background-100/90">${esc(text)}</span>
    <i class="ri-sparkling-fill text-[9px] text-accent-300"></i>
  </span>`;

const blueTag = (text) => `
  <span class="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1 text-[11px] text-secondary-900">${esc(text)}</span>`;

const courseTag = (text) => `
  <span class="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1.5 text-[11.5px] text-secondary-900">${esc(text)}</span>`;

const experienceCard = (job, index) => `
  <article class="relative sm:pl-14">
    <span class="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full border border-primary-300 bg-background-50 font-heading text-xs text-primary-600 sm:flex">${twoDigits(index + 1)}</span>
    <div class="border border-primary-200/80 bg-background-100/60 px-5 py-6 md:px-7 md:py-7">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 class="font-heading text-xl leading-snug text-foreground-950 md:text-2xl">${esc(job.role)}</h3>
          <p class="mt-1 text-[13px] text-foreground-700">${esc(job.org)}</p>
        </div>
        <div class="text-right">
          <p class="whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-foreground-600">${esc(job.period)}</p>
          <p class="mt-1 text-[10px] uppercase tracking-[0.18em] text-foreground-400">${esc(job.location)}</p>
        </div>
      </div>
      <div class="mt-4 flex flex-wrap gap-2">
        ${job.tags.map((tag) => `<span class="whitespace-nowrap rounded-full bg-accent-100 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-accent-900">${esc(tag)}</span>`).join("")}
      </div>
      <ul class="mt-5 space-y-3">
        ${job.points.map((point) => `
          <li class="flex gap-3 text-[13.5px] leading-relaxed text-foreground-700">
            <i class="ri-check-line mt-[3px] text-primary-500"></i>
            <span>${esc(point)}</span>
          </li>`).join("")}
      </ul>
    </div>
  </article>`;

const reportCard = (report, index) => `
  <a href="report.html?id=${encodeURIComponent(report.id)}" class="group relative block border border-primary-200/80 bg-background-50 transition-colors hover:border-primary-400/80">
    <div class="relative h-[220px] w-full overflow-hidden bg-secondary-100 md:h-[250px]">
      <img src="${esc(report.image)}" alt="${esc(report.imageAlt)}" title="${esc(report.title)} — lab report" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]">
      <span aria-hidden="true" class="pointer-events-none absolute h-5 w-20 border-y border-accent-400/40 bg-accent-200/70 left-4 top-4 rotate-[-8deg]"></span>
      <span class="absolute right-4 top-4 rounded-full bg-background-50/95 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-foreground-700">${twoDigits(index + 1)} / ${esc(courseCode(report.course))}</span>
    </div>
    <div class="p-5 md:p-7">
      <p class="text-[10px] uppercase tracking-[0.2em] text-primary-600">${esc(report.course)}</p>
      <h3 class="mt-2 font-heading text-2xl leading-tight text-foreground-950 md:text-[28px]">${esc(report.title)}</h3>
      <p class="mt-3 text-[13.5px] leading-relaxed text-foreground-700">${esc(report.teaser)}</p>
      <div class="mt-5">
        <p class="flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-foreground-500">
          <span class="flex h-3.5 w-3.5 items-center justify-center"><i class="ri-focus-3-line text-[11px] text-primary-500" aria-hidden="true"></i></span>
          Skills on the bench
        </p>
        <div class="mt-2.5 flex flex-wrap gap-2">
          ${report.techniques.slice(0, 4).map((skill) => `<span class="whitespace-nowrap rounded-full border border-accent-300 bg-accent-50 px-3 py-1.5 text-[11px] text-accent-900">${esc(skill)}</span>`).join("")}
        </div>
      </div>
      <div class="mt-6 flex items-center justify-between border-t border-primary-200/70 pt-4">
        <span class="text-[9px] uppercase tracking-[0.2em] text-foreground-500">${esc(report.performed)}</span>
        <span class="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-primary-600">
          Read the report
          <i class="ri-arrow-right-line transition-transform group-hover:translate-x-1"></i>
        </span>
      </div>
    </div>
  </a>`;

// 技能卡片輪流用三種底色，並且一張往左歪、一張往右歪
const cardColors = [
  "bg-accent-100 border-accent-300 text-foreground-900",
  "bg-secondary-100 border-secondary-300 text-foreground-900",
  "bg-background-50 border-background-300 text-foreground-900",
];

const skillCard = (group, index) => `
  <article class="border px-5 py-6 ${cardColors[index % cardColors.length]} ${index % 2 === 0 ? "rotate-[-1deg]" : "rotate-[0.8deg]"} transition-transform duration-300 hover:rotate-0">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-[9px] uppercase tracking-[0.22em] text-foreground-500">${esc(group.note)}</p>
        <h3 class="mt-2 font-heading text-xl leading-tight text-foreground-950">${esc(group.title)}</h3>
      </div>
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground-900/15 bg-background-50/70 text-foreground-800"><i class="${esc(group.icon)} text-base"></i></span>
    </div>
    <ul class="mt-4 space-y-2">
      ${group.items.map((item) => `
        <li class="flex gap-2 text-[12.5px] leading-relaxed">
          <i class="ri-add-line mt-[2px] text-foreground-500"></i>
          <span>${esc(item)}</span>
        </li>`).join("")}
    </ul>
  </article>`;

// ---------- 開始執行 ----------

setupLayout();
setupContactForm();

const [profile, experience, reports, skills] = await Promise.all(
  ["profile", "experience", "reports", "skills"].map(loadData)
);

// 跑馬燈放兩份一樣的內容，才能無縫循環
renderList("marquee", [1, 2], () => `<div class="flex items-center">${profile.marquee.map(marqueeItem).join("")}</div>`);
renderList("experience", experience, experienceCard);
renderList("strengths", profile.strengths, blueTag);
renderList("reports", reports, reportCard);
renderList("skills", skills, skillCard);
renderList("coursework", profile.coursework, courseTag);
document.querySelector("[data-report-count]").textContent = reports.length;

// 內容載入後頁面變長了，重新捲到網址指定的區塊（例如 index.html#projects）
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
