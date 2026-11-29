import type { robotCatalog } from './robot-catalog';

type RobotSlug = (typeof robotCatalog)[number]['slug'];
type Source = { label: string; url: string };
export type RobotDetails = {
  type: 'arm' | 'mobile';
  reviewed: string;
  hardware: readonly (readonly [string, string])[];
  hardwareSource: Source;
  upstreamFeatures: readonly (readonly [string, string])[];
  upstreamSource: Source;
  costs: { configuration: string; usd: string; eur: string; scope: string }[];
  costNote: string;
  costSource: Source;
  offers: { seller: string; url: string; description: string; placement: 'editorial' | 'sponsored' }[];
  offerSource: Source;
};

const soProject = 'https://github.com/TheRobotStudio/SO-ARM100';
const xleProject = 'https://github.com/Vector-Wangel/XLeRobot';
const kiwiProject = 'https://github.com/SIGRobotics-UIUC/LeKiwi';

export const robotDetails: Record<RobotSlug, RobotDetails> = {
  xlerobot: {
    type: 'mobile', reviewed: '2026-11-19',
    hardware: [
      ['Manipulation', 'Two SO-101-derived arms with grippers'],
      ['Mobility', 'Cart platform; omni-wheel and newer two-wheel variants'],
      ['Vision', 'RGB head camera; wrist cameras and depth upgrades vary by build'],
      ['Compute', 'External laptop; optional Raspberry Pi'],
      ['Power', 'External battery / power station, selected for the build'],
    ],
    hardwareSource: { label: 'Project and build variants', url: xleProject },
    upstreamFeatures: [
      ['Manipulation', 'Two-arm grasping and object-handling experiments'],
      ['Teleoperation', 'Keyboard, gamepad, and VR examples upstream'],
      ['Simulation', 'Published models and simulation examples'],
      ['Robot learning', 'Upstream learning tutorials; task performance depends on training and setup'],
    ],
    upstreamSource: { label: 'XLeRobot documentation', url: 'https://xlerobot.readthedocs.io/en/latest/' },
    costs: [{ configuration: 'Basic DIY build', usd: '~$660', eur: '~€680', scope: 'Published laptop-based build with one RGB head camera; not a quote for every base variant.' }],
    costNote: 'Project estimate excludes 3D printing, tools, shipping, and taxes. Laptop supplied by the builder; upgrades add cost.',
    costSource: { label: 'Project bill of materials', url: 'https://github.com/Vector-Wangel/XLeRobot/blob/main/docs/en/source/hardware/getting_started/material.md' },
    offers: [{ seller: 'WowRobo', url: 'https://shop.wowrobo.com/products/xlerobot-dual-arm-mobile-household-robot-kit', description: 'Developer assembly kit; project announcement excludes battery and cart. Check the selected package.', placement: 'editorial' }],
    offerSource: { label: 'Vendor linked by the project', url: xleProject },
  },
  'so-101': {
    type: 'arm', reviewed: '2026-11-19',
    hardware: [
      ['Manipulation', 'Five arm joints and one gripper; six follower servos'],
      ['Mobility', 'Fixed desktop base'],
      ['Vision', 'Optional cameras and mounts; package dependent'],
      ['Compute', 'External computer via USB motor-control board'],
      ['Power', '5V or 12V follower setup; matching supply required'],
    ],
    hardwareSource: { label: 'SO-101 assembly guide', url: 'https://huggingface.co/docs/lerobot/so101' },
    upstreamFeatures: [
      ['Manipulation', 'Bench-scale grasping and placement experiments'],
      ['Teleoperation', 'Separate leader arm controls the follower'],
      ['Data collection', 'Record demonstrations with LeRobot and configured cameras'],
      ['Robot learning', 'Train and run task-specific policies with LeRobot'],
    ],
    upstreamSource: { label: 'SO-101 project and LeRobot guides', url: soProject },
    costs: [{ configuration: 'DIY leader + follower', usd: '~$230', eur: '~€226', scope: 'Two-arm parts-list total, not the cost of one follower or an assembled kit.' }],
    costNote: 'Rounded project BOM totals. Budget separately for printed frames, cameras, computer, shipping, and taxes; kit contents vary.',
    costSource: { label: 'Two-arm bill of materials', url: `${soProject}#sourcing-parts` },
    offers: [
      { seller: 'Seeed Studio', url: 'https://www.seeedstudio.com/SO-ARM100-Low-Cost-AI-Arm-Kit.html', description: 'SO-series kits; choose SO-101 and check arm count and printed parts.', placement: 'editorial' },
      { seller: 'WowRobo', url: 'https://shop.wowrobo.com/products/so-arm101-diy-kit-assembled-version-1', description: 'SO-101 kits and assembled options; check selected configuration.', placement: 'editorial' },
    ],
    offerSource: { label: 'Project-listed kit suppliers', url: `${soProject}#kits` },
  },
  lekiwi: {
    type: 'mobile', reviewed: '2026-11-19',
    hardware: [
      ['Manipulation', 'One SO-101 arm with gripper'],
      ['Mobility', 'Three omni wheels for holonomic movement'],
      ['Vision', 'Workspace and wrist RGB cameras'],
      ['Compute', 'Raspberry Pi 5 and laptop; wired variant uses a laptop'],
      ['Power', '5V, 12V, and wired build options'],
    ],
    hardwareSource: { label: 'LeKiwi hardware overview', url: kiwiProject },
    upstreamFeatures: [
      ['Manipulation', 'Arm control combined with base movement'],
      ['Teleoperation', 'Keyboard base control and leader-arm input'],
      ['Data collection', 'Record demonstrations through LeRobot'],
      ['Navigation', 'Omnidirectional driving; autonomous navigation requires a separate stack'],
    ],
    upstreamSource: { label: 'LeKiwi operation guide', url: 'https://huggingface.co/docs/lerobot/lekiwi' },
    costs: [
      { configuration: '12V DIY build', usd: '~$482', eur: '~€546', scope: 'Project full-build parts estimate.' },
      { configuration: '5V DIY build', usd: '~$499', eur: '~€526', scope: 'Project full-build parts estimate.' },
      { configuration: 'Wired base only', usd: '~$184', eur: '~€235', scope: 'Base only; not a complete arm-equipped robot.' },
    ],
    costNote: 'Project BOM estimates exclude 3D printing. Allow for shipping, taxes, and a laptop; confirm the exact parts and arm configuration.',
    costSource: { label: 'LeKiwi bill of materials', url: `${kiwiProject}/blob/main/BOM.md` },
    offers: [{ seller: 'Seeed Studio', url: 'https://www.seeedstudio.com/LeKiwi-Full-Kit-12V-Verision.html', description: '12V kit linked in the project BOM; check included arm, printed parts, and battery.', placement: 'editorial' }],
    offerSource: { label: 'Supplier in the project BOM', url: `${kiwiProject}/blob/main/BOM.md` },
  },
};
