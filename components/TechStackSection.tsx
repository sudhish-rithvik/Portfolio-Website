"use client";

import { useState } from "react";
import { SKILLS_CATALOG, type SkillEntry } from "@/lib/data";

type FilterTab = "All" | SkillEntry["category"];

const TABS: readonly FilterTab[] = [
  "All",
  "Languages",
  "Frameworks & AI",
  "Databases & Edge",
  "Concepts & Tools",
] as const;

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const visibleSkills =
    activeTab === "All"
      ? SKILLS_CATALOG
      : SKILLS_CATALOG.filter((skill) => skill.category === activeTab);

  const isAll = activeTab === "All";

  return (
    <div className="tech-showcase">
      <div className="tech-tabs" role="tablist" aria-label="Skill categories">
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              className={`tech-tab${active ? " is-active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div
        className={`tech-grid${isAll ? " tech-grid--dense" : ""}`}
        role="tabpanel"
        aria-label={`${activeTab} technologies`}
      >
        {visibleSkills.map((skill) => (
          <div key={skill.name} className="tech-tile">
            <span className="tech-tile-mark mono" aria-hidden="true">
              {skill.code}
            </span>
            <span className="tech-tile-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
