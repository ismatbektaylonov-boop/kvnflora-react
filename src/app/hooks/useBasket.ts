import { useEffect, useState } from 'react'
import type { CartItem } from '../../lib/types/search'

const storageKey = 'kvnflora.basket'

function readBasket(): CartItem[] {
	for (const key of [storageKey, 'cartData']) {
		try {
			const items: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
			if (Array.isArray(items)) {
				return items.filter(
					(item): item is CartItem =>
						item &&
						typeof item._id === 'string' &&
						typeof item.name === 'string' &&
						typeof item.image === 'string' &&
						Number.isFinite(item.price) &&
						item.price >= 0 &&
						Number.isSafeInteger(item.quantity) &&
						item.quantity > 0,
				)
			}
		} catch {
			// The legacy key may still contain a usable bag.
		}
	}
	return []
}

export default function useBasket() {
	const [cartItems, setItems] = useState(readBasket)

	useEffect(() => {
		try {
			localStorage.setItem(storageKey, JSON.stringify(cartItems))
		} catch {
			// The bag remains available for the current visit.
		}
	}, [cartItems])

	function onAdd(item: CartItem) {
		setItems(items => {
			const existing = items.find(current => current._id === item._id)
			const stock = item.stock ?? existing?.stock
			const quantity = Math.min(
				(existing?.quantity ?? 0) + item.quantity,
				stock ?? Infinity,
			)
			if (quantity < 1) return items
			const next = { ...item, quantity, stock }
			return existing
				? items.map(current => (current._id === item._id ? next : current))
				: [...items, next]
		})
	}

	function removeOrdered(ordered: CartItem[]) {
		const quantities = new Map(ordered.map(item => [item._id, item.quantity]))
		setItems(items =>
			items
				.map(item => ({
					...item,
					quantity: item.quantity - (quantities.get(item._id) ?? 0),
				}))
				.filter(item => item.quantity > 0),
		)
	}

	return {
		cartItems,
		onAdd,
		onRemove: (item: CartItem) => removeOrdered([{ ...item, quantity: 1 }]),
		onDelete: (item: CartItem) =>
			setItems(items => items.filter(current => current._id !== item._id)),
		onDeleteAll: () => setItems([]),
		removeOrdered,
	}
}
