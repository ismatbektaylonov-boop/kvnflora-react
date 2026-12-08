import AddBoxOutlined from '@mui/icons-material/AddBoxOutlined'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, mediaUrl } from '../../../lib/config'
import { ProductStatus } from '../../../lib/enums/product.enum'
import type { Product } from '../../../lib/types/product'
import { useGlobals } from '../../hooks/useGlobals'
import { toCartItem } from '../productsPage/ProductCard'
import ProductFavoriteButton from '../productsPage/ProductFavoriteButton'

export default function SignatureProductCard({ product }: { product: Product }) {
	const { basket, favoriteIds, toggleFavorite } = useGlobals()
	const [missingImage, setMissingImage] = useState(false)
	const [added, setAdded] = useState(false)
	const image = mediaUrl(product.productImages?.[0])
	const quantity = basket.cartItems.find(item => item._id === product._id)?.quantity ?? 0
	const inStock = product.productStatus === ProductStatus.PROCESS && product.productLeftCount > 0
	const canAdd = inStock && quantity < product.productLeftCount
	const detailsPath = `/products/${encodeURIComponent(product._id)}`

	return (
		<article className='flora-signature-card'>
			<div className='flora-signature-card__frame' aria-hidden='true'>
				<svg viewBox='0 0 360 22' preserveAspectRatio='none' focusable='false'>
					<path
						vectorEffect='non-scaling-stroke'
						d='M.5 0 V2 C.5 12 8 19 18 19 C28 19 34 9 45 9 S61 20 72 20 88 9 99 9 115 20 126 20 142 9 153 9 169 20 180 20 196 9 207 9 223 20 234 20 250 9 261 9 277 20 288 20 304 9 315 9 332 19 342 19 359.5 12 359.5 2 V0'
					/>
				</svg>
			</div>
			{image && !missingImage ? (
				<Link className='flora-signature-card__image' to={detailsPath} aria-label={`View ${product.productName}`}>
					<img src={image} alt='' loading='lazy' decoding='async' onError={() => setMissingImage(true)} />
				</Link>
			) : (
				<div className='flora-signature-card__image' aria-hidden='true' />
			)}
			<div className='flora-signature-card__content'>
				<div className='flora-signature-card__title'>
					<h3><Link to={detailsPath}>{product.productName}</Link></h3>
					<ProductFavoriteButton
						className='flora-signature-card__favorite'
						productName={product.productName}
						active={favoriteIds.includes(product._id)}
						onToggle={() => toggleFavorite(product._id)}
					/>
				</div>
				<div className='flora-signature-card__actions'>
					<button
						type='button'
						className='flora-signature-card__add'
						aria-label={`Add ${product.productName} to cart`}
						disabled={!canAdd}
						onClick={() => {
							basket.onAdd(toCartItem(product))
							setAdded(true)
						}}
					>
						<AddBoxOutlined />
						{canAdd ? 'Add to cart' : inStock ? 'In cart' : 'Out of stock'}
					</button>
					<p>{formatPrice(product.productPrice)}</p>
				</div>
				<span className='flora-product__cart-status' role='status'>
					{added && quantity > 0 ? `${quantity} in your bag.` : ''}
				</span>
			</div>
		</article>
	)
}
