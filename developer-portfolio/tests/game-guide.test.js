import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  getGuideResponse, isAllowedPortfolioLink, isPortfolioQuestion, PORTFOLIO_FACTS,
} from '../lib/portfolio-knowledge.js';

const titles = [
  ['Escape City', 'https://escape-city-drift.vercel.app/', /ramps/],
  ['Shark Escape', 'https://shark-escape-reef.vercel.app/', /smaller fish/],
  ['Skyhop', 'https://skyhop-bunny.vercel.app/', /floating islands/],
  ['Midnight Mart', 'https://midnight-mart-nightshift.vercel.app/', /night shifts/],
];

test('the Games filter includes every playable site with a local preview', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /href="#games">Games<\/a>/);
  assert.match(html, /id="games"/);
  assert.match(html, /data-filter="games"/);
  const cards = html.match(/<article [^>]*data-categories="games"[^>]*>[\s\S]*?<\/article>/g);
  assert.equal(cards.length, titles.length);
  for (const [title, href] of titles) {
    const card = cards.find(item => item.includes(`<h3>${title}</h3>`));
    assert.ok(card?.includes(`href="${href}"`), title);
    assert.match(card, /target="_blank" rel="noopener noreferrer"/);
    const preview = card.match(/src="\.\/(games\/[a-z-]+\.webp)"/)?.[1];
    assert.ok(preview);
    const image = await readFile(new URL('../' + preview, import.meta.url));
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  }
});

test('the guide lists the published games and links directly to each playable site', () => {
  for (const question of ['Games', 'Which games can I play on my phone?']) {
    assert.ok(isPortfolioQuestion(question));
    const guide = getGuideResponse(question);
    assert.match(guide.answer, /mobile and desktop/);
    assert.deepEqual(guide.links.map(link => link.href), titles.map(([, href]) => href));
  }
  for (const [title, href, feature] of titles) {
    assert.ok(isPortfolioQuestion(title));
    const guide = getGuideResponse(title);
    assert.match(guide.answer, feature);
    assert.deepEqual(guide.links, [{ label: `Play ${title}`, href }]);
    assert.ok(PORTFOLIO_FACTS.projects.some(fact => fact.includes(title) && fact.includes(href)));
    assert.ok(isAllowedPortfolioLink(href));
    assert.equal(isAllowedPortfolioLink(href + 'other'), false);
  }
});

test('game follow-ups retain the selected title and respect changes of topic', () => {
  const history = [{ role: 'user', content: 'Show me sky hop' }];
  assert.equal(getGuideResponse('Can I play it on my phone?', history).links[0].href, titles[2][1]);
  assert.equal(getGuideResponse('Show all games', history).links.length, 4);
  assert.equal(getGuideResponse('What about Midnight Mart?', history).links[0].href, titles[3][1]);
  assert.match(getGuideResponse('What is your phone number?', history).answer, /^\+92 /);
  assert.equal(getGuideResponse('Roam', history).links[0].href, '#project-roam');
});
