"use client";

import { useState } from "react";
import { person } from "@/lib/site";
import { GitHubIcon, Icon, LinkedInIcon } from "./icons";
import SectionHead from "./SectionHead";

const contactItems = [
  {
    label: "Email",
    value: person.email,
    href: `mailto:${person.email}`,
    icon: <Icon name="mail" className="w-[23px] h-[23px]" />,
  },
  {
    label: "Phone / WhatsApp",
    value: person.phoneDisplay,
    href: person.phoneHref,
    icon: <Icon name="phone" className="w-[23px] h-[23px]" />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mirfan120",
    href: person.linkedin,
    external: true,
    icon: <LinkedInIcon className="w-[23px] h-[23px]" />,
  },
  {
    label: "GitHub",
    value: "github.com/irfan241",
    href: person.github,
    external: true,
    icon: <GitHubIcon className="w-[23px] h-[23px]" />,
  },
  {
    label: "Location",
    value: person.location,
    icon: <Icon name="pin" className="w-[23px] h-[23px]" />,
  },
];

const inputClass =
  "w-full border-[1.5px] border-line rounded-[13px] bg-bg text-ink px-4 py-[13px] text-[15.5px] min-h-[50px] focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)]";
const labelClass = "block font-bold text-[14.5px] mb-2 text-ink-2";

export default function Contact() {
  const [status, setStatus] = useState(null); // { type: "ok" | "err", text }

  // Static site: the form composes a prefilled email in the visitor's own
  // email app (mailto). There is no fake backend "message sent" claim.
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const subject = String(form.get("subject") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setStatus({
        type: "err",
        text: "Please fill in all fields so I can reply to you properly.",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: "err",
        text: "That email address doesn't look complete — please check it and try again.",
      });
      return;
    }

    const body = `${message}\n\n— ${name} (${email})`;
    const href = `mailto:${person.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatus({
      type: "ok",
      text: `Opening your email app with the message ready — just press send there. If nothing opens, email me directly at ${person.email}.`,
    });
    window.location.href = href;
  }

  return (
    <section id="contact" aria-labelledby="contact-h" className="section-pad bg-soft">
      <div className="wrap">
        <SectionHead kicker="Contact" id="contact-h" title="Let's talk data">
          I&apos;m open to Data Analyst roles, internships and freelance analytics work — in
          Lahore, elsewhere in Pakistan, or remote. The fastest way to reach me is email or
          LinkedIn.
        </SectionHead>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-11 lg:gap-[52px] items-start">
          <div className="grid gap-3.5 mt-2">
            {contactItems.map((item) => {
              const inner = (
                <>
                  <span className="w-12 h-12 flex-none rounded-[14px] bg-accent-soft text-accent grid place-items-center">
                    {item.icon}
                  </span>
                  <span>
                    <small className="block text-muted text-[13px] font-semibold">
                      {item.label}
                    </small>
                    <b className="text-ink text-base break-words">{item.value}</b>
                  </span>
                </>
              );
              const className =
                "flex gap-4 items-center bg-surface border border-line rounded-2xl px-5 py-[18px] no-underline shadow-card-sm transition duration-200";
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener" } : {})}
                  className={`${className} hover:border-accent hover:-translate-y-0.5`}
                >
                  {inner}
                </a>
              ) : (
                <div key={item.label} className={className}>
                  {inner}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-surface border border-line rounded-3xl px-[22px] py-[26px] md:p-8 shadow-card-sm"
          >
            <h3 className="text-[21px] mb-1.5">Send me a message</h3>
            <p className="text-muted text-[15px] mb-6">
              Fill this in and it will open your email app with the message ready to send to me.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="mb-[18px]">
                <label htmlFor="fName" className={labelClass}>
                  Your name
                </label>
                <input
                  id="fName"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Ahmed Khan"
                  required
                  className={inputClass}
                />
              </div>
              <div className="mb-[18px]">
                <label htmlFor="fEmail" className={labelClass}>
                  Your email
                </label>
                <input
                  id="fEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mb-[18px]">
              <label htmlFor="fSubject" className={labelClass}>
                Subject
              </label>
              <input
                id="fSubject"
                name="subject"
                type="text"
                placeholder="e.g. Data Analyst opportunity"
                required
                className={inputClass}
              />
            </div>

            <div className="mb-[18px]">
              <label htmlFor="fMsg" className={labelClass}>
                Message
              </label>
              <textarea
                id="fMsg"
                name="message"
                placeholder="Tell me about the role or project…"
                required
                className={`${inputClass} min-h-[132px] resize-y`}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full justify-center">
              Compose Email
              <Icon name="send" className="w-[18px] h-[18px]" />
            </button>

            {status ? (
              <p
                role="status"
                aria-live="polite"
                className={
                  status.type === "ok"
                    ? "mt-4 rounded-[13px] px-4 py-3.5 text-[14.5px] bg-accent-soft text-ink-2"
                    : "mt-4 rounded-[13px] px-4 py-3.5 text-[14.5px] bg-red-50 text-red-800 border border-red-200 dark:bg-[#3a1420] dark:text-red-300 dark:border-red-900"
                }
              >
                {status.text}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
