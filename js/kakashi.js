/**
 * 卡卡西详情页逻辑：替身术
 */
document.addEventListener('DOMContentLoaded', () => {
	const btn = document.getElementById('jutsu-btn')
	const img = document.getElementById('kakashi-img')
	const msg = document.getElementById('jutsu-msg')

	// 保存原始图片源
	const originalSrc = img.src

	// 木桩图片 (如果没有真实木桩图，可以用Canvas临时生成一个，或者暂时用别的占位)
	// 为了简单，我们这里用 CSS filter 或者是短暂隐藏模拟消失

	btn.addEventListener('click', () => {
		if (btn.disabled) return

		btn.disabled = true
		msg.textContent = '噗！(烟雾缭绕)'

		// 1. 瞬间消失/变透明
		img.style.transition = 'all 0.1s'
		img.style.opacity = '0'
		img.style.transform = 'scale(0.8)'

		// 2. 模拟变成了木桩 (这里我们就简单显示“木桩”文字或者换个占位符，或者保持透明代表消失)
		// 更有趣的是：换成一段文字？或者 Canvas 生成一个“木桩”字样的图
		setTimeout(() => {
			msg.textContent = '敌人攻击了木桩！'
			// 换成木桩占位（可选）
		}, 300)

		// 3. 1秒后本体出现
		setTimeout(() => {
			img.style.opacity = '1'
			img.style.transform = 'scale(1)'
			msg.textContent = '卡卡西毫发无伤地出现了。'
			btn.disabled = false
		}, 1500)
	})
})
