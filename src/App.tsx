import { Outlet, Route, Routes as Switch } from 'react-router-dom'
import './App.css'
import AuthenticationModal from './app/components/auth'
import Footer from './app/components/footer'
import { OtherNavbar } from './app/components/headers/OtherNavbar'
import ContextProvider from './app/context/ContextProvider'
import HelpPage from './app/screens/helpPage'
import HomePage from './app/screens/homePage'
import OrdersPage from './app/screens/ordersPage'
import ProductsPage from './app/screens/productsPage'
import UserPage from './app/screens/userPage'
import './css/footer.css'
import './css/index.css'
import './css/navbar.css'

function OtherPageLayout() {
	return (
		<>
			<OtherNavbar />
			<Outlet />
		</>
	)
}

export default function App() {
	return (
		<ContextProvider>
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
			<AuthenticationModal />
		</ContextProvider>
	)
}
