import { Outlet, Route, Routes as Switch } from 'react-router-dom'
import './App.css'
import Footer from './app/components/footer'
import { OtherNavbar } from './app/components/headers/OtherNavbar'
import HelpPage from './app/screens/helpPage'
import HomePage from './app/screens/homePage'
import OrdersPage from './app/screens/ordersPage'
import ProductsPage from './app/screens/productsPage'
import UserPage from './app/screens/userPage'
import './css/navbar.css'
import './css/footer.css'

function OtherPageLayout() {
	return (
		<>
			<OtherNavbar />
			<Outlet />
		</>
	)
}

function App() {
	return (
		<>
			<Switch>
				<Route element={<OtherPageLayout />}>
					<Route path='/products/*' element={<ProductsPage />} />
					<Route path='/orders/*' element={<OrdersPage />} />
					<Route path='/member-page/*' element={<UserPage />} />
					<Route path='/help' element={<HelpPage />} />
				</Route>
				<Route path='*' element={<HomePage />} />
			</Switch>
			<Footer />
		</>
	)
}

export default App
