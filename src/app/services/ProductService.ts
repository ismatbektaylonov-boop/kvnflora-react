import type { Product, ProductInquiry } from '../../lib/types/product'
import { request } from './api'

export default class ProductService {
	getProducts(params: ProductInquiry, signal?: AbortSignal) {
		return request<Product[]>('/product/all', { params, signal })
	}

	getProduct(id: string, signal?: AbortSignal) {
		return request<Product>(`/product/${encodeURIComponent(id)}`, { signal })
	}
}

export const productService = new ProductService()
