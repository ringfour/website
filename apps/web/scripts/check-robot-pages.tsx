import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { RobotGallery, RobotDetail } from '../src/robot-gallery';
import { robotCatalog } from '../src/robot-catalog';
import { robotDetails } from '../src/robot-details';
import { filterRobots } from '../src/robot-filter';

for (const [query, expected] of [['', 3], ['?type=arm', 1], ['?type=mobile', 2], ['?type=unknown', 3]] as const) {
  const html = renderToStaticMarkup(<MemoryRouter initialEntries={[`/robots${query}`]}><RobotGallery /></MemoryRouter>);
  assert.equal(filterRobots(new URLSearchParams(query).get('type')).length, expected, `Filter ${query}`);
  assert.equal((html.match(/<article class="robot-gallery-card /g) ?? []).length, 3, 'Static page remains stable for hydration');
  assert.equal((html.match(/aria-pressed="true"/g) ?? []).length, 1);
}
for (const robot of robotCatalog) {
  const details = robotDetails[robot.slug];
  assert.ok(details.hardware.length && details.capabilities.length && details.costs.length && details.offers.length);
  for (const offer of details.offers) assert.equal(new URL(offer.url).protocol, 'https:');
  const html = renderToStaticMarkup(<MemoryRouter initialEntries={[`/robots/${robot.slug}`]}><Routes><Route path="/robots/:slug" element={<RobotDetail />} /></Routes></MemoryRouter>);
  for (const caption of ['At a glance', 'What it has', 'What it can do', 'What it costs', 'Where to buy']) assert.ok(html.includes(`<caption>${caption}</caption>`), `${robot.name}: ${caption}`);
  assert.ok(html.includes(robot.status));
  assert.ok(html.includes('not live retailer prices'));
}
console.log('Passed: 4 gallery filter states and 3 robot detail pages.');
