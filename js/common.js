/**
 * 通用 JS 脚本
 * 处理图片加载失败时的自动占位图生成
 */

document.addEventListener('DOMContentLoaded', () => {
	// 监听所有图片的错误事件
	const images = document.querySelectorAll('img')

	images.forEach((img) => {
		img.onerror = function () {
			// 防止死循环
			this.onerror = null

			// 如果图片加载失败，生成占位图
			const width = this.width || 300
			const height = this.height || 200
			const text = this.alt || 'Image'

			this.src = generatePlaceholder(width, height, text)
			console.log(`Fallback generated for: ${this.src.substring(0, 30)}...`)
		}

		// 如果图片加载完毕但宽度为0，说明加载失败（某些浏览器行为）
		if (img.complete && img.naturalWidth === 0) {
			img.src = generatePlaceholder(300, 200, img.alt)
		}
	})
})

/**
 * 使用 Canvas 生成灰色占位图
 */
function generatePlaceholder(width, height, text) {
	const canvas = document.createElement('canvas')
	canvas.width = width
	canvas.height = height
	const ctx = canvas.getContext('2d')

	// 背景色
	ctx.fillStyle = '#cccccc'
	ctx.fillRect(0, 0, width, height)

	// 文字样式
	ctx.fillStyle = '#666666'
	ctx.font = 'bold 20px Arial'
	ctx.textAlign = 'center'
	ctx.textBaseline = 'middle'

	// 绘制文字
	ctx.fillText(text, width / 2, height / 2)

	return canvas.toDataURL('image/jpeg')
}
