import { OrderStatus } from '../enums/order.enum'
import { Product } from './product'

export interface OrderItemInput {
	itemQuantity: number
	productId: string
}

export interface Order {
	_id: string
	orderTotal: number
	orderDelivery: number
	orderStatus: OrderStatus
	createdAt: string
	updatedAt: string

	/**from Aggregate */
	orderItems?: OrderItem[]
	productData?: Product[]
}

export interface OrderItem {
	_id: string
	itemQuantity: number
	itemPrice: number
	orderId: string
	productId: string
	createdAt: string
	updatedAt: string
}

export interface OrderInquiry {
	page: number
	limit: number
	orderStatus: OrderStatus
}

export interface OrderUpdateInput {
	orderId: string
	orderStatus: OrderStatus
}
