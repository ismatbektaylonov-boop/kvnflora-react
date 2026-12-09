import FavoriteBorder from '@mui/icons-material/FavoriteBorder'
import HelpOutlined from '@mui/icons-material/HelpOutlined'
import LogoutOutlined from '@mui/icons-material/LogoutOutlined'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../css/customer-pages.css'
import '../../../css/userPage.css'
import { mediaUrl } from '../../../lib/config'
import { AuthenticationForm } from '../../components/auth'
import { useGlobals, type AuthMode } from '../../hooks/useGlobals'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'
import ProfileAvatar from './ProfileAvatar'
import Settings from './Settings'

export default function UserPage() {
	const { authMember, authLoading, authError, setAuthMember } = useGlobals()
	const [mode, setMode] = useState<AuthMode>('login')
	const [signingOut, setSigningOut] = useState(false)
	const [error, setError] = useState('')

	async function signOut() {
		setSigningOut(true)
		setError('')
		try {
			await memberService.logout()
			setAuthMember(null)
		} catch (error) {
			setError(apiMessage(error, 'Could not sign out.'))
		} finally {
			setSigningOut(false)
		}
	}

	return (
		<main className='flora-main flora-customer-page flora-account-page' id='main-content' tabIndex={-1}>
			<div className='flora-content flora-shell flora-customer-content'>
				<header className='flora-customer-intro flora-account-intro'>
					<h1 className='flora-customer-title'>My Account</h1>
					{authMember && <p>Manage your profile, delivery details, and saved flowers.</p>}
				</header>
				{authLoading ? (
					<p role='status'>Checking your session…</p>
				) : authMember ? (
					<div className='flora-account-layout'>
						<aside className='flora-account-sidebar' aria-label='Account overview'>
							<div className='flora-customer-identity'>
								<ProfileAvatar name={authMember.memberNick} src={mediaUrl(authMember.memberImage)} key={authMember._id} />
								<div>
									<h2>{authMember.memberNick}</h2>
									<p>{authMember.memberPhone}</p>
								</div>
							</div>
							<nav className='flora-account-nav' aria-label='Account navigation'>
								<Link to='#profile-details' aria-current='location'>
									<PersonOutlined /> Profile details
								</Link>
								<Link to='/orders'><ReceiptLongOutlined /> My Orders</Link>
								<Link to='/favorites'><FavoriteBorder /> Favorites</Link>
								<Link to='/help'><HelpOutlined /> Customer care</Link>
							</nav>
							<div className='flora-account-membership'>
								<p>KvnFlora member</p>
								{Number.isFinite(authMember.memberPoints) && (
									<strong>
										{authMember.memberPoints.toLocaleString()} {authMember.memberPoints === 1 ? 'point' : 'points'}
									</strong>
								)}
							</div>
							<div className='flora-account-signout'>
								<button type='button' disabled={signingOut} onClick={signOut}>
									<LogoutOutlined />
									{signingOut ? 'Signing out…' : 'Sign out'}
								</button>
								{error && <p role='alert'>{error}</p>}
							</div>
						</aside>
						<Settings
							key={authMember._id}
							member={authMember}
							onUpdate={setAuthMember}
						/>
					</div>
				) : (
					<>
						{authError && <p role='alert'>{authError}</p>}
						<AuthenticationForm mode={mode} onMode={setMode} onAuth={setAuthMember} />
					</>
				)}
			</div>
		</main>
	)
}
