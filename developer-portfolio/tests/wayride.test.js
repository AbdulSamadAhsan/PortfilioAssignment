import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getGuideResponse, isAllowedPortfolioLink, isPortfolioQuestion, PORTFOLIO_LINKS } from '../lib/portfolio-knowledge.js';

test('Wayride entry and guide share the live demo and explain simulated checkout', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const card = html.match(/<article[^>]*id="project-wayride"[^>]*>[\s\S]*?<\/article>/)?.[0];
  assert.ok(card?.includes(PORTFOLIO_LINKS.wayrideDemo.href));
  assert.match(card, /simulated payments/);
  assert.equal(PORTFOLIO_LINKS.wayrideDemo.href, 'https://wayride-bus.vercel.app/');
  for (const question of ['Wayride', 'Show the bus ticket booking system']) {
    assert.ok(isPortfolioQuestion(question));
    const reply = getGuideResponse(question);
    assert.match(reply.answer, /simulated payments/);
    assert.deepEqual(reply.links, [PORTFOLIO_LINKS.wayride, PORTFOLIO_LINKS.wayrideDemo]);
    assert.ok(reply.links.every(l => isAllowedPortfolioLink(l.href)));
  }
  assert.ok(getGuideResponse('Compare the main projects').links.some(l => l.href === '#project-wayride'));
});
