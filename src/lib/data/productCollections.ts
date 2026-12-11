import { ProductCollection } from '../enums/product.enum'

export const productCollections = [
	{ slug: 'bouquets', label: 'Bouquets', value: ProductCollection.DISH },
	{ slug: 'flower-boxes', label: 'Flower Boxes', value: ProductCollection.SALAD },
	{ slug: 'plants', label: 'Plants', value: ProductCollection.DESERT },
	{ slug: 'vases', label: 'Vases', value: ProductCollection.DRINK },
	{ slug: 'other', label: 'Other', value: ProductCollection.OTHER },
] as const

export const categoryArtwork = {
	bouquets: { name: 'Bouquet', image: 'category-bouquet.png' },
	'flower-boxes': { name: 'Flower Box', image: 'category-flower-box.png' },
	plants: { name: 'Potted Plant', image: 'category-potted-plant.png' },
	vases: { name: 'Vase', image: 'category-vase.png' },
	other: { name: 'Other', image: 'category-other.png' },
} satisfies Record<(typeof productCollections)[number]['slug'], { name: string; image: string }>
