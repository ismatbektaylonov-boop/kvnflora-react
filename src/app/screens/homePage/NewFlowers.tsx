import { useAppSelector } from '../../hooks'
import { useGlobals } from '../../hooks/useGlobals'
import ProductCard from '../productsPage/ProductCard'
import { useProductFavorites } from '../productsPage/useProductFavorites'
import { selectNewFlowers, selectPopularFlowers } from './selector'
import Statistics from './Statistics'

export default function NewFlowers() {
	const newFlowers = useAppSelector(selectNewFlowers)
	const popularFlowers = useAppSelector(selectPopularFlowers)
	const { authMember } = useGlobals()
	const { favoriteIds, toggleFavorite } = useProductFavorites(authMember?._id)
	if (!newFlowers.length) return null

	return (
		<>
			<section
				className='flora-collections flora-shell'
				aria-labelledby='flora-new-flowers'
			>
				<div className='flora-section-heading'>
					<h2 id='flora-new-flowers'>New Flowers</h2>
					<Statistics flowers={newFlowers} />
				</div>
				<div className='flora-product-grid flora-product-grid--catalog flora-product-grid--new-flowers'>
					{newFlowers.map(product => (
						<ProductCard
							key={product._id}
							product={product}
							quickAdd
							favorite={{
								active: favoriteIds.includes(product._id),
								onToggle: () => toggleFavorite(product._id),
							}}
						/>
					))}
				</div>
			</section>
			{popularFlowers.length > 0 && (
				<section
					className='flora-collections flora-shell'
					aria-labelledby='flora-popular-arrivals'
				>
					<div className='flora-section-heading'>
						<h2 id='flora-popular-arrivals'>Most Viewed New Arrivals</h2>
					</div>
					<div className='flora-product-grid'>
						{popularFlowers.map(product => (
							<ProductCard key={product._id} product={product} />
						))}
					</div>
				</section>
			)}
		</>
	)
}
