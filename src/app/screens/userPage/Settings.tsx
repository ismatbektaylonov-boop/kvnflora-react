import { useEffect, useState, type FormEvent } from 'react'
import { mediaUrl } from '../../../lib/config'
import type { Member } from '../../../lib/types/member'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'

const defaultAvatar = `${import.meta.env.BASE_URL}icons/default-user.png`

export default function Settings({
	member,
	onUpdate,
}: {
	member: Member
	onUpdate: (member: Member) => void
}) {
	const [pending, setPending] = useState(false)
	const [message, setMessage] = useState('')
	const [error, setError] = useState('')
	const [file, setFile] = useState<File | null>(null)
	const [preview, setPreview] = useState('')

	useEffect(() => {
		if (!file) {
			setPreview('')
			return
		}
		const url = URL.createObjectURL(file)
		setPreview(url)
		return () => URL.revokeObjectURL(url)
	}, [file])

	async function save(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const input = new FormData(event.currentTarget)
		if (!file) input.delete('memberImage')
		if (file && file.size > 5 * 1024 * 1024) {
			setError('Choose an image smaller than 5 MB.')
			setMessage('')
			return
		}
		setPending(true)
		setError('')
		setMessage('')
		try {
			onUpdate(await memberService.updateMember(input))
			setMessage('Your profile was saved.')
		} catch (error) {
			setError(apiMessage(error, 'Could not save your profile.'))
		} finally {
			setPending(false)
		}
	}

	return (
		<div className='flora-account-panel'>
			<h2>Profile</h2>
			<img
				className='flora-account-avatar'
				src={preview || mediaUrl(member.memberImage) || defaultAvatar}
				alt=''
				onError={event => {
					if (!event.currentTarget.src.endsWith(defaultAvatar))
						event.currentTarget.src = defaultAvatar
				}}
			/>
			<form className='flora-form' onSubmit={save}>
				<label>
					Name
					<input
						name='memberNick'
						defaultValue={member.memberNick}
						autoComplete='username'
						required
					/>
				</label>
				<label>
					Phone
					<input
						name='memberPhone'
						type='tel'
						defaultValue={member.memberPhone}
						autoComplete='tel'
						required
					/>
				</label>
				<label>
					Address
					<input
						name='memberAddress'
						defaultValue={member.memberAddress ?? ''}
						autoComplete='street-address'
					/>
				</label>
				<label>
					About you
					<textarea
						name='memberDesc'
						defaultValue={member.memberDesc ?? ''}
						rows={3}
					/>
				</label>
				<label>
					Profile photo
					<input
						name='memberImage'
						type='file'
						accept='image/jpeg,image/png,image/webp'
						onChange={event => setFile(event.target.files?.[0] ?? null)}
					/>
				</label>
				{error && <p role='alert'>{error}</p>}
				{message && <p role='status'>{message}</p>}
				<button className='flora-button' type='submit' disabled={pending}>
					{pending ? 'Saving…' : 'Save profile'}
				</button>
			</form>
		</div>
	)
}
