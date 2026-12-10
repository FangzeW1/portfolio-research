# Portfolio and Career Research — Personal Research Notebook

This repository hosts my evolving portfolio and career research, with links to technical projects used as evidence across coursework. The public-facing site is not limited to a single course. Original dated research is preserved in the archive.\n\n## Research question
What early-career opportunities connect web/software engineering with applied AI, and what portfolio evidence would make a candidate credible?

## Research site
Published URL: https://fangzew1.github.io/portfolio-research/

## Related individual research site
AI/programming research: https://fangzew1.github.io/is218-creative-plan/research.html

## Audience
Recruiters and technical hiring managers assessing an early-career software developer interested in applied AI.

## Career directions
A. Forward-deployed engineering: customer discovery, integrations, deployment and communication.
B. AI application/platform engineering: APIs, data pipelines, retrieval, testing and reliability.

Current preference for portfolio planning: B, while retaining evidence of customer-facing skills useful for A.

## Design alternatives
A. Minimal professional: concise introduction, skills and contact information, then projects.
B. Project-first technical: featured working projects, screenshots, architecture, test evidence, then background.

Provisional choice: B. It demonstrates capabilities through inspectable work rather than unsupported claims.

## Four visitor stories
1. As a recruiter, I want to understand the candidate's technical focus quickly.
2. As an engineer, I want to inspect project repositories and running demos.
3. As a reviewer, I want to see testing and architecture evidence.
4. As a hiring manager, I want to understand the candidate's role and decisions in each project.

## Initial portfolio evidence
Potential examples: a deployed calculator, TaskNest application work, a tested Python game, and an experimental RAG application. Include only demonstrated functionality and accurate individual contributions.

## Verification and review
See docs/index.html for dated source notes, employer comparisons, assumptions, eligibility gaps and next steps.

Peer review: pending. No classmate feedback or reviewer retry has occurred.
No finished portfolio is claimed.


## Site-wide Portfolio Knowledge Explorer

The portfolio embeds the public [RAG Knowledge Explorer](https://rag.fwang-is373.lol/) through an opt-in, bottom-right celestial assistant. The shared `docs/portfolio-assistant.js` and `docs/portfolio-assistant.css` add a lazy iframe that can be minimized without losing the current page's chat. Across static HTML page loads, completed turns are restored by the RAG app from its browser-tab session storage, when available. The portfolio launcher remembers whether a visitor opened it, but it never opens uninvited on a new browser session.

The dedicated [chatbot page](https://fangzew1.github.io/portfolio-research/rag-chatbot.html) continues to use a full-size sandboxed iframe, and the standalone app remains available. The RAG repository keeps a ninth navigation document and an explicit allowlist of clickable destinations. Generated answers cannot redirect the parent page; visitors choose which suggested link to open.

Browser checks before release: open/close with keyboard and touch; test 320px and 375px widths; navigate Home → Projects → Research while retaining completed chat; inspect grouped evidence and citation links; Stop a streamed answer; verify both dedicated and standalone experiences. Deploy the RAG backend first so the compact interface exists before enabling this launcher on the public portfolio.
