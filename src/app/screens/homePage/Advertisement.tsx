import ArrowForward from '@mui/icons-material/ArrowForward'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { useRef, useState } from 'react'
import { flowerEdits } from './editorial'

const advertisement = `${import.meta.env.BASE_URL}video/kvnflora-advertisement`

export default function Advertisement() {
	const roses = flowerEdits[1]
	const video = useRef<HTMLVideoElement>(null)
	const [showControls, setShowControls] = useState(false)

	function playVideo() {
		const player = video.current
		if (!player) return
		setShowControls(true)
		player.focus()
		void player.play().catch(() => player.focus())
	}

	return (
		<section
			className='flora-bouquets flora-shell'
			id='bouquets'
			aria-labelledby='flora-bouquets-title'
		>
			<div className='flora-bouquets__media'>
				<video
					ref={video}
					aria-label='KvnFlora bouquet video'
					controls={showControls}
					playsInline
					preload='none'
					poster={`${advertisement}.jpg`}
					tabIndex={showControls ? 0 : -1}
				>
					<source src={`${advertisement}.mp4`} type='video/mp4' />
					<a href={`${advertisement}.mp4`}>Watch the KvnFlora bouquet video</a>
				</video>
				{!showControls && (
					<button
						type='button'
						className='flora-icon-button flora-bouquets__play'
						aria-label='Play the KvnFlora bouquet video'
						onClick={playVideo}
					>
						<PlayArrowRounded />
					</button>
				)}
			</div>
			<div className='flora-bouquets__copy'>
				<h2 id='flora-bouquets-title'>
					Your Flowers.
					<br />
					<em>Your Story.</em>
				</h2>
				<p>
					Start with a flower you love. Pair it with seasonal stems and fresh
					greenery for an arrangement that feels like you.
				</p>
				<a className='flora-text-link' href={`#${roses.id}`}>
					See the bouquet edit <ArrowForward />
				</a>
			</div>
		</section>
	)
}
