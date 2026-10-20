import { useState } from "react";
import type { FormEvent } from "react";
import SectionHeading from "@/components/base/SectionHeading";
import { profile } from "@/mocks/profile";

const FORM_URL = "https://readdy.ai/api/form/dbbdi9oe6r8a4628bokg";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const payload = new FormData(form);

    const trap = payload.get("contact_alt");
    if (typeof trap === "string" && trap.trim() !== "") {
      payload.delete("contact_alt");
      setStatus("success");
      setFormError("");
      form.reset();
      return;
    }
    payload.delete("contact_alt");

    setStatus("submitting");
    setFormError("");

    try {
      const body = new URLSearchParams();
      payload.forEach((value, key) => {
        if (typeof value === "string") body.append(key, value);
      });

      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      const responseText = await response.text();
      let parsed: { code?: string; meta?: { message?: string; detail?: string }; message?: string } | null = null;
      try {
        parsed = JSON.parse(responseText) as typeof parsed;
      } catch {
        parsed = null;
      }

      const serverMessage =
        parsed?.meta?.message || parsed?.meta?.detail || parsed?.message || responseText.slice(0, 180);
      const isSpam = typeof serverMessage === "string" && serverMessage.toLowerCase().includes("spam");

      if (response.ok && parsed?.code === "OK" && !isSpam) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setFormError(
          serverMessage && serverMessage.length < 160
            ? serverMessage
            : "Something went wrong while sending your message. Please try again, or email me directly."
        );
      }
    } catch {
      setStatus("error");
      setFormError("The message could not be sent — please check your connection and try again.");
    }
  };

  return (
    <section id="contact" className="relative w-full bg-secondary-50 py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 stripe-blue opacity-60" />
      <div className="w-full px-4 pb-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Say hello —
                  <br />
                  <span className="italic">I answer my email</span>.
                </>
              }
              description="Research openings, lab positions, tutoring, or a question about one of the reports: all welcome."
            />

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 border border-primary-200/80 bg-background-50 px-5 py-4 transition-colors hover:border-primary-400"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-100 text-secondary-800">
                  <i className="ri-mail-line" />
                </span>
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-foreground-500">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-[14px] text-foreground-900">
                    {profile.email}
                  </span>
                </span>
              </a>

              <a
                href={`tel:${profile.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-4 border border-primary-200/80 bg-background-50 px-5 py-4 transition-colors hover:border-primary-400"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-900">
                  <i className="ri-phone-line" />
                </span>
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-foreground-500">
                    Phone
                  </span>
                  <span className="mt-1 block text-[14px] text-foreground-900">{profile.phone}</span>
                </span>
              </a>

              <div className="flex items-center gap-4 border border-primary-200/80 bg-background-50 px-5 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background-200 text-foreground-800">
                  <i className="ri-map-pin-line" />
                </span>
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-foreground-500">
                    Where
                  </span>
                  <span className="mt-1 block text-[14px] text-foreground-900">
                    {profile.location} · {profile.school}
                  </span>
                </span>
              </div>
            </div>

            <p className="mt-6 font-script text-xl text-primary-600">
              usually replies within one business day
            </p>
          </div>

          <div className="border border-primary-200 bg-background-50 p-5 md:p-8">
            <form
              id="portfolio-contact-form"
              data-readdy-form
              onSubmit={handleSubmit}
              className="box-border w-full"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[9px] uppercase tracking-[0.22em] text-foreground-600"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="box-border w-full rounded-md border border-primary-200 bg-background-50 px-3 py-2.5 text-sm text-foreground-950 outline-none transition-colors placeholder:text-foreground-400 focus:border-primary-400"
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[9px] uppercase tracking-[0.22em] text-foreground-600"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="box-border w-full rounded-md border border-primary-200 bg-background-50 px-3 py-2.5 text-sm text-foreground-950 outline-none transition-colors placeholder:text-foreground-400 focus:border-primary-400"
                  />
                </div>
              </div>

              <div className="mt-4 min-w-0">
                <label
                  htmlFor="contact-topic"
                  className="mb-1.5 block text-[9px] uppercase tracking-[0.22em] text-foreground-600"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  defaultValue="Research or internship"
                  className="box-border w-full rounded-md border border-primary-200 bg-background-50 px-3 py-2.5 text-sm text-foreground-950 outline-none transition-colors focus:border-primary-400"
                >
                  <option value="Research or internship">Research or internship</option>
                  <option value="Laboratory position">Laboratory position</option>
                  <option value="Tutoring">Tutoring</option>
                  <option value="Question about a report">Question about a report</option>
                  <option value="Something else">Something else</option>
                </select>
              </div>

              <div className="mt-4 min-w-0">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[9px] uppercase tracking-[0.22em] text-foreground-600"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={500}
                  rows={6}
                  placeholder="A short note about what you have in mind (500 characters max)"
                  className="box-border w-full resize-none rounded-md border border-primary-200 bg-background-50 px-3 py-2.5 text-sm leading-relaxed text-foreground-950 outline-none transition-colors placeholder:text-foreground-400 focus:border-primary-400"
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-alt" className="field-ghost-label">
                  Company reference
                </label>
                <input
                  id="contact-alt"
                  name="contact_alt"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  readOnly
                  className="field-ghost"
                />
              </div>

              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-relaxed text-foreground-500">
                  Your details are only used to reply to this message.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-7 py-3.5 text-[10px] uppercase tracking-[0.22em] text-background-50 transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-sm" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send message
                      <i className="ri-arrow-right-line text-sm" />
                    </>
                  )}
                </button>
              </div>

              {status === "success" && (
                <p className="mt-4 flex items-start gap-2 border border-secondary-300 bg-secondary-50 px-4 py-3 text-[12.5px] leading-relaxed text-secondary-900">
                  <i className="ri-checkbox-circle-line mt-[1px]" />
                  Thank you — your message is on its way. I will get back to you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 flex items-start gap-2 border border-accent-400 bg-accent-50 px-4 py-3 text-[12.5px] leading-relaxed text-accent-900">
                  <i className="ri-error-warning-line mt-[1px]" />
                  {formError || "The message could not be sent. Please try again."}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}