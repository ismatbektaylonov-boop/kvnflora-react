import { useAppSelector } from '../../hooks'
import { useGlobals } from '../../hooks/useGlobals'
import ProductCard from '../productsPage/ProductCard'
import { selectNewFlowers } from './selector'
import Statistics from './Statistics'

export default function NewFlowers() {
	const newFlowers = useAppSelector(selectNewFlowers)
	const { favoriteIds, toggleFavorite } = useGlobals()
	if (!newFlowers.length) return null

	return (
		<section className='flora-new-flowers' aria-labelledby='flora-new-flowers'>
			<span className='flora-new-flowers__watermark' aria-hidden='true'>NEW</span>
			<div className='flora-collections flora-shell'>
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
			</div>
		</section>
	)
}
