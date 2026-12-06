import { useCallback, useState, type FormEvent } from 'react'
import { ProductCollection } from '../../../lib/enums/product.enum'
import type { ProductInquiry } from '../../../lib/types/product'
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
	const [query, setQuery] = useState<Omit<ProductInquiry, 'limit'>>({
		search: '',
		page: 1,
	})
	const [collections, setCollections] = useState<ProductCollection[]>([])
	const [sort, setSort] = useState('newest')
	const load = useCallback(
		async (signal: AbortSignal) => {
			const data = await productService.getProducts(
				{ ...query, limit: pageSize },
				signal,
			)
			if (signal.aborted) return
			dispatch(setProducts(data))
			setCollections(previous => [
				...new Set([
					...previous,
					...data
						.map(product => product.productCollection)
						.filter(value => Object.values(ProductCollection).includes(value)),
				]),
			])
		},
		[dispatch, query],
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

	function search(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const search = String(
			new FormData(event.currentTarget).get('search') ?? '',
		).trim()
		setQuery(previous => ({ ...previous, search, page: 1 }))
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
						id='catalog-search'
						type='search'
						name='search'
						maxLength={100}
					/>
					<button type='submit' className='flora-button'>
						Search
					</button>
				</div>
			</form>
			{(collections.length > 1 || products.length > 1) && (
				<div className='flora-actions flora-catalog-controls'>
					{collections.length > 1 && (
						<label>
							Collection
							<select
								value={query.productCollection ?? ''}
								onChange={event => {
									const productCollection = (event.target.value ||
										undefined) as ProductCollection | undefined
									setQuery(previous => ({
										...previous,
										productCollection,
										page: 1,
									}))
								}}
							>
								<option value=''>All collections</option>
								{collections.map(value => (
									<option key={value} value={value}>
										{value === ProductCollection.DISH
											? 'Flowers'
											: value[0] + value.slice(1).toLowerCase()}
									</option>
								))}
							</select>
						</label>
					)}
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
				</div>
			)}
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
					{query.search || query.productCollection
						? 'No flowers match your search.'
						: 'No flowers are available right now.'}
				</p>
			)}
			{!loading &&
				!error &&
				(query.page > 1 || products.length === pageSize) && (
					<div className='flora-actions' aria-label='Catalog pages'>
						<button
							className='flora-button'
							type='button'
							disabled={query.page === 1}
							onClick={() => setQuery({ ...query, page: query.page - 1 })}
						>
							Previous
						</button>
						<span>Page {query.page}</span>
						<button
							className='flora-button'
							type='button'
							disabled={products.length < pageSize}
							onClick={() => setQuery({ ...query, page: query.page + 1 })}
						>
							Next
						</button>
					</div>
				)}
		</>
	)
}
