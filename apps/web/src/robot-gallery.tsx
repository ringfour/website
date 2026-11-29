import { useEffect, useState } from 'react';
import { filterRobots, getRobotType, robotTypeFilters } from './robot-filter';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { robotDetails } from './robot-details';
import { RobotDetailTables, RobotFactsTable } from './robot-detail-tables';
import { robotCatalog, type RobotGalleryImage } from './robot-catalog';

type CatalogRobot = (typeof robotCatalog)[number];
function RobotStatus({ robot }: { robot: CatalogRobot }) {
  return <span className={`robot-status robot-status-${robot.statusKind}`}>{robot.status}</span>;
}

function RobotPhoto({ robot, teaser = false }: { robot: CatalogRobot; teaser?: boolean }) {
  const image = teaser && 'teaserImage' in robot
    ? robot.teaserImage
    : { src: robot.image, alt: robot.imageAlt, position: robot.imagePosition };
  return <div className="robot-gallery-image">
    <img src={image.src} alt={image.alt} style={{ objectPosition: 'position' in image ? image.position : undefined }}
      loading="lazy" />
  </div>;
}

export function HomeRobots() {
  const robot = robotCatalog[0];
  return <section className="profiles dark" aria-labelledby="home-profiles-title">
    <div className="wrap">
      <h2 id="home-profiles-title">Different robots. One approach.</h2>
      <div className="home-robot-grid">
        <article className="robot-gallery-card home-robot-card">
          <RobotPhoto robot={robot} teaser />
          <div className="robot-gallery-card-copy">
            <h3>{robot.name}</h3>
            <div className="robot-identity-meta"><RobotStatus robot={robot} /></div>
            <p>Two arms and a mobile base. Try the Ringfour integration in simulation.</p>
            <Link className="button button-orange" to={`/robots/${robot.slug}`}>View XLeRobot</Link>
          </div>
        </article>
        <article className="robot-gallery-card home-robot-card">
          <div className="robot-gallery-image">
            <img src="/robots/unclesam.png" alt="" loading="lazy" />
          </div>
          <div className="robot-gallery-card-copy">
            <h3>Your robot</h3>
            <p>Give your existing robot a Ringfour profile. Apps can use the capabilities your profile exposes.</p>
            <Link className="button button-orange" to="/sdk#profiles">Integrate your robot</Link>
          </div>
        </article>
      </div>
      <Link className="home-robots-more" to="/robots">Explore all robots</Link>
    </div>
  </section>;
}

function RobotCard({ robot }: { robot: CatalogRobot }) {
  return <article className="robot-gallery-card">
    <RobotPhoto robot={robot} />
    <div className="robot-gallery-card-copy">
      <h2>{robot.name}</h2>
      <div className="robot-identity-meta"><span>{robot.kind}</span><RobotStatus robot={robot} /></div>
      {robot.profileCapabilities.length > 0 && (
        <ul className="robot-capability-tags" aria-label="Ringfour profile capabilities">
          {robot.profileCapabilities.slice(0, 3).map(({ name }) => <li key={name}>{name}</li>)}
        </ul>
      )}
    </div>
    <Link className="button button-orange robot-gallery-action" to={`/robots/${robot.slug}`} aria-label={`View robot: ${robot.name}`}>View robot</Link>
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
      <h1>Robots</h1>
      <p className="robot-gallery-description">Find a robot, see what its Ringfour profile exposes, and check where the integration has been tested.</p>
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
function RobotDetailHeader({ robot }: { robot: CatalogRobot }) {
  const [selected, setSelected] = useState(0);
  const images: RobotGalleryImage[] = [
    {
      src: robot.image,
      alt: robot.imageAlt,
      position: robot.imagePosition,
      credit: robot.photoCredit,
      source: robot.photoSource,
      license: robot.license,
    },
    ...('gallery' in robot ? robot.gallery : []),
  ];
  const image = images[selected];

  return <header className="robot-detail-hero">
    <figure className="robot-detail-hero-media">
      <img src={image.src} alt={image.alt} style={{ objectPosition: image.position }} fetchPriority={selected === 0 ? 'high' : undefined} />
      <figcaption className="wrap robot-detail-hero-credit">
        <a href={image.source}>{image.credit}</a> · <a href={image.license}>Apache 2.0</a>
      </figcaption>
    </figure>
    <div className="wrap robot-detail-hero-content">
      <Link className="robot-gallery-back" to="/robots">← Back to robots</Link>
      <div className="robot-detail-hero-bottom">
        <div className="robot-detail-heading">
          <div>
            <div className="robot-detail-name"><h1>{robot.name}</h1><RobotStatus robot={robot} /></div>
            <div className="robot-identity-meta">{robot.kind}</div>
            <p className="robot-detail-summary">{robot.summary}</p>
          </div>
          <a className="button button-orange robot-gallery-action" href={robot.integrationSource ?? robot.project}>
            {robot.integrationSource ? 'View integration' : 'View project'}
          </a>
        </div>
        {images.length > 1 && (
          <div className="robot-hero-gallery" role="group" aria-label={`${robot.name} image gallery`}>
            {images.map((item, index) => (
              <button type="button" key={item.src} aria-label={`Show image ${index + 1}: ${item.alt}`}
                aria-pressed={index === selected} onClick={() => setSelected(index)}>
                <img src={item.src} alt="" loading="lazy" width="72" height="48" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  </header>;
}

export function RobotDetail() {
  const { slug } = useParams();
  const robot = robotCatalog.find(entry => entry.slug === slug);
  if (!robot) return <main className="robot-gallery-page"><div className="wrap robot-gallery-intro"><h1>Robot not found.</h1><Link to="/robots">Back to the gallery</Link></div></main>;
  const details = robotDetails[robot.slug];
  return <main className="robot-detail-page">
    <RobotDetailHeader key={robot.slug} robot={robot} />
    <div className="wrap robot-detail-intro">
      <dl className="robot-detail-facts">
        {robot.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </div>
    <nav className="wrap robot-detail-jump" aria-label="On this robot page">
      <a href="#capabilities">Ringfour capabilities</a><a href="#integration">Integration and setup</a><a href="#hardware">Hardware</a><a href="#cost">Cost</a><a href="#buy">Where to buy</a>
    </nav>
    <div className="wrap robot-detail-core">
      <section id="capabilities" className="robot-data-panel">
        <h2>Ringfour capabilities</h2>
        {robot.profileCapabilities.length ? (
          <dl className="robot-profile-capabilities">
            {robot.profileCapabilities.map(({ name, icon, use, requirement }) => (
              <div key={name}>
                <dt><img src={`/images/${icon}.svg`} alt="" width="20" height="20" />{name}</dt>
                <dd><p>{use}</p><p className="robot-capability-requirement">{requirement}</p></dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>No published standalone Ringfour profile is listed for {robot.name}. See Hardware for the upstream features.</p>
        )}
      </section>
      <section id="integration" className="robot-data-panel">
        <RobotFactsTable caption="Integration and setup" rows={robot.integration} />
        {'setupGuide' in robot && <p className="robot-setup-links">
          <a href={robot.setupGuide}>Simulator setup instructions</a>
          <a href={robot.integrationSource}>Integration source</a>
        </p>}
      </section>
    </div>
    <RobotDetailTables details={details} />
    <div className="wrap robot-detail-core">
      <section className="robot-data-panel">
        <h2>Project links</h2>
        <p>{robot.overview}</p>
        <p><a href={robot.project}>Original robot project</a>{'hardwareGuide' in robot && <> · <a href={robot.hardwareGuide}>Upstream hardware guide</a></>}</p>
      </section>
    </div>
    <nav className="wrap robot-detail-more" aria-label="More robots"><h2>Keep exploring.</h2><div>{robotCatalog.filter(entry => entry.slug !== slug).map(entry => <Link key={entry.slug} to={`/robots/${entry.slug}`}><img src={entry.image} alt="" loading="lazy" style={{ objectPosition: entry.imagePosition }} /><span>{entry.name}</span></Link>)}</div></nav>
  </main>;
}
