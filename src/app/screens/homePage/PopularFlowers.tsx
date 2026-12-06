import Favorite from '@mui/icons-material/Favorite'
import FavoriteBorder from '@mui/icons-material/FavoriteBorder'
import { FlowerImage } from './Hero'
import type { FlowerEditId } from './editorial'
import { flowerEdits } from './editorial'

export default function PopularFlowers({
	saved,
	onToggle,
}: {
	saved: FlowerEditId[]
	onToggle: (id: FlowerEditId) => void
}) {
	return (
		<section
			className='flora-collections flora-shell'
			id='collections'
			aria-labelledby='flora-collections-title'
		>
			<div className='flora-section-heading'>
				<h2 id='flora-collections-title'>Find Your Perfect Bloom</h2>
				<p>
					Discover flowers for every feeling, every occasion, and every space.
				</p>
			</div>
			<div className='flora-collection-grid'>
				{flowerEdits.map(edit => {
					const isSaved = saved.includes(edit.id)

					return (
						<article className='flora-collection' id={edit.id} key={edit.id}>
							<div
								className={`flora-collection__image flora-collection__image--${edit.id}`}
							>
								<FlowerImage image={edit.image} alt={edit.alt} lazy />
							</div>
							<button
								type='button'
								className='flora-icon-button flora-collection__save'
								aria-label={`Save ${edit.name}`}
								aria-pressed={isSaved}
								onClick={() => onToggle(edit.id)}
							>
								{isSaved ? <Favorite /> : <FavoriteBorder />}
							</button>
							<h3>{edit.name}</h3>
							<p>{edit.description}</p>
						</article>
					)
				})}
			</div>
		</section>
	)
}
