// Building blocks shared by the enquiry forms. Styles: .sap-* in content-pages.css.
import Link from "next/link";

export const isEmail = (value) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim());

export const isPhone = (value) =>
  /^\+?[\d\s().-]{7,30}$/.test(value.trim()) && /^\d{7,15}$/.test(value.replace(/\D/g, ""));

export function Question({ n, done, id, title, hint, children }) {
  return (
    <div className="sap-question" role="group" aria-labelledby={id}>
      <span className={`sap-question__n${done ? " sap-question__n--done" : ""}`} aria-hidden="true">
        {done ? "✓" : n}
      </span>
      <div className="sap-question__body">
        <div className="sap-question__label" id={id}>
          {title}
        </div>
        <div className="sap-question__hint">{hint}</div>
        {children}
      </div>
    </div>
  );
}

export function Field({ id, label, optional, error, multiline, ...inputProps }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <div className={`sap-field${error ? " sap-field--error" : ""}${multiline ? " sap-field--textarea" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional && <em>Optional</em>}
      </label>
      <Control
        id={id}
        required={!optional}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p className="sap-field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

// A field people never see. Bots fill it in, and the API then ignores them.
export function Honeypot({ value, onChange }) {
  return (
    <input
      type="text"
      name="hp_check"
      value={value}
      onChange={onChange}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
    />
  );
}

// Used as a ref on the success panel: the form is much taller than the panel
// that replaces it, so without this the message ends up off screen.
export const revealOnMount = (el) => el?.scrollIntoView({ block: "center", behavior: "smooth" });

export function PrivacyNote() {
  return (
    <p className="form-privacy">
      We use these details only to answer you. See our <Link href="/privacy-policy">privacy policy</Link>.
    </p>
  );
}
