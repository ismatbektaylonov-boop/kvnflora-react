import Close from '@mui/icons-material/Close'
import Dialog from '@mui/material/Dialog'
import { useId, useState, type FormEvent } from 'react'
import type { Member } from '../../../lib/types/member'
import { useGlobals, type AuthMode } from '../../hooks/useGlobals'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'

export function AuthenticationForm({
	mode,
	onMode,
	onAuth,
	titleId,
}: {
	mode: AuthMode
	onMode: (mode: AuthMode) => void
	onAuth: (member: Member) => void
	titleId?: string
}) {
	const [pending, setPending] = useState(false)
	const [error, setError] = useState('')
	const signup = mode === 'signup'

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const fields = new FormData(event.currentTarget)
		const input = {
			memberNick: String(fields.get('memberNick') ?? '').trim(),
			memberPassword: String(fields.get('memberPassword') ?? ''),
		}
		setPending(true)
		setError('')
		try {
			const member = signup
				? await memberService.signup({
						...input,
						memberPhone: String(fields.get('memberPhone') ?? '').trim(),
					})
				: await memberService.login(input)
			onAuth(member)
		} catch (error) {
			setError(
				apiMessage(
					error,
					signup ? 'Could not create your account.' : 'Could not sign in.',
				),
			)
		} finally {
			setPending(false)
		}
	}

	return (
		<>
			<h2 id={titleId}>{signup ? 'Create an Account' : 'Sign In'}</h2>
			<form className='flora-form' key={mode} onSubmit={submit}>
				<label>
					Name
					<input name='memberNick' autoComplete='username' required />
				</label>
				{signup && (
					<label>
						Phone
						<input name='memberPhone' type='tel' autoComplete='tel' required />
					</label>
				)}
				<label>
					Password
					<input
						name='memberPassword'
						type='password'
						autoComplete={signup ? 'new-password' : 'current-password'}
						required
					/>
				</label>
				{error && <p role='alert'>{error}</p>}
				<button className='flora-button' type='submit' disabled={pending}>
					{pending ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}
				</button>
			</form>
			<button
				className='flora-text-link'
				type='button'
				disabled={pending}
				onClick={() => {
					setError('')
					onMode(signup ? 'login' : 'signup')
				}}
			>
				{signup
					? 'Already have an account? Sign in'
					: 'Create a KvnFlora account'}
			</button>
		</>
	)
}

export default function AuthenticationModal() {
	const { authDialog, setAuthDialog, setAuthMember } = useGlobals()
	const titleId = useId()

	return (
		<Dialog
			open={authDialog !== null}
			onClose={() => setAuthDialog(null)}
			aria-labelledby={titleId}
			maxWidth='xs'
			fullWidth
		>
			{authDialog && (
				<div className='flora-main flora-account-panel flora-auth-dialog'>
					<button
						type='button'
						className='flora-icon-button flora-auth-close'
						aria-label='Close account dialog'
						onClick={() => setAuthDialog(null)}
					>
						<Close />
					</button>
					<AuthenticationForm
						titleId={titleId}
						mode={authDialog}
						onMode={setAuthDialog}
						onAuth={member => {
							setAuthMember(member)
							setAuthDialog(null)
						}}
					/>
				</div>
			)}
		</Dialog>
	)
}
