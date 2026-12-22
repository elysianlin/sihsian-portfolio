// 聯絡表單：把填好的內容放進一封新的 email，由訪客自己的信箱寄出

const EMAIL = "lin24024@byui.edu";

export function setupContactForm() {
  const form = document.querySelector("#contact-form");
  const note = form.querySelector("[data-form-note]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const { name, email, topic, message } = Object.fromEntries(new FormData(form));
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`.replace(/\r?\n/g, "\r\n"));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    note.textContent = `Your email app should open with this message ready to send. If it doesn't, please write to ${EMAIL}.`;
    note.hidden = false;
  });
}
