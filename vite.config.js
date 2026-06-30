import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				overview: resolve(__dirname, 'pages/overview.html'),
				characters: resolve(__dirname, 'pages/characters.html'),
				naruto: resolve(__dirname, 'pages/characters/naruto.html'),
				sasuke: resolve(__dirname, 'pages/characters/sasuke.html'),
				sakura: resolve(__dirname, 'pages/characters/sakura.html'),
				kakashi: resolve(__dirname, 'pages/characters/kakashi.html'),
			},
		},
	},
})
