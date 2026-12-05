import ArrowForward from '@mui/icons-material/ArrowForward'
import { FlowerImage } from './Hero'
import { flowerEdits } from './editorial'

export default function Advertisement() {
	const roses = flowerEdits[1]

	return (
		<section
			className='flora-bouquets flora-shell'
			id='bouquets'
			aria-labelledby='flora-bouquets-title'
		>
			<div className='flora-bouquets__image'>
				<FlowerImage image={roses.image} alt={roses.alt} lazy />
			</div>
			<div className='flora-bouquets__copy'>
				<h2 id='flora-bouquets-title'>
					Your Flowers.
					<br />
					<em>Your Story.</em>
				</h2>
				<p>
					Start with a flower you love. Pair it with seasonal stems and fresh greenery for an
					arrangement that feels like you.
				</p>
				<a className='flora-text-link' href={`#${roses.id}`}>
					See the bouquet edit <ArrowForward />
				</a>
			</div>
		</section>
	)
}
