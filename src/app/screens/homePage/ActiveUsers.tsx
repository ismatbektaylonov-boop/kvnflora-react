import { useEffect } from 'react'
import { mediaUrl } from '../../../lib/config'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { memberService } from '../../services/MemberService'
import { selectTopUsers } from './selector'
import { setTopUsers } from './slice'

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
			className='flora-collections flora-shell'
			aria-labelledby='flora-community-title'
		>
			<div className='flora-section-heading'>
				<h2 id='flora-community-title'>KvnFlora Community</h2>
			</div>
			<ul className='flora-community'>
				{members.map(member => (
					<li key={member._id}>
						<img
							src={
								mediaUrl(member.memberImage) ??
								`${import.meta.env.BASE_URL}icons/default-user.png`
							}
							alt=''
							loading='lazy'
							width='48'
							height='48'
						/>
						{member.memberNick}
					</li>
				))}
			</ul>
		</section>
	)
}
