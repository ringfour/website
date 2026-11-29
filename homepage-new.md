# Ringfour homepage launch spec

Keep the workbench hero, the existing visual identity, and **“Build apps for robots.”** Give Apps a proper section on the homepage and use the shipping Studio UI to show what happens after an App is built.

**Page order:** Hero → SDK → Apps → Studio → Robots → Audience → Get started.

## Navigation

| Label | Destination |
|---|---|
| Ringfour logo | `/` |
| SDK | `/sdk` |
| Apps | `/#apps` |
| Studio | `/studio` |
| Robots | `/robots` |
| Docs | https://docs.ringfour.eu/docs/getting-started/introduction |
| GitHub | https://github.com/ringfour |
| **Open Studio** | https://studio.ringfour.eu/ |

Use **Studio** for the product page and **Open Studio** for the console throughout the site. Redirect `/apps` to `/#apps`. Give each concept card an anchor so an old app detail URL can land on its corresponding card. Keep the `/sdk` page exactly as it is.

## 1. Hero

### Build apps for robots.

Write robot apps in Python with the open-source SDK. Share them with your team and use Ringfour Studio to run them on compatible robots.

- **Explore the SDK** → `/sdk`
- **Open Studio** → https://studio.ringfour.eu/

**Spec:** Keep the current workbench image and hero composition. Put both actions with the headline and introduction. **Explore the SDK** starts the developer path. **Open Studio** gives returning users and operators a direct way in.

## 2. SDK

*Ringfour SDK · Open source*

### Your robot. Your code.

Write Python that reads a camera, follows a route, or controls a tool through the capabilities your robot exposes. Keep using your existing ROS 2 drivers and controllers.

Robot profiles expose the hardware capabilities. Your App decides what to do with them.

- **See how the SDK works** → `/sdk`

**Spec:** Keep the existing battery and navigation Python example on the homepage. Its visible caption can stay **“Read battery and follow navigation · Python.”** Let the code demonstrate the interface and send visitors to `/sdk` for profiles, integration, and more examples.

## 3. Apps

*Ringfour Apps*

### Good robots deserve good apps.

An App gives a robot something specific to do. It bundles the workflow with the settings you can change and the capabilities it needs. When another robot provides those capabilities, you can reuse the App and configure it for the new job.

#### Robot Check

*Buildable example*

Read samples from a robot’s IMU and publish a summary you can open after the run. Change how many samples to collect before starting, or adjust the sampling interval while the App is running.

- **Build Robot Check** → [App authoring guide](https://github.com/ringfour/ringfour-platform/blob/main/apps/cli/README.md#author-and-publish-an-app)

#### What else could a robot do?

| Card title | Label | Copy |
|---|---|---|
| **Object Inventory** | Concept | Record which objects are present and where the robot found them. |
| **Camera Bot** | Concept | Capture repeatable shots from a set of positions you choose. |
| **Inspection** | Concept | Follow an inspection route and save photos and notes from each stop. |

**Have a shared App?** Open Hub in Studio and choose **Import a shared App**.

- **Open Studio** → https://studio.ringfour.eu/

**Spec:** Give Robot Check the most space. If you capture its actual `summary.json` in Studio, show the result beside the example. Keep the three concepts as smaller illustrated cards with visible **Concept** labels. If you ship a Hub listing, give it an **Installable release** label and an **Open in Studio** link to that listing.

## 4. Studio

*Ringfour Studio*

### The control panel for your robots.

See which robots are online and what they’re running. Install an App, configure it for the job, and start a run. Open Logbook to see what happened and find the files the App produced.

| Callout | Copy |
|---|---|
| **Know what’s running** | See which App is running on each robot and when the robot last checked in. |
| **Respond when an App needs you** | When a running App asks for a decision, respond in Studio and see when the robot applies it. |
| **Follow the run** | Open a run in Logbook to see its App release, events, output, and published files. |

- **See how Studio works** → `/studio`
- **Open Studio** → https://studio.ringfour.eu/

**Spec:** Replace the current “From application to operation” text panel with a real screenshot of **Logbook’s Timeline**. Use **Studio Home** for the `/studio` hero. Capture a workspace with a few real runs, readable App names, and, if available, two robot tracks. A simulator is fine when the robot is clearly identified as simulated. At mobile widths, use a crop that keeps the robot names and runs legible. Render the three callouts as ordinary page text.

## 5. Robots

### Different robots. One approach.

A desktop arm, a mobile base, and a robot with two arms can all expose capabilities to Ringfour. An App can run on another robot when its profile provides the capabilities the App requires.

| Card | Caption | Destination |
|---|---|---|
| **XLeRobot** | Dual-arm mobile robot · Simulation | `/robots/xlerobot` |
| **SO-101** | Desktop robot arm | `/robots/so-101` |
| **LeKiwi** | Mobile manipulator | `/robots/lekiwi` |

- **Explore the robot gallery** → `/robots`

**Spec:** Keep the current photography and gallery layout. Use the cards to show the range of hardware. Put each platform’s specific integration and capability details on its own page.

## 6. Audience

### For the people who make robots useful.

| Audience | Copy |
|---|---|
| **Robotics developers** | Write Apps in Python on top of your ROS 2 stack. |
| **Integrators** | Reuse a workflow across robots that expose the capabilities it needs. |
| **Robot manufacturers** | Give developers a documented way to use your hardware. |
| **Researchers** | Write repeatable experiments and inspect what each run produced. |
| **AI teams** | Use models and learned policies inside a robot App. |

**Spec:** Keep the current audience animation. All five entries should remain readable with reduced motion or animation disabled.

## 7. Get started

### Make something.

Start with the open-source SDK, or clone a small Python App and follow it from your terminal to a run in Studio.

- **Read the docs** → https://docs.ringfour.eu/docs/getting-started/introduction
- **Get the App template** → https://github.com/ringfour/ringfour-template

## Footer and metadata

**Footer:** Keep **Build apps for robots.** as the brand line. Use **SDK · Apps · Studio · Robots · Documentation · GitHub · Contact**. Point Apps to `/#apps` and Contact to `/studio#contact`. Retain **Photo credits**.

**Page title:** `Ringfour — Build Apps for Robots`

**Meta description:** `Build robot apps in Python with the open-source Ringfour SDK. Share Apps, run them on compatible robots, and see what happened in Ringfour Studio.`

## Launch check

- From the hero, a visitor can reach the SDK or open Studio directly.
- From **Apps**, a visitor can build Robot Check or understand how to import a shared App. Every card says whether it’s a concept, a buildable example, or an installable release.
- From **Studio**, a visitor can see the shipping UI and understand where to install an App, start a run, and find its results.
- The **Apps** nav link and old `/apps` URLs land in the right place, including on mobile.
