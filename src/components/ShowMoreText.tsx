import React, { useMemo, useState } from 'react';
import styled from 'styled-components';

interface Props {
  /** HTML string (e.g. '<p>...</p>'). */
  html: string;
  /** Number of characters of plain text shown while collapsed. */
  limit?: number;
}

const Toggle = styled.button({
  display: 'inline',
  background: 'none',
  border: 'none',
  padding: 0,
  color: 'var(--accent)',
  cursor: 'pointer',
  font: 'inherit',
});

// Plain-text version of the HTML so the collapsed preview never cuts a tag in half.
function toPlainText(html: string) {
  const el = document.createElement('div');
  el.innerHTML = html;
  return (el.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function ShowMoreText({ html, limit = 200 }: Props) {
  const [expanded, setExpanded] = useState(false);
  const text = useMemo(() => toPlainText(html), [html]);

  if (text.length <= limit) return <div dangerouslySetInnerHTML={{ __html: html }} />;

  return (
    <div>
      {expanded ? (
        <div dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p style={{ display: 'inline' }}>{text.slice(0, limit).trimEnd()}…</p>
      )}{' '}
      <Toggle type="button" aria-expanded={expanded} onClick={() => setExpanded(e => !e)}>
        show {expanded ? 'less' : 'more'}
      </Toggle>
    </div>
  );
}

export default ShowMoreText;
