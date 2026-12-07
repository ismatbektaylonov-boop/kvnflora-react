import { Route, Routes, useMatch } from 'react-router-dom'
import '../../../css/products.css'
import ChosenProduct from './ChosenProduct'
import Products from './Products'

const catalogBanner = `${import.meta.env.BASE_URL}img/products-hero`

export default function ProductsPage() {
	const catalog = useMatch('/products')
	const details = useMatch('/products/:productId')
	const mainClass = details ? 'flora-main flora-product-page' : 'flora-main'
	const contentClass = `flora-content flora-shell${catalog ? ' flora-catalog-content' : ''}`
	const content = (
		<div className={contentClass}>
			<Routes>
				<Route index element={<Products />} />
				<Route path=':productId' element={<ChosenProduct />} />
				<Route path='*' element={<Products />} />
			</Routes>
		</div>
	)

	return (
		<main className={mainClass} id='main-content' tabIndex={-1}>
			{catalog ? (
				<>
					<picture className='flora-products-banner'>
						<source type='image/webp' srcSet={`${catalogBanner}.webp`} />
						<img src={`${catalogBanner}.png`} width={2172} height={724} alt='' fetchPriority='high' />
					</picture>
					<div className='flora-catalog-surface'>{content}</div>
				</>
			) : content}
		</main>
	)
}
