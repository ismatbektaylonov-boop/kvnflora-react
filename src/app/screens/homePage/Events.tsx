import { plans } from '../../../lib/data/plans'

export default function Events() {
	if (!plans.length) return null
	return (
		<section
			className='flora-collections flora-shell'
			aria-labelledby='flora-events-title'
		>
			<div className='flora-section-heading'>
				<h2 id='flora-events-title'>Studio Events</h2>
			</div>
			<ul className='flora-community'>
				{plans.map(event => (
					<li key={`${event.title}-${event.date}`}>
						<h3>{event.title}</h3>
						<p>{event.description}</p>
						<p>
							<time dateTime={event.date}>{event.date}</time> · {event.location}
						</p>
					</li>
				))}
			</ul>
		</section>
	)
}
