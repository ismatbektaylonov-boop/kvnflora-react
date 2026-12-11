import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../../lib/types/product'
import { useGlobals } from '../../hooks/useGlobals'
import { useLoad } from '../../hooks/useLoad'
import { productService } from '../../services/ProductService'
import { flowerEdits } from '../homePage/editorial'
import ProductCard from '../productsPage/ProductCard'

function readSavedFlowerEdits() {
	try {
		const saved: unknown = JSON.parse(window.localStorage.getItem('kvnflora.saved-flower-edits') ?? '[]')
		return Array.isArray(saved) ? flowerEdits.filter(({ id }) => saved.includes(id)) : []
	} catch {
		return []
	}
}

function SavedProducts() {
	const { favoriteIds, toggleFavorite } = useGlobals()
	const [products, setProducts] = useState<Product[]>([])
	const hasFavorites = favoriteIds.length > 0
	const load = useCallback(async (signal: AbortSignal) => {
		if (!hasFavorites) return
		const catalog = await productService.getCatalog({}, signal)
		if (!signal.aborted) setProducts(catalog)
	}, [hasFavorites])
	const { loading, error, retry } = useLoad(load, 'Could not load your favorites right now.')
	const favorites = products.filter(product => favoriteIds.includes(product._id))

	if (!hasFavorites) return <p>Save a product to see it here.</p>
	if (loading) return <p role='status'>Loading favorites…</p>
	if (error) return (
		<div className='flora-actions'>
			<p role='alert'>{error}</p>
			<button className='flora-button' type='button' onClick={retry}>Try again</button>
		</div>
	)
	if (!favorites.length) return <p>Your saved products are currently unavailable.</p>

	return (
		<div className='flora-product-grid flora-product-grid--catalog'>
			{favorites.map(product => (
				<ProductCard
					key={product._id}
					product={product}
					quickAdd
					favorite={{ active: true, onToggle: () => toggleFavorite(product._id) }}
				/>
			))}
		</div>
	)
}

export default function FavoritesPage() {
	const { authMember, authLoading, setAuthDialog } = useGlobals()
	const [savedEdits] = useState(readSavedFlowerEdits)

	return (
		<main className='flora-main' id='main-content' tabIndex={-1}>
			<div className='flora-content flora-shell'>
				<h1>Favorites</h1>
				{authLoading ? (
					<p role='status'>Checking your session…</p>
				) : authMember ? (
					<SavedProducts key={authMember._id} />
				) : (
					<button type='button' className='flora-button' onClick={() => setAuthDialog('login')}>
						Sign in to view favorites
					</button>
				)}
				{savedEdits.length > 0 && (
					<section aria-labelledby='saved-flower-edits-title'>
						<h2 id='saved-flower-edits-title'>Saved Flower Edits</h2>
						<ul>
							{savedEdits.map(edit => (
								<li key={edit.id}>
									<Link className='flora-text-link' to={`/#${edit.id}`}>
										{edit.name}
									</Link>
								</li>
								))}
						</ul>
					</section>
				)}
				<div className='flora-actions'><Link className='flora-text-link' to='/products'>Shop flowers</Link></div>
			</div>
		</main>
	)
}
