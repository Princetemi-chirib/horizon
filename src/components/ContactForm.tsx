"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const fieldClass =
  "mt-2 w-full border border-black bg-white px-3 py-3 text-sm outline-none focus:bg-black focus:text-white";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-black bg-white p-6 sm:p-8">
        <p className="text-[11px] tracking-[0.2em] uppercase text-grey">Request received</p>
        <h2 className="mt-3 font-display text-2xl font-semibold uppercase">We will be in touch</h2>
        <p className="mt-3 text-sm leading-relaxed text-grey">
          Thank you. A technician will review this during business hours. For urgent faults, call{" "}
          <a href={site.phoneHref} className="text-black underline">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-black bg-white p-6 sm:p-8" aria-label="Request a quote">
      <p className="text-[11px] tracking-[0.2em] uppercase text-grey">Request a quote</p>
      <h2 className="mt-2 font-display text-2xl font-semibold uppercase">Tell us what you need</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold tracking-[0.12em] uppercase">
          Name
          <input required name="name" autoComplete="name" className={fieldClass} />
        </label>
        <label className="text-xs font-semibold tracking-[0.12em] uppercase">
          Phone
          <input required name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </label>
      </div>
      <label className="mt-4 block text-xs font-semibold tracking-[0.12em] uppercase">
        Email
        <input required name="email" type="email" autoComplete="email" className={fieldClass} />
      </label>
      <label className="mt-4 block text-xs font-semibold tracking-[0.12em] uppercase">
        Service
        <select name="type" className={fieldClass}>
          <option>Electrical wiring</option>
          <option>Solar / inverter</option>
          <option>CCTV &amp; security</option>
          <option>Wi-Fi / networking</option>
          <option>Fault finding</option>
          <option>Other</option>
        </select>
      </label>
      <label className="mt-4 block text-xs font-semibold tracking-[0.12em] uppercase">
        Project details
        <textarea
          required
          name="details"
          rows={5}
          className={fieldClass}
          placeholder="Location, property type, and what you need installed or repaired."
        />
      </label>
      <button
        type="submit"
        className="mt-6 w-full bg-black py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-grey"
      >
        Send request
      </button>
    </form>
  );
}
