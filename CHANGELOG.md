# Changelog

All notable changes to `r-ui` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Versions before 4.0.0 come from the earlier r-ui package and are summarised instead of itemised.

## [Unreleased]

### Fixed
- `scripts/gen-themes.mjs` now reads the canonical version from `SKILL.md` frontmatter instead of a hardcoded `v4.0.0`, so regenerating the theme CSS no longer regresses the generated file headers.
- Removed a duplicated `FieldEnvelope` helper introduced by merging the parallel v3.6.0 line, and corrected a stale `5-canvas/8-accent` reference in the Section 9 form policy to the current 12-canvas/12-accent engine.

## [4.2.0] - 2026-12-05

### Added
- `AreaChart`, `BarChart`, `DonutChart`, and `Gauge`: dependency-free SVG visualization with one shared tone map and real captions.
- `CommandPalette`: the Pillar 7 command surface with fuzzy filter, keyboard navigation, and `aria-activedescendant`.
- Component specification section 23 covering chart shell, donut, gauge, and command palette CSS.

### Changed
- Component count raised from 60+ to 70+, closing the Pillar 4 and Pillar 7 gaps without a third-party charting or command library.

## [4.1.0] - 2026-12-05

### Added
- Core icon set `references/r-ui-icons.tsx`: 38 glyphs on the 24x24 grid, 1.5px stroke, `currentColor`, decorative `aria-hidden` by default, optional `label` for icon-only controls.
- Extended component suite: `Badge`, `Avatar`, `AvatarGroup`, `Tabs`, `Accordion`, `StatCard`, `Sparkline`, `Timeline`, `Stepper`, `Drawer`, `JsonViewer` (65 exported components in total).
- Component specification section 22 with CSS, anatomy, and accessibility notes for every extended component.
- Icon set appendix in the icon crafting doctrine, with usage rules and the full name list.
- `scripts/version.mjs`: one-command version alignment and consistency check.

### Changed
- Every text glyph used as UI chrome (`▾`, `✓`, `✕`, `‹`, `›`, `↑`, `↓`, `•`) is now an SVG icon in the component library, theme switcher, and showcase.
- Showcase status dots, rail pills, and calendar navigation use SVG instead of glyphs or emoji.
- Component count raised from 45+ to 60+, README audit gate raised from 25 to 35 points.
- Version strings unified to 4.1.0 across frontmatter, badge, file headers, and documentation.

### Fixed
- `CopyButtonProps` and `RUiAlertProps` no longer conflict with the DOM `onCopy` handler, so `tsc --strict` passes.
- Range labels use an en dash instead of a text arrow.

## [4.0.0] - 2026-12-05

### Added
- 12 canvas themes: `dark-nebula`, `slate-obsidian`, `midnight-navy`, `forest-moss`, `carbon-mono`, `high-contrast`, `clean-light`, `glass-frosted`, `porcelain`, `warm-sepia`, `sand-dune`, `high-contrast-light`.
- 12 accents: `cyan`, `emerald`, `violet`, `crimson`, `amber`, `monochrome`, `frost`, `coral`, `indigo`, `plum`, `copper`, `olive`, each with an 11-step ramp.
- `scripts/gen-themes.mjs`: generator plus WCAG validation for all 144 pairings, refusing to write while a pairing fails.
- Law 13 (no single-page CRUD), section 26 page split doctrine, and a 35-point checklist gate.
- `--r-ui-color-accent-primary-rgb`, `--r-ui-theme-kind`, and `color-scheme` per canvas.

### Changed
- Canvas themes no longer declare accent tokens, so accent selection now works on every canvas instead of being silently overridden on dark canvases.
- Light canvases automatically use the 700 to 800 step of each accent ramp and carry a default accent when the accent attribute is absent.
- `glass-frosted` is now implemented; it was documented but missing from the CSS.

### Fixed
- The skill frontmatter description is quoted, so the YAML parses and the skill appears in the catalog.

## [3.6.0 and earlier]

Baseline package imported from the previous r-ui release: compound components, componentised forms, the 9-pillar dashboard kit, dual-layer theming (5 canvases and 8 accents), the 12 anti-slop laws, and the WCAG focus system.
