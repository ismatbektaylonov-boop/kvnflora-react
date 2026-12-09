import { useState } from 'react'

export default function ProfileAvatar({ name, src }: { name: string; src?: string }) {
	const [failedSrc, setFailedSrc] = useState<string>()
	const initials = name.trim().split(/\s+/, 2)
		.map(part => Array.from(part)[0])
		.join('').toUpperCase()

	return (
		<span className='flora-profile-avatar' aria-hidden='true'>
			{src && src !== failedSrc ? (
				<img src={src} alt='' onError={() => setFailedSrc(src)} />
			) : initials}
		</span>
	)
}
