import { Box, Container, Stack } from '@mui/material'
import Popover from '@mui/material/Popover'
import { useId, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { mediaUrl } from '../../../lib/config'
import { useGlobals } from '../../hooks/useGlobals'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'
import Basket from './Basket'

export function OtherNavbar() {
	const { authMember, authLoading, setAuthMember, setAuthDialog } = useGlobals()
	const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
	const [pending, setPending] = useState(false)
	const [error, setError] = useState('')
	const menuId = useId()

	async function signOut() {
		setPending(true)
		setError('')
		try {
			await memberService.logout()
			setAnchor(null)
			setAuthMember(null)
		} catch (error) {
			setError(apiMessage(error, 'Could not sign out.'))
		} finally {
			setPending(false)
		}
	}

	return (
		<header className='other-navbar'>
			<Container className='navbar-container'>
				<Stack className='menu'>
					<NavLink className='flora-brand' to='/' end>
						<img
							className='brand-logo'
							src={`${import.meta.env.BASE_URL}icons/kvnflora-logo.png`}
							alt=''
						/>
						KvnFlora
					</NavLink>
					<Stack component='nav' aria-label='Main navigation' className='links'>
						<Box className='hover-line'>
							<NavLink to='/' end>
								Home
							</NavLink>
						</Box>
						<Box className='hover-line'>
							<NavLink to='/products'>Products</NavLink>
						</Box>
						{authMember && (
							<>
								<Box className='hover-line'>
									<NavLink to='/orders'>Orders</NavLink>
								</Box>
								<Box className='hover-line'>
									<NavLink to='/member-page'>My Page</NavLink>
								</Box>
							</>
						)}
						<Box className='hover-line'>
							<NavLink to='/help'>Help</NavLink>
						</Box>
						<Basket />
						{authMember ? (
							<button
								type='button'
								className='flora-icon-button'
								aria-label='Account menu'
								aria-haspopup='dialog'
								aria-controls={anchor ? menuId : undefined}
								aria-expanded={Boolean(anchor)}
								onClick={event => setAnchor(event.currentTarget)}
							>
								<img
									className='user-avatar'
									src={
										mediaUrl(authMember.memberImage) ??
										`${import.meta.env.BASE_URL}icons/default-user.png`
									}
									alt=''
								/>
							</button>
						) : (
							<button
								type='button'
								className='login-button'
								disabled={authLoading}
								onClick={() => setAuthDialog('login')}
							>
								Login
							</button>
						)}
						<Popover
							anchorEl={anchor}
							open={Boolean(anchor)}
							onClose={() => {
								if (!pending) setAnchor(null)
							}}
							anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
							transformOrigin={{ vertical: 'top', horizontal: 'right' }}
							slotProps={{
								paper: {
									id: menuId,
									className: 'flora-basket',
									role: 'dialog',
									'aria-label': 'Account actions',
								},
							}}
						>
							<button
								type='button'
								className='flora-button'
								disabled={pending}
								onClick={signOut}
							>
								{pending ? 'Signing out…' : 'Sign out'}
							</button>
							{error && <p role='alert'>{error}</p>}
						</Popover>
					</Stack>
				</Stack>
			</Container>
		</header>
	)
}
