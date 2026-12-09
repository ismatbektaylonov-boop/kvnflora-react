import { useEffect, useState } from 'react'
import { mediaUrl } from '../../../lib/config'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { memberService } from '../../services/MemberService'
import { selectTopUsers } from './selector'
import { setTopUsers } from './slice'

function MemberAvatar({ name, src }: { name: string; src?: string }) {
	const [imageFailed, setImageFailed] = useState(false)
	const initials = name.trim().split(/\s+/, 2)
		.map(word => Array.from(word)[0])
		.join('').toUpperCase()

	return (
		<span className='flora-community__avatar' aria-hidden='true'>
			{src && !imageFailed ? (
				<img
					src={src}
					alt=''
					width={168}
					height={168}
					loading='lazy'
					onError={() => setImageFailed(true)}
				/>
			) : initials}
		</span>
	)
}

export default function ActiveUsers() {
	const dispatch = useAppDispatch()
	const members = useAppSelector(selectTopUsers)

	useEffect(() => {
		const controller = new AbortController()
		void memberService.getTopUsers(controller.signal).then(
			result => {
				if (!controller.signal.aborted)
					dispatch(setTopUsers(result.slice(0, 4)))
			},
			() => {
				if (!controller.signal.aborted) dispatch(setTopUsers([]))
			},
		)
		return () => controller.abort()
	}, [dispatch])

	if (!members.length) return null
	return (
		<section
			className='flora-community flora-collections flora-shell'
			aria-labelledby='flora-community-title'
		>
			<div className='flora-community__heading'>
				<h2 id='flora-community-title'>KvnFlora Community</h2>
				<p>Celebrating those who share our love for nature.</p>
			</div>
			<ol className='flora-community__members' role='list'>
				{members.map((member, index) => {
					const imageSrc = mediaUrl(member.memberImage)
					return (
						<li className='flora-community__member' key={member._id}>
							<div className='flora-community__portrait'>
								<MemberAvatar key={imageSrc} name={member.memberNick} src={imageSrc} />
								<span className='flora-community__rank'>#{String(index + 1).padStart(2, '0')}</span>
							</div>
							<h3>{member.memberNick}</h3>
							<p>Top Member</p>
						</li>
					)
				})}
			</ol>
		</section>
	)
}
