import { Container } from '@mui/material'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { Stack } from '@mui/system'
import { NavLink } from 'react-router-dom'

export function HomeNavbar() {
	const authUser = null
	return (
		<div className='home-navbar'>
			<Container className='navbar-container'>
				<Stack className='menu'>
					<Box>
						<NavLink to='/'>
							<img
								className='brand-logo'
								src='/icons/burak.svg'
								style={{ width: '125px', height: '30px' }}
								alt='logo'
							></img>
						</NavLink>
					</Box>
					<Stack className='links'>
						<Box className={'hover-line'}>
							<NavLink to='/'>Home</NavLink>
						</Box>
						<Box className={'hover-line'}>
							<NavLink to='/products'>Products</NavLink>
						</Box>
						{authUser ? (
							<Box className={'hover-line'}>
								<NavLink to='/orders'>Orders</NavLink>
							</Box>
						) : null}
						{authUser ? (
							<Box className={'hover-line'}>
								<NavLink to='/member-page'>My Page</NavLink>
							</Box>
						) : null}
						<Box className={'hover-line'}>
							<NavLink to='/help'>Help</NavLink>
						</Box>

						{/* BASKET */}

						{!authUser ? (
							<Box>
								<Button
									className='login-button'
									variant='contained'
									style={{ background: '#3776CC', color: '#f8f8ff' }}
								>
									Login
								</Button>
							</Box>
						) : (
							<img
								style={{ width: '50px', height: '50px', borderRadius: '24px' }}
								src={'/icons/default-user.svg'}
								alt='user'
							/>
						)}
					</Stack>
				</Stack>

				<Stack>DETAIL</Stack>
			</Container>
		</div>
	)
}
