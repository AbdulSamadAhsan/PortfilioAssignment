import {
  guideReply,
  isAllowedPortfolioLink,
  isContactQuestion,
  isTermsQuestion,
  isCertificationQuestion,
  MAX_QUESTION_LENGTH,
} from './lib/portfolio-knowledge.js';

// Only static interface markup belongs in this template. All conversation text
// and API-provided labels below are rendered as text, never as HTML.
const root = document.createElement('div');
root.id = 'portfolio-assistant';
root.className = 'pa';
root.innerHTML = `
  <section class="pa-panel" id="portfolio-assistant-panel" role="dialog" aria-modal="false" aria-labelledby="portfolio-assistant-title" aria-describedby="portfolio-assistant-description" hidden>
    <header class="pa-header">
      <span class="pa-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-5l-5 3v-4a5 5 0 0 1-3-4V9a5 5 0 0 1 5-5Z"/><path d="m12 7 1.1 2.9L16 11l-2.9 1.1L12 15l-1.1-2.9L8 11l2.9-1.1L12 7Z"/></svg></span>
      <div class="pa-heading"><h2 id="portfolio-assistant-title">Portfolio assistant</h2><span class="pa-mode"><span aria-hidden="true"></span><span data-pa-mode>Ready to explore</span></span></div>
      <div class="pa-header-actions">
        <button class="pa-icon-button" type="button" data-pa-reset aria-label="Start a new conversation" title="Start a new conversation"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6"/></svg></button>
        <button class="pa-icon-button" type="button" data-pa-close aria-label="Close portfolio assistant" title="Close assistant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      </div>
    </header>
    <div class="pa-scroll" data-pa-scroll>
      <div class="pa-welcome" data-pa-welcome>
        <p class="pa-eyebrow">A useful place to start</p>
        <h3>What brings you here?</h3>
        <p id="portfolio-assistant-description">Find relevant projects, explore Samad’s skills, or plan your next conversation.</p>
        <div class="pa-starts">
          <button type="button" data-pa-question="I'm hiring a junior backend developer. What should I review?" class="pa-start"><span class="pa-start-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a23 23 0 0 0 18 0M12 11v3"/></svg></span><strong>I’m hiring</strong><span>Skills, projects &amp; CV</span></button>
          <button type="button" data-pa-question="I have a project. What can Samad help me build?" class="pa-start"><span class="pa-start-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 8h18M8 8v13M12 12h5M12 16h3"/></svg></span><strong>I have a project</strong><span>Services &amp; next steps</span></button>
        </div>
        <div class="pa-quick-prompts" aria-label="Suggested questions">
          <button type="button" data-pa-question="What are Samad's contact details?">Contact details</button>
          <button type="button" data-pa-question="What are your terms and conditions?">Terms &amp; conditions</button>
          <button type="button" data-pa-question="Compare Samad's strongest projects.">Compare projects</button>
          <button type="button" data-pa-question="Where can I download Samad's CV?">Find the CV</button>
          <button type="button" data-pa-question="Which certifications has Samad completed?">Certifications</button>
        </div>
      </div>
      <div class="pa-messages" data-pa-messages role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation"></div>
      <div class="pa-followups" data-pa-followups aria-label="Suggested follow-up questions" hidden></div>
      <div class="pa-retry-row" data-pa-retry-row hidden><button type="button" data-pa-retry>Try this question again</button></div>
    </div>
    <div class="pa-status" role="status" aria-live="polite" data-pa-status></div>
    <form class="pa-form" data-pa-form>
      <label class="pa-sr-only" for="portfolio-assistant-question">Ask about Samad’s projects, skills or services</label>
      <div class="pa-input-wrap"><textarea id="portfolio-assistant-question" rows="2" maxlength="${MAX_QUESTION_LENGTH}" placeholder="Ask about projects, skills or services…" aria-describedby="portfolio-assistant-input-help" enterkeyhint="send" required></textarea><button class="pa-send" type="submit" aria-label="Send question" title="Send question"><svg data-pa-send-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 11 16-7-7 16-2-7-7-2Z"/><path d="m11 13 9-9"/></svg><svg data-pa-stop-icon viewBox="0 0 24 24" fill="none" aria-hidden="true" hidden><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg></button></div>
      <div class="pa-input-meta" id="portfolio-assistant-input-help"><span>Enter to send · Shift + Enter for a new line</span><span data-pa-count>0/${MAX_QUESTION_LENGTH}</span></div>
    </form>
    <footer class="pa-footer"><a href="#contact" data-pa-contact>Contact Samad directly</a><details class="pa-privacy"><summary>Privacy &amp; answers</summary><p>Contact details, certificates and published terms are answered in your browser from the portfolio. When using AI, your question and recent conversation are processed by Google Gemini. AI answers can make mistakes. Avoid sharing private information. Chats are not saved by this site.</p></details></footer>
  </section>
  <button class="pa-launcher" type="button" aria-controls="portfolio-assistant-panel" aria-expanded="false" aria-label="Open portfolio assistant" data-pa-launcher><span class="pa-launcher-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-5l-5 3v-4a5 5 0 0 1-3-4V9a5 5 0 0 1 5-5Z"/><path d="m12 7 1.1 2.9L16 11l-2.9 1.1L12 15l-1.1-2.9L8 11l2.9-1.1L12 7Z"/></svg></span><span class="pa-launcher-copy"><strong>Ask about my work</strong><span>Projects, skills &amp; services</span></span><span class="pa-launcher-dot" aria-hidden="true"></span></button>
`;

// Defensive guard for a page that inadvertently includes this module twice.
if (!document.getElementById(root.id)) {
  document.body.append(root);
  initializeAssistant(root);
}

function initializeAssistant(widget) {
  const panel = widget.querySelector('.pa-panel');
  const launcher = widget.querySelector('[data-pa-launcher]');
  const closeButton = widget.querySelector('[data-pa-close]');
  const resetButton = widget.querySelector('[data-pa-reset]');
  const scrollRegion = widget.querySelector('[data-pa-scroll]');
  const welcome = widget.querySelector('[data-pa-welcome]');
  const log = widget.querySelector('[data-pa-messages]');
  const followups = widget.querySelector('[data-pa-followups]');
  const retryRow = widget.querySelector('[data-pa-retry-row]');
  const retryButton = widget.querySelector('[data-pa-retry]');
  const status = widget.querySelector('[data-pa-status]');
  const form = widget.querySelector('[data-pa-form]');
  const input = widget.querySelector('textarea');
  const sendButton = widget.querySelector('.pa-send');
  const sendIcon = widget.querySelector('[data-pa-send-icon]');
  const stopIcon = widget.querySelector('[data-pa-stop-icon]');
  const count = widget.querySelector('[data-pa-count]');
  const modeLabel = widget.querySelector('[data-pa-mode]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let opener = launcher;
  let conversation = [];
  let active = null;
  let retry = null;
  let serial = 0;
  let modeSerial = 0;
  let checkedMode = false;
  let serviceMode = null;

  function setMode(mode, { verifiedContact = false, publishedTerms = false, publishedCertificates = false } = {}) {
    modeLabel.textContent = publishedCertificates ? 'Published certificates' : publishedTerms ? 'Published terms' : verifiedContact ? 'Verified portfolio details' : mode === 'ai' ? 'AI answers' : 'Portfolio guide';
    widget.dataset.mode = mode === 'ai' ? 'ai' : 'guide';
  }

  function scrollToLatest() {
    scrollRegion.scrollTo({ top: scrollRegion.scrollHeight, behavior: 'auto' });
  }

  function setBusy(busy) {
    widget.classList.toggle('pa-is-busy', busy);
    sendButton.setAttribute('aria-label', busy ? 'Stop waiting for an answer' : 'Send question');
    sendButton.title = busy ? 'Stop waiting' : 'Send question';
    sendIcon.toggleAttribute('hidden', busy);
    stopIcon.toggleAttribute('hidden', !busy);
    input.required = !busy;
    // Keep the input editable, so a visitor can prepare their next question.
    widget.querySelectorAll('[data-pa-question]').forEach((button) => {
      button.disabled = busy;
    });
    status.textContent = busy ? 'Finding the right details…' : '';
  }

  async function checkMode() {
    if (checkedMode) return;
    checkedMode = true;
    const check = ++modeSerial;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch('/api/chat', { method: 'GET', signal: controller.signal, credentials: 'same-origin', cache: 'no-store' });
      const data = response.ok ? await response.json() : null;
      serviceMode = data?.mode === 'ai' ? 'ai' : 'guide';
      if (check === modeSerial) setMode(serviceMode);
    } catch {
      serviceMode = 'guide';
      if (check === modeSerial) setMode('guide');
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function openPanel(trigger = launcher) {
    if (panel.hidden) {
      opener = trigger instanceof HTMLElement ? trigger : launcher;
      panel.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      launcher.setAttribute('aria-label', 'Close portfolio assistant');
      widget.classList.add('pa-is-open');
      // A non-modal dialog keeps the rest of the portfolio available. Escape
      // closes it; Tab follows the document's ordinary, untrapped focus order.
      input.focus({ preventScroll: true });
      void checkMode();
    }
  }

  function closePanel({ restoreFocus = true } = {}) {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', 'Open portfolio assistant');
    widget.classList.remove('pa-is-open');
    if (restoreFocus) (opener?.isConnected ? opener : launcher).focus({ preventScroll: true });
  }

  function updateCount() {
    count.textContent = `${input.value.length}/${MAX_QUESTION_LENGTH}`;
  }

  function addMessage(role, text, { mode, links = [], notice, verifiedContact = false, publishedTerms = false, publishedCertificates = false } = {}) {
    const message = document.createElement('article');
    message.className = `pa-message pa-message-${role}`;
    const byline = document.createElement('div');
    byline.className = 'pa-byline';
    byline.textContent = role === 'user' ? 'You' : publishedCertificates ? 'Published certificates' : publishedTerms ? 'Published terms' : verifiedContact ? 'Verified contact details' : mode === 'ai' ? 'AI assistant' : 'Portfolio guide';
    const content = document.createElement('p');
    content.textContent = String(text).slice(0, 4000);
    message.append(byline, content);
    if (role !== 'user' && Array.isArray(links)) {
      const group = document.createElement('div');
      group.className = 'pa-message-links';
      const seen = new Set();
      for (const link of links.slice(0, 8)) {
        if (!link || typeof link.href !== 'string' || typeof link.label !== 'string' || !isAllowedPortfolioLink(link.href) || seen.has(link.href)) continue;
        seen.add(link.href);
        const anchor = document.createElement('a');
        anchor.href = link.href;
        anchor.textContent = link.label.slice(0, 70);
        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin && destination.protocol === 'https:') {
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
        }
        if (destination.origin === window.location.origin && ['/NexSkill_Full_Stack_Certificate.pdf', '/WebEducatorz_JavaScript_Certificate.webp'].includes(destination.pathname)) {
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.setAttribute('aria-label', `${anchor.textContent} (opens in a new tab)`);
        }
        if (destination.origin === window.location.origin && destination.pathname.endsWith('/Abdul_Samad_Ahsan_CV.pdf')) anchor.download = 'Abdul_Samad_Ahsan_CV.pdf';
        group.append(anchor);
      }
      if (group.childElementCount) message.append(group);
    }
    if (notice) {
      const note = document.createElement('p');
      note.className = 'pa-message-note';
      note.textContent = String(notice).slice(0, 260);
      message.append(note);
    }
    log.append(message);
    // Keep a long visit lightweight; no conversation is written to storage.
    while (log.childElementCount > 40) log.firstElementChild.remove();
    scrollToLatest();
    return message;
  }

  function renderFollowups(suggestions) {
    followups.replaceChildren();
    for (const suggestion of (Array.isArray(suggestions) ? suggestions : []).slice(0, 3)) {
      if (typeof suggestion !== 'string' || !suggestion.trim() || suggestion.length > MAX_QUESTION_LENGTH) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.paQuestion = suggestion;
      button.textContent = suggestion.slice(0, 90);
      followups.append(button);
    }
    followups.hidden = !followups.childElementCount;
    scrollToLatest();
  }

  function remember(question, answer, previous) {
    conversation = [
      ...previous,
      { role: 'user', content: question.slice(0, 800) },
      { role: 'assistant', content: answer.slice(0, 800) },
    ].slice(-4);
  }

  function fallbackFor(question, previous) {
    const response = guideReply(question, previous);
    return { ...response, mode: 'guide' };
  }

  function finishWithGuide(request, notice, allowRetry) {
    const reply = fallbackFor(request.question, request.previous);
    modeSerial += 1;
    setMode('guide');
    const bubble = addMessage('assistant', reply.answer, { ...reply, notice });
    remember(request.question, reply.answer, request.previous);
    renderFollowups(reply.suggestions);
    if (allowRetry) {
      retry = { question: request.question, previous: request.previous, bubble };
      retryRow.hidden = false;
    }
    return reply;
  }

  function stopWaiting() {
    if (!active) return;
    const request = active;
    serial += 1;
    active = null;
    window.clearTimeout(request.timeout);
    request.controller.abort();
    setBusy(false);
    finishWithGuide(request, 'Stopped waiting. You can continue with these portfolio details.', true);
    status.textContent = 'Showing a portfolio guide answer.';
    input.focus({ preventScroll: true });
  }

  async function askQuestion(rawQuestion, retryContext = null) {
    if (active) return;
    const question = String(rawQuestion).trim();
    if (!question || question.length > MAX_QUESTION_LENGTH) {
      status.textContent = `Please enter a question of up to ${MAX_QUESTION_LENGTH} characters.`;
      input.focus();
      return;
    }
    modeSerial += 1;
    const request = { id: ++serial, question, previous: retryContext ? retryContext.previous : conversation.slice(-4), controller: new AbortController(), timeout: null };
    active = request;
    retry = null;
    retryRow.hidden = true;
    followups.hidden = true;
    welcome.classList.add('pa-welcome-compact');
    if (retryContext?.bubble?.isConnected) retryContext.bubble.remove();
    if (!retryContext) addMessage('user', question);
    input.value = '';
    updateCount();
    // Starter prompts are hidden below; keep focus on a visible control before
    // the request starts, then let the visitor move freely while it completes.
    if (!panel.hidden) input.focus({ preventScroll: true });
    // Published contact details, certificates and terms need no network or
    // model provider. Preserve the guide's exact answer and response links.
    const contactQuestion = isContactQuestion(question, request.previous);
    const termsQuestion = isTermsQuestion(question, request.previous);
    const certificationQuestion = isCertificationQuestion(question, request.previous);
    if (contactQuestion || termsQuestion || certificationQuestion) {
      const reply = fallbackFor(question, request.previous);
      active = null;
      setBusy(false);
      const presentation = { verifiedContact: contactQuestion, publishedTerms: termsQuestion, publishedCertificates: certificationQuestion };
      setMode('guide', presentation);
      addMessage('assistant', reply.answer, { ...reply, ...presentation });
      remember(question, reply.answer, request.previous);
      renderFollowups(reply.suggestions);
      status.textContent = certificationQuestion ? 'Published training certificates, ready to view.' : termsQuestion ? 'Published terms from the portfolio.' : 'Samad’s published contact details, ready to use.';
      scrollToLatest();
      return;
    }
    setBusy(true);
    scrollToLatest();
    request.timeout = window.setTimeout(() => request.controller.abort(), 22000);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: request.previous }),
        signal: request.controller.signal,
      });
      const data = await response.json();
      if (request.id !== serial) return;
      // The API can provide a useful guide answer when AI is busy. Render its
      // real mode even when the HTTP status is 429 or 503.
      if (!data || typeof data.answer !== 'string' || !data.answer.trim() || !['ai', 'guide'].includes(data.mode) || (!response.ok && data.mode !== 'guide')) throw new Error('Assistant unavailable');
      serviceMode = data.mode;
      setMode(data.mode);
      addMessage('assistant', data.answer, data);
      remember(question, data.answer, request.previous);
      renderFollowups(data.suggestions);
      status.textContent = data.mode === 'guide' ? 'Answered from the portfolio guide.' : 'Answer ready. Check the linked project details.';
    } catch {
      if (request.id !== serial) return;
      finishWithGuide(request, 'AI is unavailable right now. These details come from the portfolio guide.', true);
      status.textContent = 'The portfolio guide is still available.';
    } finally {
      window.clearTimeout(request.timeout);
      if (request.id === serial) {
        active = null;
        // Keep the completion message in the live region while restoring send.
        const announcement = status.textContent;
        setBusy(false);
        status.textContent = announcement;
        scrollToLatest();
      }
    }
  }

  function resetConversation() {
    serial += 1;
    if (active) {
      window.clearTimeout(active.timeout);
      active.controller.abort();
    }
    active = null;
    retry = null;
    conversation = [];
    log.replaceChildren();
    followups.replaceChildren();
    followups.hidden = true;
    retryRow.hidden = true;
    welcome.classList.remove('pa-welcome-compact');
    input.value = '';
    updateCount();
    setBusy(false);
    if (serviceMode) setMode(serviceMode);
    else {
      modeLabel.textContent = 'Ready to explore';
      delete widget.dataset.mode;
    }
    status.textContent = 'New conversation started.';
    scrollRegion.scrollTop = 0;
    input.focus({ preventScroll: true });
  }

  function handlePortfolioLink(event) {
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest('a[href]');
    if (!anchor || !widget.contains(anchor)) return;
    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname || !destination.hash) return;
    const target = document.getElementById(decodeURIComponent(destination.hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    if (destination.hash === '#terms') {
      const disclosure = target.matches('details') ? target : target.querySelector('details');
      if (disclosure) disclosure.setAttribute('open', '');
    }
    closePanel({ restoreFocus: false });
    if (target.matches('#projects, .project[hidden]')) document.querySelector('.filter[data-filter="all"]')?.click();
    window.history.pushState(null, '', destination.hash);
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    const heading = target.matches('h1,h2,h3,h4') ? target : target.querySelector('h1,h2,h3,h4') || target;
    const hadTabIndex = heading.hasAttribute('tabindex');
    if (!hadTabIndex) {
      heading.setAttribute('tabindex', '-1');
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
    }
    heading.focus({ preventScroll: true });
  }

  launcher.addEventListener('click', () => panel.hidden ? openPanel(launcher) : closePanel());
  closeButton.addEventListener('click', () => closePanel());
  resetButton.addEventListener('click', resetConversation);
  input.addEventListener('input', updateCount);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      if (!active) void askQuestion(input.value);
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (active) stopWaiting();
    else void askQuestion(input.value);
  });
  // The textarea is deliberately not required while busy, so the stop control
  // cannot be blocked by native form validation after the question is cleared.
  sendButton.addEventListener('click', (event) => {
    if (active) {
      event.preventDefault();
      stopWaiting();
    }
  });
  retryButton.addEventListener('click', () => {
    if (retry && !active) void askQuestion(retry.question, retry);
  });
  widget.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const questionButton = event.target.closest('[data-pa-question]');
    if (questionButton && !active) void askQuestion(questionButton.dataset.paQuestion);
    handlePortfolioLink(event);
  });
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest('[data-open-assistant]');
    if (!trigger) return;
    event.preventDefault();
    openPanel(trigger);
    if (trigger.dataset.question && !active) void askQuestion(trigger.dataset.question);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      closePanel();
    }
  });
}
