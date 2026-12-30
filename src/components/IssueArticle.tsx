import { Fragment, type ReactNode } from 'react';
import { issueParts } from '../content/issue01';

function Inline({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> :
    part.startsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : <Fragment key={i}>{part}</Fragment>
  )}</>;
}

// Small, deliberately limited renderer: text, headings, lists and tables only.
// It never interprets raw HTML, embeds media or invents links from the manuscript.
export function Manuscript({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i] ?? '';
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('### ')) {
      blocks.push(<h3 key={i}><Inline text={line.slice(4)}/></h3>); i++; continue;
    }
    if (/^\*\*(Stage \d|Day \d)[^*]+\*\*$/.test(line)) {
      blocks.push(<h4 className="article-step-heading" key={i}>{line.slice(2, -2)}</h4>); i++; continue;
    }
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      const key = i;
      while ((lines[i] ?? '').startsWith('|')) {
        const cells = (lines[i] ?? '').split('|').slice(1, -1).map(cell => cell.trim());
        if (!cells.every(cell => /^:?-+:?$/.test(cell))) rows.push(cells);
        i++;
      }
      blocks.push(<div className="article-table-wrap" key={key} tabIndex={0} role="region" aria-label="Article table — scroll horizontally if needed"><table><thead><tr>{rows[0]?.map((cell, n) => <th scope="col" key={n}><Inline text={cell}/></th>)}</tr></thead><tbody>{rows.slice(1).map((row, n) => <tr key={n}>{row.map((cell, j) => <td key={j}><Inline text={cell}/></td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    if (/^(- |\d+\. )/.test(line)) {
      const key = i;
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (/^(- |\d+\. )/.test(lines[i] ?? '')) { items.push((lines[i] ?? '').replace(/^(- |\d+\. )/, '')); i++; }
      const stats = items.some(item => item.startsWith('**70%**'));
      const list = items.map((item, n) => <li key={n}><Inline text={item}/></li>);
      blocks.push(ordered ? <ol key={key}>{list}</ol> : <ul className={stats ? 'cx-statistics' : undefined} key={key}>{list}</ul>);
      continue;
    }
    const key = i;
    const paragraph: string[] = [];
    while (i < lines.length && (lines[i] ?? '').trim() && !/^(### |\||- |\d+\. |\*\*(Stage \d|Day \d)[^*]+\*\*$)/.test(lines[i] ?? '')) {
      paragraph.push(lines[i] ?? ''); i++;
    }
    blocks.push(<p key={key}>{paragraph.map((part, n) => <Fragment key={n}>{n > 0 && <br/>}<Inline text={part}/></Fragment>)}</p>);
  }
  return <div className="issue-prose">{blocks}</div>;
}

export function IssueArticle({ part, label, fold = false, children }: { part: number; label: string; fold?: boolean; children?: ReactNode }) {
  const section = issueParts[part];
  if (!section) return null;
  const passages = section.body.split(/^### /m);
  return <div className="paper issue-paper"><span className="source-label">{label}</span>{fold ? <><Manuscript text={passages[0] ?? ''}/>{passages.slice(1).map(passage => {
    const newline = passage.indexOf('\n');
    const title = passage.slice(0, newline);
    return <details className="article-notebook" key={title}><summary>{title}</summary><Manuscript text={passage.slice(newline + 1)}/></details>;
  })}</> : <Manuscript text={section.body}/>} {children}</div>;
}