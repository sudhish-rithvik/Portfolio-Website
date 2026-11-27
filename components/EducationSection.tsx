"use client";

import Image from "next/image";
import { CometCard } from "@/components/ui/comet-card";
import { EDUCATION } from "@/lib/data";

const FOCUS_TAGS = [
  "Data Structures & Algorithms",
  "AI & Machine Learning",
  "Edge & IoT Systems",
  "Full-Stack Engineering",
] as const;

export default function EducationSection() {
  return (
    <div className="edu-showcase" data-building-cards="">
      <CometCard rotateDepth={10} translateDepth={6}>
        <article
          className="building-card pipeline-card sp-reveal edu-card"
          data-building-card=""
          data-pipeline-index={0}
        >
          <div className="building-card-inner edu-card-inner">
            <div className="building-status">
              <span className="status-dot" aria-hidden="true">
                <span className="status-dot-pulse" />
              </span>
              <span className="mono building-status-label">
                Undergraduate · {EDUCATION.period}
              </span>
              <span className="pipeline-node-id mono">edu_01</span>
            </div>

            <div className="edu-main-row">
              <div className="edu-logo-wrap">
                <Image
                  src={EDUCATION.logo}
                  alt={`${EDUCATION.institution} Logo`}
                  width={56}
                  height={56}
                  className="exp-logo"
                />
              </div>

              <div className="edu-heading-col">
                <h3 className="edu-institution">{EDUCATION.institution}</h3>
                <p className="edu-degree">{EDUCATION.degree}</p>
              </div>

              <div className="edu-cgpa-box">
                <span className="mono edu-cgpa-label">CLASS OF</span>
                <span className="mono edu-cgpa-value">2028</span>
              </div>
            </div>

            <p className="edu-desc">{EDUCATION.description}</p>

            <div className="project-tags">
              {FOCUS_TAGS.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </CometCard>
    </div>
  );
}
