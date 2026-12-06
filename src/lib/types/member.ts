import { MemberStatus, MemberType } from '../enums/member.enum'

export interface Member {
	_id: string
	memberType: MemberType
	memberStatus?: MemberStatus
	memberNick: string
	memberPhone: string
	memberPassword?: string
	memberAddress?: string | null
	memberDesc?: string | null
	memberImage?: string | null
	memberPoints: number
	createdAt: string
	updatedAt: string
}

export interface MemberInput {
	memberType?: MemberType
	memberStatus?: MemberStatus
	memberNick: string
	memberPhone: string
	memberPassword: string
	memberAddress?: string
	memberDesc?: string
	memberImage?: string
	memberPoints?: number
}

export interface MemberUpdateInput {
	memberNick?: string
	memberPhone?: string
	memberPassword?: string
	memberAddress?: string
	memberDesc?: string
	memberImage?: string
	memberPoints?: number
}

export interface LoginInput {
	memberNick: string
	memberPassword: string
}
