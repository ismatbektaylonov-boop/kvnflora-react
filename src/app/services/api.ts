import { serverApi } from '../../lib/config'

export class ApiError extends Error {
	constructor(public status: number, message: string) {
		super(message)
	}
}

type RequestOptions = {
	method?: 'GET' | 'POST'
	params?: object
	body?: unknown
	signal?: AbortSignal
}

export async function request<T>(path: string, { method = 'GET', params, body, signal }: RequestOptions = {}): Promise<T> {
	const search = new URLSearchParams()
	for (const [key, value] of Object.entries(params ?? {})) {
		if (value !== undefined) search.set(key, String(value))
	}
	const headers = new Headers({ Accept: 'application/json' })
	const isForm = body instanceof FormData
	if (body !== undefined && !isForm) headers.set('Content-Type', 'application/json')

	const controller = new AbortController()
	const cancel = () => controller.abort()
	if (signal?.aborted) cancel()
	else signal?.addEventListener('abort', cancel, { once: true })
	const timeout = setTimeout(cancel, 10000)

	try {
		const response = await fetch(`${serverApi}${path}${search.size ? `?${search}` : ''}`, {
			method,
			headers,
			body: isForm ? body : JSON.stringify(body),
			signal: controller.signal,
		})
		if (response.status === 204) return undefined as T
		const json = response.headers.get('content-type')?.includes('application/json')
		if (!response.ok) {
			const data: { message?: unknown } | null = json ? await response.json().catch(() => null) : null
			throw new ApiError(response.status, typeof data?.message === 'string' ? data.message : '')
		}
		if (!json) throw new Error('Flora returned an unexpected response')
		return await response.json() as T
	} finally {
		clearTimeout(timeout)
		signal?.removeEventListener('abort', cancel)
	}
}

export function apiMessage(error: unknown, fallback: string): string {
	return error instanceof ApiError && error.message.trim() ? error.message : fallback
}
