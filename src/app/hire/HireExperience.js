"use client";

import { useState } from "react";
import ServiceArt from "../components/ServiceArt";
import HireForm from "./HireForm";
import { roles } from "../../data/hire";

// Holds the chosen roles, so "Request this role" can pre-fill the form below.
// `children` are the sections between the role cards and the form.
export default function HireExperience({ children }) {
  const [selected, setSelected] = useState([]);

  const request = (title) => {
    setSelected((current) => (current.includes(title) ? current : [...current, title]));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("request").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <section id="roles" className="hire-section">
        <div className="eyebrow">Roles</div>
        <h2 className="hire-title">Who you can hire.</h2>
        <div className="hire-roles">
          {roles.map((role) => (
            <article className="hire-role" key={role.id}>
              <ServiceArt name={role.art} />
              <div className="hire-role__body">
                <h3>{role.title}</h3>
                <p>{role.summary}</p>
                <ul>
                  {role.does.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="hire-role__stack">
                  {role.stack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <button type="button" className="hire-role__cta" onClick={() => request(role.title)}>
                  Request this role <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {children}

      <div id="request" className="sap-form-section hire-request theme-light">
        <div className="hire-request__inner">
          <HireForm selected={selected} setSelected={setSelected} />
        </div>
      </div>
    </>
  );
}
