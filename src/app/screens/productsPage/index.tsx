import { Route, Routes } from 'react-router-dom'
import '../../../css/products.css'
import ChosenProduct from './ChosenProduct'
import Products from './Products'

export default function ProductsPage() {
	return (
		<main className='flora-main'>
			<div className='flora-content flora-shell'>
				<Routes>
					<Route index element={<Products />} />
					<Route path=':productId' element={<ChosenProduct />} />
					<Route path='*' element={<Products />} />
				</Routes>
			</div>
		</main>
	)
}
