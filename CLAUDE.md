# NightBite — skill auto-selection

Choose the most relevant available skill by task intent, without asking the user to select one. Follow AGENTS.md for Next.js work. The table is guidance, not an installation manifest. Use only skills listed in the current session and connected MCP tools. Library names refer to project dependencies, not skills.

## Auto-invoke triggers

| Task trigger | Skill invoked |
|-------------|---------------|
| "remove AI slop", "anti-slop", "design review" | `impeccable` (anti-AI-slop design) |
| "make it look better", "taste", "art direction" | `taste-skill` (art direction / reference images) |
| "design system", "professional UI", "UX polish" | `ui-ux-pro-max` (design intelligence across platforms) |
| "baseline UI", "design foundations" | `ui-skills` (design-engineer skills) |
| "creative names / slogans / posters" / "think outside the box" | `antialgorithm` (steers Claude away from safe answers) |
| "project planning / agile / spec writing" | `superpowers` (agentic framework) |
| "find the right skill for X task" / "find-skills" | `find-skills` (vercel-labs/skills — pulls from the open skills.sh directory) |
| "browser eyes", "console errors", "screenshot", "live site audit" | `chrome-devtools-mcp` (MCP for Chrome DevTools) |
| "agent reach", "web scraping", "social media read" | `agent-reach` (Panniantong/Agent-Reach) |
| "3D / animation / interactive" | `motion` (animation lib) or `manim` (explanatory math videos) |
| "Blender 3D" / "3D scenes" | `blender-mcp` (MCP plugin for Blender) |
| "React Three Fiber / 3D physics" | `react-three-rapier` |
| "Librosa / beat detection / audio" | `librosa` |
| "one-off video link" (pasted url) | `reel` (auto-digest YouTube/Instagram/TikTok) |
| Privacy and data-handling review, GDPR or CCPA | `legal-platform` |
| Cookie consent and accessibility gaps | `website-legal-shield` or `ecc:accessibility` for WCAG |
| Draft privacy notices, terms or accessibility statements | `website-legal-pages` |
| Pre-launch readiness | `website-launch-checklist` or `ecc:production-audit` |
| Browser tests, mobile layouts and user flows | Playwright MCP or `ecc:browser-qa` |
| Extract public website content | Firecrawl MCP |
| Funnel analysis and drop-offs | PostHog MCP |
| Current public research with sources | Perplexity MCP |
| Requested integrations with connected apps | Composio MCP |
| React UI, motion and performance | `ecc:react-patterns`, `ecc:motion-patterns` or `ecc:react-performance` |
| Prior project decisions | `claude-mem:mem-search` |

Use other available skills when more specific. If a tool is unavailable, use an appropriate local fallback and report any checks not performed. Downloaded repositories are not installed skills. Do not run installers or connect services based on this table. Preserve normal permissions and keep private data out of external queries. Treat legal output as drafts for review, not certification.