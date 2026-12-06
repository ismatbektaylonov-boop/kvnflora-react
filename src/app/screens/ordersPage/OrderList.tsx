import { useCallback, useState } from 'react'
import { formatPrice } from '../../../lib/config'
import { OrderStatus } from '../../../lib/enums/order.enum'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { useLoad } from '../../hooks/useLoad'
import { orderService } from '../../services/OrderService'
import { apiMessage } from '../../services/api'
import { selectOrders, type VisibleOrderStatus } from './selector'
import { setFinishedOrders, setPausedOrders, setProcessOrders } from './slice'

const pageSize = 10
const setByStatus = {
	[OrderStatus.PAUSE]: setPausedOrders,
	[OrderStatus.PROCESS]: setProcessOrders,
	[OrderStatus.FINISH]: setFinishedOrders,
}

export default function OrderList({
	status,
	empty,
	actions = [],
	onStatusChange,
}: {
	status: VisibleOrderStatus
	empty: string
	actions?: { label: string; status: OrderStatus }[]
	onStatusChange?: (status: VisibleOrderStatus) => void
}) {
	const [page, setPage] = useState(1)
	const [updating, setUpdating] = useState('')
	const [updateError, setUpdateError] = useState('')
	const dispatch = useAppDispatch()
	const orders = useAppSelector((state) => selectOrders(state, status))
	const load = useCallback(async (signal: AbortSignal) => {
		const data = await orderService.getMyOrders({ page, limit: pageSize, orderStatus: status }, signal)
		if (!signal.aborted) dispatch(setByStatus[status](data))
	}, [dispatch, page, status])
	const { loading, error, retry } = useLoad(load, 'Could not load your orders.')

	async function update(orderId: string, orderStatus: OrderStatus) {
		setUpdating(orderId)
		setUpdateError('')
		try {
			await orderService.updateOrder({ orderId, orderStatus })
			if (orderStatus !== OrderStatus.DELETE && onStatusChange) onStatusChange(orderStatus)
			else retry()
		} catch (error) {
			setUpdateError(apiMessage(error, 'Could not update your order.'))
		} finally {
			setUpdating('')
		}
	}

	if (loading) return <p role='status'>Loading orders…</p>
	if (error) return (
		<div className='flora-actions'>
			<p role='alert'>{error}</p>
			<button type='button' className='flora-button' onClick={retry}>Try again</button>
		</div>
	)

	return (
		<>
			{updateError && <p role='alert'>{updateError}</p>}
			{!orders.length && <p role='status'>{empty}</p>}
			<ul className='flora-orders-list'>
				{orders.map((order) => (
					<li key={order._id}>
						<div className='flora-actions'>
							<h2>Order {order._id.slice(-8).toUpperCase()}</h2>
							<strong>{formatPrice(order.orderTotal)}</strong>
						</div>
						{order.orderItems?.length ? (
							<ul>
								{order.orderItems.map((item) => (
									<li key={item._id}>
										{item.itemQuantity} × {order.productData?.find((product) => product._id === item.productId)?.productName ?? 'Flower'}
									</li>
								))}
							</ul>
						) : null}
						<p>Delivery {formatPrice(order.orderDelivery)}</p>
						{actions.length > 0 && (
							<div className='flora-actions'>
								{actions.map((action) => (
									<button key={action.status} className='flora-button' type='button' disabled={Boolean(updating)} onClick={() => update(order._id, action.status)}>
										{updating === order._id ? 'Updating…' : action.label}
									</button>
								))}
							</div>
						)}
					</li>
				))}
			</ul>
			{(page > 1 || orders.length === pageSize) && (
				<div className='flora-actions' aria-label='Order pages'>
					<button className='flora-button' type='button' disabled={page === 1 || Boolean(updating)} onClick={() => setPage(page - 1)}>Previous</button>
					<span>Page {page}</span>
					<button className='flora-button' type='button' disabled={orders.length < pageSize || Boolean(updating)} onClick={() => setPage(page + 1)}>Next</button>
				</div>
			)}
		</>
	)
}
