import React from 'react';
import { Section } from '../components';
import skillGroups, { SkillItem } from '../data/skills';

type Skill = SkillItem & { group: string };

const allSkills: Skill[] = skillGroups.flatMap(g => g.items.map(item => ({ ...item, group: g.title })));
const coreSkills = allSkills.filter(s => s.core);
const otherSkills = allSkills.filter(s => !s.core);

// Split the rest into two marquee rows; alternate so each row mixes groups.
const marqueeRows = [otherSkills.filter((_, i) => i % 2 === 0), otherSkills.filter((_, i) => i % 2 === 1)];

// Short label for skills without a logo, e.g. "Entity Framework" -> "EF", "SQL" -> "SQL".
const initials = (name: string) => {
  const words = name.split(/\s+/);
  return words.length > 1 ? words.map(w => w[0]).join('').toUpperCase() : name.slice(0, 3).toUpperCase();
};

function SkillLogo({ name, icon, invertOnDark }: Skill) {
  return (
    <span className="skill-logo">
      {icon ? (
        <img src={`/images/skills/${icon}`} alt="" className={invertOnDark ? 'invert-on-dark' : undefined} loading="lazy" />
      ) : (
        <span className="skill-initials">{initials(name)}</span>
      )}
    </span>
  );
}

function SkillTile(skill: Skill) {
  return (
    <div className="skill-tile" title={`${skill.name} · ${skill.group}`}>
      <SkillLogo {...skill} />
      <span className="skill-name">{skill.name}</span>
    </div>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills-board bg-white rounded shadow-dark padding-30">
        <h3 className="skills-label">Core stack</h3>
        <div className="core-grid">
          {coreSkills.map(s => (
            <div key={s.name} className="core-tile">
              <SkillLogo {...s} />
              <span className="skill-name">{s.name}</span>
              <span className="skill-group-caption">{s.group}</span>
            </div>
          ))}
        </div>

        <h3 className="skills-label">Also worked with</h3>
        {marqueeRows.map((row, r) => (
          <div key={r} className={`marquee${r % 2 ? ' marquee-reverse' : ''}`}>
            {/* Content is rendered twice and the track slides by exactly half, so the loop is seamless. */}
            <div className="marquee-track" style={{ animationDuration: `${row.length * 3}s` }}>
              {[0, 1].map(copy => (
                <div key={copy} className="marquee-group" aria-hidden={copy === 1}>
                  {row.map(s => (
                    <SkillTile key={s.name} {...s} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Skills;
