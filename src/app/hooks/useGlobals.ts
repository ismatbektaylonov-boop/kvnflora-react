import { createContext, useContext } from 'react'
import type { Member } from '../../lib/types/member'
import type useBasket from './useBasket'

export type AuthMode = 'login' | 'signup'

interface GlobalInterface {
	authMember: Member | null
	authLoading: boolean
	authError: string
	setAuthMember: (member: Member | null) => void
	authDialog: AuthMode | null
	setAuthDialog: (mode: AuthMode | null) => void
	basket: ReturnType<typeof useBasket>
	favoriteIds: string[]
	toggleFavorite: (productId: string) => void
	placingOrder: boolean
	placeOrder: () => Promise<boolean>
}

export const GlobalContext = createContext<GlobalInterface | undefined>(
	undefined,
)

export function useGlobals() {
	const context = useContext(GlobalContext)
	if (!context) throw new Error('useGlobals requires ContextProvider')
	return context
}
