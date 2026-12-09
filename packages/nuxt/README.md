# `@techglint/liquid-glass-nuxt`

A Nuxt module for the Vue 3 port of [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by [Bilal Abdullah Gürşen](https://github.com/bilalgursen). His docs: [https://liquidglass.onemorethink.dev/docs](https://liquidglass.onemorethink.dev/docs).

The engine and shaders are his, used byte-for-byte. This is an unofficial port and is not endorsed by the upstream author. MIT licensed, with his copyright kept (see [LICENSE](./LICENSE)). Please report issues with the Vue port [here](https://github.com/unkn0wn1/liquid-glass/issues), not on his repository.

## Install

```sh
npm install @techglint/liquid-glass-nuxt @techglint/liquid-glass-vue
```

Nuxt 4 and Vue 3.5 or newer are peer dependencies, and so is `@techglint/liquid-glass-vue`, so your app owns a single copy of it. See the [repository README](https://github.com/unkn0wn1/liquid-glass) for every component.

## Use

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

One line is enough: `modules: ['@techglint/liquid-glass-nuxt']`. Components are auto-imported. With `css: true`, the stylesheet is added so a server-rendered page already has the plain CSS fallback look.

The glass itself runs only on the client. Each component renders its markup and an empty, hidden `<canvas>` on the server; the WebGL2 engine starts in `onMounted`. The server HTML and the first client render match, so there are no hydration errors. Without WebGL2, the CSS look stays.
