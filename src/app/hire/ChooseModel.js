"use client";

import { createContext, useContext } from "react";

// Shares the chosen way of hiring between the cards and the form (HireExperience.js).
export const HiringModel = createContext(null);

// The button on each "ways to hire" card: selects that option in the form below.
export default function ChooseModel({ name }) {
  const { model, chooseModel } = useContext(HiringModel);
  const chosen = model === name;
  return (
    <button
      type="button"
      className={chosen ? "is-added" : undefined}
      aria-label={`${chosen ? "Chosen" : "Choose"}: ${name}`}
      onClick={() => chooseModel(name)}
    >
      {chosen ? "Chosen" : "Choose this"}
    </button>
  );
}
