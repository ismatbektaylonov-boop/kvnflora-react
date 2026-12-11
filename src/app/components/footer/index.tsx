import Instagram from '@mui/icons-material/Instagram'
import Telegram from '@mui/icons-material/Telegram'
import X from '@mui/icons-material/X'
import YouTube from '@mui/icons-material/YouTube'
import { Link } from 'react-router-dom'

const socialLinks = [
	{ label: 'Instagram', href: 'https://www.instagram.com/', icon: Instagram },
	{ label: 'Telegram', href: 'https://telegram.org/', icon: Telegram },
	{ label: 'YouTube', href: 'https://www.youtube.com/', icon: YouTube },
	{ label: 'Twitter (X)', href: 'https://x.com/', icon: X },
]

export default function Footer() {
	return (
		<footer className='flora-footer'>
			<div className='flora-shell'>
				<div className='flora-footer__main'>
					<div className='flora-footer__intro'>
						<Link className='flora-brand' to='/'>
							<img
								src={`${import.meta.env.BASE_URL}icons/kvnflora-mark.png`}
								width={48}
								height={48}
								alt=''
							/>
							<span>KvnFlora</span>
						</Link>
						<p>Flowers and botanical inspiration for life’s meaningful moments.</p>
					</div>
					<nav className='flora-footer__nav' aria-label='Footer shopping'>
						<h2>Explore</h2>
						<Link to='/products'>Shop flowers</Link>
						<a href={`${import.meta.env.BASE_URL}#collections`}>Collections</a>
						<a href={`${import.meta.env.BASE_URL}#bouquets`}>Bouquet inspiration</a>
					</nav>
					<nav className='flora-footer__nav' aria-label='Footer support'>
						<h2>Support</h2>
						<a href={`${import.meta.env.BASE_URL}#about-kvnflora`}>About us</a>
						<Link to='/help'>Help</Link>
						<Link to='/member-page'>My account</Link>
					</nav>
				</div>
				<div className='flora-footer__bottom'>
					<nav className='flora-footer__social' aria-label='Social media'>
						{socialLinks.map(({ label, href, icon: Icon }) => (
							<a
								key={label}
								href={href}
								target='_blank'
								rel='noopener noreferrer'
								aria-label={label}
								title={label}
							>
								<Icon />
							</a>
						))}
					</nav>
					<p className='flora-footer__copyright'>© {new Date().getFullYear()} KvnFlora</p>
				</div>
			</div>
		</footer>
	)
}
