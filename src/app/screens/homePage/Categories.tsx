import { Link } from 'react-router-dom'
import { categoryArtwork, productCollections } from '../../../lib/data/productCollections'

export default function Categories() {
	return (
		<section className='flora-categories' id='categories' aria-labelledby='flora-categories-title'>
			<div className='flora-shell'>
				<div className='flora-categories__heading'>
					<h2 id='flora-categories-title'>Categories</h2>
					<p>Explore our beautiful collection</p>
				</div>
				<ul className='flora-categories__grid' role='list'>
					{productCollections.map(({ slug }) => {
						const { name, image } = categoryArtwork[slug]
						return (
							<li key={slug}>
								<Link className='flora-category-link' to={`/products?collection=${slug}`}>
									<span className='flora-category-link__art'>
										<img
											src={`${import.meta.env.BASE_URL}img/${image}`}
											alt=''
											width={1254}
											height={1254}
											loading='lazy'
											decoding='async'
										/>
									</span>
									<span>{name}</span>
								</Link>
							</li>
						)
					})}
				</ul>
			</div>
		</section>
	)
}
