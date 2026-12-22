// 直接點兩下打開 HTML 時，瀏覽器會擋住 JSON 資料和 JS 模組。
// 這裡顯示提示，避免只看到一個缺內容的頁面。
if (location.protocol === "file:") {
  const note = document.createElement("p");
  note.textContent =
    "請用 VS Code 的 Live Server 打開這個網站（在 index.html 按右鍵 → Open with Live Server），報告和經歷才會出現。";
  note.style.cssText = "margin:0;padding:14px 20px;background:#5f4132;color:#fff;font-size:15px;line-height:1.6";
  document.body.prepend(note);
}
