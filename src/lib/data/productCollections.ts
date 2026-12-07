import { ProductCollection } from '../enums/product.enum'

export const productCollections = [
	{ slug: 'bouquets', label: 'Bouquets', value: ProductCollection.DISH },
	{ slug: 'flower-boxes', label: 'Flower Boxes', value: ProductCollection.SALAD },
	{ slug: 'plants', label: 'Plants', value: ProductCollection.DESERT },
	{ slug: 'vases', label: 'Vases', value: ProductCollection.DRINK },
	{ slug: 'other', label: 'Other', value: ProductCollection.OTHER },
] as const
