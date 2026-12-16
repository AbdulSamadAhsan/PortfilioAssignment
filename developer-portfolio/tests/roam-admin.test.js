import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  getGuideResponse, isAllowedPortfolioLink, isPortfolioQuestion,
  PORTFOLIO_FACTS, PORTFOLIO_LINKS,
} from '../lib/portfolio-knowledge.js';

test('Roam Admin links to the public sample and the staff sign-in, separate from the rider app', async () => {
  const { roamAdmin, roamAdminDemo } = PORTFOLIO_LINKS;
  assert.equal(roamAdmin.href, '#project-roam-admin');
  assert.equal(roamAdminDemo.href, 'https://roam-fleet-admin.vercel.app/');
  assert.equal(isAllowedPortfolioLink('https://roam-fleet-admin.vercel.app.evil.example/'), false);
  assert.equal(isAllowedPortfolioLink('https://roam-fleet-admin.vercel.app/api/admin'), false);
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const card = html.match(/<article[^>]*id="project-roam-admin"[^>]*>[\s\S]*?<\/article>/)?.[0];
  assert.ok(card?.includes(roamAdminDemo.href));
  assert.match(card, /roam-admin-dashboard\.png/);
  assert.match(card, /sample data/i);
  for (const question of ['Roam Admin', 'Show me the Roam admin panel', 'Fleet dashboard', 'Admin panel for Roam']) {
    assert.ok(isPortfolioQuestion(question));
    const body = getGuideResponse(question);
    assert.match(body.answer, /Roam Admin.*payments.*disputes.*sample data.*Fleet Office key/i);
    assert.deepEqual(body.links, [roamAdmin, roamAdminDemo]);
    assert.ok(body.links.every(link => isAllowedPortfolioLink(link.href)));
  }
  assert.ok(PORTFOLIO_FACTS.projects.some(p => p.startsWith('Roam Admin') && p.includes(roamAdminDemo.href)));
  const comparison = getGuideResponse('Compare the main projects');
  assert.ok(comparison.links.some(link => link.href === roamAdmin.href));
  assert.ok(comparison.links.some(link => link.href === PORTFOLIO_LINKS.roam.href));
});

test('fleet follow-ups retain staff access guidance and can switch back to the booking app', () => {
  const history = [{ role: 'user', content: 'Show me Roam' }];
  for (const content of ['What about the admin panel?', 'Is login required?', 'What about payments?']) {
    const reply = getGuideResponse(content, history);
    assert.equal(reply.links[0].href, PORTFOLIO_LINKS.roamAdmin.href);
    assert.match(reply.answer, /authorized staff.*Fleet Office key/);
    history.push({ role: 'user', content });
  }
  assert.match(getGuideResponse('What about the stack?', history).answer, /React and TypeScript.*Node\.js.*Vercel/);
  assert.match(getGuideResponse('How can I try Roam?', history).answer, /See prices without confirming/i);
  assert.equal(getGuideResponse('Classwell', history).links[0].href, '#project-classwell');
  assert.equal(getGuideResponse('Wayride', history).links[0].href, '#project-wayride');
});
