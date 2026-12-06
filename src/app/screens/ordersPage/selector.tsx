import { OrderStatus } from '../../../lib/enums/order.enum'
import type { RootState } from '../../store'

export type VisibleOrderStatus = Exclude<OrderStatus, OrderStatus.DELETE>

export function selectOrders(state: RootState, status: VisibleOrderStatus) {
	switch (status) {
		case OrderStatus.PAUSE:
			return state.ordersPage.pausedOrders
		case OrderStatus.PROCESS:
			return state.ordersPage.processOrders
		case OrderStatus.FINISH:
			return state.ordersPage.finishedOrders
	}
}
