import type { LoginInput, Member, MemberInput } from '../../lib/types/member'
import { ApiError, request } from './api'

type MemberResponse = { member: Member }
export type PublicMember = Pick<Member, '_id' | 'memberNick' | 'memberImage'>
export type StudioProfile = Pick<
	Member,
	'memberNick' | 'memberImage' | 'memberAddress' | 'memberDesc'
>

export default class MemberService {
	async getMember(signal?: AbortSignal) {
		try {
			const { member } = await request<MemberResponse>('/member/detail', {
				signal,
			})
			return member
		} catch (error) {
			if (error instanceof ApiError && error.status === 401) return null
			throw error
		}
	}

	getTopUsers(signal?: AbortSignal) {
		return request<PublicMember[]>('/member/top-users', { signal })
	}

	async getRestaurant(signal?: AbortSignal) {
		try {
			return await request<StudioProfile>('/member/restaurant', { signal })
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) return null
			throw error
		}
	}

	async login(body: LoginInput) {
		const { member } = await request<MemberResponse>('/member/login', {
			method: 'POST',
			body,
		})
		return member
	}

	async signup(body: MemberInput) {
		const { member } = await request<MemberResponse>('/member/signup', {
			method: 'POST',
			body,
		})
		return member
	}

	async updateMember(body: FormData) {
		const { member } = await request<MemberResponse>('/member/update', {
			method: 'POST',
			body,
		})
		return member
	}

	async logout() {
		await request<void>('/member/logout', { method: 'POST' })
	}
}

export const memberService = new MemberService()
