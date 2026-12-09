import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { OrdersPageState } from '../../../lib/types/screen'

const initialState: OrdersPageState = {
	pausedOrders: [],
	processOrders: [],
	finishedOrders: [],
}

const ordersPageSlice = createSlice({
	name: 'ordersPage',
	initialState,
	reducers: {
		setOrderGroups: (_, action: PayloadAction<OrdersPageState>) => action.payload,
	},
})

export const { setOrderGroups } = ordersPageSlice.actions

const OrdersPageReducer = ordersPageSlice.reducer
export default OrdersPageReducer
