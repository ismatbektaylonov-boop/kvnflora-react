import ArrowForward from '@mui/icons-material/ArrowForward'
import Close from '@mui/icons-material/Close'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import Search from '@mui/icons-material/Search'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Drawer from '@mui/material/Drawer'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { categoryArtwork } from '../../../lib/data/productCollections'
import { useGlobals } from '../../hooks/useGlobals'
import type { FlowerEditId } from '../../screens/homePage/editorial'
import { flowerEdits } from '../../screens/homePage/editorial'
import Basket from './Basket'

type PanelResult = {
	id: string
	name: string
	to: string
	image?: string
	description?: string
}

const searchCategories: PanelResult[] = (['bouquets', 'flower-boxes', 'plants'] as const).map(slug => ({
	id: slug,
	to: `/products?collection=${slug}`,
	...categoryArtwork[slug],
}))

function HomeLinks({ onSelect }: { onSelect?: () => void }) {
	return (
		<>
			<NavLink to='/' end onClick={onSelect}>
				Home
			</NavLink>
			<NavLink to='/products' onClick={onSelect}>
				Shop
			</NavLink>
			<Link to='/#categories' onClick={onSelect}>
				Categories
			</Link>
			<Link to='/#collections' onClick={onSelect}>
				Collections
			</Link>
			<Link to='/#bouquets' onClick={onSelect}>
				Bouquet Inspiration
			</Link>
			<Link to='/#about-kvnflora' onClick={onSelect}>
				About Us
			</Link>
		</>
	)
}

export function SiteNavbar({ saved }: { saved: FlowerEditId[] }) {
	const { authMember, authLoading, setAuthDialog } = useGlobals()
	const [drawerOpen, setDrawerOpen] = useState(false)
	const [panel, setPanel] = useState<'search' | 'favorites'>('search')
	const [panelOpen, setPanelOpen] = useState(false)
	const [query, setQuery] = useState('')
	const [scrolled, setScrolled] = useState(false)
	const dialogId = useId()
	const menuId = useId()
	const searchInput = useRef<HTMLInputElement>(null)

	useEffect(() => {
		function syncScroll() {
			setScrolled(window.scrollY >= 40)
		}

		syncScroll()
		window.addEventListener('scroll', syncScroll, { passive: true })
		return () => window.removeEventListener('scroll', syncScroll)
	}, [])

	const normalizedQuery = query.trim().toLowerCase()
	const showCategories = panel === 'search' && !normalizedQuery
	const results: PanelResult[] = showCategories
		? searchCategories
		: flowerEdits
				.filter(edit =>
					panel === 'favorites'
						? saved.includes(edit.id)
						: `${edit.name} ${edit.description}`.toLowerCase().includes(normalizedQuery),
				)
				.map(edit => ({
					id: edit.id,
					name: edit.name,
					to: `/#${edit.id}`,
					...(panel === 'search' && {
						image: `home/${edit.image.file}.webp`,
						description: edit.description,
					}),
				}))

	function openSearch() {
		setQuery('')
		setPanel('search')
		setPanelOpen(true)
	}

	function closePanel() {
		setPanelOpen(false)
	}

	function closeDrawer() {
		setDrawerOpen(false)
	}

	return (
		<>
			<a className='flora-skip-link' href='#main-content'>
				Skip to content
			</a>
			<header
				className={`flora-header${scrolled ? ' flora-header--scrolled' : ''}`}
			>
				<div className='flora-shell flora-header__inner'>
					<button
						type='button'
						className='flora-icon-button flora-header__menu'
						aria-label='Open navigation'
						aria-expanded={drawerOpen}
						aria-controls={drawerOpen ? menuId : undefined}
						onClick={() => setDrawerOpen(true)}
					>
						<svg viewBox='0 0 28 28' fill='none' aria-hidden='true'>
							<path
								d='M3 7h20M3 14h24M3 21h17'
								stroke='currentColor'
								strokeWidth='1.4'
							/>
						</svg>
					</button>
					<Link className='flora-brand' to='/'>
						<img
							src={`${import.meta.env.BASE_URL}icons/kvnflora-mark.png`}
							width={34}
							height={34}
							alt=''
						/>
						<span>KvnFlora</span>
					</Link>
					<div className='flora-header__actions'>
						<button
							type='button'
							className='flora-icon-button'
							aria-label='Search flowers'
							aria-haspopup='dialog'
							aria-controls={panelOpen && panel === 'search' ? dialogId : undefined}
							onClick={openSearch}
						>
							<Search />
						</button>
						{authMember ? (
							<Link
								className='flora-icon-button flora-header__account'
								to='/member-page'
								aria-label='Account'
							>
								<PersonOutlined />
							</Link>
						) : (
							<button
								type='button'
								className='flora-icon-button flora-header__account'
								aria-label='Account'
								disabled={authLoading}
								onClick={() => setAuthDialog('login')}
							>
								<PersonOutlined />
							</button>
						)}
						<Basket />
					</div>
				</div>
			</header>

			<Drawer
				open={drawerOpen}
				onClose={closeDrawer}
				slotProps={{
					backdrop: { className: 'flora-drawer-backdrop' },
					paper: {
						id: menuId,
						className: 'flora-drawer',
						role: 'dialog',
						'aria-label': 'Site navigation',
						'aria-modal': true,
					},
				}}
			>
				<div className='flora-drawer__top'>
					<span className='flora-brand'>KvnFlora</span>
					<button
						type='button'
						className='flora-icon-button'
						aria-label='Close navigation'
						onClick={closeDrawer}
					>
						<Close />
					</button>
				</div>
				<nav aria-label='Main navigation' className='flora-drawer__nav'>
					<HomeLinks onSelect={closeDrawer} />
					<NavLink to='/help' onClick={closeDrawer}>
						Help
					</NavLink>
					<NavLink to='/member-page' onClick={closeDrawer}>
						Account
					</NavLink>
					{authMember ? (
						<NavLink to='/orders' onClick={closeDrawer}>
							My Orders
						</NavLink>
					) : (
						<button
							type='button'
							disabled={authLoading}
							onClick={() => {
								closeDrawer()
								setAuthDialog('signup')
							}}
						>
							Create an Account
						</button>
					)}
					<button
						type='button'
						onClick={() => {
							closeDrawer()
							setPanel('favorites')
							setPanelOpen(true)
						}}
					>
						Favorites
					</button>
				</nav>
			</Drawer>

			<Dialog
				open={panelOpen}
				onClose={closePanel}
				aria-labelledby={`${dialogId}-title`}
				fullWidth
				maxWidth='xs'
				slotProps={{
					backdrop: {
						className: panel === 'search' ? 'flora-search-backdrop' : undefined,
					},
					paper: {
						id: dialogId,
						className:
							panel === 'search' ? 'flora-panel flora-search-panel' : 'flora-panel',
					},
				}}
			>
				<DialogTitle component='div' className='flora-panel__title'>
					<h2 id={`${dialogId}-title`}>
						{panel === 'favorites' ? 'Saved Flower Edits' : 'Search Flowers'}
					</h2>
					<button
						type='button'
						className='flora-icon-button'
						aria-label='Close panel'
						onClick={closePanel}
					>
						<Close />
					</button>
				</DialogTitle>
				<DialogContent className='flora-panel__content'>
					{panel === 'search' && (
						<div className='flora-search-field'>
							<Search />
							<input
								ref={searchInput}
								type='search'
								aria-label='Search flowers'
								placeholder='Try tulips or roses'
								value={query}
								onChange={event => setQuery(event.target.value)}
								autoFocus
							/>
							{query && (
								<button
									type='button'
									className='flora-icon-button flora-search-field__clear'
									aria-label='Clear search'
									onClick={() => {
											setQuery('')
											searchInput.current?.focus()
										}}
								>
									<Close />
								</button>
							)}
						</div>
					)}
					{panel === 'search' && results.length > 0 && (
						<p id={`${dialogId}-results`} className='flora-search-panel__label'>
							{showCategories ? 'Categories' : 'Matching edits'}
						</p>
					)}
					{results.length ? (
						<ul
							className='flora-panel__results'
							aria-label={panel === 'favorites' ? 'Saved edits' : undefined}
							aria-labelledby={panel === 'search' ? `${dialogId}-results` : undefined}
						>
							{results.map(result => (
								<li key={result.id}>
									<Link
										to={result.to}
										aria-label={result.description ? result.name : undefined}
									aria-describedby={
											result.description ? `${dialogId}-${result.id}-description` : undefined
									}
									onClick={closePanel}
									>
										{result.image && (
											<img
												src={`${import.meta.env.BASE_URL}img/${result.image}`}
												width={48}
												height={48}
												alt=''
											/>
										)}
										<span className={panel === 'search' ? 'flora-search-panel__edit' : undefined}>
											{result.name}
											{result.description && (
													<span
													id={`${dialogId}-${result.id}-description`}
														className='flora-search-panel__description'
													>
													{result.description}
													</span>
											)}
										</span>
										<ArrowForward />
								</Link>
								</li>
							))}
						</ul>
					) : (
						<p className='flora-panel__empty' role='status'>
							{panel === 'favorites'
								? 'No saved flower edits.'
								: 'No flower edits match your search.'}
						</p>
					)}
				</DialogContent>
			</Dialog>
		</>
	)
}
