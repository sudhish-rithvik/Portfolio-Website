"use client";

import { CometCard } from "@/components/ui/comet-card";
import { ACHIEVEMENTS } from "@/lib/data";

export default function AchievementsSection() {
  return (
    <div className="pipeline-wrapper" data-building-pipeline="" style={{ position: "relative" }}>
      <svg className="pipeline-grid-bg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="ach-dot-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="0.5" cy="0.5" r="0.5" fill="rgba(240,232,210,0.04)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ach-dot-grid)" />
      </svg>

      <div className="achievements-grid" data-building-cards="">
        {ACHIEVEMENTS.map((item, idx) => (
          <CometCard key={item.id} rotateDepth={14} translateDepth={8}>
            <article
              id={item.id}
              className="building-card pipeline-card sp-reveal"
              data-building-card=""
              data-pipeline-index={idx}
              style={{ height: "100%" }}
            >
              <div className="building-card-inner">
                <div className="building-status">
                  <span className="status-dot" aria-hidden="true">
                    <span className="status-dot-pulse" />
                  </span>
                  <span className="mono building-status-label">{item.status}</span>
                </div>

                <div>
                  <h3 className="pipeline-title" data-building-card-heading="">
                    {item.title}
                  </h3>
                  <p className="ach-subtitle mono">{item.subtitle}</p>
                </div>

                <p className="pipeline-desc">{item.description}</p>

                <div className="project-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          </CometCard>
        ))}
      </div>
    </div>
  );
}
