import Add from '@mui/icons-material/Add'
import type { SyntheticEvent } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, mediaUrl } from '../../../lib/config'
import { ProductCollection } from '../../../lib/enums/product.enum'
import type { Product } from '../../../lib/types/product'
import type { CartItem } from '../../../lib/types/search'
import { useGlobals } from '../../hooks/useGlobals'
import ProductFavoriteButton from './ProductFavoriteButton'

const categoryOutlineClasses: Partial<Record<ProductCollection, string>> = {
	[ProductCollection.DISH]: 'flora-product--rose-outline',
	[ProductCollection.SALAD]: 'flora-product--rose-outline',
	[ProductCollection.OTHER]: 'flora-product--sand-outline',
}

export const flowerPlaceholder = `${import.meta.env.BASE_URL}img/home/hero-colorful-tulips.webp`

export function showFlowerPlaceholder(event: SyntheticEvent<HTMLImageElement>) {
	if (!event.currentTarget.src.endsWith(flowerPlaceholder)) event.currentTarget.src = flowerPlaceholder
}

export function toCartItem(product: Product): CartItem {
	return {
		_id: product._id, name: product.productName, price: product.productPrice,
		quantity: 1, image: product.productImages?.[0] ?? '', stock: product.productLeftCount,
	}
}

export default function ProductCard({
	product,
	quickAdd = false,
	favorite,
	catalogSearch,
}: {
	product: Product
	quickAdd?: boolean
	favorite?: { active: boolean; onToggle: () => void }
	catalogSearch?: string
}) {
	const { basket } = useGlobals()
	const quantity = basket.cartItems.find((item) => item._id === product._id)?.quantity ?? 0
	const canAdd = product.productLeftCount > quantity
	const cardClasses = [
		'flora-product',
		quickAdd && 'flora-product--catalog',
		quickAdd && categoryOutlineClasses[product.productCollection],
	].filter(Boolean).join(' ')
	return (
		<article className={cardClasses}>
			<Link to={`/products/${encodeURIComponent(product._id)}`} state={catalogSearch === undefined ? undefined : { catalogSearch }}>
				<img src={mediaUrl(product.productImages?.[0]) ?? flowerPlaceholder} alt='' loading='lazy' onError={showFlowerPlaceholder} />
				<div className='flora-product__summary'>
					<h3>{product.productName}</h3>
					<p>{formatPrice(product.productPrice)}</p>
				</div>
			</Link>
			{favorite && (
				<ProductFavoriteButton
					className='flora-product__favorite'
					productName={product.productName}
					{...favorite}
				/>
			)}
			{quickAdd && (
				<div className='flora-product__actions'>
					<button
						type='button'
						className='flora-product__add'
						aria-label={`Add ${product.productName} to bag`}
						disabled={!canAdd}
						onClick={() => basket.onAdd(toCartItem(product))}
					>
						<Add />
						{quantity > 0 && <span className='flora-product__quantity' aria-hidden='true'>{quantity}</span>}
					</button>
					<span className='flora-product__cart-status' role='status'>{quantity > 0 ? `${quantity} in bag` : ''}</span>
				</div>
			)}
			{quickAdd && !product.productLeftCount && <span className='flora-product__availability'>Out of stock</span>}
		</article>
	)
}
