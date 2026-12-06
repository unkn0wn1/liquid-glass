# Liquid Glass for Vue 3

This is a **Vue 3 port** of [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by **[Bilal Abdullah Gürşen](https://github.com/bilalgursen)**. The look, the motion, the engine and the shaders are his. His docs are the best place to see what the kit is: [https://liquidglass.onemorethink.dev/docs](https://liquidglass.onemorethink.dev/docs).

This fork uses his WebGL2 engine and shader files **byte-for-byte** — they are not rewritten, retouched or translated. Only the React wrappers are recast as Vue 3 components, with a small Nuxt module. The project is MIT licensed, and his copyright is kept (see [LICENSE](./LICENSE)).

This is an unofficial port and is not endorsed by the upstream author. Please report issues with the Vue port here, not on his repository.

## Used in

- [Skewstone](https://skewstone.com) — an AI-first CMS that uses this Vue port
- [The Skewstone showcase](https://showcase.skewstone.com) — a live demo of the glass

## Install

Nothing is on npm yet. Until it is, install from a clone or from a packed tarball.

From git:

```sh
git clone https://github.com/unkn0wn1/liquid-glass.git
cd liquid-glass/packages
npm ci
npm run build
```

Then, in your app:

```sh
npm install /path/to/liquid-glass/packages/vue
# Nuxt, also:
npm install /path/to/liquid-glass/packages/nuxt
```

Or pack tarballs and vendor those:

```sh
# in liquid-glass/packages, after the build
npm pack -w @unkn0wn1/liquid-glass-vue -w @unkn0wn1/liquid-glass-nuxt

# in your app
npm install ./unkn0wn1-liquid-glass-vue-0.1.0.tgz
# Nuxt, also:
npm install ./unkn0wn1-liquid-glass-nuxt-0.1.0.tgz
```

Peer dependency: Vue 3. The package ships its own stylesheet (`@unkn0wn1/liquid-glass-vue/style.css`); you do not need Tailwind in the consuming app.

## Basic usage

```ts
import { createApp } from 'vue'
import LiquidGlass from '@unkn0wn1/liquid-glass-vue'
import '@unkn0wn1/liquid-glass-vue/style.css'

createApp(App).use(LiquidGlass).mount('#app')
// or import components one by one
```

```vue
<script setup lang="ts">
import { GlassButton } from '@unkn0wn1/liquid-glass-vue'
</script>

<template>
  <GlassButton>Get started</GlassButton>
  <GlassButton material="tinted" class="bg-sky-500 text-white" :on-click="save">Save</GlassButton>
  <GlassButton :as="RouterLink" to="/docs">Read the docs</GlassButton>
</template>
```

Props follow upstream, with Vue conventions: `v-model` instead of `checked` / `value` + `onChange`, `class` instead of `className`, `as` instead of `asChild`, and a button icon in the `#icon` slot. Dark mode follows `data-theme="dark"` (as upstream) or `class="dark"` on an ancestor.

## Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@unkn0wn1/liquid-glass-nuxt'],
  liquidGlass: {
    css: true,   // default. Set false if you compile the utility classes with your own Tailwind.
    prefix: '',  // default none. `prefix: 'Ui'` registers <UiGlassButton>, and so on.
  },
})
```

One line is enough: `modules: ['@unkn0wn1/liquid-glass-nuxt']`. The module auto-imports the components and, with `css: true`, adds the stylesheet so a server-rendered page already has the plain CSS fallback look.

The glass itself runs only on the client. Each component renders its markup and an empty, hidden `<canvas>` on the server; the WebGL2 engine starts in `onMounted`. The server HTML and the first client render match, so there are no hydration errors. Once the first glass frame is drawn the host gets `data-glass-ready` and the fallback steps aside. Without WebGL2, the CSS look stays.

## Examples

### Button

```vue
<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" class="bg-sky-500 text-white" :on-click="save">Save</GlassButton>
<GlassButton :as="RouterLink" to="/docs">Read the docs</GlassButton>
```

### Action Button

```vue
<GlassActionButton pending-label="Deploying" success-label="Deployed" :on-action="deploy">
  Deploy
</GlassActionButton>
```

### Button Group

```vue
<GlassButtonGroup aria-label="Message">
  <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
  <GlassButtonGroupSeparator />
  <GlassButtonGroupItem reveal="More">···</GlassButtonGroupItem>
</GlassButtonGroup>
```

### Tabs

```vue
<GlassTabs
  v-model="view"
  aria-label="View"
  :options="[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]"
/>
```

### Badge

```vue
<GlassBadge>New</GlassBadge>
```

### Card

```vue
<GlassCard class="w-64 p-5">
  <strong>Glass card</strong>
  <p>Frosts and bends what is behind it.</p>
</GlassCard>
```

### Switch, slider and checkbox

```vue
<GlassSwitch v-model="on" label="Notifications" />
<GlassRangeSlider v-model="volume" label="Volume" start-icon="volume" />
<GlassCheckbox v-model="remember" />
```

### Dialog

```vue
<GlassDialog>
  <GlassDialogTrigger>Open dialog</GlassDialogTrigger>
  <GlassDialogContent>
    <GlassDialogTitle>Leave this page?</GlassDialogTitle>
    <GlassDialogDescription>Your draft stays in this tab until you come back.</GlassDialogDescription>
    <GlassDialogFooter>
      <GlassDialogClose>Stay</GlassDialogClose>
      <GlassDialogClose variant="solid">Leave</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>
```

Focus is trapped in the pane; Escape closes it (not in `alert` mode). The pane is teleported to `document.body` after mount, so it is safe under SSR.

### Accordion

```vue
<GlassAccordion v-model="open">
  <GlassAccordionItem value="one">
    <GlassAccordionTrigger>What is this?</GlassAccordionTrigger>
    <GlassAccordionContent>A Vue 3 port of Liquid Glass UI.</GlassAccordionContent>
  </GlassAccordionItem>
  <GlassAccordionItem value="two">
    <GlassAccordionTrigger>Does it work without WebGL?</GlassAccordionTrigger>
    <GlassAccordionContent>Yes. The CSS fallback stays until the glass can draw.</GlassAccordionContent>
  </GlassAccordionItem>
</GlassAccordion>
```

### Toast

```vue
<script setup lang="ts">
import { toast, GlassToaster, GlassButton } from '@unkn0wn1/liquid-glass-vue'
</script>

<template>
  <GlassToaster title="Notifications" />
  <GlassButton :on-click="() => toast('Event created', { description: 'The invite is on its way.' })">
    Notify
  </GlassButton>
</template>
```

Toasts are announced on a `role="status"` live region. Use `createToaster()` if a tree should have a toaster of its own.

### Popover

```vue
<GlassPopover>
  <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
  <GlassPopoverContent>
    <GlassPopoverTitle>Remind me</GlassPopoverTitle>
    <GlassPopoverClose>In an hour</GlassPopoverClose>
  </GlassPopoverContent>
</GlassPopover>
```

### Menu

```vue
<GlassMenu>
  <GlassMenuTrigger aria-label="More">More</GlassMenuTrigger>
  <GlassMenuContent>
    <GlassMenuItem>Save to library</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive>Delete</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>
```

The menu uses a roving tabindex (arrow keys, Home, End). Escape closes it and returns focus to the trigger.

### Select

```vue
<GlassSelect
  v-model="role"
  label="Role"
  placeholder="Pick a role"
  name="role"
  :options="[
    { value: 'admin', label: 'Admin' },
    { value: 'editor', label: 'Editor' },
  ]"
/>
```

The list is a `role="listbox"`. A `name` is submitted through a hidden input.

### Dropdown Menu

```vue
<GlassDropdownMenu>
  <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
  <GlassDropdownMenuContent>
    <GlassDropdownMenuItem>Rename</GlassDropdownMenuItem>
    <GlassDropdownMenuSeparator />
    <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
  </GlassDropdownMenuContent>
</GlassDropdownMenu>
```

### Search

```vue
<GlassSearch
  class="w-full max-w-xl"
  label="Search"
  placeholder="Search people or places"
  :layers="[
    { value: 'people', label: 'People', items: [{ value: 'ada', label: 'Ada Lovelace' }] },
    { value: 'places', label: 'Places', items: [{ value: 'bath', label: 'Bath' }] },
  ]"
  :on-action="(item, layer) => open(item, layer)"
/>
```

### Slide to Confirm

```vue
<GlassSlideToConfirm pending-label="Sending" success-label="Sent" :on-confirm="send">
  Slide to send
</GlassSlideToConfirm>
```

Drag the thumb, flick it, or hold Space or Enter. A promise from `onConfirm` stays pending; success and errors are announced on a live region.

### Page sweep

```ts
import { sweepPage, sweepFrom } from '@unkn0wn1/liquid-glass-vue'

// A function, not a component: the page turns behind a band of colour.
if (!sweepPage({ ...sweepFrom(button), work, change })) {
  // Nothing could play (no WebGL, reduced motion): run `change` yourself.
  void change()
}
```

`GlassActionButton` can call the same thing through its `sweep` prop. The function is re-exported from upstream `glass-sweep.ts`, used byte-for-byte.

## What is simplified compared with upstream

The engine and shaders are unchanged. A few of the surrounding motions are simpler in this Vue port:

- **Accordion** — CSS open/close, not the engine-written-every-frame pill morph and tile spring.
- **Toast** — toasts arrive and stack, with a live region; the page-gather lean and the haze stack are not ported.
- **Search** — combobox, ranking, async layers and droplet hosts work; the field's height spring and the flowing placeholder are simplified.
- **Slide to Confirm** — pointer, flick, keyboard hold and pending/success work; the membrane bulge, fill neck and chevron-to-check morph are simplified.
- **Menu submenus** — they open and are usable; they are a thinner treatment than upstream's grow-into-submenu glass.

Keyboard, focus, ARIA and forms are rebuilt with native and ARIA equivalents (upstream takes those from UI SDK, which is React-only): a focus trap and Escape for Dialog, a roving tabindex for Menu, a listbox for Select, a live region for Toast, and so on. Popups use Vue `<Teleport>`, only after mount, so they stay SSR-safe.

## This repository

The Vue packages live in [`packages/vue`](./packages/vue) and [`packages/nuxt`](./packages/nuxt). A playground is in [`packages/playground`](./packages/playground). Package-level notes, including how the port stays in step with upstream, are in the [Vue package README](./packages/vue/README.md).

Bilal's original React kit is still in `src/` (including the React docs site and the `skills/` assistant skill). Those files are his, left as they are so the weekly engine sync and the original site keep working. They install as React, with `className` and `asChild`; for Vue, use the examples above.

## Develop the Vue port

```sh
cd packages
npm ci
npm run ci          # engine check, typecheck, tests (incl. SSR), builds, Nuxt SSR and Chrome smokes
npm run dev -w liquid-glass-playground   # http://localhost:3000
```

## Sponsors

Liquid Glass is free and MIT licensed, built and maintained by Bilal. Sponsors pay for the time that goes into new components, fixes and the docs.

<!-- Sponsor logos go here, by tier (Platinum, Gold, Silver): one row per sponsor in src/site/sponsors.tsx, one cell here. -->

**Gold**

<a href="https://thriveondev.com/?utm_source=github.com/bilalgursen/liquid-glass"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/sponsors/thriveondev-dark.svg"><img src=".github/sponsors/thriveondev.svg" alt="ThriveOnDev" width="240" height="72"></picture></a>

[Become a sponsor](https://github.com/sponsors/bilalgursen) · [Where your logo appears](https://liquidglass.onemorethink.dev/sponsors)

## License

MIT — see [LICENSE](./LICENSE). Copyright (c) 2026 Bilal Abdullah Gürşen.
