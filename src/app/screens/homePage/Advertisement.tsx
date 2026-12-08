import useMediaQuery from '@mui/material/useMediaQuery'
import { Link } from 'react-router-dom'

const advertisement = `${import.meta.env.BASE_URL}video/kvnflora-advertisement`

export default function Advertisement() {
	const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

	return (
		<section className='flora-bouquets flora-shell' id='bouquets' aria-label='Bouquet inspiration'>
			<div className='flora-bouquets__panel'>
				<div className='flora-bouquets__visual'>
					{prefersReducedMotion ? (
						<img
							className='flora-bouquets__media'
							src={`${advertisement}.jpg`}
							alt='Florist arranging roses'
						/>
					) : (
						<video
							className='flora-bouquets__media'
							aria-label='KvnFlora bouquet video'
							src={`${advertisement}.mp4`}
							autoPlay
							muted
							loop
							playsInline
							poster={`${advertisement}.jpg`}
						>
							<a href={`${advertisement}.mp4`}>Watch the KvnFlora bouquet video</a>
						</video>
					)}
				</div>
				<div className='flora-bouquets__copy'>
					<p className='flora-bouquets__eyebrow'>Bouquet inspiration</p>
					<h2>
						Your flowers.
						<br />
						Your story.
					</h2>
					<p className='flora-bouquets__description'>
						Watch fresh blooms come together in a hand-tied bouquet.
					</p>
					<Link className='flora-button flora-bouquets__cta' to='/products?collection=bouquets'>
						Shop bouquets
					</Link>
				</div>
			</div>
		</section>
	)
}
