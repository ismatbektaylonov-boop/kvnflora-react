import { useEffect, useState, type FormEvent } from 'react'
import { mediaUrl } from '../../../lib/config'
import type { Member } from '../../../lib/types/member'
import { memberService } from '../../services/MemberService'
import { apiMessage } from '../../services/api'
import ProfileAvatar from './ProfileAvatar'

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
		const form = event.currentTarget
		const input = new FormData(form)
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
			const photo = form.elements.namedItem('memberImage')
			if (photo instanceof HTMLInputElement) photo.value = ''
			setFile(null)
			setMessage('Your profile was saved.')
		} catch (error) {
			setError(apiMessage(error, 'Could not save your profile.'))
		} finally {
			setPending(false)
		}
	}

	return (
		<section className='flora-account-panel' id='profile-details' aria-labelledby='flora-profile-title'>
			<header className='flora-account-panel__header'>
				<h2 id='flora-profile-title'>Profile details</h2>
				<p>Keep your contact and delivery information up to date.</p>
			</header>
			<form
				className='flora-account-form'
				onSubmit={save}
				onReset={() => {
					setFile(null)
					setError('')
					setMessage('')
				}}
			>
				<fieldset disabled={pending}>
					<div className='flora-account-photo'>
						<ProfileAvatar name={member.memberNick} src={preview || mediaUrl(member.memberImage)} />
						<div>
							<label htmlFor='profile-photo'>Profile photo</label>
							<p id='profile-photo-help'>JPEG, PNG, or WebP, up to 5 MB.</p>
							<input
								id='profile-photo'
								name='memberImage'
								type='file'
								accept='image/jpeg,image/png,image/webp'
								aria-describedby='profile-photo-help'
								onChange={event => setFile(event.target.files?.[0] ?? null)}
							/>
						</div>
					</div>
					<div className='flora-account-fields'>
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
							Phone number
							<input
								name='memberPhone'
								type='tel'
								defaultValue={member.memberPhone}
								autoComplete='tel'
								required
							/>
						</label>
						<label className='flora-account-fields__wide'>
							Delivery address
							<input
								id='delivery-address'
								name='memberAddress'
								defaultValue={member.memberAddress ?? ''}
								autoComplete='street-address'
							/>
						</label>
						<label className='flora-account-fields__wide'>
							About you
							<textarea name='memberDesc' defaultValue={member.memberDesc ?? ''} rows={3} />
						</label>
					</div>
					<div className='flora-account-form__footer'>
						{error && <p role='alert'>{error}</p>}
						{message && <p role='status'>{message}</p>}
						<div className='flora-account-form__actions'>
							<button className='flora-button flora-customer-button--quiet' type='reset'>Cancel</button>
							<button className='flora-button' type='submit'>
								{pending ? 'Saving…' : 'Save profile'}
							</button>
						</div>
					</div>
				</fieldset>
			</form>
		</section>
	)
}
