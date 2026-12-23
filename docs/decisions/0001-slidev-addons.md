# Use Slidev's presenter and official Typst addon

Accepted on 2026-12-23.

## Context

The theme must render fenced Typst blocks and support speaker notes when a deck installs the published package.
Upgrading the example from Slidev 52.16.0 to [53.5.2](https://github.com/slidevjs/slidev/releases/tag/v53.5.2)
with [Vite 8.4.5](https://github.com/vitejs/vite/releases/tag/v8.4.5) exposed two build failures.

- [Pane 1.4.0](https://github.com/xunz3/slidev-pane/blob/v1.4.0/pages/SidebarPreviewPresenter.vue) imported
  two internal components that [moved to the drawing addon](https://github.com/slidevjs/slidev/pull/2975).
  The deck built with Slidev 53.4.0, but retaining Pane would have required capping Slidev below 53.5.
- Slidev [detects Typst blocks](https://github.com/slidevjs/slidev/pull/2971) and requires its own optional
  addon. The community addon alone left non-interactive builds unable to render the deck.

## Decision and consequences

Use [Presenter Mode](https://sli.dev/guide/ui#presenter-mode) and Quick Overview. This removes Pane's
persistent thumbnail sidebar, `/pane-view` route and `p` shortcut. Keep Rabbit for its timer.
Ship [`@slidev/addon-typst`](https://sli.dev/features/typst) as a theme dependency so CI can build
without an installation prompt. Every deck downloads the native compiler, even though Slidev
activates the addon on demand. The first compatible CLI is 53.5.0.

The [CLI](https://github.com/slidevjs/slidev/blob/v53.5.2/packages/slidev/package.json) requires
Node.js 22.22.0 or later. The supported Node.js ranges also account for the engine constraints
of `ast-walker-scope` and `postcss-nested` in the resolved dependency tree.

## Evidence at the time of the decision

Both the minimum CLI and 53.5.2 built the example from the theme tarball. The compiler omitted the
caption inside Typst's `align` block, so the example uses HTML layout and checks the rendered caption and equation.

The npm links give downloads for November 23 through December 22, 2026. GitHub stars were checked on
December 23. Activity covers the 90 complete UTC days ending December 22. Release counts also cover
the preceding 365 days and exclude prereleases and the Typst 0.0.0 placeholder.

| Project                                                         |                                                                                                                                                                                npm downloads |  Stars | Commits / authors | Merged PRs / accounts | Issues opened / closed | npm releases 90d / 365d |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | -----: | ----------------: | --------------------: | ---------------------: | ----------------------: |
| [Slidev](https://github.com/slidevjs/slidev)                    | [CLI 1,256,106](https://api.npmjs.org/downloads/point/2026-11-23:2026-12-22/@slidev%2Fcli), [Typst 1,396](https://api.npmjs.org/downloads/point/2026-11-23:2026-12-22/@slidev%2Faddon-typst) | 49,915 |          187 / 91 |               176 / 1 |               69 / 186 | CLI 9 / 33, Typst 3 / 3 |
| [Vite](https://github.com/vitejs/vite)                          |                                                                                                            [1,321,979,018](https://api.npmjs.org/downloads/point/2026-11-23:2026-12-22/vite) | 84,928 |          389 / 83 |               401 / 4 |              168 / 162 |                 23 / 57 |
| [Pane](https://github.com/xunz3/slidev-pane)                    |                                                                                                               [689](https://api.npmjs.org/downloads/point/2026-11-23:2026-12-22/slidev-pane) |      3 |             4 / 1 |                 0 / 0 |                  0 / 0 |                  1 / 15 |
| [Community Typst](https://github.com/shigma/slidev-addon-typst) |                                                                                                        [213](https://api.npmjs.org/downloads/point/2026-11-23:2026-12-22/slidev-addon-typst) |     61 |             0 / 0 |                 0 / 0 |                  0 / 0 |                   0 / 0 |
| [Rabbit](https://github.com/kaakaa/slidev-addon-rabbit)         |                                                                                                       [294](https://api.npmjs.org/downloads/point/2026-11-23:2026-12-22/slidev-addon-rabbit) |     26 |             0 / 0 |                 0 / 0 |                  0 / 0 |                   0 / 0 |

GitHub counts include automation and cover whole repositories. Commit counts use the default branch.
`antfu` merged all 176 Slidev PRs. `sapphi-red` merged 366 of 401 Vite PRs. GitHub Actions published
the stable Slidev, Vite and Pane releases in this window. The registry does not identify every person
who could trigger a release. Rabbit's sole npm maintainer last published 0.4.0 in September 2024.
