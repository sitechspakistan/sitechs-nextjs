"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HireForm from "./HireForm";
import MobileCta from "./MobileCta";
import { HiringModel } from "./ChooseModel";
import { roleGroups, hiringModels } from "../../data/hire";

// Holds the chosen roles and way of hiring, so the buttons beside them can
// pre-fill the form below.
// `children` are the sections between the roles and the form.
export default function HireExperience({ children }) {
  const [selected, setSelected] = useState([]);

  const [model, setModel] = useState(hiringModels[0]);

  const goToForm = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("request").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const request = (title) => {
    setSelected((current) => (current.includes(title) ? current : [...current, title]));
    goToForm();
  };

  const chooseModel = (name) => {
    setModel(name);
    goToForm();
  };

  return (
    <>
      <section id="roles" className="hire-band theme-light">
        <div className="hire-section">
          <h2 className="hire-title" data-reveal="">Who you can hire</h2>
          <p className="hire-lead" data-reveal="">
            Pick a role to start a request. If yours is not listed, ask anyway and we will tell you honestly whether we can
            cover it.
          </p>

          {roleGroups.map((group) => (
            <div className="hire-group" key={group.id}>
              <div className="hire-group__aside">
                <h3>{group.title}</h3>
                <p>{group.intro}</p>
                <div className="hire-group__photo" data-reveal="">
                  <Image
                    src={group.photo.src}
                    alt={group.photo.alt}
                    width={800}
                    height={534}
                    sizes="(max-width: 900px) 100vw, 400px"
                  />
                </div>
                <p className="hire-group__work">
                  See our work:{" "}
                  {group.work.map((item, i) => (
                    <span key={item.href}>
                      {i > 0 && ", "}
                      <Link href={item.href}>{item.label}</Link>
                    </span>
                  ))}
                </p>
              </div>

              <ul className="hire-list">
                {group.roles.map((role) => (
                  <li key={role.title} data-reveal="">
                    <div>
                      <h4>{role.title}</h4>
                      <p>{role.summary}</p>
                      <p className="hire-list__stack">{role.stack}</p>
                      {role.links && (
                        <p className="hire-list__more">
                          More about hiring{" "}
                          {role.links.map((link, i) => (
                            <span key={link.href}>
                              {i > 0 && " or "}
                              <Link href={link.href}>{link.label}</Link>
                            </span>
                          ))}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      className={selected.includes(role.title) ? "is-added" : undefined}
                      aria-label={`${selected.includes(role.title) ? "Added" : "Request"}: ${role.title}`}
                      onClick={() => request(role.title)}
                    >
                      {selected.includes(role.title) ? "Added" : "Request"}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <HiringModel.Provider value={{ model, chooseModel }}>{children}</HiringModel.Provider>

      <section id="request" className="hire-band hire-request theme-light">
        <div className="hire-request__inner">
          <HireForm selected={selected} setSelected={setSelected} model={model} setModel={setModel} />
        </div>
      </section>

      <MobileCta count={selected.length} />
    </>
  );
}
