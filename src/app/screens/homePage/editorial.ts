export const heroImages = {
	monstera: { file: 'hero-decorative-monstera', width: 1024, height: 1536 },
	palm: { file: 'hero-decorative-palm', width: 1448, height: 1086 },
	pothos: { file: 'hero-hanging-pothos', width: 950, height: 1656 },
	tulips: { file: 'hero-colorful-tulips', width: 938, height: 1677 },
	roses: { file: 'hero-pink-rose-bouquet', width: 897, height: 1753 },
	lily: { file: 'hero-peace-lily', width: 1122, height: 1402 },
}

export const flowerEdits = [
	{
		id: 'seasonal-blooms',
		name: 'Seasonal Blooms',
		description: 'Colorful tulips in a clear glass vase.',
		image: heroImages.tulips,
		alt: 'Pink, yellow, and red tulips arranged in a glass vase',
	},
	{
		id: 'handcrafted-bouquets',
		name: 'Handcrafted Bouquets',
		description: 'Soft pink roses with loose stems of eucalyptus.',
		image: heroImages.roses,
		alt: 'A hand holding pink roses, eucalyptus, and delicate white flowers',
	},
	{
		id: 'peace-lily',
		name: 'Peace Lily',
		description: 'Glossy green foliage and sculptural white blooms.',
		image: heroImages.lily,
		alt: 'White peace lily blooms and deep green leaves in a white pot',
	},
] as const

export type FlowerEdit = (typeof flowerEdits)[number]
export type FlowerEditId = FlowerEdit['id']
