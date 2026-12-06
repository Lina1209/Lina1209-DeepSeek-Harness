# Lina1209 Mirror Studio AI Work — Product Specification

## Product goal

Turn the Android app into a mobile-first AI development workbench. The primary outcome is creation of real software projects — apps, websites, utilities and games — not only chat responses or code snippets.

This document describes the product target. It is not a claim that every capability is implemented in the current Android source.

## Main workspaces

1. **Create an app** — describe an idea in Russian; generate a project brief, screens, data model, source files, setup instructions and a build plan.
2. **Create a game** — define genre, 2D/3D scope, controls, levels, assets and gameplay; generate a playable starter project and iterate on it.
3. **Code workspace** — project tree, editor, syntax highlighting, search, file operations, diffs and version history.
4. **Work / agents** — break a request into steps, delegate bounded subtasks, show progress, request approval before destructive actions and summarize results.
5. **Run and test** — execute builds and tests in an isolated workspace, show logs, diagnose errors and apply reviewable fixes.
6. **GitHub** — connect a user's account with least-privilege authorization; browse repositories, create branches and commits, open pull requests and inspect CI.
7. **Files and research** — import project files, inspect documentation, produce technical plans and export deliverables.
8. **Terminal** — provide a controlled shell in a sandbox. Do not expose unrestricted host/device access.
9. **Voice** — optional speech input/output for instructions and progress updates.

## Model provider strategy

Use a provider adapter layer so the interface is not tied to one vendor. Planned providers:
- DeepSeek
- Anthropic Claude
- xAI Grok
- Google Gemini
- OpenAI GPT

Each provider must be implemented against its documented API, with its own model list, capability metadata, limits and error handling. A provider is shown as **available** only after its adapter is implemented and tested. Do not imply that a subscription to a consumer chat product automatically includes API access.

Users supply their own API credentials unless a separately secured account service is deliberately introduced. Never embed shared secrets in the APK, source repository, logs or generated project files. Prefer Android Keystore-backed local protection for credentials; redact secrets from diagnostics.

## App and game creation pipeline

1. Capture the user's idea and ask only for essential missing requirements.
2. Produce a concise specification and let the user approve it.
3. Generate a complete, structured project in a workspace — not just a single code block.
4. Run static checks, tests and available builds in an isolated environment.
5. Show changed files, test output, known limitations and next steps.
6. Export a project archive or publish changes to a user-authorized GitHub repository.
7. Produce installable artifacts only when the required SDK/toolchain is available and the build has passed.

Initial practical targets:
- Responsive web apps and PWAs.
- Small 2D browser games and game prototypes.
- Android project scaffolds and APK builds when Android SDK/Gradle resources are available.
- Desktop project scaffolds; desktop packaging is a later milestone.

3D games and large native projects may require external engines, asset pipelines and a desktop/remote build environment. The Android app is the control surface; it should not promise that every large build can run locally on a phone.

## Safety and execution boundaries

- Run generated code in isolated, resource-limited workspaces.
- Require explicit approval before deleting files, publishing, deploying, spending money or changing account settings.
- Do not execute untrusted project scripts on the user's phone.
- Keep project workspaces separated by user/account.
- Show commands and important side effects before execution.
- Keep audit logs free of API keys, tokens and private source contents where possible.

## Delivery phases

### Phase 1 — Reliable Android foundation
- Verify upstream Android source, native runner and runtime assets.
- Build a genuine APK in CI with reproducible versioned inputs.
- Verify signing, licenses, ABI, installation and basic runtime on a real ARM64 device.
- Keep the current PR explicitly in validation scope until these gates pass.

### Phase 2 — Creation workbench
- Add project creation flow, project tree, editor, file import/export and saved workspaces.
- Start with web/PWA projects and small browser games because they are practical to preview and test.

### Phase 3 — Work agents and GitHub
- Add task planning, bounded agent steps, approval gates, GitHub branches/commits/PRs and CI feedback.

### Phase 4 — Multi-provider AI
- Add and test DeepSeek, Claude, Grok, Gemini and GPT adapters one by one.
- Add provider selection per task and optional model comparison only after the adapters are reliable.

### Phase 5 — Native app/game builds and desktop
- Add remote or local Android build support, artifact verification and APK export.
- Expand to desktop builds and additional game engines after the core workflow is stable.

## Definition of done

A feature is complete only when it has working implementation, tests, documented setup, safe credential handling and a user-visible verification path. A roadmap item or mock screen is not a completed feature.
