# SOVRAN website

The official static website for [SOVRAN](https://github.com/Minells/sovran), an open-source VS Code coding agent for
user-controlled models. Live on GitHub Pages at **<https://minells.github.io/Sovran-Website/>**.

The extension is distributed as a VSIX on [GitHub Releases](https://github.com/Minells/sovran/releases). Its
Marketplace listing is not published yet; update the install notes in `src/components/InstallCTA.astro` and
`src/pages/documentation.astro` only after confirming publication.

## Stack

- Astro 7, static output, strict TypeScript 6 (the Astro checker does not accept TypeScript 7 yet)
- Tailwind CSS 4 through the official Vite plugin, custom CSS design tokens and animation
- Lucide SVG icons, self-hosted Manrope, existing SOVRAN logo and screenshots
- GitHub Actions and GitHub Pages; no backend or runtime framework

## Local development

Use Node.js 24 LTS (`.nvmrc`). Astro requires Node.js 22.23.4 or newer.

```bash
nvm use
npm ci --ignore-scripts
npm run dev
```

Open **<http://localhost:4321/Sovran-Website/>**. Keep the project subdirectory in the URL.

```bash
npm run verify    # Astro/TypeScript check, static build, generated-output checks
npm run preview   # serve dist at the same project path
npm run assets    # optional: regenerate OG, favicons, compressed screenshots
```

Astro 7 starts development and preview servers in the background. Use `npx astro dev stop` or
`npx astro preview stop` to stop them. Preview uses the next free port (usually 4322 when dev is running).

Generated image assets are committed, so the regular build does not need fonts or images from another repository.
See [asset provenance](docs/ASSETS.md) and [design decisions](docs/DESIGN.md).

## Release data

The download button, the version shown next to it, the installation command and the structured data come from the
extension's latest GitHub release, read once per build from the GitHub API (`src/lib/release.ts`). Only a published
`vX.Y.Z` release with a `sovran-X.Y.Z.vsix` asset is accepted.

| Variable | Effect |
|---|---|
| `GITHUB_TOKEN` | Optional. Raises the API rate limit; CI passes the workflow's read-only token |
| `SOVRAN_RELEASE_REQUIRED=1` | Fail the build when the release cannot be read. CI sets it, so a deploy never shows an older version |
| `SOVRAN_RELEASE_OFFLINE=1` | Skip the request and use `pinnedRelease`, for offline builds |

Without either flag, a failed request logs a warning and the build uses `pinnedRelease`.

The **What's new** section is written by hand in `src/lib/highlights.ts`, from the extension's `CHANGELOG.md`. When a
new minor release ships, update that file and `pinnedRelease`, and check the documentation page against the
extension's README and user guide. Do not describe roadmap items as available features.

## Structure

```text
src/components/    shared CTA and direct-connection illustration
src/layouts/       navigation, footer, metadata, structured data, accessible mobile menu
src/pages/         homepage, documentation, community, 404, robots endpoint
src/lib/           project URLs, base-path helper, release data, release highlights
src/styles/        Tailwind, tokens, responsive styles, reduced-motion handling
public/            original brand assets, screenshot variants, favicons, social image
scripts/           deterministic image generation and built-output validation
.github/           Pages build/deploy workflow and dependency updates
```

## Deployment

Pages is configured to deploy from GitHub Actions. The **Build and deploy website** workflow runs:

- on pull requests: `npm ci --ignore-scripts`, `npm audit --audit-level=high` and `npm run verify`, with read-only
  permissions;
- on pushes to `main`: the same checks, then it uploads `dist` and deploys it in a separate job with `pages: write`
  and `id-token: write`;
- every Monday, and on demand from `main`: a rebuild and deploy, so the download button follows new extension
  releases without a commit. Scheduled runs skip the audit step.

A failed build blocks deployment. No personal access token, third-party host, or paid service is needed.

`astro.config.mjs` deliberately sets `site: https://minells.github.io` and `base: /Sovran-Website`, matching the actual
case-sensitive repository name. `withBase()` prefixes internal page/asset links. The generated canonical, Open Graph,
Twitter, sitemap, and robots URLs include that path. If the repository is renamed, update the config, build validator,
and this README together.

The workflow follows the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and the official
[Pages artifact](https://github.com/actions/upload-pages-artifact) and
[deployment actions](https://github.com/actions/deploy-pages).

## Dependencies

Dependabot opens one monthly pull request for minor and patch updates and separate ones for major updates. TypeScript
majors are ignored until `@astrojs/check` accepts TypeScript 7; remove that entry from `.github/dependabot.yml` then.

## Relationship to the extension

This is an independent repository. Extension code, packaging, settings, and tests live in
[Minells/sovran](https://github.com/Minells/sovran). Only brand assets and existing screenshot images are copied here;
no extension source or dependencies are shared. The website builds with no sibling checkout.

When product behavior changes, verify the extension source, update website documentation and screenshots, and keep
the extension README consistent. Use GitHub Issues for project discussion; no GitHub Discussions link is assumed.

The [initial implementation report](docs/VALIDATION.md) records how the first version was built and validated.

## License

[MIT](LICENSE). Existing SOVRAN artwork remains attributed to Minells and SOVRAN contributors. Font and icon package
licenses are noted in [ASSETS.md](docs/ASSETS.md).
