import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined'
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined'
import PersonOutlineRounded from '@mui/icons-material/PersonOutlineRounded'
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined'
import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { formatPrice, freeDeliveryMinimumCents, mediaUrl } from '../../../lib/config'
import { productCollections } from '../../../lib/data/productCollections'
import type { Product } from '../../../lib/types/product'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { useGlobals } from '../../hooks/useGlobals'
import { useLoad } from '../../hooks/useLoad'
import { memberService } from '../../services/MemberService'
import { productService } from '../../services/ProductService'
import {
	flowerPlaceholder,
	showFlowerPlaceholder,
	toCartItem,
} from './ProductCard'
import ProductFavoriteButton from './ProductFavoriteButton'
import { selectChosenProduct, selectRestaurant } from './selector'
import { setChosenProduct, setRestaurant } from './slice'
import { useProductFavorites } from './useProductFavorites'

function ProductDetails({ product }: { product: Product }) {
	const studio = useAppSelector(selectRestaurant)
	const { authMember, basket } = useGlobals()
	const { favoriteIds, toggleFavorite } = useProductFavorites(authMember?._id)
	const collection = productCollections.find(({ value }) => value === product.productCollection)
	const images = (product.productImages ?? []).flatMap(path => {
		const image = mediaUrl(path)
		return image ? [image] : []
	})
	const [imageIndex, setImageIndex] = useState(0)
	const [added, setAdded] = useState(false)
	const quantity =
		basket.cartItems.find(item => item._id === product._id)?.quantity ?? 0
	const inStock = product.productLeftCount > 0
	const canAdd = product.productLeftCount > quantity

	return (
		<article className='flora-product-detail' aria-labelledby='product-title'>
			<div className={`flora-product-detail__gallery${images.length > 1 ? ' flora-product-detail__gallery--multiple' : ''}`}>
				<div className='flora-product-detail__photo'>
					<img
						src={images[imageIndex] ?? flowerPlaceholder}
						alt={product.productName}
						fetchPriority='high'
						onError={showFlowerPlaceholder}
					/>
				</div>
				{images.length > 1 && (
					<div className='flora-product-detail__thumbnails' role='group' aria-label='Product images'>
						{images.map((image, index) => (
							<button
								key={`${image}-${index}`}
								type='button'
								aria-label={`Show image ${index + 1}`}
								aria-pressed={index === imageIndex}
								onClick={() => setImageIndex(index)}
							>
								<img src={image} alt='' onError={showFlowerPlaceholder} />
							</button>
						))}
					</div>
				)}
			</div>
			<div className='flora-product-detail__info'>
				<p className='flora-product-detail__stock-badge' data-in-stock={inStock}>
					{inStock ? 'Available now' : 'Out of stock'}
				</p>
				{collection && (
					<Link className='flora-product-detail__collection' to={`/products?collection=${collection.slug}`}>
						{collection.label}
					</Link>
				)}
				<h1 id='product-title'>{product.productName}</h1>
				{product.productViews != null && (
					<p className='flora-product-detail__views'>
						<VisibilityOutlined /> {product.productViews} {product.productViews === 1 ? 'view' : 'views'}
					</p>
				)}
				<p className='flora-product-detail__price'>{formatPrice(product.productPrice)}</p>
				{(product.productDesc || studio) && (
					<div className='flora-product-detail__description'>
						{product.productDesc && <p>{product.productDesc}</p>}
						{studio && <p className='flora-product-detail__studio'>From {studio.memberNick}</p>}
					</div>
				)}
				{product.productSize && (
					<div className='flora-product-detail__size'>
						<p>Size</p>
						<span>{product.productSize.toLowerCase()}</span>
					</div>
				)}
				<div className='flora-product-detail__actions'>
					<button
						type='button'
						className='flora-button flora-product-detail__add'
						disabled={!canAdd}
						onClick={() => {
							basket.onAdd(toCartItem(product))
							setAdded(true)
						}}
					>
						<ShoppingBagOutlined />
						{canAdd
							? 'Add to bag'
							: inStock
								? 'Available quantity in bag'
								: 'Out of stock'}
					</button>
					<ProductFavoriteButton
						className='flora-product-detail__favorite'
						productName={product.productName}
						active={favoriteIds.includes(product._id)}
						onToggle={() => toggleFavorite(product._id)}
					/>
				</div>
				<p className='flora-product-detail__feedback' role='status'>
					{added && quantity > 0 ? `${quantity} in your bag.` : ''}
				</p>
				<ul className='flora-product-detail__facts' aria-label='Ordering information'>
					<li>
						<LocalShippingOutlined />
						<div><strong>Free delivery</strong><span>Orders from {formatPrice(freeDeliveryMinimumCents / 100)}</span></div>
					</li>
					<li>
						<Inventory2Outlined />
						<div><strong>Stock</strong><span>{product.productLeftCount} available</span></div>
					</li>
					<li>
						<Link to='/orders'>
							<PersonOutlineRounded />
							<div><strong>Your orders</strong><span>Track your orders</span></div>
						</Link>
					</li>
				</ul>
			</div>
		</article>
	)
}

export default function ChosenProduct() {
	const { productId = '' } = useParams()
	const { state } = useLocation()
	const catalogSearch = typeof state?.catalogSearch === 'string' ? state.catalogSearch : ''
	const dispatch = useAppDispatch()
	const product = useAppSelector(selectChosenProduct)
	const load = useCallback(
		async (signal: AbortSignal) => {
			const data = await productService.getProduct(productId, signal)
			if (!signal.aborted) dispatch(setChosenProduct(data))
		},
		[dispatch, productId],
	)
	const { loading, error, retry } = useLoad(load, 'Could not load this flower.')

	useEffect(() => {
		const controller = new AbortController()
		void memberService.getRestaurant(controller.signal).then(
			studio => {
				if (!controller.signal.aborted) dispatch(setRestaurant(studio))
			},
			() => {
				if (!controller.signal.aborted) dispatch(setRestaurant(null))
			},
		)
		return () => controller.abort()
	}, [dispatch])

	return (
		<>
			<Link className='flora-text-link flora-product-page__back' to={{ pathname: '/products', search: catalogSearch }}>
				<ArrowBackRounded /> Back to collection
			</Link>
			{error ? (
				<>
					<h1>Flower Details</h1>
					<p role='alert'>{error}</p>
					<button className='flora-button' type='button' onClick={retry}>Try again</button>
				</>
			) : loading || product?._id !== productId.toLowerCase() ? (
				<p role='status'>Loading flower…</p>
			) : (
				<ProductDetails key={product._id} product={product} />
			)}
		</>
	)
}
