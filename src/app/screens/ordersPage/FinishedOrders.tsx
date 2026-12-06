import { OrderStatus } from '../../../lib/enums/order.enum'
import OrderList from './OrderList'

export default function FinishedOrders() {
	return (
		<OrderList
			status={OrderStatus.FINISH}
			empty='You have no completed orders.'
		/>
	)
}
