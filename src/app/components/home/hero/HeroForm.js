"use client";

import { useState } from "react";
import { Honeypot, PrivacyNote, isEmail, isPhone } from "../../FormParts";

// One field: an email address or a WhatsApp number. Sent by /api/lead.
export default function HeroForm() {
  const [contact, setContact] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState("idle"); // idle, sending or sent
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    if (!isEmail(contact) && !isPhone(contact)) {
      setError("Please enter a full email address, or a phone number with its country code.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, hp_check: trap }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.error);
      setStatus("sent");
    } catch (problem) {
      // A TypeError or SyntaxError means no usable answer came back.
      const known = problem.constructor === Error && problem.message;
      setError(known || "We could not send that. Please try again, or email info@sitechs.co.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="hero-form__done" role="status">
        <p>Thanks, we have it.</p>
        <p>Someone at Sitechs will get in touch within one working day to see what you&rsquo;ve built.</p>
      </div>
    );
  }

  return (
    <form className="hero-form" onSubmit={submit} noValidate>
      <Honeypot value={trap} onChange={(event) => setTrap(event.target.value)} />
      <label htmlFor="hero-contact">Your email or WhatsApp number</label>
      <div className="hero-form__row">
        <input
          id="hero-contact"
          name="contact"
          type="text"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={200}
          required
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "hero-contact-error" : undefined}
        />
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Set this up for me"}
        </button>
      </div>
      {error && (
        <p className="hero-form__error" id="hero-contact-error" role="alert">
          {error}
        </p>
      )}
      <PrivacyNote />
    </form>
  );
}
