"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { farmerForm, investorForm, organisationForm, type FormConfig } from "@/content/forms";
import { EnquiryForm } from "./EnquiryForm";
import { IconBuilding, IconPeople, IconSprout } from "./Icons";

type Tab = {
  hash: "farmers" | "organisations" | "investors";
  label: string;
  title: string;
  intro: string;
  config: FormConfig;
  Icon: typeof IconSprout;
};

const tabs: Tab[] = [
  {
    hash: "farmers",
    label: "Farmers",
    title: "Join a pilot",
    intro:
      "We are adding farms to our pilot to test AgriSentry in more growing conditions. Tell us about your farm and we will be in touch to discuss a pilot or demonstration.",
    config: farmerForm,
    Icon: IconSprout,
  },
  {
    hash: "organisations",
    label: "Organisations",
    title: "Partner with us",
    intro:
      "Cooperatives, NGOs, agricultural programmes and research partners: tell us about your farmer network and the collaboration you have in mind.",
    config: organisationForm,
    Icon: IconBuilding,
  },
  {
    hash: "investors",
    label: "Investors and funders",
    title: "Talk to the founders",
    intro:
      "Interested in AgriSentry's problem, product, validation plan and funding needs? Request a conversation and we will share more detail directly.",
    config: investorForm,
    Icon: IconPeople,
  },
];

export function PartnerTabs() {
  const [active, setActive] = useState<Tab["hash"]>("organisations");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named in the address (e.g. /partner/#farmers).
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace("#", "");
      if (tabs.some((t) => t.hash === h)) setActive(h as Tab["hash"]);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  function select(hash: Tab["hash"], focus = false) {
    setActive(hash);
    history.replaceState(null, "", `#${hash}`);
    if (focus) tabRefs.current[tabs.findIndex((t) => t.hash === hash)]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = tabs.findIndex((t) => t.hash === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next >= 0) {
      e.preventDefault();
      select(tabs[next].hash, true);
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose who you are"
        onKeyDown={onKeyDown}
        className="grid gap-3 sm:grid-cols-3"
      >
        {tabs.map((t, i) => {
          const selected = t.hash === active;
          return (
            <button
              key={t.hash}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${t.hash}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${t.hash}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(t.hash)}
              className={`flex min-h-16 items-center gap-3 rounded-[var(--radius-card)] border-2 px-5 py-4 text-left text-[1.08rem] font-semibold transition-colors ${
                selected ? "border-forest bg-forest text-field" : "border-line bg-white text-forest hover:border-forest"
              }`}
            >
              <t.Icon className={selected ? "text-ochre" : "text-sentry"} />
              {t.label}
            </button>
          );
        })}
      </div>

      {tabs.map((t) => (
        <div
          key={t.hash}
          id={`panel-${t.hash}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.hash}`}
          hidden={t.hash !== active}
          tabIndex={0}
          className="mt-8 rounded-[var(--radius-panel)] border border-line bg-white p-6 md:p-10"
        >
          <h2 className="display text-[clamp(1.6rem,3.2vw,2.3rem)]">{t.title}</h2>
          <p className="mt-3 max-w-[62ch] text-[1.08rem] text-ink">{t.intro}</p>
          <div className="mt-8">
            <EnquiryForm config={t.config} />
          </div>
        </div>
      ))}
    </div>
  );
}
