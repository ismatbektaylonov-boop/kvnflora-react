import type { Product } from '../../../lib/types/product'

export default function Statistics({ flowers }: { flowers: Product[] }) {
	const available = flowers.filter(flower => flower.productLeftCount > 0).length
	if (!available) return null
	return <p>{available} of these new arrivals in stock.</p>
}
