/**
 * 首页逻辑：轮播图
 */
document.addEventListener('DOMContentLoaded', () => {
	const quotes = [
		{ title: '火之意志', content: '只要有树叶飞舞的地方，火就会燃烧。火的影子会照耀着村子，并且，让新的树叶发芽。' },
		{ title: '有话直说', content: '我一向有话直说，这就是我的忍道！' },
		{ title: '羁绊', content: '那些打破忍者世界规则的人，被称为废物。可是，不懂得珍惜同伴的人，连废物都不如！' },
		{
			title: '痛苦',
			content: '感受痛苦吧，体验痛苦吧，接受痛苦吧，了解痛苦吧。不知晓痛苦的人是不会懂得什么是和平的。',
		},
	]

	let currentIndex = 0
	const titleEl = document.getElementById('carousel-title')
	const contentEl = document.getElementById('carousel-content')
	const prevBtn = document.getElementById('prev-btn')
	const nextBtn = document.getElementById('next-btn')

	if (!titleEl || !contentEl) return

	function updateCarousel() {
		titleEl.textContent = quotes[currentIndex].title
		contentEl.textContent = quotes[currentIndex].content
	}

	prevBtn.addEventListener('click', () => {
		currentIndex = (currentIndex - 1 + quotes.length) % quotes.length
		updateCarousel()
	})

	nextBtn.addEventListener('click', () => {
		currentIndex = (currentIndex + 1) % quotes.length
		updateCarousel()
	})

	// 初始化
	updateCarousel()

	// 自动轮播（可选）
	setInterval(() => {
		currentIndex = (currentIndex + 1) % quotes.length
		updateCarousel()
	}, 5000)
})
