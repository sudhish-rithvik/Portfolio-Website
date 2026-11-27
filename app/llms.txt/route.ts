import { PROJECTS, EXPERIENCES, EDUCATION, ACHIEVEMENTS } from "@/lib/data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sudhishrithvik.dev";

function firstSentence(text: string): string {
  const match = text.match(/^.+?[.!?](?=\s|$)/);
  return (match ? match[0] : text).trim();
}

function buildProjectsSection(): string {
  return PROJECTS.map((project) => {
    const primaryHref = project.links?.[0]?.href ?? project.github;
    return `- [${project.title}](${primaryHref}): ${project.subtitle} — ${project.metric}. ${firstSentence(project.description)}`;
  }).join("\n");
}

function buildExperienceSection(): string {
  return EXPERIENCES.map((exp) => {
    const roles = exp.roles.map((r) => `${r.title} (${r.type})`).join(", ");
    return `- **${exp.company}** (${exp.duration}): ${roles}. ${exp.details}`;
  }).join("\n");
}

function buildAchievementsSection(): string {
  return ACHIEVEMENTS.map(
    (item) => `- [${item.status}] ${item.title} (${item.subtitle}): ${firstSentence(item.description)}`
  ).join("\n");
}

function buildBody(): string {
  return `# Sudhish Rithvik B

> Software & AI/ML Developer; B.E. Computer Science and Engineering at ${EDUCATION.institution} (${EDUCATION.period}); open to internships and engineering roles.

## Projects
${buildProjectsSection()}

## Experience
${buildExperienceSection()}

## Education
- ${EDUCATION.institution} — ${EDUCATION.degree} (${EDUCATION.period})

## Achievements
${buildAchievementsSection()}

## Links
- Site: ${SITE_URL}
- Email: mailto:sudhishrithvik003@gmail.com
- Phone: +91 82481 53874
- GitHub: https://github.com/sudhish-rithvik/
- LinkedIn: https://www.linkedin.com/in/sudhishrithvik/
- Instagram: https://www.instagram.com/sudhish_rithvik
- Resume: ${SITE_URL}/assets/Sudhish_Resume.pdf
`;
}

export const dynamic = "force-static";

export function GET() {
  return new Response(buildBody(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
