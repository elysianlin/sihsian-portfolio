// 兩個頁面共用的小工具

// 讀取 data 資料夾裡的 JSON
export async function loadData(name) {
  const response = await fetch(`data/${name}.json`);
  if (!response.ok) throw new Error(`data/${name}.json 讀取失敗（${response.status}）`);
  return response.json();
}

// 把文字裡的 < > & " 轉成安全的字元，資料裡寫 "p < 0.05" 也不會弄壞版面
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// 把陣列的每一筆資料用 template 變成 HTML，放進 data-list="name" 的容器
export function renderList(name, items, template) {
  const container = document.querySelector(`[data-list="${name}"]`);
  container.innerHTML = items.map(template).join("");
}

// 1 → "01"
export const twoDigits = (number) => String(number).padStart(2, "0");

// "CHEM 250L — Analytical Chemistry" → "CHEM 250L"
export const courseCode = (course) => course.split("—")[0].trim();
