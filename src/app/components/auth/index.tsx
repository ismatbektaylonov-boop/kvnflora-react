import Close from '@mui/icons-material/Close'
import LockOutlined from '@mui/icons-material/LockOutlined'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import PhoneIphoneOutlined from '@mui/icons-material/PhoneIphoneOutlined'
import Dialog from '@mui/material/Dialog'
import { useId, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import '../../../css/auth.css'
import type { Member } from '../../../lib/types/member'
import { useGlobals, type AuthMode } from '../../hooks/useGlobals'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'

function AuthField({
	label,
	icon,
	...input
}: Pick<ComponentProps<'input'>, 'name' | 'autoComplete' | 'type'> & {
	label: string
	icon: ReactNode
}) {
	return (
		<label className='flora-auth-field'>
			<span>{label}</span>
			{icon}
			<input {...input} className='flora-auth-field__input' required />
		</label>
	)
}

export function AuthenticationForm({
	mode,
	onMode,
	onAuth,
	titleId,
	onClose,
}: {
	mode: AuthMode
	onMode: (mode: AuthMode) => void
	onAuth: (member: Member) => void
	titleId?: string
	onClose?: () => void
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
		<div className='flora-auth'>
			<div className='flora-auth__brand-panel'>
				<div className='flora-brand flora-auth__wordmark'>
					<img src={`${import.meta.env.BASE_URL}icons/kvnflora-mark.png`} width={40} height={40} alt='' />
					<span>KvnFlora</span>
				</div>
				<div className='flora-auth__brand-copy'>
					<p>Keep your favorites close.</p>
					<p>Save the bouquets you love and find your orders in one place.</p>
				</div>
			</div>
			<div className='flora-auth__content'>
				{onClose && (
					<button
						type='button'
						className='flora-icon-button flora-auth__close'
						aria-label='Close account dialog'
						onClick={onClose}
					>
						<Close />
					</button>
				)}
				<p className='flora-auth__eyebrow'>KvnFlora Account</p>
				<h2 id={titleId}>{signup ? 'Create an Account' : 'Sign In'}</h2>
				<form className='flora-auth__form' key={mode} onSubmit={submit}>
					<AuthField
						label='Name'
						name='memberNick'
						icon={<PersonOutlined />}
						autoComplete='username'
					/>
					{signup && (
						<AuthField
							label='Phone'
							name='memberPhone'
							icon={<PhoneIphoneOutlined />}
							type='tel'
							autoComplete='tel'
						/>
					)}
					<AuthField
						label='Password'
						name='memberPassword'
						icon={<LockOutlined />}
						type='password'
						autoComplete={signup ? 'new-password' : 'current-password'}
					/>
					{error && <p className='flora-auth__error' role='alert'>{error}</p>}
					<button className='flora-button flora-auth__submit' type='submit' disabled={pending}>
						{pending ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}
					</button>
				</form>
				<p className='flora-auth__switch'>
					{signup && 'Already have an account? '}
					<button
						type='button'
						disabled={pending}
						onClick={() => {
							setError('')
							onMode(signup ? 'login' : 'signup')
						}}
					>
						{signup ? 'Sign in' : 'Create a KvnFlora account'}
					</button>
				</p>
			</div>
		</div>
	)
}

export default function AuthenticationModal() {
	const { authDialog, setAuthDialog, setAuthMember } = useGlobals()
	const titleId = useId()

	return (
		<Dialog
			className='flora-auth-modal'
			open={authDialog !== null}
			onClose={() => setAuthDialog(null)}
			aria-labelledby={titleId}
			maxWidth='md'
			fullWidth
		>
			{authDialog && (
				<AuthenticationForm
					titleId={titleId}
					mode={authDialog}
					onMode={setAuthDialog}
					onClose={() => setAuthDialog(null)}
					onAuth={member => {
						setAuthMember(member)
						setAuthDialog(null)
					}}
				/>
			)}
		</Dialog>
	)
}
