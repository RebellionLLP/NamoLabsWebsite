"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  CONTACT_EMAIL,
  FOUNDED,
  LOCATION,
  careerAreas,
  careerProcessSteps,
  careerTrackOptions,
  principles,
} from "@/lib/site-content";
import { Arrow, Btn, Lines, Plate, Reveal, openContact } from "./ui";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

const inputBase =
  "min-h-[48px] w-full border-b border-char/55 bg-transparent px-0 py-2.5 text-[16px] leading-[1.4] text-char placeholder:text-char/45 transition-colors focus:border-rb focus:outline-none";

function ErrorIcon() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" fill="none">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.5v4M8 11.2v.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export default function CareersView() {
  const uid = useId();
  const [selectedArea, setSelectedArea] = useState<string>(careerTrackOptions[0]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [announcement, setAnnouncement] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Progressive enhancement: show confirmation if redirected after a non-JS POST.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("submitted") === "1") {
      setStatus({ kind: "ok" });
      history.replaceState(null, "", `${window.location.pathname}#apply`);
    }
  }, []);

  // Synchronize aria-invalid and aria-describedby with native :user-invalid
  // (with graceful fallback for browsers without :user-invalid support).
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("selector(:user-invalid)");

    const dirtyState = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const queueAnnouncement = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\*/g, "").trim();
      const errorText = errorEl.textContent?.replace(/\s+/g, " ").trim() || "";
      const message = labelText ? `${labelText}: ${errorText}` : errorText;

      if (announceTimer) clearTimeout(announceTimer);
      setAnnouncement("");
      announcedField = el;
      announceTimer = setTimeout(() => setAnnouncement(message), 500);
    };

    const syncField = (target: EventTarget | null, shouldAnnounce = false, forceInvalid?: boolean) => {
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (target.type === "radio" || target.name === "website_hp") return;

      let invalid = false;
      if (typeof forceInvalid === "boolean") {
        invalid = forceInvalid;
      } else if (supportsUserInvalid) {
        invalid = target.matches(":user-invalid");
      } else {
        const state = dirtyState.get(target);
        invalid = Boolean(state?.interacted && state?.blurred && !target.validity.valid);
      }

      if (!supportsUserInvalid) {
        target.classList.toggle("user-invalid-fallback", invalid);
      }

      if (invalid) {
        if (shouldAnnounce && !announced.has(target)) {
          queueAnnouncement(target);
          announced.add(target);
        }
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
      } else if (flagged.has(target) || target.getAttribute("aria-invalid") !== "true") {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedField === target) {
          if (announceTimer) clearTimeout(announceTimer);
          setAnnouncement("");
        }
      }
    };

    // Start every validated control at aria-invalid="false" to prevent premature screen-reader announcements.
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type='radio']), textarea").forEach((el) => {
      if (el.name !== "website_hp") syncField(el, false, false);
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (target instanceof HTMLElement) {
        const state = dirtyState.get(target) || { interacted: false, blurred: false };
        state.blurred = true;
        dirtyState.set(target, state);
      }
      syncField(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLElement) {
        const state = dirtyState.get(target) || { interacted: false, blurred: false };
        state.interacted = true;
        dirtyState.set(target, state);
      }
      if (target instanceof HTMLElement && target.hasAttribute("aria-invalid")) {
        syncField(target, false);
      }
    };

    const onChange = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLElement) {
        const state = dirtyState.get(target) || { interacted: false, blurred: false };
        state.interacted = true;
        state.blurred = true;
        dirtyState.set(target, state);
      }
      syncField(target, true);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLElement) {
        dirtyState.set(target, { interacted: true, blurred: true });
        announced.add(target);
      }
      syncField(target, false, true);
    };

    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type='radio']), textarea").forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove("user-invalid-fallback");
          if (el.name !== "website_hp") syncField(el, false, false);
        });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset);

    return () => {
      if (announceTimer) clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset);
    };
  }, []);

  function pickArea(label: string) {
    setSelectedArea(label);
    const applySection = document.getElementById("apply");
    applySection?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true });
    }, 350);
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const fd = new FormData(form);
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(fd.get("name") || "").trim(),
          email: String(fd.get("email") || "").trim(),
          area: String(fd.get("area") || selectedArea).trim(),
          location: String(fd.get("location") || "").trim(),
          portfolio: String(fd.get("portfolio") || "").trim(),
          message: String(fd.get("message") || "").trim(),
          website_hp: String(fd.get("website_hp") || "").trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Unable to send your application.");
      }
      setStatus({ kind: "ok" });
      form.reset();
      setSelectedArea(careerTrackOptions[0]);
      setTimeout(() => statusRef.current?.focus(), 50);
    } catch (err) {
      setStatus({
        kind: "error",
        message: `${err instanceof Error ? err.message : "Unable to send your application."} You can also email us directly at ${CONTACT_EMAIL}.`,
      });
    }
  }

  const nameId = `${uid}-name`;
  const nameErrorId = `${uid}-name-error`;
  const emailId = `${uid}-email`;
  const emailHintId = `${uid}-email-hint`;
  const emailErrorId = `${uid}-email-error`;
  const locationId = `${uid}-location`;
  const portfolioId = `${uid}-portfolio`;
  const portfolioHintId = `${uid}-portfolio-hint`;
  const portfolioErrorId = `${uid}-portfolio-error`;
  const messageId = `${uid}-message`;
  const messageHintId = `${uid}-message-hint`;
  const messageErrorId = `${uid}-message-error`;
  const consentId = `${uid}-consent`;
  const consentErrorId = `${uid}-consent-error`;

  return (
    <div className="bg-char text-white">
      {/* ── Opening frame ── */}
      <section className="relative overflow-hidden bg-char">
        <div className="relative min-h-[540px] lg:min-h-[680px]">
          <div className="absolute inset-0">
            <Plate
              kind="lab"
              seed={23}
              w={1800}
              h={900}
              priority
              sizes="(min-width: 1024px) 100vw, 450px"
              className="grain h-full w-full opacity-45"
              alt="Monochrome wave interference pattern"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-char/75 via-char/60 to-char" />
          </div>

          {/* Hairline architectural grid */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            <span className="absolute left-[62.5%] top-0 h-full w-px bg-white/20" />
            <span className="absolute left-0 top-[24%] h-px w-full bg-white/20" />
          </div>

          {/* Top-left wordmark */}
          <div className="relative z-10 px-5 pt-6 md:px-8 md:pt-8">
            <Link href="/" aria-label="Rebellion home" className="inline-block text-rb transition-opacity hover:opacity-85">
              <span className="logo-name w-[132px] sm:w-[176px] lg:w-[240px]" />
            </Link>
          </div>

          {/* Main hero content */}
          <div className="relative z-10 grid gap-10 px-5 pb-16 pt-24 md:px-8 lg:grid-cols-[62.5%_1fr] lg:items-end lg:gap-0 lg:pb-20 lg:pt-36">
            <div className="lg:pr-12">
              <p className="label text-rb">Careers · Open Applications</p>
              <Lines
                as="h1"
                id="careers-title"
                lines={["Build systems", "that work where", "it matters."]}
                className="display mt-5 text-[clamp(36px,4.8vw,76px)] text-white"
              />
            </div>

            <div className="lg:pl-8">
              <div className="label flex items-center justify-between border-b border-white/20 pb-3 text-white/60">
                <span>{LOCATION}</span>
                <span>Est.{FOUNDED}</span>
              </div>
              <p className="mt-5 max-w-[420px] text-[12px] leading-[1.7] text-white/80">
                Rebellion is an engineering and product group building platforms across fintech, climate, blockchain,
                payments and applied research — including TierraTrace and BluPay. We don&apos;t list fixed openings
                today, but we always read thoughtful open applications from strong builders.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn href="#apply">Submit open application</Btn>
                <Btn tone="light" href="/about">
                  About Rebellion
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hiring stance & focus areas ── */}
      <section className="bg-paper px-5 py-16 text-char md:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[37.5%_1fr] lg:gap-12">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="label text-[#9E2B18]">How We Hire</p>
              <Lines
                id="careers-areas-title"
                lines={["One team,", "four active", "practices."]}
                className="display mt-4 text-[clamp(28px,3.2vw,52px)] text-char"
              />
            </div>

            <Reveal className="cut bg-char p-6 text-white md:p-7">
              <p className="label text-rb">Current Status</p>
              <p className="display mt-3 text-[19px] leading-[1.1] text-white">Open applications only</p>
              <p className="mt-3 text-[11.5px] leading-[1.7] text-white/75">
                We have no fixed role listings open right now. We grow deliberately and keep an open door for
                engineers, researchers and product builders whose work matches the problems we solve.
              </p>
            </Reveal>
          </div>

          <div className="space-y-8">
            <div className="space-y-4 text-[12.5px] leading-[1.8] text-char/85">
              <p>
                We operate as a single technical team shipping both partner infrastructure and our own products.
                People who do well here care about fundamentals — security, reliability under real-world constraints,
                clear writing and staying accountable for what goes into production.
              </p>
              <p>
                Select an area below to jump straight to the open application form, or send a general note if your
                work spans disciplines.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {careerAreas.map((area, i) => (
                <li key={area.id}>
                  <Reveal
                    delay={i * 0.06}
                    className="cut-br flex h-full flex-col justify-between bg-concrete/65 p-6 text-char [--c:28px] md:p-7"
                  >
                    <div>
                      <h3 className="display text-[20px] text-char">{area.label}</h3>
                      <p className="mt-3 text-[12px] leading-[1.7] text-char/80">{area.summary}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-char/15">
                      <button
                        type="button"
                        onClick={() => pickArea(area.label)}
                        className="label group inline-flex min-h-[36px] items-center gap-3 text-char transition-colors hover:text-[#9E2B18]"
                      >
                        <span>Apply for {area.label}</span>
                        <Arrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Review process & principles ── */}
      <section className="bg-char px-5 py-16 text-white md:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="label text-rb">Application Process</p>
            <Lines
              id="careers-process-title"
              lines={["Direct review,", "no black box."]}
              className="display mt-4 text-[clamp(28px,3.2vw,52px)] text-white"
            />
          </div>
          <p className="max-w-md text-[12px] leading-[1.7] text-white/70">
            Every open application goes directly to the engineering group. When a mutual fit exists, we move through
            three straightforward steps.
          </p>
        </div>

        <ol className="mt-8 grid gap-3 md:grid-cols-3">
          {careerProcessSteps.map((item, i) => (
            <li key={item.step}>
              <Reveal
                delay={i * 0.07}
                className="cut blueprint flex h-full min-h-[210px] flex-col justify-between border border-white/15 bg-char p-6"
              >
                <span className="label text-rb">{item.step}</span>
                <div className="mt-8">
                  <h3 className="display text-[20px] text-white">{item.title}</h3>
                  <p className="mt-3 text-[12px] leading-[1.7] text-white/75">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Grounding principles strip */}
        <div className="mt-12 border-t border-white/15 pt-10">
          <p className="label text-white/55">What We Hold Ourselves To</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title} className="border-l border-rb/60 pl-4">
                <h3 className="display text-[15px] text-white">{p.title}</h3>
                <p className="mt-2 text-[11.5px] leading-[1.65] text-white/70">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Open Application form (generous bottom padding for shared notched Footer) ── */}
      <section id="apply" className="scroll-mt-6 bg-concrete px-5 pb-32 pt-16 text-char md:px-8 lg:pb-40 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[37.5%_1fr] lg:gap-12">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <p className="label text-[#9E2B18]">Open Application</p>
              <Lines
                id="apply-title"
                lines={["Tell us what", "you want to", "build."]}
                className="display mt-4 text-[clamp(28px,3.2vw,52px)] text-char"
              />
              <p className="mt-6 max-w-sm text-[12px] leading-[1.75] text-char/85">
                Skip the boilerplate cover letter. Share links to things you&apos;ve built, written or shipped, and a
                concise note on what kind of engineering or research work you want to take on next.
              </p>
            </div>

            <div className="space-y-4 border-t border-char/20 pt-6">
              <div>
                <p className="label text-char/80">Prefer email?</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Open%20Application%20%E2%80%94%20Rebellion`}
                  className="mt-2 inline-block text-[13px] font-medium text-char underline decoration-rb underline-offset-4 hover:text-[#9E2B18]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => openContact("Careers")}
                  className="label inline-flex min-h-[36px] items-center gap-3 text-char underline-offset-4 hover:text-[#9E2B18] hover:underline"
                >
                  <span>Have a quick question? Open contact drawer</span>
                  <Arrow className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          <div className="cut-br bg-paper p-6 text-char [--c:40px] md:p-10">
            {/* Single polite live region for deferred post-blur field error announcements */}
            <div aria-live="polite" className="visually-hidden">
              {announcement}
            </div>

            {status.kind === "ok" ? (
              <div
                ref={statusRef}
                role="status"
                tabIndex={-1}
                className="space-y-5 py-6 focus:outline-none"
              >
                <p className="label text-[#9E2B18]">Application Received</p>
                <h3 className="display text-[clamp(24px,2.8vw,38px)] text-char">
                  Thanks for writing to Rebellion.
                </h3>
                <p className="max-w-lg text-[12.5px] leading-[1.75] text-char/85">
                  Your open application has been sent to our team. We read submissions directly and will reach out if
                  there is a fit with current or upcoming work.
                </p>
                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setStatus({ kind: "idle" })}
                    className="label inline-flex min-h-[44px] items-center gap-4 bg-char px-4 text-white transition-colors hover:bg-rb"
                  >
                    <span>Send another application</span>
                    <Arrow className="h-3 w-3" />
                  </button>
                  <Btn tone="light" href="/products" className="min-h-[44px] ring-1 ring-char/20">
                    Explore our work
                  </Btn>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                action="/api/careers/apply"
                method="POST"
                onSubmit={submit}
                aria-labelledby="apply-title"
                className="flex flex-col gap-7"
              >
                {/* Honeypot field hidden from visual users and assistive technologies */}
                <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0">
                  <label htmlFor={`${uid}-website-hp`}>Leave this field blank</label>
                  <input id={`${uid}-website-hp`} name="website_hp" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {/* Full name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={nameId} className="label text-char">
                    Full name <span aria-hidden="true" className="text-rb-deep">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    enterKeyHint="next"
                    data-error={nameErrorId}
                    className={inputBase}
                  />
                  <p id={nameErrorId} className="field-error items-start gap-2 pt-1 text-[12px] text-[#b42318]">
                    <ErrorIcon />
                    <span>Error: Enter your full name.</span>
                  </p>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={emailId} className="label text-char">
                    Email address <span aria-hidden="true" className="text-rb-deep">*</span>
                  </label>
                  <span id={emailHintId} className="text-[11.5px] leading-[1.5] text-char/70">
                    Format: you@example.com
                  </span>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-describedby={emailHintId}
                    data-error={emailErrorId}
                    className={inputBase}
                  />
                  <p id={emailErrorId} className="field-error items-start gap-2 pt-1 text-[12px] text-[#b42318]">
                    <ErrorIcon />
                    <span>Error: Enter an email address in the format you@example.com.</span>
                  </p>
                </div>

                {/* Focus area (5 mutually exclusive choices -> visible radio fieldset) */}
                <fieldset className="flex flex-col">
                  <legend className="label mb-3 text-char">Area of interest</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {careerTrackOptions.map((option, idx) => {
                      const radioId = `${uid}-area-${idx}`;
                      const checked = selectedArea === option;
                      return (
                        <div key={option} className="relative flex">
                          <input
                            id={radioId}
                            type="radio"
                            name="area"
                            value={option}
                            checked={checked}
                            onChange={() => setSelectedArea(option)}
                            className="peer sr-only"
                          />
                          <label
                            htmlFor={radioId}
                            className={`flex min-h-[48px] w-full cursor-pointer items-center gap-3 border px-3.5 py-2.5 text-[12px] transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rb ${
                              checked
                                ? "border-char bg-char text-white"
                                : "border-char/35 bg-transparent text-char hover:border-char"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`grid h-4 w-4 shrink-0 place-items-center border ${
                                checked ? "border-rb bg-rb" : "border-char/55"
                              }`}
                            >
                              {checked && <span className="h-1.5 w-1.5 bg-white" />}
                            </span>
                            <span>{option}</span>
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={locationId} className="label text-char">
                    Location / timezone <span className="text-char/70">(optional)</span>
                  </label>
                  <input
                    id={locationId}
                    name="location"
                    type="text"
                    maxLength={120}
                    autoComplete="address-level2"
                    enterKeyHint="next"
                    className={inputBase}
                  />
                </div>

                {/* Portfolio / GitHub / CV URL */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={portfolioId} className="label text-char">
                    GitHub, portfolio, or CV link <span className="text-char/70">(optional)</span>
                  </label>
                  <span id={portfolioHintId} className="text-[11.5px] leading-[1.5] text-char/70">
                    Include https:// — e.g. GitHub profile, LinkedIn, personal site, or resume URL.
                  </span>
                  <input
                    id={portfolioId}
                    name="portfolio"
                    type="url"
                    maxLength={500}
                    autoComplete="url"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-describedby={portfolioHintId}
                    data-error={portfolioErrorId}
                    className={inputBase}
                  />
                  <p id={portfolioErrorId} className="field-error items-start gap-2 pt-1 text-[12px] text-[#b42318]">
                    <ErrorIcon />
                    <span>Error: Enter a full web address starting with https:// or http://.</span>
                  </p>
                </div>

                {/* Note */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={messageId} className="label text-char">
                    What you&apos;ve built &amp; why Rebellion <span aria-hidden="true" className="text-rb-deep">*</span>
                  </label>
                  <span id={messageHintId} className="text-[11.5px] leading-[1.5] text-char/70">
                    At least 20 characters. Share systems, research or products you are proud of and your availability.
                  </span>
                  <textarea
                    id={messageId}
                    name="message"
                    required
                    minLength={20}
                    maxLength={5000}
                    rows={5}
                    aria-describedby={messageHintId}
                    data-error={messageErrorId}
                    className={`${inputBase} min-h-[132px] resize-y py-3`}
                  />
                  <p id={messageErrorId} className="field-error items-start gap-2 pt-1 text-[12px] text-[#b42318]">
                    <ErrorIcon />
                    <span>Error: Write at least 20 characters about your work and interest in Rebellion.</span>
                  </p>
                </div>

                {/* Consent checkbox (label placed immediately inline after checkbox) */}
                <div className="flex flex-col gap-1.5">
                  <div className="checkbox-field flex items-start gap-3">
                    <input
                      id={consentId}
                      name="consent"
                      type="checkbox"
                      required
                      data-error={consentErrorId}
                      className="mt-1 h-5 w-5 shrink-0 accent-[#E7553D]"
                    />
                    <label htmlFor={consentId} className="cursor-pointer text-[12px] leading-[1.6] text-char/85">
                      I agree to Rebellion reviewing my application details as described in the{" "}
                      <Link href="/privacy" className="underline underline-offset-2 hover:text-rb-deep">
                        privacy policy
                      </Link>
                      . <span aria-hidden="true" className="text-rb-deep">*</span>
                    </label>
                  </div>
                  <p id={consentErrorId} className="field-error items-start gap-2 pt-1 text-[12px] text-[#b42318]">
                    <ErrorIcon />
                    <span>Error: Confirm you agree to the privacy policy before sending your application.</span>
                  </p>
                </div>

                {/* Submit button & server feedback */}
                <div className="flex flex-col gap-3 pt-1">
                  <div>
                    <button
                      type="submit"
                      disabled={status.kind === "sending"}
                      className="label group inline-flex min-h-[48px] items-center gap-8 bg-char px-5 text-white transition-colors hover:bg-rb disabled:opacity-60"
                    >
                      <span>{status.kind === "sending" ? "Sending application…" : "Send application"}</span>
                      <Arrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>

                  {status.kind === "error" && status.message && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 border-l-2 border-[#b42318] bg-[#b42318]/5 px-3.5 py-3 text-[12px] leading-[1.6] text-[#b42318]"
                    >
                      <ErrorIcon />
                      <span>{status.message}</span>
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
