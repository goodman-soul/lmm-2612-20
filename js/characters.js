/**
 * 角色页逻辑：筛选
 */
document.addEventListener('DOMContentLoaded', () => {
	const searchInput = document.getElementById('search-input')
	const clearBtn = document.getElementById('clear-btn')
	const charCards = document.querySelectorAll('.char-card')
	const noResultMsg = document.getElementById('no-result')

	function filterCharacters() {
		const query = searchInput.value.toLowerCase().trim()
		let hasResult = false

		charCards.forEach((card) => {
			const name = card.getAttribute('data-name').toLowerCase()
			if (name.includes(query)) {
				card.style.display = 'block'
				hasResult = true
			} else {
				card.style.display = 'none'
			}
		})

		// 显示或隐藏“未找到”提示
		if (hasResult) {
			noResultMsg.style.display = 'none'
		} else {
			noResultMsg.style.display = 'block'
		}
	}

	searchInput.addEventListener('input', filterCharacters)

	clearBtn.addEventListener('click', () => {
		searchInput.value = ''
		filterCharacters()
	})
})
