import { useId } from 'react';

type CodeSpecimenProps = {
  source: string;
  title: string;
  caption?: string;
};

/** Shared presentation for source-reviewed Python examples. */
export function CodeSpecimen({ source, title, caption }: CodeSpecimenProps) {
  const titleId = useId();
  const tokens = source.split(/(#[^\n]*|"[^"\n]*"|'[^'\n]*'|\b(?:from|import|with|as|if|is|not|for|in|None|True|False|def|return|Robot|print)\b)/g);
  return <figure className="code-specimen" aria-labelledby={titleId}>
    <figcaption className="code-specimen-header" id={titleId}><span>{title}</span><span>Python</span></figcaption>
    <pre tabIndex={0} aria-label={`${title} code example`}><code>{tokens.map((token, index) => {
      const kind = token.startsWith('#') ? 'comment' : /^["']/.test(token) ? 'string' : /^(Robot|print)$/.test(token) ? 'function' : /^(from|import|with|as|if|is|not|for|in|None|True|False|def|return)$/.test(token) ? 'keyword' : '';
      return kind ? <span key={index} className={`syntax-${kind}`}>{token}</span> : token;
    })}</code></pre>
    {caption && <p className="code-specimen-caption">{caption}</p>}
  </figure>;
}
