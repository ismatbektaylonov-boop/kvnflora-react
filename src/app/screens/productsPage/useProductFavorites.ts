import { useEffect, useState } from 'react'

function readFavorites(storageKey: string | null): string[] {
	if (!storageKey) return []
	try {
		const stored: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]')
		return Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : []
	} catch {
		return []
	}
}

export function useProductFavorites(memberId?: string) {
	const storageKey = memberId ? `kvnflora.saved-products.${memberId}` : null
	const [favorites, setFavorites] = useState(() => ({
		key: storageKey,
		ids: readFavorites(storageKey),
	}))
	const favoriteIds = favorites.key === storageKey ? favorites.ids : readFavorites(storageKey)

	useEffect(() => {
		setFavorites({ key: storageKey, ids: readFavorites(storageKey) })
		if (!storageKey) return

		function syncFavorites(event: StorageEvent) {
			if (event.key === storageKey || event.key === null) {
				setFavorites({ key: storageKey, ids: readFavorites(storageKey) })
			}
		}
		window.addEventListener('storage', syncFavorites)
		return () => window.removeEventListener('storage', syncFavorites)
	}, [storageKey])

	function toggleFavorite(productId: string) {
		if (!storageKey) return

		const next = favoriteIds.includes(productId)
			? favoriteIds.filter(id => id !== productId)
			: [...favoriteIds, productId]
		setFavorites({ key: storageKey, ids: next })
		try {
			window.localStorage.setItem(storageKey, JSON.stringify(next))
		} catch {
			// Favorites remain usable while the catalog is open.
		}
	}

	return { favoriteIds, toggleFavorite }
}
