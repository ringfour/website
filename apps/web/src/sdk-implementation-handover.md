# SDK page implementation handover

## Sources

| Page example | Implementation and evidence |
| --- | --- |
| Hero import and first application guide | `ringfour-sdk/README.md`, `ringfour/client.py`, `ringfour/sensing.py` and `ringfour/data.py` in the SDK checkout. The complete camera script is in the First application guide. |
| Base101 hero render | Cropped and compressed from [the Base101 project’s chassis render](https://github.com/robocore-labs/base101/blob/1f1a4004ac7dfb2257b8ce7a6e40fa4a9a795ece/img/moneyshot.png). The image links to the camera mapping on this page. |
| Base101 profile and its Python counterpart | `ringfour-virtual/dependencies/base101/profiles/base101_hw.yaml`, `ringfour-agent/src/ringfour_agent/ringfour_agent/models/profile.py` and `ros.py` beside it. The SDK consumes the named camera through `Robot.cameras` and `Camera.get_frame()`. |
| Architecture | SDK API reference and Agent README. The Agent handles robot operations and ROS 2 connections. Platform `apps/daemon` and `apps/runner` coordinate deployment and process management. Details live in the ROS 2 interoperability guide. |
| Camera to YOLO | Complete example in Build a vision application. SDK `ImageFrame.image` provides RGB uint8 pixels. [Ultralytics Predict](https://docs.ultralytics.com/modes/predict/#inference-sources) specifies BGR uint8 NumPy input. |
| CLI | Platform `apps/cli/README.md` and `apps/cli/src/ringfour_cli/main.py` document and implement the single push/start/follow command. Platform `docs/evidence/07.md`, Existing live-stack development execution, records the separately labeled hello stdout from `dev restart --follow`. No new deployment was performed. |
| Base101 Gradio excerpt | `ringfour-missions/ringfour-ui-base101/main.py`, the Platform `packages/ringfour-ui/README.md`, and Platform `docs/evidence/10.md`. |
| Mapping profile comparison | SDK `Robot.get_map()` and `Robot.get_pose()`. |
| Movement profile comparison | SDK `Robot.get_velocity()` reads base-frame odometry. `ringfour/models/spatial.py` defines `Twist`, whose linear and angular components use m/s and rad/s. |
| MOD101 arm comparison | `XLeRobotROS/dependencies/mod101/profiles/mod101_harness_hw.yaml` defines the `arm` group and wrist tip. SDK `ringfour/sensing.py` implements `Arm.get_joint_positions()`. |
| Inverse kinematics and wrist constraints | The MOD101 harness profile supplies `tip: wrist_flange` and `dof_mask: [1, 1, 1, 1, 1, 0]`. The SDK’s `ringfour/kinematics.py`, function `ik`, defines the axis order and returns a `JointConfiguration` on success. |
| Spatial tools | SDK `ringfour/sensing.py` implements `get_synced` and `deproject`. Agent `sensing.py` checks the retained frame’s depth, intrinsics and pixel. SDK `ringfour/kinematics.py` implements `fk` and `ik`. |
| Vision-language model | The complete script in `guides/integrating-ai-models.mdx` sends a JPEG encoded from the SDK RGB array to [Ollama’s Python vision API](https://docs.ollama.com/capabilities/vision) using [Gemma 3 4B](https://ollama.com/library/gemma3:4b). |
| Advanced feature rows | SDK `ringfour/tf.py` for stamped poses, `ringfour/client.py` for fresh measurements and routes, `ringfour/sensing.py` for generators and voxel clouds, `ringfour/kinematics.py` and `ringfour/snapshot.py` for collision and reach queries. `ringfour/models/execution.py`, `ringfour/control.py` and `ringfour/aio/operations.py` define trajectories, navigation progress and scope cleanup. |
| Safety and lifecycle | SDK `docs/api-reference.md`, `ringfour/signals.py` and `ringfour/operations.py`; Agent `guards.py`, `safety.py` and `stopping.py`. See Agent `recovery.py` for quarantine recovery and SDK `ringfour/teleop.py` for the granted watchdog. The complete guarded navigation example is in `concepts/agent-lifecycle.mdx`. |

## Browser review

Compared the prerendered SDK page and homepage in Chromium from 320 to 1920 pixels wide with reduced motion enabled. The SDK container reaches 1600 pixels on the widest viewport. All four profile rows are visible on black, and the document fits each viewport. Keyboard activation of the CLI copy button writes the displayed command. The edited MDX guides compile, their Python blocks parse, and local documentation routes and heading anchors resolve.

## Remaining gaps

- The Base101 Gradio screenshot is deferred. The interface section shows the mission’s Python excerpt.
- The inference and guarded navigation scripts have not been exercised end to end against a running robot during this revision. Model runtime and weights are needed for inference.
- Linked documentation pages exist in the local docs source. The public docs hostname did not resolve during review, so the live destinations remain unverified.
