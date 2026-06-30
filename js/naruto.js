/**
 * 鸣人详情页逻辑：查克拉动画
 */
document.addEventListener('DOMContentLoaded', () => {
	const chargeBtn = document.getElementById('charge-btn')
	const chakraFill = document.getElementById('chakra-fill')
	const chakraText = document.getElementById('chakra-text')

	let isCharging = false

	chargeBtn.addEventListener('click', () => {
		if (isCharging) return
		isCharging = true
		chargeBtn.disabled = true
		chargeBtn.textContent = '充能中...'

		// 重置为0
		chakraFill.style.width = '0%'
		chakraFill.style.transition = 'none'
		chakraText.textContent = '0%'

		// 强制重绘
		chakraFill.offsetHeight

		// 开始动画
		setTimeout(() => {
			chakraFill.style.transition = 'width 2s ease-out'
			chakraFill.style.width = '100%'

			// 模拟数字增长
			let count = 0
			const interval = setInterval(() => {
				count += 5
				if (count >= 100) {
					count = 100
					clearInterval(interval)
					chargeBtn.disabled = false
					chargeBtn.textContent = '再次充能'
					isCharging = false
				}
				chakraText.textContent = count + '%'
			}, 100)
		}, 50)
	})
})
