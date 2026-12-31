import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from '@vben/vite-config';

import ElementPlus from 'unplugin-element-plus/vite';

const ELEMENT_PLUS_COMPONENTS_DIR = fileURLToPath(
  new URL('node_modules/element-plus/es/components', import.meta.url),
);
// 预构建全部 Element Plus 组件样式：避免点击新菜单发现新依赖时 Vite 触发整页 reload
const ELEMENT_PLUS_STYLE_DEPS = existsSync(ELEMENT_PLUS_COMPONENTS_DIR)
  ? readdirSync(ELEMENT_PLUS_COMPONENTS_DIR, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isDirectory() &&
          existsSync(
            join(ELEMENT_PLUS_COMPONENTS_DIR, entry.name, 'style/css.mjs'),
          ),
      )
      .map((entry) => `element-plus/es/components/${entry.name}/style/css`)
  : [];

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      optimizeDeps: {
        include: ELEMENT_PLUS_STYLE_DEPS,
      },
      plugins: [
        ElementPlus({
          format: 'esm',
        }),
      ],
      server: {
        proxy: {
          '/platformapi': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/platformapi/, ''),
            // 后端接口地址
            target: 'http://127.0.0.1:8500/platformapi',
            ws: true,
          },
          // '/adminapi': {
          //   changeOrigin: true,
          //   rewrite: (path) => path.replace(/^\/adminapi/, ''),
          //   target: 'http://localhost:5320/api/platform',//使用mock 要修改为localhost:5320
          //   ws: true,
          // },
          // 上传文件静态资源代理（对应 storage.php 中的 domain 配置）
          '/upload': {
            changeOrigin: true,
            target: 'http://127.0.0.1:8500',
          },
        },
      },
    },
  };
});
