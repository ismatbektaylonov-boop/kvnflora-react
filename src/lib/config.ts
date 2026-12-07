export const serverApi = '/api'
export const freeDeliveryMinimumCents = 10000

const prices = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const formatPrice = (price: number) => prices.format(price)

export function mediaUrl(path?: string | null) {
	const relativePath = path?.replaceAll('\\', '/').replace(/^\/+/, '').replace(/^api\//, '')
	return relativePath && /^uploads\/(members|products)\/[\w-]+\.(jpe?g|png|webp)$/i.test(relativePath)
		? `${serverApi}/${relativePath}`
		: undefined
}

export const Messages = {
	error1: 'Something went wrong!',
	error2: 'Please sign in first.',
	error3: 'Please complete all fields.',
	error4: 'Message is empty!',
	error5: 'Choose a JPEG, PNG, or WebP image.',
}
