import {
	ProductCollection,
	ProductSize,
	ProductStatus,
} from '../enums/product.enum'

export interface Product {
	_id: string
	productStatus: ProductStatus
	productCollection: ProductCollection
	productName: string
	productPrice: number
	productLeftCount: number
	productSize?: ProductSize
	productVolume?: number
	productWeight?: number | null // Kilograms
	productHeight?: number | null // Centimeters
	productDiameter?: number | null // Centimeters
	productDesc?: string
	productImages: string[]
	productViews?: number
	createdAt: string
	updatedAt: string
}

export interface ProductInquiry {
	page: number
	limit: number
	productCollection?: ProductCollection
	search?: string
}
