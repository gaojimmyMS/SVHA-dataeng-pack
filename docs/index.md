---
title: GitHub Copilot for Australian Unity test engineers
description: Design tests, review automation and investigate failures with the GitHub Copilot app.
home: true
---
<section class="hero" aria-labelledby="session-title">
  <div>
    <h1 id="session-title"><span class="sr-only">GitHub Copilot for testing</span>{% include title.svg %}</h1>
    <p class="hero-lead">Find two hidden defects in a fictional member profile. Start with a 15-minute browser exercise, then learn to design, automate and explain your tests at your own pace. Copilot is optional.</p>
    <div class="hero-actions">
      <a class="button button-primary" href="{{ '/before-the-session.html' | relative_url }}">Start learning <span aria-hidden="true">&#8594;</span></a>
      <a class="button" href="#modules-title">Explore the modules <span aria-hidden="true">&#8595;</span></a>
    </div>
    <p class="hero-meta"><a href="{{ '/04-harness-and-toolkits.html' | relative_url }}#testing-agents-skills-and-mcp-servers">Browse testing agents, skills and MCP servers &#8594;</a></p>
  </div>
  {% include test-landscape.svg %}
</section>

<aside class="data-notice" aria-label="Test data safety">
  <span class="notice-mark" aria-hidden="true">!</span>
  <p><strong>Synthetic data only.</strong> No personal, health or financial records, secrets or internal URLs.
    <span>This is a reference pack. Run tests only in an approved test repository and non-production environment.</span>
  </p>
</aside>

  <aside class="context-card" aria-label="The cross-client hand-off">
    <h2>One repository. Three surfaces.</h2>
    <p>For manual and automation test engineers moving between tools, the repository carries the context.</p>
    <ol class="surface-flow">
      <li><span class="surface-number" aria-hidden="true">01</span><div><strong>VS Code</strong><small>Start with the code and rules you know.</small></div></li>
      <li><span class="surface-number" aria-hidden="true">02</span><div><strong>Copilot CLI</strong><small>Inspect the same repository context.</small></div></li>
      <li><span class="surface-number" aria-hidden="true">03</span><div><strong>GitHub Copilot app</strong><small>Check the checkout, then plan and review.</small></div></li>
    </ol>
    <div class="context-files" aria-label="Reusable repository files"><code>AGENTS.md</code><code>*.agent.md</code><code>SKILL.md</code></div>
  </aside>

<section class="home-section" aria-labelledby="event-title">
  <div class="section-heading"><h2 id="event-title">Did the profile change really save?</h2></div>
  <p class="section-intro">A member sees a success message. When they reopen their profile, the old name is still there. Which test would catch that?</p>
  <p>Start with the <a href="{{ '/modules/03-plan-a-change.html' | relative_url }}">boundary cases</a> or jump to <a href="{{ '/modules/06-failure-triage.html' | relative_url }}">failure triage</a>. The scenario is fictional, not an Australian Unity system or business rule.</p>
</section>

<section class="home-section" aria-labelledby="path-title">
  <div class="section-heading"><h2 id="path-title">Find your starting point</h2></div>
  <p class="section-intro">Setting up, moving your customisations, or looking something up? Start with the guide that fits.</p>
  <div class="path-grid">
    <article class="path-card">
      <span class="card-label">For getting started</span>
      <h3>Choose a learning path</h3>
      <p>Practise manually, add regression checks or review Copilot output. Compare your work with the answer keys.</p>
      <a href="{{ '/before-the-session.html' | relative_url }}#choose-your-path">Choose your path <span aria-hidden="true">&#8594;</span></a>
    </article>
    <article class="path-card">
      <span class="card-label">For test engineers</span>
      <h3>Bring what already works</h3>
      <p>Reuse repository context without assuming that chats, tools or permissions transfer automatically.</p>
      <a href="{{ '/00-bring-your-customisations.html' | relative_url }}">See the hand-off <span aria-hidden="true">&#8594;</span></a>
    </article>
    <article class="path-card">
      <span class="card-label">For a quick answer</span>
      <h3>Keep a reference nearby</h3>
      <p>Find the right workflow, file or guardrail without reading the whole pack.</p>
      <a href="{{ '/cheat-sheet.html' | relative_url }}">Open the cheat sheet <span aria-hidden="true">&#8594;</span></a>
    </article>
  </div>
</section>

<section class="home-section" aria-labelledby="modules-title">
  <div class="section-heading"><h2 id="modules-title">Eight test engineering modules</h2></div>
  <p class="section-intro">Each module includes a practice task, an optional Copilot prompt and a self-check. Use the <a href="https://github.com/gaojimmyMS/ausunity-testeng-demo">separate test lab</a> for hands-on work.</p>
  <div class="guide-grid">
{% for group in site.data.navigation %}
{% for item in group.items %}
{% if item.module %}
<article class="guide-card module-card">
  <span class="card-label">MODULE {{ item.module }}</span>
  <h3>{{ item.title | escape }}</h3>
  <p>{{ item.summary | escape }}</p>
  <a href="{{ item.url | relative_url }}">Read module {{ item.module }} <span aria-hidden="true">&#8594;</span></a>
</article>
{% endif %}
{% endfor %}
{% endfor %}
  </div>
</section>

<section class="home-section" aria-labelledby="guides-title">
  <div class="section-heading"><h2 id="guides-title">The reference library</h2></div>
  <p class="section-intro">Six short guides to using the Copilot app with your existing test suite. Community toolkits and integrations are optional.</p>
  <div class="guide-grid">
<!-- Generated HTML stays flush-left to avoid Markdown code-block indentation. -->
{% for group in site.data.navigation %}
{% for item in group.items %}
{% if item.number %}
<article class="guide-card">
  <span class="guide-number">GUIDE {{ item.number }}</span>
  <h3>{{ item.title | escape }}</h3>
  <p>{{ item.summary | escape }}</p>
  <a href="{{ item.url | relative_url }}">Read guide {{ item.number }} <span aria-hidden="true">&#8594;</span></a>
</article>
{% endif %}
{% endfor %}
{% endfor %}
  </div>
</section>

<aside class="home-bottom">
  <p><strong>Keep the rules in the repo.</strong> Merge examples rather than overwriting existing instructions, keep changes small, and review the evidence before merging. <a href="{{ '/05-guardrails-and-tokens.html' | relative_url }}">Read the guardrails.</a></p>
</aside>
