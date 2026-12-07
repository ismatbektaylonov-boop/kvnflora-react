import { useCallback, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productCollections } from '../../../lib/data/productCollections'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { useLoad } from '../../hooks/useLoad'
import { productService } from '../../services/ProductService'
import ProductCard from './ProductCard'
import { selectProducts } from './selector'
import { setProducts } from './slice'

const pageSize = 12

export default function Products() {
	const dispatch = useAppDispatch()
	const products = useAppSelector(selectProducts)
	const [params, setParams] = useSearchParams()
	const collectionSlug = params.get('collection')
	const collection = productCollections.find(({ slug }) => slug === collectionSlug)
	const productCollection = collection?.value
	const searchTerm = params.get('search')?.trim().slice(0, 100) ?? ''
	const requestedPage = Number(params.get('page'))
	const page =
		Number.isSafeInteger(requestedPage) && requestedPage > 0 &&
		Number.isSafeInteger((requestedPage - 1) * pageSize)
			? requestedPage
			: 1
	const [sort, setSort] = useState('newest')
	const load = useCallback(
		async (signal: AbortSignal) => {
			const data = await productService.getProducts(
				{ search: searchTerm, page, productCollection, limit: pageSize },
				signal,
			)
			if (signal.aborted) return
			dispatch(setProducts(data))
		},
		[dispatch, page, productCollection, searchTerm],
	)
	const { loading, error, retry } = useLoad(
		load,
		'The flower catalog is unavailable right now.',
	)
	const sortedProducts =
		sort === 'newest'
			? products
			: [...products].sort(
					sort === 'price'
						? (left, right) => left.productPrice - right.productPrice
						: (left, right) =>
								(right.productViews ?? 0) - (left.productViews ?? 0),
				)

	function updateCatalogParam(key: 'collection' | 'search' | 'page', value: string) {
		setParams(previous => {
			const next = new URLSearchParams(previous)
			if (value) next.set(key, value)
			else next.delete(key)
			if (key !== 'page') next.delete('page')
			return next
		})
	}

	function search(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const search = String(
			new FormData(event.currentTarget).get('search') ?? '',
		).trim()
		updateCatalogParam('search', search)
	}

	return (
		<>
			<h1>Shop Flowers</h1>
			<form
				className='flora-shop-search'
				role='search'
				aria-label='Flower catalog'
				onSubmit={search}
			>
				<label htmlFor='catalog-search'>Search flowers</label>
				<div className='flora-actions'>
					<input
						key={searchTerm}
						id='catalog-search'
						type='search'
						name='search'
						defaultValue={searchTerm}
						maxLength={100}
					/>
					<button type='submit' className='flora-button'>
						Search
					</button>
				</div>
			</form>
			<div className='flora-actions flora-catalog-controls'>
				<label>
					Collection
					<select
						value={collection?.slug ?? ''}
						onChange={event => updateCatalogParam('collection', event.target.value)}
					>
						<option value=''>All collections</option>
						{productCollections.map(({ slug, label }) => (
							<option key={slug} value={slug}>
								{label}
							</option>
						))}
					</select>
				</label>
				{products.length > 1 && (
					<label>
						Sort this page
						<select
							value={sort}
							onChange={event => setSort(event.target.value)}
						>
							<option value='newest'>Newest</option>
							<option value='price'>Price, low to high</option>
							<option value='popular'>Most viewed</option>
						</select>
					</label>
				)}
			</div>
			{loading ? (
				<p role='status'>Loading flowers…</p>
			) : error ? (
				<div className='flora-actions'>
					<p role='alert'>{error}</p>
					<button type='button' className='flora-button' onClick={retry}>
						Try again
					</button>
				</div>
			) : sortedProducts.length ? (
				<div className='flora-product-grid flora-product-grid--catalog'>
					{sortedProducts.map(product => (
						<ProductCard key={product._id} product={product} quickAdd />
					))}
				</div>
			) : (
				<p role='status'>
					{searchTerm
						? 'No flowers match your search.'
						: collection
							? 'No products are available in this collection right now.'
							: 'No flowers are available right now.'}
				</p>
			)}
			{!loading &&
				!error &&
				(page > 1 || products.length === pageSize) && (
					<div className='flora-actions' aria-label='Catalog pages'>
						<button
							className='flora-button'
							type='button'
							disabled={page === 1}
							onClick={() => updateCatalogParam('page', page === 2 ? '' : String(page - 1))}
						>
							Previous
						</button>
						<span>Page {page}</span>
						<button
							className='flora-button'
							type='button'
							disabled={products.length < pageSize}
							onClick={() => updateCatalogParam('page', String(page + 1))}
						>
							Next
						</button>
					</div>
				)}
		</>
	)
}
