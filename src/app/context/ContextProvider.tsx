import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Member } from '../../lib/types/member'
import useBasket from '../hooks/useBasket'
import { GlobalContext, type AuthMode } from '../hooks/useGlobals'
import { useProductFavorites } from '../hooks/useProductFavorites'
import { memberService } from '../services/MemberService'
import { orderService } from '../services/OrderService'

export default function ContextProvider({ children }: { children: ReactNode }) {
	const [authMember, setMember] = useState<Member | null>(null)
	const [authLoading, setAuthLoading] = useState(true)
	const [authError, setAuthError] = useState('')
	const [authDialog, setAuthDialog] = useState<AuthMode | null>(null)
	const [placingOrder, setPlacingOrder] = useState(false)
	const orderInFlight = useRef(false)
	const basket = useBasket()
	const { favoriteIds, toggleFavorite } = useProductFavorites(authMember?._id)

	useEffect(() => {
		const request = new AbortController()
		void memberService
			.getMember(request.signal)
			.then(member => {
				if (!request.signal.aborted) setMember(member)
			})
			.catch(() => {
				if (!request.signal.aborted)
					setAuthError('Could not check your session.')
			})
			.finally(() => {
				if (!request.signal.aborted) setAuthLoading(false)
			})
		return () => request.abort()
	}, [])

	function setAuthMember(member: Member | null) {
		setMember(member)
		setAuthError('')
	}

	async function placeOrder() {
		const ordered = basket.cartItems
		if (!authMember || !ordered.length || orderInFlight.current) return false
		orderInFlight.current = true
		setPlacingOrder(true)
		try {
			await orderService.createOrder(
				ordered.map(item => ({
					productId: item._id,
					itemQuantity: item.quantity,
				})),
			)
			basket.removeOrdered(ordered)
			return true
		} finally {
			orderInFlight.current = false
			setPlacingOrder(false)
		}
	}

	return (
		<GlobalContext.Provider
			value={{
				authMember,
				authLoading,
				authError,
				setAuthMember,
				authDialog,
				setAuthDialog,
				basket,
				favoriteIds,
				toggleFavorite,
				placingOrder,
				placeOrder,
			}}
		>
			{children}
		</GlobalContext.Provider>
	)
}
