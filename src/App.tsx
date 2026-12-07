import { useEffect, useRef, useState } from 'react'
import { Route, Routes as Switch, useLocation, useNavigationType } from 'react-router-dom'
import './App.css'
import './css/home.css'
import AuthenticationModal from './app/components/auth'
import Footer from './app/components/footer'
import { SiteNavbar } from './app/components/headers/SiteNavbar'
import ContextProvider from './app/context/ContextProvider'
import HelpPage from './app/screens/helpPage'
import HomePage from './app/screens/homePage'
import { flowerEdits, type FlowerEditId } from './app/screens/homePage/editorial'
import OrdersPage from './app/screens/ordersPage'
import ProductsPage from './app/screens/productsPage'
import UserPage from './app/screens/userPage'
import './css/footer.css'
import './css/index.css'
import './css/navbar.css'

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

export default function App() {
	const [saved, setSaved] = useState(readSavedEdits)
	const { pathname, hash, key } = useLocation()
	const navigationType = useNavigationType()
	const previousPath = useRef(pathname)

	useEffect(() => {
		try {
			window.localStorage.setItem(savedEditsKey, JSON.stringify(saved))
		} catch {
			// Favorites are still available for the current visit.
		}
	}, [saved])

	useEffect(() => {
		const pageChanged = previousPath.current !== pathname
		previousPath.current = pathname
		if (hash) {
			document.getElementById(hash.slice(1))?.scrollIntoView?.({ block: 'start' })
		} else if (pageChanged && navigationType !== 'POP' && document.scrollingElement) {
			document.scrollingElement.scrollTop = 0
		}
	}, [pathname, hash, key, navigationType])

	function toggleSaved(id: FlowerEditId) {
		setSaved(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
	}

	return (
		<ContextProvider>
			<SiteNavbar saved={saved} />
			<Switch>
				<Route path='/products/*' element={<ProductsPage />} />
				<Route path='/orders/*' element={<OrdersPage />} />
				<Route path='/member-page/*' element={<UserPage />} />
				<Route path='/help' element={<HelpPage />} />
				<Route path='*' element={<HomePage saved={saved} onToggle={toggleSaved} />} />
			</Switch>
			<Footer />
			<AuthenticationModal />
		</ContextProvider>
	)
}
