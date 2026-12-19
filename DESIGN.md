# Portfolio design system

Open [design-preview.html](design-preview.html) in a browser to see the palettes side by side, compare type and spacing at their actual sizes, and try the motion examples. With dependencies installed, the preview uses the same local Allo font as the site.

## Color

The site follows the system theme by default. `data-theme="dark"` switches the palette. The alpha values for `line` and `hover` are composited over the underlying surface.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#fcfcfc` | `#1e1e1e` | Page canvas |
| `foreground` | `#111111` | `#fafafa` | Main text and focus outlines |
| `muted` | `#6e6e73` | `#8c8c8c` | Labels and secondary copy |
| `read` | `#2c2c2e` | `#d6d6d6` | Long-form prose |
| `line` | `#0000001f` | `#ffffff1f` | Subtle dividers |
| `card` | `#efefef` | `#2a2a2a` | Neutral surfaces and controls |
| `hover` | `#0000000f` | `#ffffff14` | Row and control hover fills |

| Accent (`data-c`) | Light fill | Dark fill | Ink |
| --- | --- | --- | --- |
| Red | `#ff5a6e` | `#ff453a` | `#111` |
| Orange | `#ff9f45` | `#ff9f0a` | `#4d2300` |
| Yellow | `#ffd93d` | `#ffd60a` | `#4a3300` |
| Green | `#5ee08a` | `#30d158` | `#04340f` |
| Teal | `#2ed8c3` | `#40cbe0` | `#00343d` |
| Blue | `#4da3ff` | `#0a84ff` | `#111` |
| Indigo | `#7c6cff` | `#7d7aff` | `#fff` light, `#111` dark |
| Purple | `#c46bff` | `#bf5af2` | `#111` |
| Pink | `#ff8fd8` | `#e16ba8` | `#111` |

The blue intro chip overrides its fill to `#0061e6` with white ink in both themes. Project tiles use their assigned accent fill with white text at rest and during interaction. Tech-stack pills use `card` and `foreground` at rest, then switch to their assigned accent and ink on hover. `--color-primary` maps to `--primary`, which has no definition in the current source.

## Typography

Allo Variable is loaded locally at weights 100-900 with `font-display: optional`. The fallback is `system-ui, sans-serif`. Tailwind's system monospace stack is used selectively for project rows, modal headings and editorial quotes.

| Role | Size / line height | Weight and tracking |
| --- | --- | --- |
| Body | `15px / 1.55` | 400, default tracking |
| Secondary copy / tech pills | `14px / 20px` | 400 / 700 |
| Dates and small metadata | `12px / 16px` | 400; dates use tabular numerals where specified |
| Section label | `11px / inherited 1.55` | 500, `0.05em`, uppercase |
| Intro copy | `20px / 1.55` | 400, `-0.025em` |
| Intro chip | `.95em / 1.3` | 700; inherits intro tracking |
| Writing card title | `22px / 1.25` | 700, `-0.025em` |
| Project tile title | `30px / 1` | 800, `-0.025em` |
| Home name / projects heading | `38px / 1.08` | 780, `-0.025em` |
| Article title | `clamp(32px, 6vw, 46px) / 1.08` | 780, `-0.025em` |
| Article prose | `18px / 1.7` | 400, `read` ink |

## Spacing, roundness and shadow

Spacing uses Tailwind's `0.25rem` unit, with half steps for compact elements. These are representative values in use, shown in pixels at the default root size.

| Space | Where it appears |
| --- | --- |
| 4px | Gap from a project title to its description |
| 6px / 8px | Pill vertical padding / label-to-content gap |
| 10px / 12px | Intro chip horizontal padding / tech pill horizontal padding |
| 14px / 16px | Selected-project grid gap / page gutters and standard padding |
| 20px / 24px | Project tile inset / page gutters from 601px |
| 28px / 32px | Sidebar section margin / mobile home top inset and grid gap |
| 40px / 44px | Content section margin, switching at Tailwind `sm` (640px) |
| 48px / 56px / 64px | Desktop home top inset / desktop column gap / page bottom inset |

Home is capped at `1128px`; at `861px` it becomes a `290px` sidebar plus a flexible main column. The article reader is capped at `768px` and the projects container defaults to `800px`.

| Radius | Use |
| --- | --- |
| `rounded` (4px) | Dialog and lightbox controls |
| `--r-s` (8px) | List rows and project image top corners |
| `--r-m` (18px) | Project tiles, writing card and project cover |
| `--r-pill` (20px) | Intro chips |
| Full radius | Tech pills, buttons and circular avatars |

Project tiles are flat. The avatar sticker has a silhouette-following `drop-shadow(0 2px 2px #0003)` at rest and `drop-shadow(0 10px 12px #0004)` while held. The project dialog uses Tailwind `shadow-lg`: `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`. The dialog and lightbox also use 50% and 80% black scrims, respectively.

## Buttons

Use the shared [`Button`](src/components/button.tsx) for actions and a link for navigation. The primary variant rests on `card`; the secondary variant rests on `background` with a subtle `line` border. Both use `foreground` ink at rest and switch to the blue accent and its ink on hover or keyboard focus. Both use Allo at 14px / 20px and weight 500, fully rounded ends, 16px horizontal padding and a 44px minimum height. Icon buttons are circular at 44 × 44px; give them an accessible label.

Hover and keyboard focus use the intro chip's `1.015` scale and overshooting tile curve over `400ms`, with a more visible `-3deg` rotation. Reduced motion keeps the color change and skips the tilt. Pressed buttons use 80% opacity; disabled buttons use 45% opacity and native disabled behavior. Keyboard focus uses the site's shared outline.

### Page navigation

The [page header](src/components/page-header.tsx) puts the avatar and name on the left and the rounded work, writing, and contact links on the right. It shares the page content's max width and gutters: `editorial-reader` for writing and `container` for projects. Inactive links use `card` and `foreground`. The current page keeps its accent via `aria-current="page"`, while other links reveal their own accent on hover or keyboard focus. Work uses the same `--work-blue` and white ink as the blue intro chip, writing uses yellow with its dark ink, and contact uses teal with its dark ink. Navigation pills use the tile hover and focus motion when reduced motion is off. The header wraps on narrow screens.

## Motion

| Interaction | How it works |
| --- | --- |
| Project tile hover and focus | CSS scales the tile to `1.015` and rotates it `-0.6deg` over `400ms`. The image slides from `10px` down to its resting position in `450ms` on hover or focus within. Both use `cubic-bezier(.34, 1.56, .64, 1)`, which overshoots before settling. The same tile transform is used on intro chips. |
| Project entrance | Plays once after the first-visit homepage intro completes. Tiles start transparent, `12px` lower and at `.8` scale. They reach full opacity at 65% and settle over `420ms` with the same overshooting curve. The three tiles start at `140ms`, `195ms` and `250ms`. Intro chips use `.15` scale and start at `30ms` and `85ms`; intro copy fades in over `300ms ease-out`. Returning home keeps the content visible throughout the shared avatar and name transition. |
| Tech pill hover | The pill lifts `2px` and its icon rotates `-10deg` over `150ms ease-out`. |
| Avatar drag | Motion for React follows the pointer on both axes and scales the sticker to `1.08`. Horizontal velocity divided by `45`, clamped to `±22deg`, drives a rotation spring (stiffness `260`, damping `22`). Release restores the `-6deg` tilt and snaps to origin (bounce stiffness `300`, damping `25`). |
| Home intro | On an eligible first homepage visit per session, the centered avatar and name hold for `900ms`. Named View Transition snapshots then move to their sidebar positions. The avatar travels for `620ms` with `cubic-bezier(.25, .75, .35, 1.12)` and adds an `ease-in-out` hop: at 35% it rises `24px`, rotates `-9deg` and scales to `1.06`; at 80% it dips `4px` and rotates `3deg`. The name moves for `540ms` after `90ms` with `cubic-bezier(.25, .75, .35, 1.06)`. The root transition takes `280ms`. Tab, Escape or a motion preference change skip the intro. |
| Theme switch | The new View Transition snapshot is clipped to a circle that grows from the click coordinates to the farthest viewport corner in `300ms ease-in-out`. Coarse touch devices, reduced motion and unsupported browsers switch directly. |
| Portfolio navigation | Where cross-document View Transitions are supported, the `portfolio` type uses a `200ms` root transition and `300ms` shared avatar, name and Hoppura cover transitions. Opening the article from home moves the sidebar avatar and name into the article header. Clicking the header identity uses document navigation back to `/#about` so they move back into the sidebar without replaying the intro. |
| Dialog and lightbox | Opacity goes from zero to one over `300ms ease-out`. |

`prefers-reduced-motion` disables the main transform effects, drag, entrances and smooth scrolling. Some secondary utility transitions, such as the project-row arrow, are not explicitly gated in the current source. Keyboard focus uses a `2px` outline with a `3px` offset.

Source: [`globals.css`](src/app/globals.css), [`layout.tsx`](src/app/layout.tsx), the [home layout](src/app/page.tsx), [`portfolio-motion.module.css`](src/components/portfolio-motion.module.css), and the [components](src/components/) that apply these values.
