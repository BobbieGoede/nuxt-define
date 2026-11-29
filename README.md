[![](https://img.shields.io/npm/v/nuxt-define/latest.svg?style=flat&label=npm&colorA=18181B)](https://npmjs.com/package/nuxt-define)
[![](https://img.shields.io/npm/dm/nuxt-define?style=flat&colorA=18181B&color=blue)](https://npmjs.com/package/nuxt-define)

# Nuxt Define

> [!WARNING]
> This package is deprecated, copy the [snippet](#replacement) below into your module instead.

One utility function for module authors to define compiler constants for all builders supported by Nuxt.

Supported builders:
* Vite
* Webpack
* Rspack

## Replacement

Webpack and Rspack pass themselves to plugins as `compiler.webpack`, so the same can be done with a few lines and `@nuxt/kit`, without adding these builders as dev dependencies.

```ts
// src/utils.ts
import { addRspackPlugin, addWebpackPlugin, extendViteConfig } from '@nuxt/kit'

interface Compiler {
  webpack: { DefinePlugin: new (define: Record<string, string>) => { apply(compiler: Compiler): void } }
}

export function addDefinePlugin(define: Record<string, string>) {
  const plugin = { apply: (compiler: Compiler) => new compiler.webpack.DefinePlugin(define).apply(compiler) }
  addWebpackPlugin(plugin)
  addRspackPlugin(plugin)
  extendViteConfig((config) => {
    config.define = { ...config.define, ...define }
  })
}
```

## Installation

```bash
npm i nuxt-define
```

## Usage

```ts
// src/module.ts
import { addDefinePlugin } from 'nuxt-define'

export default defineNuxtModule({
  setup() {
    addDefinePlugin({
      '__MY_CONSTANT__': JSON.stringify('myValue'),
      '__SOME_FEATURE_FLAG__': JSON.stringify(false),
    })
  }
})
```

```ts
// src/runtime/foo.ts
export function foo() {
  console.log(__MY_CONSTANT__) // 'myValue'

  if (__SOME_FEATURE_FLAG__) {
    // expensive computation
    // omitted from final build if compiler constant is false
  } 
}

```

## Sponsors

<p align="center">
  <a href="https://raw.githubusercontent.com/bobbiegoede/static/main/sponsors.svg">
    <img src="https://raw.githubusercontent.com/bobbiegoede/static/main/sponsors.svg" />
  </a>
</p>

