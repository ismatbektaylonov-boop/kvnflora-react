import { Link } from 'react-router-dom'

export default function Footer() {
	return (
		<footer className='flora-footer'>
			<div className='flora-shell'>
				<div className='flora-footer__main'>
					<div className='flora-footer__intro'>
						<Link className='flora-brand' to='/'>
							<img
								src={`${import.meta.env.BASE_URL}icons/kvnflora-mark.png`}
								width={34}
								height={34}
								alt=''
							/>
							<span>KvnFlora</span>
						</Link>
						<p>Flowers and botanical inspiration for life’s meaningful moments.</p>
					</div>
					<nav aria-label='Footer shopping'>
						<h2>Explore</h2>
						<Link to='/products'>Shop flowers</Link>
						<a href={`${import.meta.env.BASE_URL}#collections`}>Collections</a>
						<a href={`${import.meta.env.BASE_URL}#bouquets`}>Bouquet inspiration</a>
					</nav>
					<nav aria-label='Footer support'>
						<h2>KvnFlora</h2>
						<a href={`${import.meta.env.BASE_URL}#about-kvnflora`}>About us</a>
						<Link to='/help'>Help</Link>
						<Link to='/member-page'>My account</Link>
					</nav>
				</div>
				<p className='flora-footer__copyright'>© {new Date().getFullYear()} KvnFlora</p>
			</div>
		</footer>
	)
}
