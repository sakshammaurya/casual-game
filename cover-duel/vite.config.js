import {defineConfig} from 'vite';
export default defineConfig({base:'./',publicDir:'public',build:{target:'es2022',chunkSizeWarningLimit:800},plugins:[{name:'remove-dev-importmap',transformIndexHtml(html){return html.replace(/<script type="importmap">[\s\S]*?<\/script>/,'')}}]});
