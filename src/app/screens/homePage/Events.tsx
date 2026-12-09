import { useEffect, useRef } from 'react'
import '../../../css/events.css'

const occasions = [
	{
		id: 'love-romance',
		title: 'Love & Romance',
		image: 'love-romance.webp',
		alt: 'Deep red and blush roses in a glass vase with a silk ribbon',
	},
	{
		id: 'birthday',
		title: 'Birthday',
		image: 'birthday.webp',
		alt: 'Colorful flowers beside a small cake with lit candles',
	},
	{
		id: 'wedding',
		title: 'Wedding',
		image: 'wedding.webp',
		alt: 'Ivory roses and peonies tied with a champagne ribbon',
	},
	{
		id: 'thank-you',
		title: 'Thank You',
		image: 'thank-you.webp',
		alt: 'Pink roses and tulips beside a handwritten thank-you card',
	},
]

export default function Events() {
	const gallery = useRef<HTMLUListElement>(null)

	useEffect(() => {
		if (!gallery.current || typeof IntersectionObserver === 'undefined') return

		const observer = new IntersectionObserver(entries => {
			for (const { isIntersecting, target } of entries) {
				if (!isIntersecting) continue
				target.setAttribute('data-revealed', '')
				observer.unobserve(target)
			}
		}, { threshold: 0.15 })

		for (const card of gallery.current.children) observer.observe(card)
		return () => observer.disconnect()
	}, [])

	return (
		<section
			className='flora-events flora-shell'
			aria-labelledby='flora-events-title'
		>
			<header className='flora-events__header'>
				<p className='flora-events__eyebrow'>Celebrate with flowers</p>
				<h2 id='flora-events-title'>Flowers for Every Moment</h2>
				<p className='flora-events__subtitle'>Every occasion deserves something beautiful.</p>
			</header>
			<ul ref={gallery} className='flora-events__grid' role='list'>
				{occasions.map(({ id, title, image, alt }) => (
					<li className='flora-event-card' key={id}>
						<img
							src={`${import.meta.env.BASE_URL}img/home/${image}`}
							alt={alt}
							width={960}
							height={960}
							loading='lazy'
							decoding='async'
						/>
						<h3>{title}</h3>
					</li>
				))}
			</ul>
		</section>
	)
}
