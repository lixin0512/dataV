// vite.config.ts
import vue from "file:///D:/TH/Yux/Code/screen/openDataV/node_modules/.pnpm/@vitejs+plugin-vue@4.6.2_vi_5010b9ad3e6796b30b4e685e649cf669/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueJsx from "file:///D:/TH/Yux/Code/screen/openDataV/node_modules/.pnpm/@vitejs+plugin-vue-jsx@3.1._3d79951b4f04655af093eadc6aed6f52/node_modules/@vitejs/plugin-vue-jsx/dist/index.mjs";
import path from "path";
import { defineConfig } from "file:///D:/TH/Yux/Code/screen/openDataV/node_modules/.pnpm/vite@5.4.21_@types+node@16.18.126_less@4.5.1_terser@5.44.1/node_modules/vite/dist/node/index.js";
import dts from "file:///D:/TH/Yux/Code/screen/openDataV/node_modules/.pnpm/vite-plugin-dts@3.9.1_@type_1ca32cb4fadacdcac90d659d62e9f193/node_modules/vite-plugin-dts/dist/index.mjs";
var __vite_injected_original_dirname = "D:\\TH\\Yux\\Code\\screen\\openDataV\\packages\\ui";
var vite_config_default = defineConfig({
  publicDir: false,
  plugins: [
    vue(),
    vueJsx(),
    dts({
      // rollupTypes: true
      entryRoot: "./src/index.ts",
      outDir: ["es", "lib"],
      include: ["src/**/*.ts", "src/**/*.tsx"],
      tsconfigPath: "../tsconfig.json"
    })
  ],
  build: {
    lib: {
      entry: path.resolve(__vite_injected_original_dirname, "./src"),
      name: "ui",
      fileName: (format) => `index.${format}.js`
      // 输出文件名
    },
    rollupOptions: {
      // 确保外部化处理那些你不想打包进库的依赖
      external: ["vue", "lodash-es", "@ctrl/tinycolor", "@open-data-v/base", "tailwindcss"],
      output: [
        {
          format: "es",
          dir: "es",
          entryFileNames: "[name].esm.js",
          preserveModules: true,
          preserveModulesRoot: "src",
          globals: {
            vue: "Vue",
            tailwindcss: "tailwindcss"
          }
        },
        {
          format: "cjs",
          dir: "lib",
          entryFileNames: "[name].umd.cjs",
          preserveModules: true,
          preserveModulesRoot: "src",
          exports: "named",
          globals: {
            vue: "Vue",
            tailwindcss: "tailwindcss"
          }
        }
      ]
    },
    sourcemap: true,
    emptyOutDir: true,
    minify: "esbuild",
    manifest: true
  },
  css: {
    preprocessorOptions: {
      less: {
        math: "always",
        javascriptEnabled: true
      }
    },
    modules: {
      localsConvention: "camelCase"
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxUSFxcXFxZdXhcXFxcQ29kZVxcXFxzY3JlZW5cXFxcb3BlbkRhdGFWXFxcXHBhY2thZ2VzXFxcXHVpXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxUSFxcXFxZdXhcXFxcQ29kZVxcXFxzY3JlZW5cXFxcb3BlbkRhdGFWXFxcXHBhY2thZ2VzXFxcXHVpXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9USC9ZdXgvQ29kZS9zY3JlZW4vb3BlbkRhdGFWL3BhY2thZ2VzL3VpL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHZ1ZSBmcm9tICdAdml0ZWpzL3BsdWdpbi12dWUnXHJcbmltcG9ydCB2dWVKc3ggZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlLWpzeCdcclxuaW1wb3J0IHBhdGggZnJvbSAncGF0aCdcclxuLy8gQHRzLWlnbm9yZVxyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJ1xyXG5pbXBvcnQgZHRzIGZyb20gJ3ZpdGUtcGx1Z2luLWR0cydcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XHJcbiAgcHVibGljRGlyOiBmYWxzZSxcclxuICBwbHVnaW5zOiBbXHJcbiAgICB2dWUoKSxcclxuICAgIHZ1ZUpzeCgpLFxyXG4gICAgZHRzKHtcclxuICAgICAgLy8gcm9sbHVwVHlwZXM6IHRydWVcclxuICAgICAgZW50cnlSb290OiAnLi9zcmMvaW5kZXgudHMnLFxyXG4gICAgICBvdXREaXI6IFsnZXMnLCAnbGliJ10sXHJcbiAgICAgIGluY2x1ZGU6IFsnc3JjLyoqLyoudHMnLCAnc3JjLyoqLyoudHN4J10sXHJcbiAgICAgIHRzY29uZmlnUGF0aDogJy4uL3RzY29uZmlnLmpzb24nXHJcbiAgICB9KVxyXG4gIF0sXHJcbiAgYnVpbGQ6IHtcclxuICAgIGxpYjoge1xyXG4gICAgICBlbnRyeTogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjJyksXHJcbiAgICAgIG5hbWU6ICd1aScsXHJcbiAgICAgIGZpbGVOYW1lOiAoZm9ybWF0KSA9PiBgaW5kZXguJHtmb3JtYXR9LmpzYCAvLyBcdThGOTNcdTUxRkFcdTY1ODdcdTRFRjZcdTU0MERcclxuICAgIH0sXHJcbiAgICByb2xsdXBPcHRpb25zOiB7XHJcbiAgICAgIC8vIFx1Nzg2RVx1NEZERFx1NTkxNlx1OTBFOFx1NTMxNlx1NTkwNFx1NzQwNlx1OTBBM1x1NEU5Qlx1NEY2MFx1NEUwRFx1NjBGM1x1NjI1M1x1NTMwNVx1OEZEQlx1NUU5M1x1NzY4NFx1NEY5RFx1OEQ1NlxyXG4gICAgICBleHRlcm5hbDogWyd2dWUnLCAnbG9kYXNoLWVzJywgJ0BjdHJsL3Rpbnljb2xvcicsICdAb3Blbi1kYXRhLXYvYmFzZScsICd0YWlsd2luZGNzcyddLFxyXG4gICAgICBvdXRwdXQ6IFtcclxuICAgICAgICB7XHJcbiAgICAgICAgICBmb3JtYXQ6ICdlcycsXHJcbiAgICAgICAgICBkaXI6ICdlcycsXHJcbiAgICAgICAgICBlbnRyeUZpbGVOYW1lczogJ1tuYW1lXS5lc20uanMnLFxyXG4gICAgICAgICAgcHJlc2VydmVNb2R1bGVzOiB0cnVlLFxyXG4gICAgICAgICAgcHJlc2VydmVNb2R1bGVzUm9vdDogJ3NyYycsXHJcbiAgICAgICAgICBnbG9iYWxzOiB7XHJcbiAgICAgICAgICAgIHZ1ZTogJ1Z1ZScsXHJcbiAgICAgICAgICAgIHRhaWx3aW5kY3NzOiAndGFpbHdpbmRjc3MnXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSxcclxuICAgICAgICB7XHJcbiAgICAgICAgICBmb3JtYXQ6ICdjanMnLFxyXG4gICAgICAgICAgZGlyOiAnbGliJyxcclxuICAgICAgICAgIGVudHJ5RmlsZU5hbWVzOiAnW25hbWVdLnVtZC5janMnLFxyXG4gICAgICAgICAgcHJlc2VydmVNb2R1bGVzOiB0cnVlLFxyXG4gICAgICAgICAgcHJlc2VydmVNb2R1bGVzUm9vdDogJ3NyYycsXHJcbiAgICAgICAgICBleHBvcnRzOiAnbmFtZWQnLFxyXG4gICAgICAgICAgZ2xvYmFsczoge1xyXG4gICAgICAgICAgICB2dWU6ICdWdWUnLFxyXG4gICAgICAgICAgICB0YWlsd2luZGNzczogJ3RhaWx3aW5kY3NzJ1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgXVxyXG4gICAgfSxcclxuICAgIHNvdXJjZW1hcDogdHJ1ZSxcclxuICAgIGVtcHR5T3V0RGlyOiB0cnVlLFxyXG4gICAgbWluaWZ5OiAnZXNidWlsZCcsXHJcbiAgICBtYW5pZmVzdDogdHJ1ZVxyXG4gIH0sXHJcbiAgY3NzOiB7XHJcbiAgICBwcmVwcm9jZXNzb3JPcHRpb25zOiB7XHJcbiAgICAgIGxlc3M6IHtcclxuICAgICAgICBtYXRoOiAnYWx3YXlzJyxcclxuICAgICAgICBqYXZhc2NyaXB0RW5hYmxlZDogdHJ1ZVxyXG4gICAgICB9XHJcbiAgICB9LFxyXG4gICAgbW9kdWxlczoge1xyXG4gICAgICBsb2NhbHNDb252ZW50aW9uOiAnY2FtZWxDYXNlJ1xyXG4gICAgfVxyXG4gIH1cclxufSlcclxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFtVSxPQUFPLFNBQVM7QUFDblYsT0FBTyxZQUFZO0FBQ25CLE9BQU8sVUFBVTtBQUVqQixTQUFTLG9CQUFvQjtBQUM3QixPQUFPLFNBQVM7QUFMaEIsSUFBTSxtQ0FBbUM7QUFPekMsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsV0FBVztBQUFBLEVBQ1gsU0FBUztBQUFBLElBQ1AsSUFBSTtBQUFBLElBQ0osT0FBTztBQUFBLElBQ1AsSUFBSTtBQUFBO0FBQUEsTUFFRixXQUFXO0FBQUEsTUFDWCxRQUFRLENBQUMsTUFBTSxLQUFLO0FBQUEsTUFDcEIsU0FBUyxDQUFDLGVBQWUsY0FBYztBQUFBLE1BQ3ZDLGNBQWM7QUFBQSxJQUNoQixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBQ0EsT0FBTztBQUFBLElBQ0wsS0FBSztBQUFBLE1BQ0gsT0FBTyxLQUFLLFFBQVEsa0NBQVcsT0FBTztBQUFBLE1BQ3RDLE1BQU07QUFBQSxNQUNOLFVBQVUsQ0FBQyxXQUFXLFNBQVMsTUFBTTtBQUFBO0FBQUEsSUFDdkM7QUFBQSxJQUNBLGVBQWU7QUFBQTtBQUFBLE1BRWIsVUFBVSxDQUFDLE9BQU8sYUFBYSxtQkFBbUIscUJBQXFCLGFBQWE7QUFBQSxNQUNwRixRQUFRO0FBQUEsUUFDTjtBQUFBLFVBQ0UsUUFBUTtBQUFBLFVBQ1IsS0FBSztBQUFBLFVBQ0wsZ0JBQWdCO0FBQUEsVUFDaEIsaUJBQWlCO0FBQUEsVUFDakIscUJBQXFCO0FBQUEsVUFDckIsU0FBUztBQUFBLFlBQ1AsS0FBSztBQUFBLFlBQ0wsYUFBYTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQTtBQUFBLFVBQ0UsUUFBUTtBQUFBLFVBQ1IsS0FBSztBQUFBLFVBQ0wsZ0JBQWdCO0FBQUEsVUFDaEIsaUJBQWlCO0FBQUEsVUFDakIscUJBQXFCO0FBQUEsVUFDckIsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFlBQ1AsS0FBSztBQUFBLFlBQ0wsYUFBYTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxJQUNYLGFBQWE7QUFBQSxJQUNiLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxFQUNaO0FBQUEsRUFDQSxLQUFLO0FBQUEsSUFDSCxxQkFBcUI7QUFBQSxNQUNuQixNQUFNO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixtQkFBbUI7QUFBQSxNQUNyQjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
