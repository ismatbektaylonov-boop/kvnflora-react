import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import { useCallback, useMemo } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { productCollections } from '../../../lib/data/productCollections'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { useGlobals } from '../../hooks/useGlobals'
import { useLoad } from '../../hooks/useLoad'
import { productService } from '../../services/ProductService'
import CatalogFilters from './CatalogFilters'
import ProductCard from './ProductCard'
import { selectProducts } from './selector'
import { setProducts } from './slice'

const pageSize = 12
const sortOptions = [
	{ value: 'newest', label: 'Newest' },
	{ value: 'popular', label: 'Most viewed' },
	{ value: 'price-asc', label: 'Price, low to high' },
	{ value: 'price-desc', label: 'Price, high to low' },
] as const

type CatalogParam = 'collection' | 'search' | 'minPrice' | 'maxPrice' | 'sort' | 'page' | 'signature'

function readPrice(value: string | null) {
	if (!value?.trim()) return undefined
	const price = Number(value)
	return Number.isFinite(price) && price >= 0 ? price : undefined
}

export default function Products() {
	const dispatch = useAppDispatch()
	const products = useAppSelector(selectProducts)
	const { favoriteIds, toggleFavorite } = useGlobals()
	const { search: catalogSearch } = useLocation()
	const [params, setParams] = useSearchParams()
	const signatureOnly = params.get('signature') === 'true'
	const availableSortOptions = signatureOnly
		? [{ value: 'signature', label: 'Collection order' }, ...sortOptions.slice(1)]
		: sortOptions
	const defaultSort = signatureOnly ? 'signature' : 'newest'
	const collection = productCollections.find(({ slug }) => slug === params.get('collection'))
	const productCollection = collection?.value
	const searchTerm = params.get('search')?.trim().slice(0, 100) ?? ''
	const minPrice = readPrice(params.get('minPrice'))
	const maxPrice = readPrice(params.get('maxPrice'))
	const sort = availableSortOptions.find(({ value }) => value === params.get('sort'))?.value ?? defaultSort
	const requestedPage = Number(params.get('page'))
	const load = useCallback(
		async (signal: AbortSignal) => {
			const data = signatureOnly
				? await productService.getSignatureProducts(signal)
				: await productService.getCatalog({ search: searchTerm, productCollection }, signal)
			if (signal.aborted) return
			dispatch(setProducts(data))
		},
		[dispatch, productCollection, searchTerm, signatureOnly],
	)
	const { loading, error, retry } = useLoad(load, 'The flower catalog is unavailable right now.')
	const matches = useMemo(() => {
		const filtered = products.filter(product =>
			(!signatureOnly || (
				(!productCollection || product.productCollection === productCollection) &&
				product.productName.toLowerCase().includes(searchTerm.toLowerCase())
			)) &&
			(minPrice === undefined || product.productPrice >= minPrice) &&
			(maxPrice === undefined || product.productPrice <= maxPrice),
		)

		switch (sort) {
			case 'popular':
				return filtered.sort((left, right) => (right.productViews ?? 0) - (left.productViews ?? 0))
			case 'price-asc':
				return filtered.sort((left, right) => left.productPrice - right.productPrice)
			case 'price-desc':
				return filtered.sort((left, right) => right.productPrice - left.productPrice)
			default:
				return filtered
		}
	}, [products, minPrice, maxPrice, sort, signatureOnly, productCollection, searchTerm])
	const pageCount = Math.max(1, Math.ceil(matches.length / pageSize))
	const page = Number.isSafeInteger(requestedPage)
		? Math.min(pageCount, Math.max(1, requestedPage))
		: 1
	const start = (page - 1) * pageSize
	const visibleProducts = matches.slice(start, start + pageSize)
	const end = start + visibleProducts.length
	const range = visibleProducts.length === 1 ? end : `${start + 1}–${end}`
	const productCount = `${matches.length} ${matches.length === 1 ? 'product' : 'products'}`

	function updateCatalog(updates: Partial<Record<CatalogParam, string>>) {
		const next = new URLSearchParams(params)
		if (!('page' in updates)) next.delete('page')
		for (const [key, value] of Object.entries(updates)) {
			if (value) next.set(key, value)
			else next.delete(key)
		}
		if (next.toString() !== params.toString()) setParams(next)
	}

	return (
		<>
			<nav className='flora-catalog__breadcrumb' aria-label='Breadcrumb'>
				<Link to='/'>Home</Link>
				<ChevronRightRounded aria-hidden='true' />
				{signatureOnly || collection ? (
					<>
						<Link to='/products'>All products</Link>
						<ChevronRightRounded aria-hidden='true' />
						<span aria-current='page'>{signatureOnly ? 'Signature Collection' : collection?.label}</span>
					</>
				) : (
					<span aria-current='page'>All products</span>
				)}
			</nav>
			<div className='flora-catalog'>
				<CatalogFilters
					collection={collection?.slug ?? ''}
					searchTerm={searchTerm}
					minPrice={minPrice}
					maxPrice={maxPrice}
					onCollectionChange={collection => updateCatalog({ collection })}
					onSearch={search => updateCatalog({ search })}
					onPriceChange={(minPrice, maxPrice) => updateCatalog({ minPrice, maxPrice })}
					onReset={() => updateCatalog({ collection: '', search: '', minPrice: '', maxPrice: '', sort: '', signature: '' })}
				/>
				<section className='flora-catalog__results' aria-labelledby='catalog-heading'>
					<header className='flora-catalog__toolbar'>
						<h1 id='catalog-heading'>{signatureOnly ? 'Signature Collection' : 'Shop Flowers'}</h1>
						<div className='flora-catalog__results-controls'>
							{!loading && !error && (
								<p className='flora-catalog__count' role='status'>
									{matches.length ? `Showing ${range} of ${productCount}` : productCount}
								</p>
							)}
							<label className='flora-catalog__sort'>
								<span>Sort by</span>
								<select
									value={sort}
									onChange={event => updateCatalog({ sort: event.target.value === defaultSort ? '' : event.target.value })}
								>
										{availableSortOptions.map(({ value, label }) => (
										<option key={value} value={value}>{label}</option>
									))}
								</select>
							</label>
						</div>
					</header>
					{loading ? (
						<p role='status'>Loading flowers…</p>
					) : error ? (
						<div className='flora-actions'>
							<p role='alert'>{error}</p>
							<button type='button' className='flora-button' onClick={retry}>Try again</button>
						</div>
					) : visibleProducts.length ? (
						<div className='flora-product-grid flora-product-grid--catalog'>
							{visibleProducts.map(product => (
								<ProductCard
									key={product._id}
									product={product}
									quickAdd
									catalogSearch={catalogSearch}
									favorite={{
										active: favoriteIds.includes(product._id),
										onToggle: () => toggleFavorite(product._id),
									}}
								/>
							))}
						</div>
					) : (
						<p>
							{minPrice !== undefined || maxPrice !== undefined
								? 'No flowers match your price filters.'
								: searchTerm
									? 'No flowers match your search.'
									: collection
										? 'No products are available in this collection right now.'
										: 'No flowers are available right now.'}
						</p>
					)}
					{!loading && !error && pageCount > 1 && (
						<nav className='flora-actions flora-catalog__pagination' aria-label='Catalog pages'>
							<button
								className='flora-button'
								type='button'
								disabled={page === 1}
								onClick={() => updateCatalog({ page: page === 2 ? '' : String(page - 1) })}
							>
								Previous
							</button>
							<span>Page {page} of {pageCount}</span>
							<button
								className='flora-button'
								type='button'
								disabled={page === pageCount}
								onClick={() => updateCatalog({ page: String(page + 1) })}
							>
								Next
							</button>
						</nav>
					)}
				</section>
			</div>
		</>
	)
}
