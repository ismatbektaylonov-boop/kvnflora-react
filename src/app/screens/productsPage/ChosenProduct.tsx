import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { formatPrice, mediaUrl } from '../../../lib/config'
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
import { selectChosenProduct, selectRestaurant } from './selector'
import { setChosenProduct, setRestaurant } from './slice'

function ProductDetails({ product }: { product: Product }) {
	const studio = useAppSelector(selectRestaurant)
	const { basket } = useGlobals()
	const images = (product.productImages ?? []).flatMap(path => {
		const image = mediaUrl(path)
		return image ? [image] : []
	})
	const [imageIndex, setImageIndex] = useState(0)
	const [added, setAdded] = useState(false)
	const quantity =
		basket.cartItems.find(item => item._id === product._id)?.quantity ?? 0
	const canAdd = product.productLeftCount > quantity

	return (
		<>
			<Link className='flora-text-link' to='/products'>
				Back to flowers
			</Link>
			<div className='flora-product-detail'>
				<div>
					<img
						src={images[imageIndex] ?? flowerPlaceholder}
						alt={product.productName}
						onError={showFlowerPlaceholder}
					/>
					{images.length > 1 && (
						<div className='flora-product-gallery' aria-label='Product images'>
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
				<div>
					<h1>{product.productName}</h1>
					<p>{formatPrice(product.productPrice)}</p>
					{product.productDesc && <p>{product.productDesc}</p>}
					{product.productSize && (
						<p>Size {product.productSize.toLowerCase()}</p>
					)}
					{studio && <p>From {studio.memberNick}</p>}
					<button
						type='button'
						className='flora-button'
						disabled={!canAdd}
						onClick={() => {
							basket.onAdd(toCartItem(product))
							setAdded(true)
						}}
					>
						{canAdd
							? 'Add to bag'
							: product.productLeftCount
								? 'Available quantity in bag'
								: 'Out of stock'}
					</button>
					{added && quantity > 0 && (
						<p role='status'>{quantity} in your bag.</p>
					)}
				</div>
			</div>
		</>
	)
}

export default function ChosenProduct() {
	const { productId = '' } = useParams()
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

	if (error)
		return (
			<>
				<h1>Flower Details</h1>
				<p role='alert'>{error}</p>
				<div className='flora-actions'>
					<button className='flora-button' type='button' onClick={retry}>
						Try again
					</button>
					<Link className='flora-text-link' to='/products'>
						Back to flowers
					</Link>
				</div>
			</>
		)
	if (loading || !product || product._id !== productId.toLowerCase())
		return <p role='status'>Loading flower…</p>
	return <ProductDetails key={product._id} product={product} />
}
