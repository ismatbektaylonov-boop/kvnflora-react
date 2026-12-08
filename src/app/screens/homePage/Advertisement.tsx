import useMediaQuery from '@mui/material/useMediaQuery'

const advertisement = `${import.meta.env.BASE_URL}video/kvnflora-advertisement`

export default function Advertisement() {
	const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

	return (
		<section className='flora-bouquets' id='bouquets' aria-label='Bouquet inspiration'>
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
					autoPlay
					muted
					loop
					playsInline
					poster={`${advertisement}.jpg`}
				>
					<source src={`${advertisement}.mp4`} type='video/mp4' />
					<a href={`${advertisement}.mp4`}>Watch the KvnFlora bouquet video</a>
				</video>
			)}
		</section>
	)
}
