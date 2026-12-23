"use client";

import { useState } from "react";
import HireForm from "./HireForm";
import MobileCta from "./MobileCta";
import { hiringModels } from "../../data/hire";

// The request form on a role page, with that role already ticked.
export default function RoleRequest({ select }) {
  const [selected, setSelected] = useState(select);
  const [model, setModel] = useState(hiringModels[0]);

  return (
    <>
      <section id="request" className="hire-band hire-request theme-light">
        <div className="hire-request__inner">
          <HireForm selected={selected} setSelected={setSelected} model={model} setModel={setModel} />
        </div>
      </section>
      <MobileCta count={0} />
    </>
  );
}
