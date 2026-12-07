import ArrowForward from '@mui/icons-material/ArrowForward'
import LocalFloristOutlined from '@mui/icons-material/LocalFloristOutlined'
import Spa from '@mui/icons-material/Spa'
import SpaOutlined from '@mui/icons-material/SpaOutlined'
import { Link } from 'react-router-dom'

const categories = [
	{
		slug: 'bouquets',
		name: 'Bouquets',
		description: 'Roses and tulips in hand-tied bouquets.',
		image: 'category-bouquet.webp',
		Icon: LocalFloristOutlined,
	},
	{
		slug: 'plants',
		name: 'Plants',
		description: 'Bring nature home with lush indoor plants.',
		image: 'hero-peace-lily.webp',
		Icon: SpaOutlined,
	},
] as const

export default function Categories() {
	return (
		<section className='flora-categories' id='categories' aria-labelledby='flora-categories-title'>
			<div className='flora-shell'>
				<div className='flora-categories__heading'>
					<h2 id='flora-categories-title'><Spa /> Categories</h2>
					<p>Explore our beautiful collection</p>
				</div>
				<div className='flora-categories__grid'>
					{categories.map(({ slug, name, description, image, Icon }) => (
						<article key={slug} className={`flora-category-card flora-category-card--${slug}`}>
							<div className='flora-category-card__art' aria-hidden='true'>
								<img src={`${import.meta.env.BASE_URL}img/home/${image}`} alt='' loading='lazy' decoding='async' />
							</div>
							<div className='flora-category-card__copy'>
								<Icon className='flora-category-card__icon' />
								<h3>{name}</h3>
								<p>{description}</p>
								<Link className='flora-category-card__link' to={`/products?collection=${slug}`}>
									Shop {name} <ArrowForward />
								</Link>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}
