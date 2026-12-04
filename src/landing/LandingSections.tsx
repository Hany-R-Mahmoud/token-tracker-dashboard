import { useId, useState } from 'react';
import data from './landing-sections.json';

type Block = string | number | Block[] | { kind: string; args: Block[] };

function localized(value: Block | undefined, ar: boolean) {
  if (typeof value !== 'string') return '';
  const [en, arabic] = value.split('|');
  return ar ? arabic ?? en : en;
}

export function LandingSections({ arabic }: { arabic: boolean }) {
  return <div id="explore">{(data as Block[]).map((item, index) => <div key={index}><Section block={item} ar={arabic} /><div className="product-landing__section" style={{paddingBlock: '0 1rem'}}><a className="product-landing__primary" href={index === 0 ? "/analytics" : "/sessions"}>{index === 0 ? (arabic ? "افتح تحليل الاستهلاك" : "Open usage analytics") : (arabic ? "افتح الجلسات التوضيحية" : "Open demo sessions")}</a></div></div>)}</div>;
}

function Section({ block, ar }: { block: Block; ar: boolean }) {
  const [selected, select] = useState(0);
  const id = useId();
  if (Array.isArray(block)) return <>{block.map((item, index) => <Section key={index} block={item} ar={ar} />)}</>;
  if (!block || typeof block !== 'object') return null;
  const [label, body, extra] = block.args;
  const txt = (value: Block | undefined) => localized(value, ar);
  const rows = (value: Block | undefined) => Array.isArray(value) ? value.filter(Array.isArray) : [];
  if (block.kind === 'part' && body !== undefined) {
    return <section className="product-landing__section"><h2>{txt(label)}</h2><Section block={body} ar={ar} /></section>;
  }
  if (block.kind === 'note') return <aside className="product-landing__example"><h3>{txt(label)}</h3><p>{txt(body)}</p></aside>;
  if (block.kind === 'grid' || block.kind === 'details') {
    return <div className="product-landing__cards">{rows(label).map(([title, detail, note], index) => block.kind === 'details' ?
      <details key={index}><summary>{txt(title)}</summary><p>{txt(detail)}</p></details> :
      <article key={index}><h3>{txt(title)}</h3><p>{txt(detail)}</p>{note && <small>{txt(note)}</small>}</article>)}</div>;
  }
  if (block.kind === 'checklist') {
    return <fieldset><legend>{txt(label)}</legend>{(Array.isArray(body) ? body : []).map((item, index) => <label key={index} htmlFor={id + '-' + index}><input id={id + '-' + index} type="checkbox" /> {txt(item)}<br /></label>)}</fieldset>;
  }
  if (block.kind === 'table') {
    return <div className="product-landing__table" tabIndex={0} role="region" aria-label={ar ? "جدول توضيحي" : "Example table"}><table><thead><tr>{(Array.isArray(label) ? label : []).map((item, index) => <th scope="col" key={index}>{txt(item)}</th>)}</tr></thead><tbody>{rows(body).map((row, index) => <tr key={index}>{row.map((item, cell) => cell === 0 ? <th scope="row" key={cell}>{txt(item)}</th> : <td key={cell}>{txt(item)}</td>)}</tr>)}</tbody></table></div>;
  }
  const options = rows(body);
  const current = options[selected];
  if (!current) return null;
  return (
    <fieldset>
      <legend>{txt(label)}</legend>
      {block.kind === 'range' ? <input type="range" aria-label={txt(label)} min={typeof extra === 'number' ? extra : 0} max={(typeof extra === 'number' ? extra : 0) + options.length - 1} value={(typeof extra === 'number' ? extra : 0) + selected} onChange={(event) => select(event.target.valueAsNumber - (typeof extra === 'number' ? extra : 0))} /> :
        <div className="product-landing__actions">{options.map(([option], index) => <button type="button" key={index} aria-pressed={selected === index} onClick={() => select(index)}>{txt(option)}</button>)}</div>}
      <div className="product-landing__example" aria-live="polite">
        {block.kind === 'views' ? <Section block={current[1]} ar={ar} /> : <><h3>{txt(current[2] ?? current[0])}</h3><p>{txt(current[1])}</p></>}
      </div>
    </fieldset>
  );
}
