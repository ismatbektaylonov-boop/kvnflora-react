import ArrowForward from '@mui/icons-material/ArrowForward'
import ChevronRight from '@mui/icons-material/ChevronRight'
import Close from '@mui/icons-material/Close'
import HelpOutlined from '@mui/icons-material/HelpOutlined'
import HomeOutlined from '@mui/icons-material/HomeOutlined'
import LocalFloristOutlined from '@mui/icons-material/LocalFloristOutlined'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import Search from '@mui/icons-material/Search'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Drawer from '@mui/material/Drawer'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { categoryArtwork } from '../../../lib/data/productCollections'
import { useGlobals } from '../../hooks/useGlobals'
import { flowerEdits } from '../../screens/homePage/editorial'
import Basket from './Basket'

type PanelResult = {
	id: string
	name: string
	to: string
	image: string
	description?: string
}

const searchCategories: PanelResult[] = (['bouquets', 'flower-boxes', 'plants'] as const).map(slug => ({
	id: slug,
	to: `/products?collection=${slug}`,
	...categoryArtwork[slug],
}))

const navigationLinks = [
	{ label: 'Home', to: '/', icon: HomeOutlined },
	{ label: 'Shop', to: '/products', icon: LocalFloristOutlined },
	{ label: 'Orders', to: '/orders', icon: ReceiptLongOutlined, requiresAuth: true },
	{ label: 'Account', to: '/member-page', icon: PersonOutlined },
	{ label: 'Help', to: '/help', icon: HelpOutlined },
]

export function SiteNavbar() {
	const { authMember, authLoading, setAuthDialog } = useGlobals()
	const [drawerOpen, setDrawerOpen] = useState(false)
	const [searchOpen, setSearchOpen] = useState(false)
	const [query, setQuery] = useState('')
	const [scrolled, setScrolled] = useState(false)
	const dialogId = useId()
	const menuId = useId()
	const searchInput = useRef<HTMLInputElement>(null)
	const visibleNavigationLinks = navigationLinks.filter(link => !link.requiresAuth || authMember)

	useEffect(() => {
		function syncScroll() {
			setScrolled(window.scrollY >= 40)
		}

		syncScroll()
		window.addEventListener('scroll', syncScroll, { passive: true })
		return () => window.removeEventListener('scroll', syncScroll)
	}, [])

	const normalizedQuery = query.trim().toLowerCase()
	const showCategories = !normalizedQuery
	const results: PanelResult[] = showCategories
		? searchCategories
		: flowerEdits
				.filter(edit =>
					`${edit.name} ${edit.description}`.toLowerCase().includes(normalizedQuery),
				)
				.map(edit => ({
					id: edit.id,
					name: edit.name,
					to: `/#${edit.id}`,
					image: `home/${edit.image.file}.webp`,
					description: edit.description,
				}))

	function openSearch() {
		setQuery('')
		setSearchOpen(true)
	}

	function closeSearch() {
		setSearchOpen(false)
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
						aria-haspopup='dialog'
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
							aria-controls={searchOpen ? dialogId : undefined}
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
					<span className='flora-brand'>
						<img
							src={`${import.meta.env.BASE_URL}icons/kvnflora-mark.png`}
							width={34}
							height={34}
							alt=''
						/>
						KvnFlora
					</span>
					<button
						type='button'
						className='flora-icon-button flora-drawer__close'
						aria-label='Close navigation'
						onClick={closeDrawer}
						autoFocus
					>
						<Close />
					</button>
				</div>
				<nav aria-label='Main navigation' className='flora-drawer__nav'>
					{visibleNavigationLinks.map(({ label, to, icon: Icon }) => (
						<NavLink key={to} to={to} end={to === '/'} onClick={closeDrawer}>
							<span className='flora-drawer__icon'><Icon /></span>
							<span>{label}</span>
							<ChevronRight className='flora-drawer__chevron' />
						</NavLink>
					))}
				</nav>
				<div className='flora-drawer__art'>
					<img src={`${import.meta.env.BASE_URL}img/home/hero-decorative-palm.webp`} alt='' />
				</div>
			</Drawer>

			<Dialog
				open={searchOpen}
				onClose={closeSearch}
				aria-labelledby={`${dialogId}-title`}
				fullWidth
				maxWidth='xs'
				slotProps={{
					backdrop: { className: 'flora-search-backdrop' },
					paper: {
						id: dialogId,
						className: 'flora-panel flora-search-panel',
					},
				}}
			>
				<DialogTitle component='div' className='flora-panel__title'>
					<h2 id={`${dialogId}-title`}>Search Flowers</h2>
					<button
						type='button'
						className='flora-icon-button'
						aria-label='Close panel'
						onClick={closeSearch}
					>
						<Close />
					</button>
				</DialogTitle>
				<DialogContent className='flora-panel__content'>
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
					{results.length > 0 && (
						<p id={`${dialogId}-results`} className='flora-search-panel__label'>
							{showCategories ? 'Categories' : 'Matching edits'}
						</p>
					)}
					{results.length ? (
						<ul
							className='flora-panel__results'
							aria-labelledby={`${dialogId}-results`}
						>
							{results.map(result => (
								<li key={result.id}>
									<Link
										to={result.to}
										aria-label={result.description ? result.name : undefined}
									aria-describedby={
											result.description ? `${dialogId}-${result.id}-description` : undefined
									}
									onClick={closeSearch}
									>
									<img
										src={`${import.meta.env.BASE_URL}img/${result.image}`}
										width={48}
										height={48}
										alt=''
									/>
									<span className='flora-search-panel__edit'>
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
							No flower edits match your search.
						</p>
					)}
				</DialogContent>
			</Dialog>
		</>
	)
}
