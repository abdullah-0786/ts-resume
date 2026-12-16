import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Fade from 'react-reveal/Fade';
import { Section } from '../components';
import history from '../data/history';

const education = history.education;

function Education() {
  return (
    <Section id="education" title="Education">
      <Row>
        {education.map(e => (
          <Col key={e.degree} md={6} className="edu-col mb-4">
            <Fade bottom>
              <div className="edu-card bg-white rounded shadow-dark padding-30 h-100">
                <div className="edu-card-head">
                  <FontAwesomeIcon icon={['fas', 'graduation-cap']} className="edu-card-icon" />
                  <span className="time">{e.period}</span>
                </div>
                <h3 className="title">{e.school}</h3>
                <p className="degree">
                  <strong>
                    <i>{e.degree}</i>
                  </strong>
                </p>
                <div dangerouslySetInnerHTML={{ __html: e.description }} />
              </div>
            </Fade>
          </Col>
        ))}
      </Row>
    </Section>
  );
}

export default Education;
