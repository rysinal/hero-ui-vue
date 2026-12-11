# Changelog

All notable changes to HeroUI Vue are documented here.

## 0.0.6

### Added

- Expanded Vue component coverage against HeroUI React 3.2.8, including date and color controls, form validation, ComboBox, Table, Toast, Sheet, and a standalone Menu.
- Rebuilt the documentation as a static Vue site with English and Simplified Chinese routes, searchable sections, and copyable live Vue examples.
- Documented the opt-in vibrant Chip palette and ListBox scrollbar modes.

### Fixed

- Restored interaction colors for alert actions and form controls in the docs, including portalled examples.
- Centered color slider thumbs and aligned drag values with keyboard steps.
- Kept calendar grids inside date popovers and prevented multi-month ranges from jumping when selecting a visible date.
- Linked error messages and descriptions to their tag list, including when the last selection is removed.
- Inset native scrollbars in rounded cards, tables and option popovers, and constrained long dropdown menus to the available height.
- Kept Tooltip button icons centered and contained selected segments in the docs control panels.
- Matched SearchField autofill to the surrounding field color and preserved standalone Textarea and InputGroup values across rerenders.
- Improved keyboard navigation, focus restoration, accessible field labels and validation feedback in component compositions.
- Kept TypeScript declarations in the Vue package on repeated builds.

### Packages

- `@rysinal/heroui-vue@0.0.6`
- `@rysinal/heroui-vue-styles@0.0.6`

## 0.0.5

### Added

- Added DisclosureGroup component parity coverage.
- Added Modal and Drawer component parity coverage.
- Added Quick Start entry points to the docs top navigation and Components sidebar.

### Fixed

- Fixed Modal preview parity gaps.
- Exported the DrawerBackdrop props type used by generated Vue declarations.
- Polished the Drawer navigation demo behavior.

### Packages

- `@rysinal/heroui-vue@0.0.5`
- `@rysinal/heroui-vue-styles@0.0.5`

## 0.0.4

### Fixed

- Restored runtime Tailwind theme variables for the published styles entrypoint.
- Aligned runtime theme aliases with upstream HeroUI selectors for `.light`, `.default`, `.dark`, and `[data-theme]`.
- Fixed docs preview shells and the delivery/payment radio demo so dark mode uses HeroUI background and foreground tokens instead of hard-coded light backgrounds.

### Changed

- Aligned README installation docs with the upstream HeroUI Quick Start structure.
- Moved package Tailwind source scanning into the styles entrypoint so consumers do not need to configure `@source` manually.

### Packages

- `@rysinal/heroui-vue@0.0.4`
- `@rysinal/heroui-vue-styles@0.0.4`

## 0.0.3

### Added

- Added npm package README files for `@rysinal/heroui-vue` and `@rysinal/heroui-vue-styles`.
- Added changelog-based GitHub Release publishing to the npm publish workflow.
- Added package tarball checks to ensure npm README files are included before publishing.

### Changed

- Updated installation docs to install both the Vue package and companion styles package.

### Packages

- `@rysinal/heroui-vue@0.0.3`
- `@rysinal/heroui-vue-styles@0.0.3`

## 0.0.2

### Added

- Published `@rysinal/heroui-vue` and `@rysinal/heroui-vue-styles` through GitHub Actions Trusted Publishing.
- Verified the tag-triggered npm publish workflow with GitHub OIDC.

### Packages

- `@rysinal/heroui-vue@0.0.2`
- `@rysinal/heroui-vue-styles@0.0.2`

## 0.0.1

### Added

- Published the initial npm versions of the Vue component package and styles package.
- Added package metadata, npm export maps, and npm Trusted Publishing setup.

### Packages

- `@rysinal/heroui-vue@0.0.1`
- `@rysinal/heroui-vue-styles@0.0.1`
