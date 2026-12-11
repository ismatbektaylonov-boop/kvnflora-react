import { useEffect, useRef } from 'react'
import { Route, Routes as Switch, useLocation, useNavigationType } from 'react-router-dom'
import './App.css'
import './css/home.css'
import AuthenticationModal from './app/components/auth'
import Footer from './app/components/footer'
import { SiteNavbar } from './app/components/headers/SiteNavbar'
import ContextProvider from './app/context/ContextProvider'
import FavoritesPage from './app/screens/favoritesPage'
import HelpPage from './app/screens/helpPage'
import HomePage from './app/screens/homePage'
import OrdersPage from './app/screens/ordersPage'
import ProductsPage from './app/screens/productsPage'
import UserPage from './app/screens/userPage'
import './css/footer.css'
import './css/index.css'
import './css/navbar.css'
import './css/bag.css'

export default function App() {
	const { pathname, hash, key } = useLocation()
	const navigationType = useNavigationType()
	const previousPath = useRef(pathname)

	useEffect(() => {
		const pageChanged = previousPath.current !== pathname
		previousPath.current = pathname
		if (hash) {
			document.getElementById(hash.slice(1))?.scrollIntoView?.({ block: 'start' })
		} else if (pageChanged && navigationType !== 'POP' && document.scrollingElement) {
			document.scrollingElement.scrollTop = 0
		}
	}, [pathname, hash, key, navigationType])

	return (
		<ContextProvider>
			<SiteNavbar />
			<Switch>
				<Route path='/products/*' element={<ProductsPage />} />
				<Route path='/favorites' element={<FavoritesPage />} />
				<Route path='/orders/*' element={<OrdersPage />} />
				<Route path='/member-page/*' element={<UserPage />} />
				<Route path='/help' element={<HelpPage />} />
				<Route path='*' element={<HomePage />} />
			</Switch>
			<Footer />
			<AuthenticationModal />
		</ContextProvider>
	)
}
