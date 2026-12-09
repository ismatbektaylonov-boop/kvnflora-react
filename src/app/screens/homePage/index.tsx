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
import { setNewFlowers } from './slice'

const newFlowerLimit = 4

export default function HomePage() {
	const dispatch = useAppDispatch()

	useEffect(() => {
		const controller = new AbortController()
		void productService
			.getProducts({ page: 1, limit: newFlowerLimit }, controller.signal)
			.then(
				products => {
					if (controller.signal.aborted) return
					dispatch(setNewFlowers(products.slice(0, newFlowerLimit)))
				},
				() => {
					if (controller.signal.aborted) return
					dispatch(setNewFlowers([]))
				},
			)
		return () => controller.abort()
	}, [dispatch])

	return (
		<main className='homepage flora-main' id='main-content' tabIndex={-1}>
			<Hero />
			<Categories />
			<PopularFlowers />
			<SignatureCollection />
			<NewFlowers />
			<Advertisement />
			<ActiveUsers />
			<Events />
		</main>
	)
}
