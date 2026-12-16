import React from 'react';
import { CustomAccordion, Section } from '../components';
import { Col, Row } from 'react-bootstrap';
import projects from '../data/projects';
import history from '../data/history';

// Resolve each project's companyId to the company name in history.career.
const items = projects.map(p => ({
  ...p,
  company: history.career.find(c => c.id === p.companyId)?.company,
}));

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Row>
        <Col md={12}>
          <div className="timeline edu bg-white rounded shadow-dark padding-30 overflow-hidden">
            <CustomAccordion icon={['fas', 'cubes']} items={items} />
            <span className="line" />
          </div>
        </Col>
      </Row>
    </Section>
  );
}

export default Projects;
