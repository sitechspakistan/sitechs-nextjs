"use client";

import { useState } from "react";
import useMagnetic from "../hooks/useMagnetic";
import { Question, Field, Honeypot, isEmail, revealOnMount } from "../components/FormParts";
import { roles, hiringModels } from "../../data/hire";
import Arrow from "../components/Arrow";

const emptyDetails = { model: "", name: "", email: "", company: "", brief: "", hp_check: "" };
const BRIEF_MIN = 12; // same minimum as the API route

function validate(selected, details) {
  const errors = {};
  if (!selected.length) errors.roles = "Pick at least one role.";
  if (!details.name.trim()) errors.name = "We need a name to reply to.";
  if (!isEmail(details.email)) errors.email = "Enter an email like john.doe@acme.com.";
  if (details.brief.trim().length < BRIEF_MIN) errors.brief = "Tell us a little more about the work.";
  return errors;
}

export default function HireForm({ selected, setSelected }) {
  const [details, setDetails] = useState(emptyDetails);
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const magnetic = useMagnetic();

  // A role can also be added by the cards above, so its message depends on `selected`.
  const rolesError = selected.length ? "" : errors.roles;

  const clearError = (key) => {
    setSendError("");
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const update = (key, value) => {
    clearError(key);
    setDetails((d) => ({ ...d, [key]: value }));
  };

  const toggleRole = (title) => {
    clearError("roles");
    setSelected((current) => (current.includes(title) ? current.filter((r) => r !== title) : [...current, title]));
  };

  const fieldProps = (key) => ({
    id: `hire-${key}`,
    name: key,
    value: details[key],
    error: errors[key],
    onChange: (e) => update(key, e.target.value),
  });

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const found = validate(selected, details);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      const el = document.getElementById(`hire-${first}`);
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setSendError("");
    setSubmitting(true);
    try {
      const { model, ...rest } = details;
      const res = await fetch("/api/start-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...rest, type: "hire", services: selected, budget: model }),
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
    setSelected([]);
    setDetails(emptyDetails);
    setErrors({});
    setSendError("");
    setSent(false);
  };

  if (sent) {
    return (
      <div className="sap-success" role="status" ref={revealOnMount}>
        <div className="sap-success__check">✓</div>
        <h2 className="sap-success__title">Request received.</h2>
        <p className="sap-success__body">
          Thanks, {details.name.trim().split(/\s+/)[0]}. We will reply to <strong>{details.email.trim()}</strong> within
          one working day.
        </p>
        <button type="button" className="sap-success__reset" onClick={reset}>
          Send another request
        </button>
      </div>
    );
  }

  const problem = sendError || (rolesError || Object.keys(errors).some((k) => k !== "roles") ? "Check the highlighted fields." : "");
  const status =
    problem || (selected.length ? `${selected.length} role${selected.length > 1 ? "s" : ""} selected` : "No obligation");

  return (
    <form className="sap-form" onSubmit={submit} noValidate>
      <Honeypot value={details.hp_check} onChange={(e) => update("hp_check", e.target.value)} />
      <div className="eyebrow">Request talent</div>
      <h2 className="sap-form__title">Tell us who you need.</h2>
      <p className="sap-form__intro">You get a reply from a person within one working day.</p>

      <Question n="01" done={selected.length > 0} id="hire-q-roles" title="Which roles?" hint="Pick everything that applies.">
        <div className="sap-chips">
          {roles.map((role, i) => {
            const active = selected.includes(role.title);
            return (
              <button
                type="button"
                key={role.id}
                id={i === 0 ? "hire-roles" : undefined}
                aria-pressed={active}
                onClick={() => toggleRole(role.title)}
                className={`sap-chip${active ? " sap-chip--active" : ""}`}
              >
                <span className={`sap-chip__dot${active ? " sap-chip__dot--active" : ""}`} />
                {role.title}
              </button>
            );
          })}
        </div>
        {rolesError && (
          <p className="sap-field__error" role="alert">
            {rolesError}
          </p>
        )}
      </Question>

      <div className="sap-rule" />

      <Question n="02" done={Boolean(details.model)} id="hire-q-model" title="How would you hire?" hint="Optional.">
        <div className="sap-chips">
          {hiringModels.map((label) => (
            <button
              type="button"
              key={label}
              aria-pressed={details.model === label}
              onClick={() => update("model", details.model === label ? "" : label)}
              className={`sap-chip sap-chip--budget${details.model === label ? " sap-chip--active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      </Question>

      <div className="sap-rule" />

      <Question
        n="03"
        done={Boolean(details.name.trim()) && isEmail(details.email) && details.brief.trim().length >= BRIEF_MIN}
        id="hire-q-about"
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
        </div>
        <Field
          {...fieldProps("brief")}
          label="What will they work on?"
          multiline
          rows={5}
          placeholder="Example: We need a Next.js developer to help our two-person team ship a customer dashboard over the next few months."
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
          {submitting ? "Sending…" : "Send request"}
          <span className="sap-submit__icon">
            <Arrow />
          </span>
        </button>
        <span className={`sap-status${problem ? " sap-status--error" : ""}`} aria-live="polite">
          {status}
        </span>
      </div>
    </form>
  );
}
