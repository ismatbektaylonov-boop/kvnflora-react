import ArrowForward from '@mui/icons-material/ArrowForward'
import Add from '@mui/icons-material/Add'
import { Link } from 'react-router-dom'
import { flowerEdits, heroImages } from './editorial'

export function FlowerImage({
	image,
	alt,
	lazy = false,
	priority = false,
}: {
	image: (typeof heroImages)[keyof typeof heroImages]
	alt: string
	lazy?: boolean
	priority?: boolean
}) {
	const source = `${import.meta.env.BASE_URL}img/home/${image.file}`

	return (
		<picture>
			<source type='image/webp' srcSet={`${source}.webp`} />
			<img
				src={`${source}.png`}
				alt={alt}
				width={image.width}
				height={image.height}
				loading={lazy ? 'lazy' : undefined}
				fetchPriority={priority ? 'high' : undefined}
				decoding='async'
			/>
		</picture>
	)
}

export default function Hero() {
	const [tulips, roses, lily] = flowerEdits

	return (
		<section className='flora-hero flora-shell' aria-labelledby='flora-title'>
			<div className='flora-hero__decoration flora-hero__decoration--monstera' aria-hidden='true'>
				<FlowerImage image={heroImages.monstera} alt='' lazy />
			</div>
			<div className='flora-hero__decoration flora-hero__decoration--palm' aria-hidden='true'>
				<FlowerImage image={heroImages.palm} alt='' lazy />
			</div>
			<div className='flora-hero__pothos' aria-hidden='true'>
				<FlowerImage image={heroImages.pothos} alt='' />
			</div>
			<div className='flora-hero__intro'>
				<h1 id='flora-title'>
					<span>Bringing</span> <span>Nature Home</span>
				</h1>
				<Link className='flora-button flora-hero__cta' to='/products'>
					Shop All Plants <ArrowForward />
				</Link>
			</div>

			<figure className='flora-hero__tulips flora-hero__photo'>
				<a href={`#${tulips.id}`} className='flora-image-link'>
					<FlowerImage image={tulips.image} alt={tulips.alt} priority />
				</a>
			</figure>

			<figure className='flora-hero__roses flora-hero__photo'>
				<p className='flora-hero__description'>
					Fresh flowers, thoughtfully selected and beautifully arranged for every meaningful moment.
				</p>
				<a href={`#${roses.id}`} className='flora-image-link'>
					<FlowerImage image={roses.image} alt={roses.alt} />
				</a>
			</figure>

			<div className='flora-hero__feature'>
				<div className='flora-hero__lily'>
					<FlowerImage image={lily.image} alt={lily.alt} />
					<div className='flora-lily-notes' aria-hidden='true'>
						<svg viewBox='0 0 100 125' fill='none'>
							<path d='M57 22 65 10h29M27 53 19 33H2M73 70 80 64h18' />
							<circle cx='57' cy='22' r='1.35' />
							<circle cx='27' cy='53' r='1.35' />
							<circle cx='73' cy='70' r='1.35' />
						</svg>
						<span className='flora-lily-notes__blooms'>Elegant Blooms</span>
						<span className='flora-lily-notes__foliage'>Lush Foliage</span>
						<span className='flora-lily-notes__fresh'>Naturally Fresh</span>
					</div>
				</div>
				<div className='flora-feature-card'>
					<div>
						<h2>{lily.name}</h2>
						<p>Natural elegance for your home.</p>
					</div>
					<a
						className='flora-feature-card__link'
						href={`#${lily.id}`}
						aria-label='Explore the Peace Lily edit'
					>
						<Add />
					</a>
				</div>
				<div className='flora-hero__seal' aria-hidden='true'>
					<img
						src={`${import.meta.env.BASE_URL}icons/kvnflora-mark.png`}
						alt=''
						width={22}
						height={22}
					/>
					<span>Rooted in nature</span>
				</div>
			</div>
		</section>
	)
}
