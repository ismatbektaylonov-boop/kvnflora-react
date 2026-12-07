import ArrowForward from '@mui/icons-material/ArrowForward'
import { Link } from 'react-router-dom'

export default function PopularFlowers() {
	return (
		<section
			className='flora-collections flora-shell'
			id='collections'
			aria-labelledby='flora-collections-title'
		>
			<div className='flora-section-heading'>
				<h2 id='flora-collections-title'>Find Your Perfect Bloom</h2>
				<div>
					<p>Discover flowers for every feeling, every occasion, and every space.</p>
					<Link className='flora-text-link' to='/products'>
						Shop flowers <ArrowForward />
					</Link>
				</div>
			</div>
		</section>
	)
}
