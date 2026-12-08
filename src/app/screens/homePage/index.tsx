import { useEffect } from 'react'
import { useAppDispatch } from '../../hooks'
import { productService } from '../../services/ProductService'
import ActiveUsers from './ActiveUsers'
import Advertisement from './Advertisement'
import Categories from './Categories'
import Events from './Events'
import Hero from './Hero'
import NewFlowers from './NewFlowers'
import PopularFlowers from './PopularFlowers'
import SignatureCollection from './SignatureCollection'
import { setNewFlowers, setPopularFlowers } from './slice'

export default function HomePage() {
	const dispatch = useAppDispatch()

	useEffect(() => {
		const controller = new AbortController()
		void productService
			.getProducts({ page: 1, limit: 12 }, controller.signal)
			.then(
				products => {
					if (controller.signal.aborted) return
					dispatch(setNewFlowers(products.slice(0, 4)))
					const popular = products
						.filter(product => (product.productViews ?? 0) > 0)
						.sort(
							(left, right) =>
								(right.productViews ?? 0) - (left.productViews ?? 0),
						)
					dispatch(setPopularFlowers(popular.slice(0, 4)))
				},
				() => {
					if (controller.signal.aborted) return
					dispatch(setNewFlowers([]))
					dispatch(setPopularFlowers([]))
				},
			)
		return () => controller.abort()
	}, [dispatch])

	return (
		<main className='homepage flora-main' id='main-content' tabIndex={-1}>
			<Hero />
			<Categories />
			<PopularFlowers />
			<Advertisement />
			<SignatureCollection />
			<NewFlowers />
			<ActiveUsers />
			<Events />
		</main>
	)
}
