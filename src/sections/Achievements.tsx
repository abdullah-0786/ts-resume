import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { Section, Timeline } from '../components';
import history from '../data/history';

const achievements = history.achievements;

function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <Row>
        <Col md={12}>
          <div className="timeline edu bg-white rounded shadow-dark padding-30 overflow-hidden">
            {achievements.map(a => (
              <Timeline key={a.id} time={a.period} title={a.title} icon={['fas', 'award']} left="-5px">
                <p>
                  <strong>
                    <i>{a.issuer}</i>
                  </strong>
                </p>
                {a.description && <div dangerouslySetInnerHTML={{ __html: a.description }} />}
              </Timeline>
            ))}

            <span className="line" />
          </div>
        </Col>
      </Row>
    </Section>
  );
}

export default Achievements;
