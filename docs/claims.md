# Public claim register

Repository references below were inspected on 18 November 2026. A source link or code implementation does not by itself establish robot/hardware acceptance. Site fixtures are illustrative unless a row says otherwise.

| Public claim | Evidence source / inspected revision | Validation | Status |
| --- | --- | --- | --- |
| Ringfour SDK is a Python interface to configured robot capabilities. | `ringfour-sdk/docs/api-reference.md`, SDK `c4b8a2c` | Read Connect and discover section; no hardware use in website work. | Implemented but unverified on a robot for this site |
| SDK camera access includes `robot.cameras[name].get_frame()` and frames carry a capture stamp. | SDK `c4b8a2c`, camera API reference | Source inspection only; website excerpt labeled documentation/illustrative. | Implemented but unverified in this mission |
| Vendor driver, Agent, robot profile and capability configuration are required integration work. | SDK API reference and `ringfour-sdk/PLATFORM_INTEGRATION.md`, `c4b8a2c` | Read-only source inspection. | Demonstrated by implementation contracts; each target robot remains unqualified |
| SDK is independent from optional Ringfour Platform runtime integrations. | `ringfour-sdk/PLATFORM_INTEGRATION.md`, `c4b8a2c` | Read integration note. | Demonstrated by source boundary |
| Optional local runtime includes mission-authored interactions and evidence clients. | Platform runtime `interactions.py`; Platform `11.19.1` | Source inspected; no website-run end-to-end flow. | Implemented but unverified end to end here |
| Studio connects an execution with progress, review, mission UI, and evidence. | Website product brief; current Platform Console/runtime code | Target explanation only. Shown UI is a static fixture. | Planned / illustrative |
| Vision/LLM can be used with ordinary mission-owned libraries and explicit validation. | Website product brief and application pattern | No companion recipe or model call included in this website slice. | Planned / conceptual |
| Base101 inspection station, capture, assessment, and disposition form one qualified mission. | Proposed storyboard only | No matching accepted hardware execution or media located. | Illustrative |
| Early access signup accepts and stores leads. | No production destination supplied. | Local form prevents network submit and storage. | Not implemented |
