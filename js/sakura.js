/**
 * 小樱详情页逻辑：医疗忍术/百豪
 */
document.addEventListener('DOMContentLoaded', () => {
	const healBtn = document.getElementById('heal-btn')
	const healFill = document.getElementById('heal-fill')
	const hpText = document.getElementById('hp-text')
	const healMsg = document.getElementById('heal-msg')

	healBtn.addEventListener('click', () => {
		healBtn.disabled = true
		healBtn.textContent = '治疗中...'
		healMsg.textContent = '查克拉聚集... 掌仙术！'

		// 模拟治疗动画
		healFill.style.transition = 'width 1.5s ease-in-out'
		healFill.style.width = '100%'

		let currentHp = 10
		const interval = setInterval(() => {
			currentHp += 5
			if (currentHp >= 100) {
				currentHp = 100
				clearInterval(interval)

				healBtn.textContent = '治疗完成'
				healMsg.textContent = '队友生命值已完全恢复！(Shannaro!)'
				hpText.textContent = '100%'

				// 3秒后重置
				setTimeout(() => {
					healBtn.disabled = false
					healBtn.textContent = '施放掌仙术'
					healMsg.textContent = ''
					healFill.style.transition = 'none'
					healFill.style.width = '10%'
					hpText.textContent = '10%'
				}, 3000)
			} else {
				hpText.textContent = currentHp + '%'
			}
		}, 50)
	})
})
