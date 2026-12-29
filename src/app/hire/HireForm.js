"use client";

import { useState } from "react";
import { Field, Honeypot, PrivacyNote, isEmail, revealOnMount } from "../components/FormParts";
import { roleOptions, hiringModels, startOptions, hireSteps } from "../../data/hire";
import { CONTACT_EMAIL, WORKING_HOURS } from "../../data/seo";

const emptyDetails = { start: startOptions[0], name: "", email: "", company: "", brief: "", hp_check: "" };
const BRIEF_MIN = 12; // same minimum as the API route

// Keys are in the order the fields appear, so focus goes to the first problem.
function validate(selected, details) {
  const errors = {};
  if (!selected.length) errors.roles = "Pick at least one. “Not sure yet” is fine.";
  if (details.brief.trim().length < BRIEF_MIN) errors.brief = "Add a sentence about the work.";
  if (!details.name.trim()) errors.name = "We need a name to reply to.";
  if (!isEmail(details.email)) errors.email = "Enter an email like john.doe@acme.com.";
  return errors;
}

function Select({ id, label, options, ...props }) {
  return (
    <div className="sap-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="hire-form__select" {...props}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

export default function HireForm({ selected, setSelected, model, setModel }) {
  const [details, setDetails] = useState(emptyDetails);
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // A role can also be added by the list above, so its message depends on `selected`.
  const rolesError = selected.length ? "" : errors.roles;

  const clearError = (key) => {
    setSendError("");
    setErrors(({ [key]: _, ...rest }) => rest);
  };

  const toggleRole = (title) => {
    clearError("roles");
    setSelected((current) => (current.includes(title) ? current.filter((r) => r !== title) : [...current, title]));
  };

  const inputProps = (key) => ({
    id: `hire-${key}`,
    name: key,
    value: details[key],
    onChange: (e) => {
      clearError(key);
      setDetails((d) => ({ ...d, [key]: e.target.value }));
    },
  });
  const fieldProps = (key) => ({ ...inputProps(key), error: errors[key] });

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
      const res = await fetch("/api/start-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, type: "hire", services: selected, budget: model }),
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
    setModel(hiringModels[0]);
    setDetails(emptyDetails);
    setErrors({});
    setSendError("");
    setSent(false);
  };

  return (
    <>
      <div className="hire-form__intro" data-reveal="">
        <h2 className="hire-title">Tell us who you need</h2>
        <p className="hire-lead">It takes about a minute. A person replies within one working day, with no obligation.</p>
        <h3>What happens next</h3>
        <ol>
          {hireSteps.slice(0, 3).map((step) => (
            <li key={step.title}>{step.title}</li>
          ))}
        </ol>
        <p>
          Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <h3>Working hours</h3>
        <p>{WORKING_HOURS}</p>
      </div>

      {sent ? (
        <div className="hire-form" role="status" ref={revealOnMount}>
          <h3 className="hire-form__done">Request received</h3>
          <p>
            Thanks, {details.name.trim().split(/\s+/)[0]}. We will reply to <strong>{details.email.trim()}</strong> within
            one working day.
          </p>
          <button type="button" className="sap-success__reset" onClick={reset}>
            Send another request
          </button>
        </div>
      ) : (
        <form className="hire-form" data-reveal="" onSubmit={submit} noValidate>
          <Honeypot {...inputProps("hp_check")} />

          <fieldset aria-describedby={rolesError ? "hire-roles-error" : undefined}>
            <legend>Who do you need?</legend>
            <div className="hire-form__roles">
              {roleOptions.map((title, i) => (
                <label key={title}>
                  <input
                    type="checkbox"
                    id={i === 0 ? "hire-roles" : undefined}
                    checked={selected.includes(title)}
                    onChange={() => toggleRole(title)}
                  />
                  {title}
                </label>
              ))}
            </div>
            {rolesError && (
              <p className="sap-field__error" id="hire-roles-error">
                {rolesError}
              </p>
            )}
          </fieldset>

          <Field
            {...fieldProps("brief")}
            label="What will they work on?"
            multiline
            rows={4}
            placeholder="Example: help our two-person team ship a customer dashboard in Next.js."
          />

          <div className="hire-form__row">
            <Select
              id="hire-model"
              name="model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              label="How would you like to hire?"
              options={hiringModels}
            />
            <Select {...inputProps("start")} label="When should they start?" options={startOptions} />
          </div>

          <div className="hire-form__row">
            <Field {...fieldProps("name")} label="Your name" type="text" autoComplete="name" />
            <Field {...fieldProps("company")} label="Company" optional type="text" autoComplete="organization" />
          </div>
          <Field {...fieldProps("email")} label="Work email" type="email" autoComplete="email" />

          <button type="submit" className="hire-form__submit" disabled={submitting}>
            {submitting ? "Sending…" : "Send request"}
          </button>
          <p className="hire-form__status" role="alert">
            {sendError || (rolesError || Object.keys(errors).some((key) => key !== "roles") ? "Please check the marked fields." : "")}
          </p>
          <PrivacyNote />
        </form>
      )}
    </>
  );
}
