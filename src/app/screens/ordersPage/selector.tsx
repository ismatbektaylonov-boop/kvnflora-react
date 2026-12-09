import { OrderStatus } from '../../../lib/enums/order.enum'
import type { RootState } from '../../store'

export type VisibleOrderStatus = Exclude<OrderStatus, OrderStatus.DELETE>

export const selectOrderGroups = (state: RootState) => state.ordersPage
