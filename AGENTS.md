# AGENTS.md — Developer Portfolio

## Project goal

Build a personal developer portfolio inspired by the conversational experience of [ChatFolio AI](https://chatfolio-ai.flerosoft.com/).

The portfolio should let visitors learn about me by chatting with a portfolio assistant, while still making my experience, skills, projects, résumé, and contact details easy to find without using the chat.

Use ChatFolio as a **design and interaction reference**, not as code or asset material to copy. Create an original implementation, wording, branding, and visual assets.

## Non-negotiable requirements

1. **Zero required ongoing cost.** Do not introduce paid APIs, subscriptions, paid hosting, paid databases, paid fonts, paid analytics, or other services that require payment to keep the website working.
2. **Minimal maintenance.** Prefer a static website with no server to run, no database to manage, no scheduled jobs, and no manual deployment steps after the initial setup. Set up automatic deployment from GitHub when practical and when the chosen host's free plan supports it.
3. **React and TypeScript.** Use React with TypeScript. If the repository already has a working stack, inspect it and build on it instead of replacing it unnecessarily.
4. **Fully responsive.** The site must work well on small phones, large phones, tablets, laptops, desktops, and wide screens, in portrait and landscape orientations.
5. **No secrets in the browser.** Never put API keys, passwords, private tokens, or other secrets in client-side code or `VITE_` environment variables.
6. **Do not invent personal information.** Use only facts supplied by me or already present in the project. Use clearly marked placeholders for missing information and ask before publishing uncertain claims.

## Important zero-cost decision for the chatbot

A genuinely generative AI chatbot normally needs access to a model. The ChatFolio AI reference documentation lists an OpenAI API key as a requirement for its AI functionality: <https://chatfolio-ai-docs.flerosoft.com/>. Do not assume that a hosted LLM API will remain free or that its free quota will be sufficient.

For the default version, build a **local portfolio assistant** that works without an API key or backend:

- Keep verified portfolio facts in local project files.
- Match visitor questions to relevant portfolio information and return useful, natural, prewritten or template-based answers.
- Include suggested questions and useful follow-up prompts.
- Show project cards, résumé links, and contact links when relevant.
- If the assistant cannot answer from the available facts, say so and point the visitor to the relevant contact method. Never make up an answer.
- Do not send conversations to a third party or collect visitor messages.

Be honest in the interface: do not claim the default local assistant is powered by an LLM. It may be called **Portfolio Assistant** or **Ask about my work**.

Keep the chat logic modular so a real LLM provider could be added later, but do not add one unless I explicitly approve the provider, its pricing/free-tier limits, and the extra backend or security requirements. A free tier is not a guarantee of zero future cost.

## Recommended technology

Use the simplest stack that meets the requirements. For a new, empty project, prefer:

- **Vite + React + TypeScript** for a lightweight static React application.
- **Tailwind CSS** for styling if it is already configured or can be added cleanly. CSS Modules or regular CSS are also acceptable; do not add multiple styling systems.
- **Lucide React** for icons if an icon library is needed. Prefer CSS or small inline SVGs for simple decorative elements.
- **CSS animations** for small effects. Add an animation library only when a real interaction needs it.
- **React Router** only if the site genuinely needs multiple routes. A single-page portfolio does not need a router.

Use compatible, currently supported package versions. Check the existing `package.json` and lockfile before installing, upgrading, or replacing dependencies. Avoid unnecessary dependencies and large UI frameworks.

## Design and user experience

Aim for a polished, modern, chat-first portfolio inspired by ChatFolio:

- Make the chat interface the primary way to explore the portfolio.
- Keep a clear identity area with my name, professional title, short introduction, and availability/status only when accurate.
- Provide suggested prompts such as “Tell me about your experience”, “Show me your projects”, “What technologies do you use?”, and “Can I see your résumé?”.
- Present answers with readable formatting and useful project, résumé, GitHub, LinkedIn, and contact links.
- Keep important portfolio information accessible without requiring visitors to start a conversation.
- Include a direct résumé download and contact method when the corresponding files/details are available.
- Use a professional dark theme by default if it fits the design. A subtle hacker/terminal influence is welcome: restrained green or cyan accents, monospace details, terminal-inspired labels, and small ASCII visuals. Do not sacrifice readability for effects.
- Avoid excessive neon, constant glitch effects, loud animations, fake system logs, or long mandatory intro/loading screens.
- Make animations subtle and provide a reduced-motion experience.
- Do not use ChatFolio's logo, branding, proprietary assets, or copied text.

## Responsive design requirements

Use a mobile-first approach. Do not treat responsiveness as a final polish step.

- Support at least 320px-wide mobile screens without horizontal scrolling.
- Check common widths around 320, 360, 390, 430, 768, 1024, 1280, and 1440px.
- Handle tablet landscape and narrow desktop windows as well as portrait mobile.
- On mobile, keep the chat input visible and comfortable to use when the on-screen keyboard opens.
- Ensure chat messages, code snippets, project cards, navigation, and buttons fit or wrap correctly.
- Use fluid widths and sensible max-widths. Avoid fixed-width layouts that overflow.
- Make interactive targets comfortable for touch and do not rely on hover to reveal essential actions.
- Test both light and dark appearance only if both themes are implemented.

## Suggested project organization

Keep the structure straightforward. Adjust it to the actual repository rather than forcing this exact layout.

```text
src/
  components/
    chat/
      ChatPanel.tsx
      ChatMessage.tsx
      ChatInput.tsx
      SuggestedPrompts.tsx
    layout/
      Header.tsx
      Footer.tsx
    portfolio/
      ProjectCard.tsx
      ExperienceSection.tsx
  data/
    portfolio.ts          # Verified personal facts, projects, skills, and experience
    chat-prompts.ts       # Suggested visitor questions
  lib/
    chat/
      answer-question.ts  # Local question matching and answer selection
  App.tsx
  main.tsx
  index.css
public/
  assets/
  files/
    resume.pdf            # Add only when I provide the final résumé
```

Keep personal content separate from UI components so I can update my résumé, skills, projects, and experience without rewriting the chat interface.

## Chat assistant behavior

- The assistant represents the information published on this portfolio; it must not pretend to be me in a way that implies a real-time conversation with me.
- Answer only from the verified portfolio data.
- Be concise, professional, friendly, and specific.
- Do not exaggerate experience, seniority, impact, metrics, responsibilities, or technical proficiency.
- Distinguish professional work, internships, and personal projects accurately.
- When asked about something not documented, state that the portfolio does not contain that information.
- Add clear links for actions such as viewing a project, downloading a résumé, opening GitHub, or sending an email.
- Handle empty messages, long messages, repeated submissions, and unavailable content gracefully.
- Provide visible states for sending, responding, and errors. Do not show fake AI-thinking animations that imply an external model is running.
- Make the chat usable with a keyboard and screen reader.

## Privacy and security

- The default portfolio must not require visitor accounts, cookies, analytics, a database, or a backend.
- Do not store visitor chat messages unless I explicitly request it. If temporary conversation state is useful, keep it in memory and clear it on refresh.
- Do not add tracking pixels, analytics scripts, advertising scripts, or third-party chat widgets without my approval.
- Never put private credentials in source code, committed files, or browser-visible environment variables.
- Do not use `dangerouslySetInnerHTML` to render visitor input or assistant responses. Render text safely and allow only explicitly trusted links/content.
- Validate external URLs and use safe link attributes when opening new tabs.
- Keep dependencies updated when needed, but do not perform broad upgrades without checking compatibility and explaining the reason.

## Accessibility and performance

- Use semantic HTML elements and a logical heading hierarchy.
- Provide labels for form controls and accessible names for icon-only buttons.
- Ensure visible keyboard focus, sufficient color contrast, and keyboard navigation.
- Respect `prefers-reduced-motion`.
- Avoid large background videos, heavy 3D scenes, unnecessary animation packages, and oversized images.
- Optimize images, lazy-load non-critical media, and avoid layout shifts.
- Keep the initial page load fast, especially on mobile connections.

## SEO and content

- Set a meaningful page title, description, favicon, and social-sharing metadata.
- Use descriptive headings and semantic content for my experience, skills, and projects so visitors and search engines are not dependent on chatbot interaction.
- Include relevant links to my GitHub, LinkedIn, résumé, and email only after I provide or confirm them.
- Do not publish placeholder text, example names, fake metrics, or template author details.

## Development workflow

1. Before making changes, inspect the repository structure, `package.json`, existing styles, and current Git branch.
2. Preserve working code and existing user changes. Never delete or replace project files just to make the setup match your preferred structure.
3. Use the `develop` branch for normal development. Check the current branch first; if `develop` exists, switch to it. If it does not exist, create it from the current working branch. Do not force-push, reset, delete branches, or change the Git remote without my explicit instruction.
4. Make focused changes and explain the purpose of new dependencies before adding them.
5. Prefer simple, readable components and avoid premature abstractions.
6. Do not silently install paid services, create accounts, enable billing, or configure subscriptions.
7. Do not deploy, publish, or push to GitHub unless I ask you to do so.

## Validation before considering work complete

Run the checks supported by the repository. At minimum:

- Run the production build (`npm run build` or the repository's equivalent).
- Run linting if a lint script exists.
- Run TypeScript checks if a type-check script exists; otherwise use the project's available TypeScript validation approach.
- Check the site at mobile, tablet, and desktop widths.
- Check that the chat works without any API key, backend, or paid service.
- Check that résumé, project, social, and contact links work when configured.
- Check for horizontal overflow, broken images, console errors, and inaccessible controls.

Do not claim a check passed unless you actually ran it. Report any checks that could not be completed.

## How to work with me

- Explain technical terms accurately, then give a plain-language explanation and a brief reason when explaining an implementation.
- Help me understand the code rather than making unexplained changes.
- Prefer practical, direct answers and simple solutions over unnecessary architecture or extra configuration.
- Do not add features, frameworks, services, or complexity that are not needed for the portfolio.
- When information is uncertain, say so instead of guessing.
