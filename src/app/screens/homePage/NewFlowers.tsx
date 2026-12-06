import { useAppSelector } from '../../hooks'
import ProductCard from '../productsPage/ProductCard'
import { selectNewFlowers, selectPopularFlowers } from './selector'
import Statistics from './Statistics'

export default function NewFlowers() {
	const newFlowers = useAppSelector(selectNewFlowers)
	const popularFlowers = useAppSelector(selectPopularFlowers)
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
				<div className='flora-product-grid'>
					{newFlowers.map(product => (
						<ProductCard key={product._id} product={product} />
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
