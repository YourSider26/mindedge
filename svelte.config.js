import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// 使用静态适配器生成纯静态站点
		adapter: adapter({
			pages: 'build',        // 输出目录
			assets: 'build',       // 静态资源目录
			fallback: undefined,   // SPA 模式的回退页面（设为 undefined 表示不是 SPA）
			precompress: false,    // 是否预压缩文件
			strict: true          // 严格模式，确保所有路由都可预渲染
		})
	}
};

export default config;
