import { Link, Route, Routes as Switch } from 'react-router-dom'
import './App.css'
import { HomePage } from './app/screens/homePage'
import { OrdersPage } from './app/screens/ordersPage'
import { ProductsPage } from './app/screens/productsPage'
import { UserPage } from './app/screens/userPage'

function App() {
	return (
		<div>
			<nav>
				<ul>
					<li>
						<Link to='/'>HomePage</Link>
					</li>
					<li>
						<Link to='/products'>ProductsPage</Link>
					</li>
					<li>
						<Link to='/orders'>OrdersPage</Link>
					</li>
					<li>
						<Link to='/member-page'>UsersPage</Link>
					</li>
				</ul>
			</nav>

			<Switch>
				<Route path='/products/*' element={<ProductsPage />} />
				<Route path='/orders/*' element={<OrdersPage />} />
				<Route path='/member-page/*' element={<UserPage />} />
				<Route path='*' element={<HomePage />} />
			</Switch>
		</div>
	)
}

export default App
