import { Section } from '../Section'
import { resume } from '../../content/site'

export function Skills() {
  return (
    <Section
      id="skills"
      index={1}
      eyebrow="Toolkit"
      title="Skills"
      blurb="A pragmatic stack, sharpened by shipping."
    >
      <div className="skills-grid">
        {resume.skills.map((group) => (
          <div key={group.category} className="panel skills-group">
            <h3 className="skills-category">{group.category}</h3>
            <ul className="skills-list">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill">
                  <div className="skill-row">
                    <span className="skill-name">{skill.name}</span>
                    {skill.level ? (
                      <span className="skill-level">
                        {Array.from({ length: 5 }, (_, i) => (
                          <i
                            key={i}
                            className={`skill-pip${i < skill.level! ? ' skill-pip-on' : ''}`}
                          />
                        ))}
                      </span>
                    ) : null}
                  </div>
                  {skill.level ? (
                    <div className="skill-bar">
                      <span
                        className="skill-bar-fill"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}