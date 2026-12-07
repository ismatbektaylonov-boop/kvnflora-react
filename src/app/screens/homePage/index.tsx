import { useEffect, useState } from 'react'
import '../../../css/home.css'
import { HomeNavbar } from '../../components/headers/HomeNavbar'
import { useAppDispatch } from '../../hooks'
import { productService } from '../../services/ProductService'
import ActiveUsers from './ActiveUsers'
import Advertisement from './Advertisement'
import Categories from './Categories'
import type { FlowerEditId } from './editorial'
import { flowerEdits } from './editorial'
import Events from './Events'
import Hero from './Hero'
import NewFlowers from './NewFlowers'
import PopularFlowers from './PopularFlowers'
import { setNewFlowers, setPopularFlowers } from './slice'

const savedEditsKey = 'kvnflora.saved-flower-edits'

function readSavedEdits(): FlowerEditId[] {
	try {
		const stored: unknown = JSON.parse(
			window.localStorage.getItem(savedEditsKey) ?? '[]',
		)
		return Array.isArray(stored)
			? flowerEdits.filter(({ id }) => stored.includes(id)).map(({ id }) => id)
			: []
	} catch {
		return []
	}
}

export default function HomePage() {
	const [saved, setSaved] = useState(readSavedEdits)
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

	useEffect(() => {
		try {
			window.localStorage.setItem(savedEditsKey, JSON.stringify(saved))
		} catch {
			// The current visit can still use favorites when storage is blocked.
		}
	}, [saved])

	function toggleSaved(id: FlowerEditId) {
		setSaved(previous =>
			previous.includes(id)
				? previous.filter(item => item !== id)
				: [...previous, id],
		)
	}

	return (
		<>
			<HomeNavbar saved={saved} />
			<main className='homepage flora-main' id='main-content' tabIndex={-1}>
				<Hero />
				<Categories />
				<PopularFlowers saved={saved} onToggle={toggleSaved} />
				<Advertisement />
				<section
					className='flora-story flora-shell'
					id='about-kvnflora'
					aria-labelledby='flora-story-title'
				>
					<div className='flora-story__copy'>
						<h2 id='flora-story-title'>More Than Flowers</h2>
						<p>
							At KvnFlora, we believe flowers express the things words sometimes
							cannot. Every arrangement is an opportunity to share beauty,
							warmth, and meaningful moments.
						</p>
					</div>
					<img
						src={`${import.meta.env.BASE_URL}img/home/kvnflora-story.webp`}
						alt='A row of colorful seasonal flower arrangements'
						width={2172}
						height={724}
						loading='lazy'
						decoding='async'
					/>
				</section>
				<NewFlowers />
				<ActiveUsers />
				<Events />
			</main>
		</>
	)
}
