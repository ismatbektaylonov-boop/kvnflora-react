import { useEffect, useState } from 'react'
import '../../../css/home.css'
import { HomeNavbar } from '../../components/headers/HomeNavbar'
import Advertisement from './Advertisement'
import { flowerEdits } from './editorial'
import type { FlowerEditId } from './editorial'
import Hero from './Hero'
import PopularFlowers from './PopularFlowers'

const savedEditsKey = 'kvnflora.saved-flower-edits'

function readSavedEdits(): FlowerEditId[] {
	try {
		const stored: unknown = JSON.parse(window.localStorage.getItem(savedEditsKey) ?? '[]')
		return Array.isArray(stored)
			? flowerEdits.filter(({ id }) => stored.includes(id)).map(({ id }) => id)
			: []
	} catch {
		return []
	}
}

export default function HomePage() {
	const [saved, setSaved] = useState(readSavedEdits)

	useEffect(() => {
		try {
			window.localStorage.setItem(savedEditsKey, JSON.stringify(saved))
		} catch {
			// The current visit can still use favorites when storage is blocked.
		}
	}, [saved])

	function toggleSaved(id: FlowerEditId) {
		setSaved((previous) =>
			previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
		)
	}

	return (
		<>
			<HomeNavbar saved={saved} />
			<main className='homepage flora-main' id='main-content' tabIndex={-1}>
				<Hero />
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
							At KvnFlora, we believe flowers express the things words sometimes cannot. Every
							arrangement is an opportunity to share beauty, warmth, and meaningful moments.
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
			</main>
		</>
	)
}
