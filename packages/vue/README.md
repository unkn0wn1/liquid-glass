# Liquid Glass for Vue

**A Vue 3 port of [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by [Bilal Abdullah Gürşen](https://github.com/bilalgursen).** The look, the motion, the engine and the shaders are his. His docs are at [https://liquidglass.onemorethink.dev/docs](https://liquidglass.onemorethink.dev/docs).

This package uses his WebGL2 engine and shader files **byte-for-byte** — they are not rewritten, retouched or translated. Only the React wrappers are recast as Vue 3 components. The project is MIT licensed, and his copyright is kept (see [LICENSE](./LICENSE)).

This is an unofficial port and is not endorsed by the upstream author. Please report issues with the Vue port here, not on his repository.

The repository README has the same install, a Nuxt section, and an example for every component: [unkn0wn1/liquid-glass](https://github.com/unkn0wn1/liquid-glass).

## Used in

- [Skewstone](https://skewstone.com) — an AI-first CMS that uses this Vue port
- [The Skewstone showcase](https://showcase.skewstone.com) — a live demo of the glass

## Install

```sh
npm install @techglint/liquid-glass-vue vue
```

Vue 3.5 or newer is a peer dependency. The package ships its own stylesheet, so the consuming app does not need Tailwind. It is ESM only, with TypeScript types included. For Nuxt, add [`@techglint/liquid-glass-nuxt`](https://www.npmjs.com/package/@techglint/liquid-glass-nuxt) as well.

To try the latest source instead, see [Development](#development).

## Used in

- [Skewstone](https://skewstone.com) — an AI-first CMS that uses this Vue port
- [The Skewstone showcase](https://showcase.skewstone.com) — a live demo of the glass

## Install

Nothing is on npm yet. Until it is, install from a clone or from a packed tarball.

```sh
git clone https://github.com/unkn0wn1/liquid-glass.git
cd liquid-glass/packages
npm ci
npm run build

# in your app
npm install /path/to/liquid-glass/packages/vue
```

Or pack a tarball after the build (`npm pack -w @techglint/liquid-glass-vue` in `packages/`) and install that file:

```sh
npm install ./techglint-liquid-glass-vue-0.1.0.tgz
```

## Use

```ts
import { createApp } from 'vue'
import LiquidGlass from '@techglint/liquid-glass-vue'
import '@techglint/liquid-glass-vue/style.css'

createApp(App).use(LiquidGlass).mount('#app') // or import components one by one
```

```vue
<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" class="bg-sky-500 text-white" :on-click="save">Save</GlassButton>
<GlassButton :as="RouterLink" to="/docs">Read the docs</GlassButton>

<GlassSwitch v-model="on" label="Notifications" />
<GlassRangeSlider v-model="volume" label="Volume" start-icon="volume" />
<GlassCheckbox v-model="remember" />
<GlassTabs v-model="view" aria-label="View" :options="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]" />
<GlassButtonGroup aria-label="Message">
  <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
  <GlassButtonGroupSeparator />
  <GlassButtonGroupItem reveal="More">···</GlassButtonGroupItem>
</GlassButtonGroup>
<GlassActionButton pending-label="Deploying" success-label="Deployed" :on-action="deploy">Deploy</GlassActionButton>
<GlassCard class="w-64 p-5">…</GlassCard>
<GlassBadge>New</GlassBadge>

<GlassDialog>
  <GlassDialogTrigger>Open</GlassDialogTrigger>
  <GlassDialogContent>
    <GlassDialogTitle>Leave this page?</GlassDialogTitle>
    <GlassDialogDescription>Your draft stays in this tab until you come back.</GlassDialogDescription>
    <GlassDialogFooter>
      <GlassDialogClose>Stay</GlassDialogClose>
      <GlassDialogClose variant="solid">Leave</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>

<GlassAccordion v-model="open">
  <GlassAccordionItem value="one">
    <GlassAccordionTrigger>What is this?</GlassAccordionTrigger>
    <GlassAccordionContent>A Vue 3 port of Liquid Glass UI.</GlassAccordionContent>
  </GlassAccordionItem>
</GlassAccordion>

<GlassToaster title="Notifications" />
<GlassButton :on-click="() => toast('Event created')">Notify</GlassButton>

<GlassPopover>
  <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
  <GlassPopoverContent>
    <GlassPopoverTitle>Remind me</GlassPopoverTitle>
    <GlassPopoverClose>In an hour</GlassPopoverClose>
  </GlassPopoverContent>
</GlassPopover>

<GlassMenu>
  <GlassMenuTrigger>More</GlassMenuTrigger>
  <GlassMenuContent>
    <GlassMenuItem>Save to library</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive>Delete</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>

<GlassSelect v-model="role" label="Role" placeholder="Pick a role" :options="[{ value: 'admin', label: 'Admin' }]" />

<GlassDropdownMenu>
  <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
  <GlassDropdownMenuContent>
    <GlassDropdownMenuItem>Rename</GlassDropdownMenuItem>
    <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
  </GlassDropdownMenuContent>
</GlassDropdownMenu>

<GlassSearch label="Search" placeholder="Search" :layers="[{ value: 'people', label: 'People', items: [{ value: 'ada', label: 'Ada Lovelace' }] }]" />

<GlassSlideToConfirm :on-confirm="send">Slide to send</GlassSlideToConfirm>
```

```ts
import { sweepPage, sweepFrom } from '@techglint/liquid-glass-vue'
if (!sweepPage({ ...sweepFrom(button), work, change })) void change()
```

Props follow upstream, with Vue conventions: `v-model` instead of `checked`/`value` + `onChange`,
`class` instead of `className`, `as` instead of `asChild`, the icon of a button in `#icon`.
Dark mode follows `data-theme="dark"` (as upstream) or `class="dark"` on an ancestor.

## Components

| Component | Upstream | Status |
| --- | --- | --- |
| `GlassButton` | `glass-button.tsx` (press) | ported, verified in a browser |
| `GlassSwitch` (`Switch`) | `controls/Switch.tsx` (flip) | ported, verified in a browser |
| `GlassRangeSlider` (`RangeSlider`) | `controls/RangeSlider.tsx` (slide) | ported, verified in a browser |
| `GlassCheckbox` (`Checkbox`) | `controls/Checkbox.tsx` (tick) | ported, verified in a browser |
| `GlassCard` | `glass-card.tsx` (hold) | ported, verified in a browser |
| `GlassBadge` | `glass-badge.tsx` (flow) | ported, verified in a browser |
| `GlassTabs` + `GlassLens` | `glass-tabs.tsx`, `glass-lens.tsx` (travel) | ported, verified in a browser |
| `GlassActionButton` | `glass-action-button.tsx` (merge) | ported, verified in a browser |
| `GlassButtonGroup` (+ Item, Separator, Text) | `glass-button-group.tsx` (share) | ported, verified in a browser |
| `GlassLayer`, `GlassSwap`, `GlassReveal` | `glass-layer.tsx` building blocks | ported |
| `GlassDialog` (+ Trigger, Content, Title, Description, Footer, Close) | `glass-dialog.tsx` | ported: focus trap, Escape, Teleport (SSR-safe), alert mode (no light dismiss) |
| `GlassAccordion` (+ Item, Trigger, Content, Previous, Next, Close) | `glass-accordion.tsx` | ported: single/multiple, ARIA expanded/region. The engine-written-every-frame pill morph is a CSS open/close, not the full spring resize |
| `GlassToaster` / `GlassToast` / `toast()` | `glass-toast.tsx` | ported: createToaster, live region. The page-gather / haze stack is not ported |
| `GlassPopover`, `GlassMenu`, `GlassSelect`, `GlassDropdownMenu` | `glass-popup.tsx` + the four wrappers | ported: createMorph is generated from upstream, Teleport, focus, Escape, roving tabindex (Menu), listbox (Select) |
| `GlassSearch` | `glass-search.tsx` | ported: combobox, ranking, async layers, chips, droplet hosts. Height spring / flowing placeholder are simplified |
| `GlassSlideToConfirm` | `glass-slide-to-confirm.tsx` | ported: pointer, flick, Space/Enter hold, pending/success live region. Membrane bulge, fill neck and chevron-to-check morph are simplified |
| `sweepPage`, `sweepFrom`, `warmSweep`, `pullPage`, `SWEEP` | `glass-sweep.ts` | re-exported from the engine file, used byte-for-byte (also called by Action Button) |

## Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@techglint/liquid-glass-nuxt'],
  liquidGlass: {
    css: true,   // default. Set false if you compile the utility classes with your own Tailwind.
    prefix: '',  // default none. `prefix: 'Ui'` registers <UiGlassButton>, and so on.
  },
})
```

One line is enough: `modules: ['@techglint/liquid-glass-nuxt']`. The module auto-imports the components and, with `css: true`, adds the stylesheet so a server-rendered page already has the plain CSS fallback look.

The glass itself runs only on the client. Each component renders its markup and an empty, hidden `<canvas>` on the server; the WebGL2 engine starts in `onMounted`. The server HTML and the first client render match, so there are no hydration errors. Once the first glass frame is drawn the host gets `data-glass-ready` and the fallback steps aside. Without WebGL2, the CSS look stays.

## What is simplified compared with upstream

The engine and shaders are unchanged. A few of the surrounding motions are simpler in this Vue port:

- **Accordion** — CSS open/close, not the engine-written-every-frame pill morph and tile spring.
- **Toast** — toasts arrive and stack, with a live region; the page-gather lean and the haze stack are not ported.
- **Search** — combobox, ranking, async layers and droplet hosts work; the field's height spring and the flowing placeholder are simplified.
- **Slide to Confirm** — pointer, flick, keyboard hold and pending/success work; the membrane bulge, fill neck and chevron-to-check morph are simplified.
- **Menu submenus** — they open and are usable; they are a thinner treatment than upstream's grow-into-submenu glass.

Keyboard, focus, ARIA and forms are rebuilt with native and ARIA equivalents (upstream takes those from UI SDK, which is React-only). Popups use Vue `<Teleport>`, only after mount, so they stay SSR-safe.

## Behaviour that replaces UI SDK

- **Button**: a native `<button>` (or your `as` element); `onClick` may return a Promise, and the
  button stays pending (`aria-busy`, `aria-disabled`, no second press) until it settles.
- **Switch / Checkbox**: native `<button role="switch|checkbox">` with `aria-checked`, Space (and
  Enter for the switch) toggles, the `<label>` is linked, `name` submits `on` through a hidden input.
- **Slider**: a visually hidden native `<input type="range">` takes focus, keys (arrows, Home/End,
  PageUp/PageDown by a tenth), the label, screen-reader gestures and form submission.
- **Tabs**: a WAI-ARIA radio group with a roving tabindex; arrows / Home / End move the selection
  (skipping disabled options), `name` submits through a hidden input.
- **Button Group**: a WAI-ARIA toolbar with one tab stop; arrows / Home / End move between items
  (wrapping unless `loop` is false). Disabled items stay reachable (`aria-disabled`) so a disabled
  group keeps its tab stop. Nested groups are `role="group"` inside the same toolbar.
- **Action Button**: a native `<button>`; `onAction` may return a Promise, and the button stays
  pending (`aria-busy`, `aria-disabled`, no second press) until it settles. Failures are announced
  with `errorLabel` on a `role="status"` live region. `sweep` calls upstream `sweepPage` (the page
  leans in, then a band of colour crosses it). Vue 3.5 has no `flushSync`; the success and `change`
  wait a tick so the new page is in the DOM before the view transition captures it.
- **Dialog**: focus trap and Escape; `alert` mode does not dismiss on an outside press or Escape.
- **Menu / Dropdown**: roving tabindex; Escape returns focus to the trigger.
- **Select**: `role="listbox"` / `option`, with a hidden input when `name` is set.
- **Toast**: a `role="status"` live region.

## How the port stays in step with upstream

- Engine and shader files (listed with hashes in `engine-files.json`) are imported from
  `src/components/liquid-glass/` where upstream keeps them. `npm run check:engine` fails if any differs.
- `GlassLayer`, `GlassBadge`, `GlassLens` and the vanilla `createMorph` in `glass-popup.tsx` are thin React shells around plain DOM/engine code. That
  code is **generated** from the upstream `.tsx` files (`scripts/generate-layer-core.mjs`) rather
  than hand-ported, so upstream fixes flow in on the next sync.
- A weekly GitHub Action (`.github/workflows/upstream-sync.yml`) opens a PR when upstream changes an
  engine file or a wrapper the port depends on.

## Development

```sh
cd packages
npm ci
npm run ci          # engine check, typecheck, tests (incl. SSR + hydration), builds, Nuxt SSR and Chrome smokes
npm run dev -w liquid-glass-playground   # the demo, http://localhost:3000
```
