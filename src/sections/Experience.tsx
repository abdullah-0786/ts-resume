import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { Section, ShowMoreText, Timeline } from '../components';
import history from '../data/history';
import projects, { projectAnchor } from '../data/projects';

const career = history.career;

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Row>
        <Col md={12}>
          <div className="timeline edu bg-white rounded shadow-dark padding-30 overflow-hidden">
            {career.map(c => {
              const companyProjects = projects.filter(p => p.companyId === c.id);
              return (
                <Timeline key={c.company} time={c.period} title={c.title} icon={['fas', 'briefcase']} left="-7px">
                  <p>
                    <strong>
                      <i>{c.company}</i>
                    </strong>
                  </p>
                  <ShowMoreText html={c.description} limit={200} />
                  {companyProjects.length > 0 && (
                    <p className="job-projects">
                      <span>Projects: </span>
                      {companyProjects.map((p, i) => (
                        <React.Fragment key={p.title}>
                          {i > 0 && ' · '}
                          <a href={`#${projectAnchor(p.title)}`}>{p.title}</a>
                        </React.Fragment>
                      ))}
                      <span> and more</span>
                    </p>
                  )}
                </Timeline>
              );
            })}

            <span className="line" />
          </div>
        </Col>
      </Row>
    </Section>
  );
}

export default Experience;
