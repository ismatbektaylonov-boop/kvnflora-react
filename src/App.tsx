import { Route, Routes as Switch, useLocation } from 'react-router-dom'
import './css/footer.css'
import './App.css'
import Footer from './app/components/footer'
import { HomeNavbar } from './app/components/headers/HomeNavbar'
import { OtherNavbar } from './app/components/headers/OtherNavbar'
import HelpPage from './app/screens/helpPage'
import HomePage from './app/screens/homePage'
import OrdersPage from './app/screens/ordersPage'
import ProductsPage from './app/screens/productsPage'
import UserPage from './app/screens/userPage'
import './css/navbar.css'

function App() {
	const location = useLocation()
	console.log(location)
	return (
		<>
			{location.pathname === '/' ? <HomeNavbar /> : <OtherNavbar />}

			<Switch>
				<Route path='/products/*' element={<ProductsPage />} />
				<Route path='/orders/*' element={<OrdersPage />} />
				<Route path='/member-page/*' element={<UserPage />} />
				<Route path='/help' element={<HelpPage />} />
				<Route path='*' element={<HomePage />} />
			</Switch>
			<Footer />
		</>
	)
}

export default App
