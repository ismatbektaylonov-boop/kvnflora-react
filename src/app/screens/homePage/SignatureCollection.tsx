import ArrowForward from '@mui/icons-material/ArrowForward'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../css/signature.css'
import type { Product } from '../../../lib/types/product'
import { useLoad } from '../../hooks/useLoad'
import { productService } from '../../services/ProductService'
import SignatureProductCard from './SignatureProductCard'

export default function SignatureCollection() {
	const [products, setProducts] = useState<Product[]>([])
	const [revealed, setRevealed] = useState(false)
	const section = useRef<HTMLElement>(null)
	const load = useCallback(async (signal: AbortSignal) => {
		const collection = await productService.getSignatureProducts(signal)
		if (!signal.aborted) setProducts(collection)
	}, [])
	const { loading, error, retry } = useLoad(load, 'The Signature Collection is unavailable right now.')

	useEffect(() => {
		const target = section.current
		if (!target || typeof IntersectionObserver === 'undefined') return
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setRevealed(true)
				observer.disconnect()
			}
		}, { threshold: 0.12 })
		observer.observe(target)
		return () => observer.disconnect()
	}, [])

	return (
		<section
			ref={section}
			className='flora-signature flora-shell'
			id='about-kvnflora'
			aria-labelledby='signature-collection-title'
			data-revealed={revealed}
		>
			<header className='flora-signature__header'>
				<p className='flora-signature__eyebrow'>The Art of Gifting</p>
				<h2 id='signature-collection-title'>Signature Collection</h2>
				<p className='flora-signature__subtitle'>Exceptional flowers for unforgettable moments.</p>
			</header>
			{loading ? (
				<p className='flora-signature__status' role='status'>Loading the collection…</p>
			) : error ? (
				<div className='flora-signature__status'>
					<p role='alert'>{error}</p>
					<button type='button' className='flora-button' onClick={retry}>Try again</button>
				</div>
			) : products.length ? (
				<div className='flora-signature__grid' role='group' aria-label='Signature products' tabIndex={0}>
					{products.map(product => <SignatureProductCard key={product._id} product={product} />)}
				</div>
			) : (
				<p className='flora-signature__status' role='status'>There are no signature products available right now.</p>
			)}
			<Link className='flora-signature__explore' to='/products?signature=true'>
				Explore Collection <ArrowForward />
			</Link>
		</section>
	)
}
