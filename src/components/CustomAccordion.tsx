import React, { useEffect, useState } from 'react';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styled from 'styled-components';
import Fade from 'react-reveal/Fade';
import { Accordion } from 'react-bootstrap';
import { projectAnchor } from '../data/projects';

export interface AccordionProject {
  title: string;
  company?: string;
  period?: string;
  tech: string;
  description: string;
}

interface Props {
  icon: IconProp;
  items: AccordionProject[];
}

// Defined at module scope so they aren't re-created (and remounted) on every render.
const IconBox = styled.div({
  background: 'var(--surface)',
  fontSize: '24px',
  color: 'var(--accent)',
  position: 'absolute',
  left: '-10px',
  top: 0,
  zIndex: 1,
  fontWeight: 900,
});

const TitleDiv = styled.div({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' });

/** Project timeline where each project's details are collapsed until its header is clicked. */
function CustomAccordion({ icon, items }: Props) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  // Deep links from the Experience section (#project-spruce) open that project.
  useEffect(() => {
    const openFromHash = () => {
      const i = items.findIndex(p => `#${projectAnchor(p.title)}` === window.location.hash);
      if (i >= 0) setOpenKey(i.toString());
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [items]);

  return (
    <Accordion className="project-accordion" activeKey={openKey} onSelect={e => setOpenKey(typeof e === 'string' ? e : null)}>
      {items.map((p, i) => {
        const key = i.toString();
        const meta = [p.company, p.period].filter(Boolean).join(' · ');
        return (
          <div key={p.title} id={projectAnchor(p.title)} className="timeline-container">
            <IconBox>
              <FontAwesomeIcon icon={icon} />
            </IconBox>
            <Fade bottom>
              <Accordion.Item eventKey={key}>
                <div className="content">
                  <Accordion.Header>
                    <TitleDiv>
                      <h3 className="title">{p.title}</h3>
                      {meta && <span className="time">{meta}</span>}
                      {openKey !== key && <div className="tech" dangerouslySetInnerHTML={{ __html: p.tech }} />}
                    </TitleDiv>
                  </Accordion.Header>
                  <Accordion.Body>
                    <div dangerouslySetInnerHTML={{ __html: p.description + p.tech }} />
                  </Accordion.Body>
                </div>
              </Accordion.Item>
            </Fade>
          </div>
        );
      })}
    </Accordion>
  );
}

export default CustomAccordion;
