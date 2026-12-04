import '../../../css/home.css'
import ActiveUsers from './ActiveUsers'
import Advertisement from './Advertisement'
import Events from './Events'
import NewFlowers from './NewFlowers'
import PopularFlowers from './PopularFlowers'
import Statistics from './Statistics'

export default function HomePage() {
	return (
		<div className='homepage'>
			<Statistics />
			<PopularFlowers />
			<NewFlowers />
			<Advertisement />
			<ActiveUsers />
			<Events />
		</div>
	)
}
