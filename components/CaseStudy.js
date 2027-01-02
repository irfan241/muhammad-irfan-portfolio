"use client";

import { useState } from "react";
import { Icon } from "./icons";

function Field({ heading, children }) {
  return (
    <div className="mb-4">
      <h4 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-accent font-medium mb-[5px]">
        {heading}
      </h4>
      {children}
    </div>
  );
}

// Case study expander with a smooth open/close transition
// (grid rows 0fr -> 1fr), instead of the instant native <details> jump.
export default function CaseStudy({ approach, findings, recommendations }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-[18px]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="cursor-pointer bg-transparent border-0 p-0 font-bold text-accent text-[15px] py-2.5 flex items-center gap-2 min-h-[40px] origin-left hover:scale-[1.02]"
      >
        Case study details
        <Icon
          name="chevronDown"
          className={`w-[17px] h-[17px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-in-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            className={`pt-1.5 pb-1 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
          >
            <Field heading="Approach & methodology">
              <p className="text-ink-2 text-[15.5px]">{approach}</p>
            </Field>
            <Field heading="Key findings">
              <ul className="grid gap-2">
                {findings.map((finding) => (
                  <li
                    key={finding}
                    className="text-ink-2 text-[15.5px] pl-[22px] relative before:content-[''] before:absolute before:left-0.5 before:top-[11px] before:w-[7px] before:h-[7px] before:rounded-sm before:bg-accent"
                  >
                    {finding}
                  </li>
                ))}
              </ul>
            </Field>
            <Field heading="Business recommendations">
              <p className="text-ink-2 text-[15.5px]">{recommendations}</p>
            </Field>
          </div>
        </div>
      </div>
    </div>
  );
}
