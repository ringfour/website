import { useState } from 'react';
import { Link } from 'react-router-dom';

function ProductLinks() {
  return <div className="study-links"><Link to="/sdk">Explore SDK</Link><Link to="/studio">Discover Studio</Link></div>;
}

export function StatementHero() {
  return <section className="hero-study study-statement" aria-label="The Statement">
    <div className="study-statement-copy">
      <h1>Build apps<br />for robots<span className="study-signal">.</span></h1>
      <p className="study-continuation"><span>Adapt them</span> as your needs change.<br /><span>Operate them</span> responsibly.</p>
    </div>
    <ProductLinks />
  </section>;
}

export function ConnectedSystemHero() {
  return <section className="hero-study study-system" aria-label="The Connected System">
    <div className="system-intro"><h1>Build apps<br />for robots<span className="study-signal">.</span></h1></div>
    <div className="system-parts">
      <Link to="/sdk" className="system-part system-sdk"><span>Ringfour SDK</span><h2>Build freely.</h2><p>Write robot applications in Python, connect to existing capabilities, and experiment without rebuilding your software stack.</p><span className="system-destination">Explore SDK</span></Link>
      <Link to="/studio" className="system-part system-studio"><span>Ringfour Studio</span><h2>Operate with confidence.</h2><p>Manage application deployments, involve people in important decisions, and understand what happened across your robots.</p><span className="system-destination">Explore Studio</span></Link>
    </div>
  </section>;
}

export function ProductInstrumentHero() {
  return <section className="hero-study study-instrument" aria-label="The Product Instrument">
    <div className="instrument-title"><h1>Build apps<br />for robots<span className="study-signal">.</span></h1><p>Give them something to do.<br />Keep the freedom to change it.</p></div>
    <ol className="instrument-stages">
      <li><span className="instrument-index">01</span><div><h2>Build</h2><p>Write robot applications in Python.</p></div><a href="https://docs.ringfour.eu/docs/getting-started/introduction">Get started</a></li>
      <li><span className="instrument-index">02</span><div><h2>Adapt</h2><p>Change the application as your needs change.</p></div><Link to="/sdk">SDK</Link></li>
      <li><span className="instrument-index">03</span><div><h2>Operate</h2><p>Bring people and operational history into the workflow.</p></div><Link to="/studio">Studio</Link></li>
    </ol>
  </section>;
}

export function ExperienceHero() {
  return <section className="hero-study study-experience" aria-label="The Experience">
    <div className="experience-rule" aria-hidden="true" />
    <h1>Build apps<br />for robots.</h1>
    <div className="experience-bottom"><p>Give them something to do. The freedom to do something else tomorrow. And the tools to operate responsibly.</p><ProductLinks /></div>
  </section>;
}

const stages = [
  { name: 'Build', text: 'Write application logic in Python. Connect it to the capabilities your robot provides.', action: 'Explore SDK', url: '/sdk', detail: 'Application logic', secondary: 'Python + robot capabilities' },
  { name: 'Adapt', text: 'Change what the application does as your needs evolve. Keep hardware-specific implementation in the robot integration.', action: 'Explore SDK', url: '/sdk', detail: 'Updated application logic', secondary: 'Same application, a different task' },
  { name: 'Operate', text: 'Use Studio for deployment management, operator workflows, and recorded operational history.', action: 'Discover Studio', url: '/studio', detail: 'Application in operation', secondary: 'Deployments + people + history' },
];
export function LivingApplicationHero() {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];
  return <section className="hero-study study-living" aria-label="The Living Application">
    <div className="living-intro"><h1>Build apps<br />for robots<span className="study-signal">.</span></h1><p>One application.<br />Room to do something different.</p></div>
    <div className="living-diagram">
      <div className="lifecycle-choices" role="group" aria-label="Explore the application lifecycle">{stages.map((item, index) => <button key={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.name}</button>)}</div>
      <div className={`application-object application-stage-${selected}`}><div className="application-sheet"><span>Robot application</span><div className="application-lines" aria-hidden="true"><i /><i /><i /><i /></div><strong>{stage.detail}</strong><small>{stage.secondary}</small></div></div>
      <div className="lifecycle-description" aria-live="polite"><p>{stage.text}</p><Link to={stage.url}>{stage.action}</Link></div>
      <small className="lifecycle-caption">Conceptual lifecycle illustration</small>
    </div>
  </section>;
}

export function ReferenceHero() {
  return <>
    <section className="reference-intro" aria-label="Build apps for robots">
      <h1 className="reference-title">
        <span className="reference-title-line"><span className="reference-outline">Build</span> apps</span>
        <span className="reference-title-line reference-title-offset"><span className="reference-outline">for</span> robots<span className="study-signal">.</span></span>
      </h1>
      <p>Build with Python, connect your existing robotics stack, and bring your applications to life with Ringfour.</p>
    </section>
    <section className="reference-products" aria-label="Ringfour products">
      <Link to="/sdk" className="reference-product reference-sdk"><span>Ringfour SDK / Open source</span><h2>Build freely.</h2><p>Write robot applications in Python, connect to existing capabilities, and experiment without rebuilding your software stack.</p><span className="reference-product-link">Explore the SDK</span></Link>
      <Link to="/studio" className="reference-product reference-studio"><span>Ringfour Studio / Operations</span><h2>Operate with confidence.</h2><p>Manage application deployments, involve people in important decisions, and understand what happened across your robots.</p><span className="reference-product-link">Explore Studio</span></Link>
    </section>
  </>;
}

const variants = [ReferenceHero, StatementHero, ConnectedSystemHero, ProductInstrumentHero, ExperienceHero, LivingApplicationHero];
const names = ['Reference', 'The Statement', 'The Connected System', 'The Product Instrument', 'The Experience', 'The Living Application'];
export function HeroExploration() {
  const [selection, setSelection] = useState(0);
  const Variant = variants[selection];
  return <div className="hero-exploration">
    {import.meta.env?.DEV && <div className="hero-exploration-picker" role="group" aria-label="Hero design exploration">
      <span>Hero exploration</span>
      {[1, 2, 3, 4, 5].map(index => <button key={index} aria-pressed={selection === index} title={names[index]} onClick={() => setSelection(index)}>{String(index).padStart(2, '0')}</button>)}
      <button aria-pressed={selection === 0} onClick={() => setSelection(0)}>Reference</button>
      <span className="exploration-name" aria-live="polite">{names[selection]}</span>
    </div>}
    <Variant key={selection} />
  </div>;
}

export function EditorialHero() {
  return <section className="editorial-hero">
    <h1>Build apps<br />for robots<span>.</span></h1>
    <div className="editorial-footer">
      <p className="editorial-manifesto">The industry got very good at building machines. Making them useful is the hard part.</p>
      <ol className="editorial-points">
        <li><span>01</span><p>Give robots something useful to do.</p></li>
        <li><span>02</span><p>Change what they do, whenever you need to.</p></li>
        <li><span>03</span><p>Keep people responsible for what they do.</p></li>
      </ol>
      <div className="editorial-links"><Link to="/sdk">Explore the SDK</Link><Link to="/studio">Meet Studio</Link></div>
    </div>
  </section>;
}
