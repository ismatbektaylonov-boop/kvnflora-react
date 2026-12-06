import type {
	Order,
	OrderInquiry,
	OrderItemInput,
	OrderUpdateInput,
} from '../../lib/types/order'
import { request } from './api'

export default class OrderService {
	getMyOrders(params: OrderInquiry, signal?: AbortSignal) {
		return request<Order[]>('/order/all', { params, signal })
	}

	createOrder(body: OrderItemInput[]) {
		return request<Order>('/order/create', { method: 'POST', body })
	}

	updateOrder(body: OrderUpdateInput) {
		return request<Order>('/order/update', { method: 'POST', body })
	}
}

export const orderService = new OrderService()
