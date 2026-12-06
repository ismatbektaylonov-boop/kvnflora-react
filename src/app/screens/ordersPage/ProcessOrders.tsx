import { OrderStatus } from '../../../lib/enums/order.enum'
import OrderList from './OrderList'
import type { VisibleOrderStatus } from './selector'

const actions = [{ label: 'Mark as received', status: OrderStatus.FINISH }]

export default function ProcessOrders({
	onStatusChange,
}: {
	onStatusChange: (status: VisibleOrderStatus) => void
}) {
	return (
		<OrderList
			status={OrderStatus.PROCESS}
			empty='You have no orders in progress.'
			actions={actions}
			onStatusChange={onStatusChange}
		/>
	)
}
