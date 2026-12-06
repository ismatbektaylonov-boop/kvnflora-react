import { useEffect, useState } from 'react'
import { apiMessage } from '../services/api'

export function useLoad(load: (signal: AbortSignal) => Promise<void>, fallback: string) {
	const [request, setRequest] = useState({ loading: true, error: '' })
	const [attempt, setAttempt] = useState(0)

	useEffect(() => {
		const controller = new AbortController()
		setRequest({ loading: true, error: '' })
		void load(controller.signal).then(
			() => { if (!controller.signal.aborted) setRequest({ loading: false, error: '' }) },
			(error: unknown) => {
				if (!controller.signal.aborted) setRequest({ loading: false, error: apiMessage(error, fallback) })
			},
		)
		return () => controller.abort()
	}, [attempt, fallback, load])

	return { ...request, retry: () => setAttempt((previous) => previous + 1) }
}
