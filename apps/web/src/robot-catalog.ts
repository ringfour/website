export type RobotGalleryImage = {
  src: string;
  alt: string;
  position?: string;
  credit: string;
  source: string;
  license: string;
};

export const robotCatalog = [
  {
    slug: 'xlerobot', name: 'XLeRobot', kind: 'Dual-arm mobile robot',
    teaserImage: { src: '/robots/xlerobot-single.png', alt: 'XLeRobot in its simulated environment' },
    gallery: [
      {
        src: '/robots/xlerobot-single.png',
        alt: 'XLeRobot on a tiled floor in the MuJoCo simulator',
        credit: 'XLeRobotROS workspace and XLeRobot contributors',
        source: 'https://github.com/cristidragomir97/XLeRobotROS/blob/main/docs/media/full-robot.png',
        license: 'https://github.com/cristidragomir97/XLeRobotROS/blob/main/LICENSE',
      },
    ] satisfies RobotGalleryImage[],
    image: '/robots/xlerobot-gallery.png', imageAlt: 'XLeRobot with two arms mounted above a wheeled cart', imagePosition: 'right center',
    summary: 'Use two arms and a mobile base to develop mobile manipulation Apps in simulation.',
    overview: 'An open-source mobile manipulation platform from Victor Wang and the XLeRobot community. It brings two arms and a mobile base together in one approachable robot.',
    status: 'Simulation tested', statusKind: 'simulation',
    profileCapabilities: [
      { name: 'Cameras', icon: 'camera', use: 'Read RGB and depth frames from simulated camera streams.', requirement: 'Apps that need depth require an RGB-D stream from the standard simulator configuration.' },
      { name: 'Groups', icon: 'blocks', use: 'Read joint state and submit joint trajectories for the left arm, right arm, or head.', requirement: 'Use the matching joint group and controller. Strict motion requires a configured stop policy.' },
      { name: 'Mobility', icon: 'route', use: 'Read base pose and velocity from wheel odometry and command the simulated base through the configured control interface.', requirement: 'Base commands require the standard simulator’s mobility controller and motion permissions.' },
    ],
    integration: [
      ['Configuration and environment', 'XLeRobotROS standard model with two six-joint arm groups (including the jaws) and a two-joint head, running in MuJoCo with ROS 2 Jazzy. Acceptance was recorded on 7 November 2026.'],
      ['Test coverage', 'App execution lifecycle checks covered command and result reconciliation, retained terminal state, and restart recovery.'],
      ['Physical hardware', 'Physical XLeRobot validation remains pending.'],
    ],
    facts: [['Form', 'Dual-arm mobile platform'], ['Project', 'XLeRobot community'], ['Ringfour environment', 'Simulator'], ['Hardware validation', 'Pending']],
    project: 'https://github.com/Vector-Wangel/XLeRobot',
    integrationSource: 'https://github.com/cristidragomir97/XLeRobotROS',
    setupGuide: 'https://github.com/cristidragomir97/XLeRobotROS#run',
    photoCredit: 'Victor Wang and XLeRobot contributors',
    photoSource: 'https://github.com/Vector-Wangel/XLeRobot/blob/main/README.md',
    license: 'https://github.com/Vector-Wangel/XLeRobot/blob/main/LICENSE',
  },
  {
    slug: 'so-101', name: 'SO-101', kind: 'Desktop robot arm',
    image: '/robots/so101-gallery.webp', imageAlt: 'SO-101 follower arm with its gripper open on a workbench', imagePosition: 'center',
    summary: 'Use a compact desktop arm to explore manipulation and collect robot learning demonstrations.',
    overview: 'The Robot Studio’s open-source desktop arm, used in the LeRobot ecosystem for teleoperation and robot learning. A compact starting point for manipulation experiments.',
    status: 'Validation pending', statusKind: 'pending',
    profileCapabilities: [],
    integration: [
      ['Environment tested', 'No standalone Ringfour test environment documented.'],
      ['Test coverage', 'A standalone Ringfour profile and validation run are still needed for SO-101.'],
      ['Physical hardware', 'Physical validation remains pending.'],
    ],
    facts: [['Form', 'Fixed-base arm and gripper'], ['Project', 'The Robot Studio'], ['Ecosystem', 'LeRobot'], ['Ringfour validation', 'Pending']],
    project: 'https://github.com/TheRobotStudio/SO-ARM100',
    hardwareGuide: 'https://huggingface.co/docs/lerobot/so101',
    integrationSource: null,
    photoCredit: 'The Robot Studio and SO-ARM100 contributors',
    photoSource: 'https://github.com/TheRobotStudio/SO-ARM100/blob/main/media/SO101_Follower.webp',
    license: 'https://github.com/TheRobotStudio/SO-ARM100/blob/main/LICENSE',
  },
  {
    slug: 'lekiwi', name: 'LeKiwi', kind: 'Mobile manipulator',
    image: '/robots/lekiwi-gallery.jpg', imageAlt: 'LeKiwi robot with an arm mounted on a three-wheel mobile base', imagePosition: 'center',
    summary: 'Use an arm on an omnidirectional base to explore manipulation beyond the workbench.',
    overview: 'An open-source mobile manipulator from SIGRobotics at the University of Illinois. LeKiwi combines an arm with a compact omnidirectional base and is part of the LeRobot ecosystem.',
    status: 'Validation pending', statusKind: 'pending',
    profileCapabilities: [],
    integration: [
      ['Environment tested', 'No standalone Ringfour test environment documented.'],
      ['Test coverage', 'The XLeRobot simulator builds on LeKiwi ROS 2 work. A standalone LeKiwi profile and validation run are still needed.'],
      ['Physical hardware', 'Physical validation remains pending.'],
    ],
    facts: [['Form', 'Arm on a mobile base'], ['Project', 'SIGRobotics UIUC'], ['Ecosystem', 'LeRobot'], ['Ringfour validation', 'Pending']],
    project: 'https://github.com/SIGRobotics-UIUC/LeKiwi',
    hardwareGuide: 'https://huggingface.co/docs/lerobot/lekiwi',
    integrationSource: null,
    photoCredit: 'SIGRobotics UIUC and LeKiwi contributors',
    photoSource: 'https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/media/lekiwi_real.jpg',
    license: 'https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/LICENSE.txt',
  },
] as const;

const hiddenRobotSlugs = new Set(['so-101', 'lekiwi']);
export const publicRobotCatalog = robotCatalog.filter(robot => !hiddenRobotSlugs.has(robot.slug));

export const robotPageMetadata = Object.fromEntries([
  ['/robots', { title: 'Robot gallery — Ringfour', description: 'Explore the XLeRobot Ringfour integration, with capabilities, setup information, and simulation test coverage.' }],
  ...publicRobotCatalog.map(robot => [`/robots/${robot.slug}`, { title: `${robot.name} — Ringfour robot gallery`, description: `${robot.kind}. ${robot.summary} Ringfour status: ${robot.status.toLowerCase()}.` }]),
]);
