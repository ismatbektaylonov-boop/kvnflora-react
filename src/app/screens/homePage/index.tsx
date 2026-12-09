import { useEffect } from 'react'
import { useAppDispatch } from '../../hooks'
import { productService } from '../../services/ProductService'
import ActiveUsers from './ActiveUsers'
import Advertisement from './Advertisement'
import Categories from './Categories'
import Events from './Events'
import Hero from './Hero'
import NewFlowers from './NewFlowers'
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
			<div className='flora-collection-banner' id='collections'>
				<img
					src={`${import.meta.env.BASE_URL}img/kvnflora-banner.png`}
					alt='KvnFlora'
					width={2172}
					height={724}
					loading='lazy'
					decoding='async'
				/>
			</div>
			<SignatureCollection />
			<NewFlowers />
			<Advertisement />
			<ActiveUsers />
			<Events />
		</main>
	)
}
