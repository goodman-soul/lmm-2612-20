/**
 * 佐助详情页逻辑：写轮眼模式切换
 */
document.addEventListener('DOMContentLoaded', () => {
	const toggleBtn = document.getElementById('sharingan-btn')
	const body = document.body
	const statusText = document.getElementById('status-text')

	toggleBtn.addEventListener('click', () => {
		body.classList.toggle('sharingan-mode')

		if (body.classList.contains('sharingan-mode')) {
			statusText.textContent = '写轮眼状态：已开启 (Kaigan!)'
			toggleBtn.textContent = '关闭写轮眼'
			toggleBtn.style.backgroundColor = '#000'
		} else {
			statusText.textContent = '写轮眼状态：已关闭'
			toggleBtn.textContent = '开启写轮眼'
			toggleBtn.style.backgroundColor = '' // 恢复默认
		}
	})
})
