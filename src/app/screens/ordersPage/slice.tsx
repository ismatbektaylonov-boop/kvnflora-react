import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { OrdersPageState } from '../../../lib/types/screen'

const initialState: OrdersPageState = {
	pausedOrders: [],
	processOrders: [],
	finishedOrders: [],
}

const ordersPageSlice = createSlice({
	name: 'ordersPage',
	initialState,
	reducers: {
		setPausedOrders: (
			state,
			action: PayloadAction<OrdersPageState['pausedOrders']>,
		) => {
			state.pausedOrders = action.payload
		},

		setProcessOrders: (
			state,
			action: PayloadAction<OrdersPageState['processOrders']>,
		) => {
			state.processOrders = action.payload
		},

		setFinishedOrders: (
			state,
			action: PayloadAction<OrdersPageState['finishedOrders']>,
		) => {
			state.finishedOrders = action.payload
		},
	},
})

export const { setPausedOrders, setProcessOrders, setFinishedOrders } =
	ordersPageSlice.actions

const OrdersPageReducer = ordersPageSlice.reducer
export default OrdersPageReducer
