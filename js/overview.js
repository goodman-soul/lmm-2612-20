/**
 * 概览页逻辑：手风琴
 */
document.addEventListener('DOMContentLoaded', () => {
	const headers = document.querySelectorAll('.accordion-header')

	headers.forEach((header) => {
		header.addEventListener('click', () => {
			const content = header.nextElementSibling
			const icon = header.querySelector('.icon')

			// 切换当前项
			content.classList.toggle('active')

			// 更新图标（可选）
			if (content.classList.contains('active')) {
				icon.textContent = '▲'
			} else {
				icon.textContent = '▼'
			}

			// (可选) 如果想实现“手风琴模式”（一次只展开一个），可以在这里关闭其他兄弟节点
		})
	})
})
