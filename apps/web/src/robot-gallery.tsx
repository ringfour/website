import { useEffect, useState } from 'react';
import { filterRobots, getRobotType, robotTypeFilters } from './robot-filter';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { robotDetails } from './robot-details';
import { RobotDetailTables, RobotFactsTable } from './robot-detail-tables';
import { robotCatalog } from './robot-catalog';

type CatalogRobot = (typeof robotCatalog)[number];
function RobotCard({ robot }: { robot: CatalogRobot }) {
  return <article className={`robot-gallery-card robot-gallery-card-${robot.slug}`}>
    <Link className="robot-gallery-image" to={`/robots/${robot.slug}`} aria-label={`Explore ${robot.name}`}>
      <img src={robot.image} alt={robot.imageAlt} style={{ objectPosition: robot.imagePosition }} loading="lazy" />
    </Link>
    <div className="robot-gallery-card-copy">
      <span className="robot-gallery-kind">{robot.kind}</span>
      <h2><Link to={`/robots/${robot.slug}`}>{robot.name}</Link></h2>
      <p>{robot.summary}</p>
      <div className="robot-gallery-card-bottom"><span className={`robot-status robot-status-${robot.statusKind}`}>{robot.status}</span><Link to={`/robots/${robot.slug}`}>View robot</Link></div>
    </div>
  </article>;
}
export function RobotGallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  // Static pages contain all robots; apply URL filters after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const activeType = mounted ? getRobotType(searchParams.get('type')) : 'all';
  const visibleRobots = filterRobots(activeType);
  function selectType(type: string) {
    const next = new URLSearchParams(searchParams);
    if (type === 'all') next.delete('type');
    else next.set('type', type);
    setSearchParams(next, { preventScrollReset: true });
  }
  return <main className="robot-gallery-page">
    <header className="robot-gallery-intro wrap">
      <span className="home-product-label">Ringfour / Robot gallery</span>
      <h1>Different robots.<br /><span>One approach.</span></h1>
      <p className="robot-gallery-description">Explore open-source robot arms and mobile platforms, the capabilities they offer, and where each Ringfour integration stands.</p>
    </header>
    <div className="wrap robot-gallery-filter-bar">
      <div className="robot-type-filters" role="group" aria-label="Filter by robot type">
        {robotTypeFilters.map(filter => <button key={filter.value} type="button" aria-pressed={activeType === filter.value} onClick={() => selectType(filter.value)}>{filter.label}<span>{filterRobots(filter.value).length}</span></button>)}
      </div>
      <p role="status">{visibleRobots.length} {visibleRobots.length === 1 ? 'robot' : 'robots'}</p>
    </div>
    <section className="wrap robot-gallery-grid" aria-label="Robot gallery">
      {visibleRobots.map(robot => <RobotCard key={robot.slug} robot={robot} />)}
    </section>
    <div className="wrap robot-gallery-build-wrap"><section className="robot-gallery-build"><h2>Your robot next?</h2><div><p>Expose its capabilities through a robot profile. Build applications against the interfaces it actually provides.</p><Link className="text-link" to="/sdk">Explore the SDK</Link><a className="text-link" href="https://docs.ringfour.eu/docs/guides/creating-a-robot-profile">Create a robot profile</a></div></section></div>
  </main>;
}
export function RobotDetail() {
  const { slug } = useParams();
  const robot = robotCatalog.find(entry => entry.slug === slug);
  if (!robot) return <main className="robot-gallery-page"><div className="wrap robot-gallery-intro"><h1>Robot not found.</h1><Link to="/robots">Back to the gallery</Link></div></main>;
  const details = robotDetails[robot.slug];
  return <main className="robot-detail-page">
    <header className="wrap robot-detail-intro">
      <Link className="robot-gallery-back" to="/robots">All robots</Link>
      <div className="robot-detail-heading"><div><span className="robot-gallery-kind">{robot.kind}</span><h1>{robot.name}<span>.</span></h1></div><p>{robot.summary}</p></div>
    </header>
    <nav className="wrap robot-detail-jump" aria-label="On this robot page"><a href="#hardware">Hardware</a><a href="#capabilities">Capabilities</a><a href="#cost">Cost</a><a href="#buy">Where to buy</a><a href="#integration">Ringfour integration</a></nav>
    <div className="wrap robot-detail-layout">
      <figure className="robot-detail-photo"><img src={robot.image} alt={robot.imageAlt} style={{ objectPosition: robot.imagePosition }} fetchPriority="high" /><figcaption>Image: <a href={robot.photoSource}>{robot.photoCredit}</a> · <a href={robot.license}>Apache 2.0</a>. Hardware pictured is a project reference.</figcaption></figure>
      <div className="robot-detail-overview"><span className={`robot-status robot-status-${robot.statusKind}`}>{robot.status}</span><h2>{robot.summary}</h2><p>{robot.overview}</p><RobotFactsTable caption="At a glance" rows={robot.facts} /><a className="text-link" href={robot.project}>Original robot project</a></div>
    </div>
    <RobotDetailTables details={details} />
    <section id="integration" className="robot-detail-integration"><div className="wrap robot-detail-integration-grid"><div><span className="home-product-label">With Ringfour</span><h2>{robot.statusKind === 'simulation' ? 'From simulation to application.' : 'The integration path.'}</h2><p>{robot.integration}</p></div><div><h3>What is verified</h3><p>{robot.evidence}</p><a className="text-link" href={robot.integrationSource}>{robot.statusKind === 'simulation' ? 'Explore the ROS 2 workspace' : 'Explore the hardware guide'}</a></div></div></section>
    <section className="wrap robot-detail-sections" aria-label="Robot details">{robot.sections.map(([title, body]) => <article key={title}><h2>{title}</h2><p>{body}</p></article>)}</section>
    <nav className="wrap robot-detail-more" aria-label="More robots"><h2>Keep exploring.</h2><div>{robotCatalog.filter(entry => entry.slug !== slug).map(entry => <Link key={entry.slug} to={`/robots/${entry.slug}`}><img src={entry.image} alt="" loading="lazy" style={{ objectPosition: entry.imagePosition }} /><span>{entry.name}</span></Link>)}</div></nav>
  </main>;
}
