import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../css/userPage.css'
import { AuthenticationForm } from '../../components/auth'
import { useGlobals, type AuthMode } from '../../hooks/useGlobals'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'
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
		<main className='flora-main' id='main-content' tabIndex={-1}>
			<div className='flora-content flora-shell'>
				<h1>My Account</h1>
				{authLoading ? (
					<p role='status'>Checking your session…</p>
				) : authMember ? (
					<>
						<Settings
							key={authMember._id}
							member={authMember}
							onUpdate={setAuthMember}
						/>
						<div className='flora-actions'>
							<Link className='flora-text-link' to='/orders'>
								My Orders
							</Link>
							<Link className='flora-text-link' to='/favorites'>
								Favorites
							</Link>
							<button
								className='flora-button'
								type='button'
								disabled={signingOut}
								onClick={signOut}
							>
								{signingOut ? 'Signing out…' : 'Sign out'}
							</button>
						</div>
						{error && <p role='alert'>{error}</p>}
					</>
				) : (
					<>
						{authError && <p role='alert'>{authError}</p>}
						<div className='flora-account-panel'>
							<AuthenticationForm
								mode={mode}
								onMode={setMode}
								onAuth={setAuthMember}
							/>
						</div>
					</>
				)}
			</div>
		</main>
	)
}
