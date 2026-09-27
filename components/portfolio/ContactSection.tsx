"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";

const BUDGETS = ["< $2k", "$2k–5k", "$5k–10k", "$10k+"];

export default function ContactSection() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", budget: "", message: "" });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setState("sending");
    const subject = encodeURIComponent(`Gar AI Labs enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nBudget: ${form.budget || "Not specified"}\n\n${form.message}`,
    );
    window.location.href = `mailto:garailabs@gmail.com?subject=${subject}&body=${body}`;
    window.setTimeout(() => setState("sent"), 600);
  };

  return (
    <section id="contact" className="gar-section gar-contact-section" aria-labelledby="contact-title">
      <div className="gar-container">
        <div className="gar-contact-grid">
          <div className="gar-contact-intro">
            <p className="gar-overline">Have a good problem?</p>
            <h2 id="contact-title" className="gar-display-2">
              Let’s make it feel alive.
            </h2>
            <p className="gar-intro">
              Bring the strange brief, the stubborn bug, or the thing everyone else called too
              early. We will start there.
            </p>
            <div className="gar-contact-meta">
              <a href="mailto:garailabs@gmail.com">garailabs@gmail.com</a>
              <a href="tel:+233596593692">+233 59 659 3692</a>
              <span>Kumasi, Ghana · UTC/GMT</span>
            </div>
          </div>

          <form className="gar-form" onSubmit={handleSubmit}>
            <div className="gar-form-row">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={(event) => handleChange("name", event.target.value)}
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  placeholder="you@company.com"
                  required
                />
              </label>
            </div>
            <fieldset>
              <legend>Working budget</legend>
              <div className="gar-budget-options">
                {BUDGETS.map((budget) => (
                  <label key={budget} className={form.budget === budget ? "is-selected" : ""}>
                    <input
                      type="radio"
                      name="budget"
                      value={budget}
                      checked={form.budget === budget}
                      onChange={() => handleChange("budget", budget)}
                    />
                    <span>{budget}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              <span>What are you building?</span>
              <textarea
                name="message"
                value={form.message}
                onChange={(event) => handleChange("message", event.target.value)}
                placeholder="A short description of the idea, the people it serves, and any useful timing."
                rows={5}
                required
              />
            </label>
            <button type="submit" className="gar-submit" disabled={state === "sending"}>
              {state === "sent" ? (
                <>
                  Email prepared <Check size={17} />
                </>
              ) : state === "sending" ? (
                "Preparing…"
              ) : (
                <>
                  Send enquiry <Send size={17} />
                </>
              )}
            </button>
            <p className="gar-form-note">
              Opens in your email app. No form data is stored on this site.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
