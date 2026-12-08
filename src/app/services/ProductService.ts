import type { Product, ProductInquiry } from '../../lib/types/product'
import { request } from './api'

export default class ProductService {
	getProducts(params: ProductInquiry, signal?: AbortSignal) {
		return request<Product[]>('/product/all', { params, signal })
	}

	getSignatureProducts(signal?: AbortSignal) {
		return request<Product[]>('/product/signature', { signal })
	}

	async getCatalog(filters: Pick<ProductInquiry, 'search' | 'productCollection'>, signal: AbortSignal) {
		const limit = 100
		const products = new Map<string, Product>()
		// The catalog API returns paginated lists without a total or price filters.
		for (let page = 1; ; page++) {
			const batch = await this.getProducts({ ...filters, page, limit }, signal)
			for (const product of batch) products.set(product._id, product)
			if (batch.length < limit) return [...products.values()]
		}
	}

	getProduct(id: string, signal?: AbortSignal) {
		return request<Product>(`/product/${encodeURIComponent(id)}`, { signal })
	}
}

export const productService = new ProductService()
