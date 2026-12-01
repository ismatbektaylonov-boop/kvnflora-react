import { Link, Route, Routes as Switch } from 'react-router-dom'
import './App.css'
import { About } from './app/screens/About'
import { Users } from './app/screens/User'

function App() {
	return (
		<div>
			<nav>
				<ul>
					<li>
						<Link to='/'>Home</Link>
					</li>
					<li>
						<Link to='/about'>About</Link>
					</li>
					<li>
						<Link to='/users'>Users</Link>
					</li>
				</ul>
			</nav>

			<Switch>
				<Route path='/about/*' element={<About />} />
				<Route path='/users/*' element={<Users />} />
				<Route path='*' element={<Home />} />
			</Switch>
		</div>
	)
}

function Home() {
	return <h2>Home</h2>
}

export default App
