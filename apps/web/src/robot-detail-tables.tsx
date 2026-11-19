import type { RobotDetails } from './robot-details';

type Source = { label: string; url: string };
function SourceNote({ source, reviewed }: { source: Source; reviewed: string }) {
  return <p className="robot-source"><a href={source.url}>{source.label}</a><span>Reviewed <time dateTime={reviewed}>{reviewed}</time></span></p>;
}
export function RobotFactsTable({ caption, rows }: { caption: string; rows: readonly (readonly [string, string])[] }) {
  return <table className="robot-spec-table"><caption>{caption}</caption><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>;
}
export function RobotDetailTables({ details }: { details: RobotDetails }) {
  return <div className="wrap robot-detail-core">
    <div className="robot-detail-table-grid">
      <section id="hardware" className="robot-data-panel">
        <RobotFactsTable caption="What it has" rows={details.hardware} />
        <SourceNote source={details.hardwareSource} reviewed={details.reviewed} />
      </section>
      <section id="capabilities" className="robot-data-panel">
        <RobotFactsTable caption="What it can do" rows={details.capabilities} />
        <p className="robot-table-note">Hardware and upstream software capabilities. Ringfour integration status is listed separately below.</p>
        <SourceNote source={details.capabilitySource} reviewed={details.reviewed} />
      </section>
    </div>
    <section id="cost" className="robot-data-panel robot-cost-panel">
      <div className="robot-table-scroll" tabIndex={0} role="region" aria-label="Build cost estimates">
        <table className="robot-spec-table robot-cost-table">
          <caption>What it costs</caption>
          <thead><tr><th scope="col">Configuration</th><th scope="col">USD estimate</th><th scope="col">EUR estimate</th><th scope="col">What that covers</th></tr></thead>
          <tbody>{details.costs.map(cost => <tr key={cost.configuration}><th scope="row">{cost.configuration}</th><td className="robot-cost-value">{cost.usd}</td><td className="robot-cost-value">{cost.eur}</td><td>{cost.scope}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="robot-table-note">{details.costNote} These are published build estimates, not live retailer prices.</p>
      <SourceNote source={details.costSource} reviewed={details.reviewed} />
    </section>
    <section id="buy" className="robot-data-panel robot-buy-panel">
      <table className="robot-spec-table">
        <caption>Where to buy</caption>
        <thead><tr><th scope="col">Supplier</th><th scope="col">Buying options</th></tr></thead>
        <tbody>{details.offers.map(offer => <tr key={offer.url}>
          <th scope="row"><a href={offer.url} rel={offer.placement === 'sponsored' ? 'sponsored' : undefined}>{offer.seller}</a>{offer.placement === 'sponsored' && <span className="robot-sponsored">Sponsored</span>}</th>
          <td>{offer.description}</td>
        </tr>)}</tbody>
      </table>
      <p className="robot-table-note">Visit the supplier for current price, availability, and package contents.</p>
      <SourceNote source={details.offerSource} reviewed={details.reviewed} />
    </section>
  </div>;
}
