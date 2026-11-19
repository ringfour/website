import { Link } from 'react-router-dom';

export const homePythonExample = `from ringfour import Robot

with Robot("ws://127.0.0.1:10101") as robot:
    battery = robot.get_battery()
    if battery is not None:
        print("Battery:", battery.level)

    goal = robot.places.get("inspection")
    with robot.start_navigation(goal) as op:
        for update in op.updates():
            print(update.state, update.progress)

        result = op.result()
        print("Arrived:", result.final_pose)`;

// This fixed example is source-reviewed, not an editable Python interpreter.
function PythonCode() {
  const tokens = homePythonExample.split(/("[^"\n]*"|\b(?:from|import|with|as|if|is|not|for|in|None|Robot|print)\b)/g);
  return <code>{tokens.map((token, index) => {
    const kind = token.startsWith('"') ? 'string' : /^(Robot|print)$/.test(token) ? 'function' : /^(from|import|with|as|if|is|not|for|in|None)$/.test(token) ? 'keyword' : '';
    return kind ? <span key={index} className={`py-${kind}`}>{token}</span> : token;
  })}</code>;
}
export function RobotCodeExample() {
  return <div className="code-block"><pre tabIndex={0} aria-label="Python SDK example: read battery and follow a navigation operation"><PythonCode /></pre></div>;
}

const profiles = [
  { name: 'Mobile inspection profile', mapping: 'Front camera', compatible: true, motion: 'Navigation', camera: 'RGB frame' },
  { name: 'Workcell profile', mapping: 'Overhead camera', compatible: true, motion: 'Joint control', camera: 'RGB frame' },
  { name: 'Mobile base profile', mapping: 'No camera mapping', compatible: false, motion: 'Navigation', camera: 'Unavailable' },
];
export function CapabilityMapping() {
  return <div className="capability-mapping">
    <div className="mapping-application"><div><span className="mapping-label">Same application</span><h3>Inspect a camera frame.</h3></div><p>Requires an RGB camera frame.<br />Does not require navigation or joint control.</p></div>
    <div className="mapping-profiles">{profiles.map(profile => <article key={profile.name} className="mapping-profile">
      <h3>{profile.name}</h3>
      <p className={profile.compatible ? 'mapping-match' : 'mapping-missing'}>{profile.compatible ? 'Camera contract available' : 'Required camera missing'}</p>
      <dl><div><dt>Camera</dt><dd>{profile.camera}</dd></div><div><dt>Mapping</dt><dd>{profile.mapping}</dd></div><div><dt>Motion</dt><dd>{profile.motion}</dd></div></dl>
    </article>)}</div>
    <p className="mapping-qualification">Illustrative capability mappings. Compatibility depends on the required interfaces and behavior; these are not validated hardware integrations.</p>
    <Link className="text-link" to="/sdk#portability">Explore robot profiles</Link>
  </div>;
}

export function AudienceGroups() {
  return <div className="audience-groups">
    <article className="audience-group audience-makers"><span className="audience-group-label">Developers, researchers &amp; AI teams</span><h3>Write what the robot does.</h3><dl>
      <div><dt>Developers</dt><dd>Build Python apps on the robotics stack you already use.</dd></div>
      <div><dt>Researchers</dt><dd>Run experiments and adapt the implementation to your work.</dd></div>
      <div><dt>AI-native teams</dt><dd>Combine models and learned policies with explicit application logic.</dd></div>
    </dl></article>
    <article className="audience-group"><span className="audience-group-label">Integrators</span><h3>Connect it to the machine.</h3><p>Reuse application logic across deployments where the required interfaces match.</p></article>
    <article className="audience-group"><span className="audience-group-label">Robot vendors</span><h3>Give others a place to build.</h3><p>Expose your hardware’s capabilities through explicit interfaces developers can use.</p></article>
  </div>;
}
