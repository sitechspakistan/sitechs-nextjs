"use client";

import { useState } from "react";
import useMagnetic from "../hooks/useMagnetic";
import { serviceList, budgetList } from "../../data/startProject";
import { Question, Field, Honeypot, PrivacyNote, isEmail, revealOnMount } from "../components/FormParts";
import Arrow from "../components/Arrow";

const emptyForm = {
  services: [],
  budget: "",
  name: "",
  email: "",
  company: "",
  website: "",
  brief: "",
  hp_check: "",
};

const BRIEF_MIN = 12;

// Same rules as the API route. Key order is the order the fields appear in.
function validate(form) {
  const errors = {};
  if (!form.services.length) errors.services = "Pick at least one service.";
  if (!form.name.trim()) errors.name = "We need a name to reply to.";
  if (!isEmail(form.email)) errors.email = "Enter an email like john.doe@acme.com.";
  if (form.brief.trim().length < BRIEF_MIN) errors.brief = "Tell us a little more about the problem.";
  return errors;
}

export default function StartProjectForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const magnetic = useMagnetic();

  // Changing a field clears its own message.
  const update = (key, value) => {
    setSendError("");
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setForm((f) => ({ ...f, [key]: value }));
  };

  const toggleService = (label) => {
    const { services } = form;
    update("services", services.includes(label) ? services.filter((s) => s !== label) : [...services, label]);
  };

  const fieldProps = (key) => ({
    id: `sap-${key}`,
    name: key,
    value: form[key],
    error: errors[key],
    onChange: (e) => update(key, e.target.value),
  });

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const found = validate(form);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      const el = document.getElementById(`sap-${first}`);
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setSendError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/start-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setSendError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setSendError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setSendError("");
    setSent(false);
  };

  if (sent) {
    return (
      <div className="sap-success" role="status" ref={revealOnMount}>
        <div className="sap-success__check">✓</div>
        <h2 className="sap-success__title">Brief received.</h2>
        <p className="sap-success__body">
          Thanks, {form.name.trim().split(/\s+/)[0]}. We read every one properly. You will hear back at{" "}
          <strong>{form.email.trim()}</strong> within one working day, from a person, with an actual opinion on your
          project.
        </p>
        <button type="button" className="sap-success__reset" onClick={reset}>
          Send another brief
        </button>
      </div>
    );
  }

  const count = form.services.length;
  const hasErrors = Object.keys(errors).length > 0;
  const problem = sendError || (hasErrors ? "Check the highlighted fields." : "");
  const status = problem || (count ? `${count} service${count > 1 ? "s" : ""} selected` : "Takes about two minutes");

  return (
    <form className="sap-form" onSubmit={submit} noValidate>
      <Honeypot value={form.hp_check} onChange={(e) => update("hp_check", e.target.value)} />
      <div className="eyebrow">The brief</div>
      <h2 className="sap-form__title">Three questions.</h2>
      <p className="sap-form__intro">The more specific the last one, the better the first reply.</p>

      <Question n="01" done={count > 0} id="sap-q-services" title="What do you need?" hint="Pick everything that applies.">
        <div className="sap-chips">
          {serviceList.map((label, i) => {
            const active = form.services.includes(label);
            return (
              <button
                type="button"
                key={label}
                id={i === 0 ? "sap-services" : undefined}
                aria-pressed={active}
                onClick={() => toggleService(label)}
                className={`sap-chip${active ? " sap-chip--active" : ""}`}
              >
                <span className={`sap-chip__dot${active ? " sap-chip__dot--active" : ""}`} />
                {label}
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p className="sap-field__error" role="alert">
            {errors.services}
          </p>
        )}
      </Question>

      <div className="sap-rule" />

      <Question
        n="02"
        done={Boolean(form.budget)}
        id="sap-q-budget"
        title="Budget range"
        hint="Optional. A rough band is enough, it shapes what we propose."
      >
        <div className="sap-chips">
          {budgetList.map((label) => (
            <button
              type="button"
              key={label}
              aria-pressed={form.budget === label}
              onClick={() => update("budget", form.budget === label ? "" : label)}
              className={`sap-chip sap-chip--budget${form.budget === label ? " sap-chip--active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      </Question>

      <div className="sap-rule" />

      <Question
        n="03"
        done={Boolean(form.name.trim()) && isEmail(form.email) && form.brief.trim().length >= BRIEF_MIN}
        id="sap-q-about"
        title="About you"
        hint="So we know who to reply to."
      >
        <div className="sap-fields">
          <Field {...fieldProps("name")} label="Your name" type="text" autoComplete="name" placeholder="John Doe" />
          <Field
            {...fieldProps("email")}
            label="Work email"
            type="email"
            autoComplete="email"
            placeholder="john.doe@acme.com"
          />
          <Field
            {...fieldProps("company")}
            label="Company"
            optional
            type="text"
            autoComplete="organization"
            placeholder="Acme Inc."
          />
          <Field
            {...fieldProps("website")}
            label="Website"
            optional
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            placeholder="www.acme.com"
          />
        </div>
        <Field
          {...fieldProps("brief")}
          label="What is the problem, in your words?"
          multiline
          rows={5}
          placeholder="Example: Our website is slow and the contact form barely converts. We also copy every new lead into our CRM by hand."
        />
      </Question>

      <div className="sap-submit-row">
        <button
          type="submit"
          className="sap-submit"
          onMouseMove={magnetic.onMouseMove}
          onMouseLeave={magnetic.onMouseLeave}
          disabled={submitting}
        >
          {submitting ? "Sending…" : "Send the brief"}
          <span className="sap-submit__icon">
            <Arrow />
          </span>
        </button>
        <span className={`sap-status${problem ? " sap-status--error" : ""}`} aria-live="polite">
          {status}
        </span>
      </div>
      <PrivacyNote />
    </form>
  );
}
