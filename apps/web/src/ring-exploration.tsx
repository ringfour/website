import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EditorialHero } from './hero-exploration';

type Concept = 'Machine' | 'Capability' | 'Application' | 'People';
const concepts: Concept[] = ['Machine', 'Capability', 'Application', 'People'];
const explanations = [
  'The robot, its hardware, and the robotics stack already running it.',
  'The interfaces that expose what the machine can sense and do.',
  'Python logic that combines those capabilities into useful work, and changes as needs evolve.',
  'The developers and operators who define the task, review decisions, and remain responsible for its use.',
];
type Ring = { x: number; y: number; rx: number; ry: number; angle: number; width: number };
const engineered: Ring[] = [
  { x: 215, y: 230, rx: 122, ry: 84, angle: -42, width: 12 },
  { x: 340, y: 166, rx: 122, ry: 84, angle: 35, width: 12 },
  { x: 455, y: 292, rx: 122, ry: 84, angle: -42, width: 12 },
  { x: 313, y: 387, rx: 122, ry: 84, angle: 35, width: 12 },
];
const connection: Ring[] = [
  { x: 190, y: 170, rx: 112, ry: 87, angle: -28, width: 10 },
  { x: 508, y: 190, rx: 100, ry: 116, angle: 25, width: 10 },
  { x: 344, y: 280, rx: 203, ry: 151, angle: -15, width: 16 },
  { x: 346, y: 450, rx: 104, ry: 83, angle: -18, width: 10 },
];
const woven: Ring[] = [
  { x: 220, y: 205, rx: 142, ry: 88, angle: 24, width: 24 },
  { x: 407, y: 185, rx: 135, ry: 102, angle: -32, width: 9 },
  { x: 457, y: 350, rx: 141, ry: 94, angle: 35, width: 28 },
  { x: 255, y: 365, rx: 128, ry: 106, angle: -32, width: 14 },
];
function point(r: Ring, t: number) {
  const angle = r.angle * Math.PI / 180;
  const x = r.rx * Math.cos(t), y = r.ry * Math.sin(t);
  return { x: r.x + x * Math.cos(angle) - y * Math.sin(angle), y: r.y + x * Math.sin(angle) + y * Math.cos(angle) };
}
function inside(r: Ring, p: { x: number; y: number }) {
  const angle = -r.angle * Math.PI / 180, dx = p.x - r.x, dy = p.y - r.y;
  const x = dx * Math.cos(angle) - dy * Math.sin(angle), y = dx * Math.sin(angle) + dy * Math.cos(angle);
  return x * x / (r.rx * r.rx) + y * y / (r.ry * r.ry) - 1;
}
// Solve actual outline crossings, then alternate which ring passes underneath.
// Each gap follows the geometry rather than painting a false shadow over a ring.
function weaveCuts(rings: Ring[]) {
  const cuts: { x: number; y: number; radius: number }[][] = rings.map(() => []);
  for (let a = 0; a < rings.length; a++) for (let b = a + 1; b < rings.length; b++) {
    let crossing = 0;
    for (let step = 0; step < 720; step++) {
      let low = step * Math.PI / 360, high = (step + 1) * Math.PI / 360;
      if (inside(rings[b], point(rings[a], low)) * inside(rings[b], point(rings[a], high)) >= 0) continue;
      for (let n = 0; n < 24; n++) {
        const middle = (low + high) / 2;
        if (inside(rings[b], point(rings[a], low)) * inside(rings[b], point(rings[a], middle)) <= 0) high = middle;
        else low = middle;
      }
      const under = (a + b + crossing++) % 2 === 0 ? a : b;
      const over = under === a ? b : a;
      cuts[under].push({ ...point(rings[a], (low + high) / 2), radius: (rings[over].width + rings[under].width) / 2 + 4 });
    }
  }
  return cuts;
}
const assemblies = {
  engineered: { rings: engineered, cuts: weaveCuts(engineered) },
  connection: { rings: connection, cuts: weaveCuts(connection) },
  woven: { rings: woven, cuts: weaveCuts(woven) },
};
type Assembly = keyof typeof assemblies;
function RingAssembly({ geometry = 'engineered', technical = false, active, onSelect }: { geometry?: Assembly; technical?: boolean; active?: number; onSelect?: (index: number) => void }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { rings, cuts } = assemblies[geometry];
  return <svg className={`ring-assembly assembly-${geometry}`} viewBox="0 0 700 600" role={onSelect ? 'group' : 'img'} aria-label="Four interlocking rings: Machine, Capability, Application, People">
    {!onSelect && <desc>Interwoven outlines connect the machine to its capabilities, an application, and the people using it.</desc>}
    <defs>{rings.map((_, index) => <mask key={index} id={`${id}-ring-${index}`} maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="600"><rect width="700" height="600" fill="white" />{cuts[index].map((cut, n) => <circle key={n} cx={cut.x} cy={cut.y} r={cut.radius} fill="black" />)}</mask>)}</defs>
    {rings.map((ring, index) => <g key={index} className={`concept-ring concept-${index} ${active === index ? 'concept-active' : ''}`} role={onSelect ? 'button' : undefined} tabIndex={onSelect ? 0 : undefined} aria-label={onSelect ? `${concepts[index]}: ${explanations[index]}` : undefined} aria-pressed={onSelect ? active === index : undefined} onMouseEnter={onSelect ? () => onSelect(index) : undefined} onClick={onSelect ? () => onSelect(index) : undefined} onFocus={onSelect ? () => onSelect(index) : undefined} onKeyDown={onSelect ? event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(index); } } : undefined}>
      <g mask={`url(#${id}-ring-${index})`}><ellipse cx={ring.x} cy={ring.y} rx={ring.rx} ry={ring.ry} transform={`rotate(${ring.angle} ${ring.x} ${ring.y})`} strokeWidth={ring.width} fill="none" /></g>
      {onSelect && <ellipse className="ring-hit-area" cx={ring.x} cy={ring.y} rx={ring.rx} ry={ring.ry} transform={`rotate(${ring.angle} ${ring.x} ${ring.y})`} fill="none" strokeWidth="32" />}
    </g>)}
    {technical && <g className="ring-leaders"><path d="M142 195H40V110M350 80V48H520M541 310H646V366M281 465V537H72" /><circle cx="142" cy="195" r="3" /><circle cx="350" cy="80" r="3" /><circle cx="541" cy="310" r="3" /><circle cx="281" cy="465" r="3" /><text x="40" y="92">Machine</text><text x="526" y="52">Capability</text><text x="558" y="390">Application</text><text x="72" y="562">People</text></g>}
  </svg>;
}
function RingHeadline() { return <h1>Build apps<br />for robots<span>.</span></h1>; }
function RingLinks() { return <div className="ring-product-links"><Link to="/sdk">Explore the SDK</Link><Link to="/studio">Discover Studio</Link></div>; }
function ConceptSequence() { return <ol className="ring-sequence">{concepts.map((concept, index) => <li key={concept}><span>{concept}</span><p>{explanations[index]}</p></li>)}</ol>; }

export function EngineeredObjectHero() {
  return <section className="ring-hero ring-engineered"><div className="ring-hero-split"><div className="ring-intro"><RingHeadline /><p>Existing machines. Explicit capabilities. Useful applications, with people involved.</p><RingLinks /></div><figure className="ring-figure"><RingAssembly /><figcaption>Machine → Capability → Application → People</figcaption></figure></div><ConceptSequence /></section>;
}
export function ApplicationConnectionHero() {
  return <section className="ring-hero ring-connection"><div className="ring-connection-title"><RingHeadline /><p className="ring-deck">The application is<br />where it comes together.</p></div><div className="connection-body"><figure className="ring-figure"><RingAssembly geometry="connection" /><figcaption>Application intersects machine, capability, and people.</figcaption></figure><div className="connection-explanation"><h2>One application layer.</h2><p>Use the capabilities your robot already provides. Combine them into useful work, adapt that logic, and keep people in the workflow.</p><RingLinks /><dl>{concepts.map((concept, index) => <div key={concept}><dt>{concept}</dt><dd>{explanations[index]}</dd></div>)}</dl></div></div></section>;
}
export function TechnicalEditorialHero() {
  return <section className="ring-hero ring-technical"><div className="technical-heading"><RingHeadline /><p>From the machine’s interfaces<br />to the work people need done.</p></div><div className="technical-sheet"><figure className="ring-figure"><RingAssembly technical /><figcaption>Conceptual relationships · not a system architecture</figcaption></figure><div className="technical-notes">{concepts.map((concept, index) => <div key={concept}><h2>{concept}</h2><p>{explanations[index]}</p></div>)}<RingLinks /></div></div></section>;
}
export function WovenSystemHero() {
  return <section className="ring-hero ring-woven"><figure className="woven-figure"><RingAssembly geometry="woven" /><figcaption>Four roles. One connected system.</figcaption></figure><div className="woven-statement"><RingHeadline /><div><p>Hardware and software are only part of the system. Applications connect what a machine can do with what people need it to do.</p><RingLinks /></div></div><div className="woven-legend">{concepts.map(concept => <span key={concept}>{concept}</span>)}</div></section>;
}
export function LivingSystemHero() {
  const [active, setActive] = useState(2);
  return <section className="ring-hero ring-living"><div className="living-ring-heading"><RingHeadline /><p>Explore the relationships<br />behind a robot application.</p></div><div className="living-ring-body"><figure className="ring-figure"><RingAssembly geometry="connection" active={active} onSelect={setActive} /><figcaption>Select a ring or a concept to explore.</figcaption></figure><div className="ring-explorer"><div className="concept-controls" role="group" aria-label="Explore four connected concepts">{concepts.map((concept, index) => <button key={concept} aria-pressed={active === index} onClick={() => setActive(index)}>{concept}</button>)}</div><div className="concept-explanation" aria-live="polite" aria-atomic="true"><span className="concept-context">Machine → Capability → Application → People</span><h2>{concepts[active]}</h2><p>{explanations[active]}</p></div><RingLinks /></div></div></section>;
}
const movementConcepts = [
  { name: 'Machine', caption: 'You already built it.', description: 'Start with the robot, hardware, and robotics stack you already have.' },
  { name: 'Capability', caption: 'Expose what it can do.', description: 'Capabilities describe the interfaces an application can use to sense and act.' },
  { name: 'Application · SDK', caption: 'Give it something useful to do.', description: 'Write and adapt Python application logic using the capabilities your robot provides.' },
  { name: 'People · Studio', caption: 'Keep people in charge.', description: 'Bring operators into the workflow and maintain a record of application activity.' },
];
export function ResponsiveSystemHero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<number | null>(null);
  const reduced = useRef(false);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { reduced.current = query.matches; if (query.matches) { root.current?.style.setProperty('--motion-x', '0'); root.current?.style.setProperty('--motion-y', '0'); } };
    update(); query.addEventListener('change', update);
    return () => { query.removeEventListener('change', update); if (frame.current !== null) cancelAnimationFrame(frame.current); };
  }, []);
  const reset = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    root.current?.style.setProperty('--motion-x', '0');
    root.current?.style.setProperty('--motion-y', '0');
  };
  return <section ref={root} className="responsive-system-hero" onPointerMove={event => {
    if (reduced.current || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => { root.current?.style.setProperty('--motion-x', String(x)); root.current?.style.setProperty('--motion-y', String(y)); frame.current = null; });
  }} onPointerLeave={reset}>
    <div className="responsive-system-intro"><h1>Build apps<br />for robots.</h1><div><p>The hardware is only the beginning. Ringfour is what comes next — and what keeps people in charge.</p><div className="responsive-system-links"><Link to="/sdk"><i className="sdk-dot" />Explore the SDK</Link><Link to="/studio"><i className="studio-dot" />See Studio</Link></div></div></div>
    <div className="responsive-system-track" role="group" aria-label="Explore the connected roles of a robot application">
      {movementConcepts.map((concept, index) => <button key={concept.name} className={`system-concept-node node-${index} ${active === index ? 'node-selected' : ''}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} aria-pressed={active === index} aria-label={`${concept.name}: ${concept.description}`}>
        <span className="concept-disc"><svg viewBox="0 0 220 220" aria-hidden="true"><circle className="disc-outline" cx="110" cy="110" r="107" />{index === 1 && <circle className="disc-core" cx="110" cy="110" r="41" />}{index === 3 && <circle className="disc-hole" cx="110" cy="110" r="43" />}<text x="110" y="125" textAnchor="middle" fill="currentColor" fontFamily="Space Grotesk, sans-serif" fontSize="32" fontWeight="400">{String(index + 1).padStart(2, '0')}</text></svg></span>
        <span className="concept-disc-label">{concept.name}</span><span className="concept-disc-caption">{concept.caption}</span>
      </button>)}
    </div>
  </section>;
}

export function OriginalWithRingsHero() {
  return <section className="original-rings-hero">
    <div className="original-rings-copy">
      <h1>Build apps<br />for robots<span>.</span></h1>
      <p className="original-rings-support"><span>Give robots something useful to do.</span><span>Change what they do, whenever you need to.</span><span>Keep people responsible for what they do.</span></p>
      <RingLinks />
    </div>
    <ol className="vertical-ring-concepts" aria-label="Machine, Capability, Application, People">
      {concepts.map((concept, index) => <li key={concept} className={`vertical-concept vertical-concept-${index}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="14" /></svg>
        <div><h2>{concept}</h2><p>{explanations[index]}</p></div>
      </li>)}
    </ol>
  </section>;
}

export function ConceptTimeline() {
  return <section className="progression-band" aria-label="The four roles of a robot application">
    <ol className="progression-track" aria-label="Machine to capability to application to people">
      {concepts.map((concept, index) => <li key={concept} className={`progression-step progression-step-${index}`}><article><span className="progression-number">{String(index + 1).padStart(2, '0')}</span><h2>{concept}</h2><p>{explanations[index]}</p>{index === 2 && <Link to="/sdk">Explore the SDK</Link>}{index === 3 && <Link to="/studio">Discover Studio</Link>}</article></li>)}
    </ol>
  </section>;
}

export function ProgressionHero({ studioUrl }: { studioUrl?: string }) {
  return (
    <div className="workbench-hero">
      <div className="workbench-stage">
        <div className="workbench-copy">
          <h1><span>Build apps</span> <span>for robots.</span></h1>
          {studioUrl && <div className="actions workbench-actions">
            <a className="button button-orange" href="/sdk">Explore the SDK</a>
            <a className="button button-line" href={studioUrl}>Open Studio</a>
          </div>}
        </div>
        <div className="workbench-art">
          <img src="/lunchbox.png" alt="A robot arm lowers a sandwich into an open lunchbox on a workbench." width="1672" height="941" fetchPriority="high" />
        </div>
      </div>
      <div className="workbench-statements">
        <p>Give robots useful work.</p>
        <p>Change what they do.</p>
        <p>See what’s running and step in when it matters.</p>
      </div>
    </div>
  );
}

const choices = [EditorialHero, EngineeredObjectHero, ApplicationConnectionHero, TechnicalEditorialHero, WovenSystemHero, LivingSystemHero, ResponsiveSystemHero, OriginalWithRingsHero, ProgressionHero];
const names = ['Original', 'Engineered Object', 'Application as Connection', 'Technical Editorial', 'Woven System', 'Living System', 'Responsive System', 'Original + Rings', 'Progression'];
export function RingHeroExploration() {
  const [selected, setSelected] = useState(8);
  const Hero = choices[selected];
  return <div className="ring-exploration">
    {import.meta.env?.DEV && <div className="ring-study-selector" role="group" aria-label="Four rings hero explorations"><span>Rings</span>{[1, 2, 3, 4, 5, 6, 7, 8].map(index => <button key={index} title={names[index]} aria-pressed={selected === index} onClick={() => setSelected(index)}>{index}</button>)}<button aria-pressed={selected === 0} onClick={() => setSelected(0)}>Original</button><span className="ring-study-name" aria-live="polite">{names[selected]}</span></div>}
    <Hero key={selected} />
  </div>;
}
