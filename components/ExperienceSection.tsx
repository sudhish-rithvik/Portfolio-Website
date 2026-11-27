"use client";

import Image from "next/image";
import { CometCard } from "@/components/ui/comet-card";
import { EXPERIENCES } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <div className="exp-timeline" data-building-cards="">
      {EXPERIENCES.map((exp, idx) => {
        const multiRole = exp.roles.length > 1;
        return (
          <div className="exp-tl-item" key={exp.id}>
            <div className="exp-tl-marker" aria-hidden="true">
              <span
                className={`exp-tl-dot${exp.duration.includes("Present") ? " exp-tl-dot--active" : ""}`}
              />
            </div>

            <CometCard rotateDepth={6} translateDepth={4}>
              <article
                id={`exp-${exp.id}`}
                className="building-card pipeline-card sp-reveal exp-tl-card"
                data-building-card=""
                data-pipeline-index={idx}
              >
                <div className="building-card-inner exp-tl-inner">
                  <div className="exp-tl-head">
                    <div className="exp-tl-org">
                      <div className="exp-logo-wrap">
                        <Image
                          src={exp.logo}
                          alt={`${exp.company} Logo`}
                          width={38}
                          height={38}
                          className="exp-logo"
                        />
                      </div>
                      <div className="exp-tl-org-text">
                        <h3 className="exp-company">{exp.company}</h3>
                        {!multiRole ? (
                          <div className="exp-tl-role-inline">
                            <span className="exp-role-title">{exp.roles[0].title}</span>
                            {exp.roles[0].type && (
                              <span className="mono exp-role-badge">{exp.roles[0].type}</span>
                            )}
                            <span className="mono exp-tl-meta-sep">·</span>
                            <span className="exp-tl-loc">{exp.details}</span>
                          </div>
                        ) : (
                          <span className="exp-tl-loc">{exp.details}</span>
                        )}
                      </div>
                    </div>

                    <span className="mono exp-duration exp-tl-date">{exp.duration}</span>
                  </div>

                  {multiRole && (
                    <div className="exp-tl-vol-list">
                      {exp.roles.map((role, ri) => (
                        <div className="exp-tl-vol-chip" key={ri}>
                          <span className="exp-role-title">{role.title}</span>
                          <span className="mono exp-role-period">{role.period}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </CometCard>
          </div>
        );
      })}
    </div>
  );
}
