import { addRspackPlugin, addWebpackPlugin, extendViteConfig } from "@nuxt/kit";
import type { Compiler as RspackCompiler } from "@rspack/core";
import type { Compiler as WebpackCompiler } from "webpack";

/** @deprecated copy the snippet from the README into your module instead, see https://github.com/BobbieGoede/nuxt-define#replacement */
export async function addDefinePlugin(define: Record<string, any>): Promise<void> {
  // the builder passes its own bundler as `compiler.webpack`, importing it here fails when this package cannot resolve it
  addWebpackPlugin({
    apply: (compiler: WebpackCompiler) => new compiler.webpack.DefinePlugin(define).apply(compiler),
  })
  addRspackPlugin({
    apply: (compiler: RspackCompiler) => new compiler.webpack.DefinePlugin(define).apply(compiler),
  })

  extendViteConfig(config => {
    for(const key in define) {
      config.define[key] = define[key]
    }
  })
}