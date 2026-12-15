import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  getGuideResponse,
  isAllowedPortfolioLink,
  isPortfolioQuestion,
  PORTFOLIO_LINKS,
  PORTFOLIO_FACTS,
} from '../lib/portfolio-knowledge.js';

test('Classwell guide describes the unfinished demo, its four roles and the technology used', () => {
  for (const question of ['Classwell', 'Show the school management system', 'Tell me about the school-management app']) {
    const body = getGuideResponse(question);
    assert.equal(body.mode, 'guide');
    assert.match(body.answer, /Classwell.*under development/i);
    assert.match(body.answer, /administrators.*teachers.*students.*parents/i);
    assert.match(body.answer, /login is required for all four roles/i);
    assert.doesNotMatch(body.answer, /from the account menu/i);
    assert.match(body.answer, /fictional information only/i);
    assert.deepEqual(body.links, [PORTFOLIO_LINKS.classwell, PORTFOLIO_LINKS.classwellDemo, PORTFOLIO_LINKS.classwellSource]);
    assert.ok(body.links.every(link => isAllowedPortfolioLink(link.href)));
  }
  const history = [{ role: 'user', content: 'Classwell' }];
  assert.match(getGuideResponse('Is login required?', history).answer, /login is required for all four roles/i);
  const stack = getGuideResponse('What about the stack?', history);
  assert.match(stack.answer, /React and TypeScript.*Node\.js.*SQLite.*Vercel Blob/);
  assert.match(stack.answer, /under development.*fictional information only/i);
  assert.ok(getGuideResponse('Compare the main projects').links.some(link => link.href === '#project-classwell'));
  assert.equal(isPortfolioQuestion('Show the school management system'), true);
  assert.match(JSON.stringify(PORTFOLIO_FACTS), /Classwell.*under development.*SQLite.*fictional information only/i);
});

test('Classwell source questions and follow-ups lead to the public school repository', () => {
  const history = [{ role: 'user', content: 'Tell me about Classwell' }];
  for (const question of ['SchoolManagement GitHub', 'GitHub?', 'What about the source code?']) {
    const reply = getGuideResponse(question, history);
    assert.deepEqual(reply.links[0], PORTFOLIO_LINKS.classwellSource);
    assert.ok(isAllowedPortfolioLink(reply.links[0].href));
  }
  assert.ok(JSON.stringify(PORTFOLIO_FACTS).includes(PORTFOLIO_LINKS.classwellSource.href));
});

test('Selected work and the Classwell guide share the demo and GitHub links and show the status', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const card = html.match(/<article[^>]*id="project-classwell"[^>]*>[\s\S]*?<\/article>/)?.[0];
  assert.ok(card);
  assert.match(card, />Under development</);
  assert.match(card, /login is required for all four roles.*administrator.*teacher.*student.*parent/i);
  assert.match(card, /Sign in to Classwell/);
  assert.match(card, /classwell-dashboard\.jpg/);
  assert.equal(PORTFOLIO_LINKS.classwell.href, '#project-classwell');
  assert.equal(PORTFOLIO_LINKS.classwellDemo.href, 'https://classwell-school-manager.vercel.app/');
  assert.ok(card.includes(`href="${PORTFOLIO_LINKS.classwellDemo.href}"`));
  assert.equal(PORTFOLIO_LINKS.classwellSource.href, 'https://github.com/AbdulSamadAhsan/SchoolManagement');
  assert.ok(card.includes(`href="${PORTFOLIO_LINKS.classwellSource.href}"`));
  assert.match(card, /View on GitHub/);
  const count = (html.match(/<article class="project /g) || []).length;
  assert.ok(html.includes(`Showing ${count} projects`));
});
