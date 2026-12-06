import { OrderStatus } from '../../../lib/enums/order.enum'
import OrderList from './OrderList'
import type { VisibleOrderStatus } from './selector'

const actions = [
	{ label: 'Confirm order', status: OrderStatus.PROCESS },
	{ label: 'Cancel order', status: OrderStatus.DELETE },
]

export default function PausedOrders({
	onStatusChange,
}: {
	onStatusChange: (status: VisibleOrderStatus) => void
}) {
	return (
		<OrderList
			status={OrderStatus.PAUSE}
			empty='You have no pending orders.'
			actions={actions}
			onStatusChange={onStatusChange}
		/>
	)
}
