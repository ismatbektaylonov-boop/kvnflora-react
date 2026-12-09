import { formatPrice } from '../../../lib/config'
import type { OrderStatus } from '../../../lib/enums/order.enum'
import type { Order } from '../../../lib/types/order'

const pageSize = 10

type OrderListProps = {
	orders: Order[]
	empty: string
	actions: ReadonlyArray<{ label: string; status: OrderStatus }>
	updating: string
	updateError: string
	onUpdate: (orderId: string, status: OrderStatus) => void
	page: number
	onPageChange: (page: number) => void
}

export default function OrderList({
	orders, empty, actions, updating, updateError, onUpdate, page, onPageChange,
}: OrderListProps) {
	const pageCount = Math.ceil(orders.length / pageSize)
	const currentPage = Math.min(page, Math.max(1, pageCount))
	const first = (currentPage - 1) * pageSize
	const visibleOrders = orders.slice(first, first + pageSize)

	return (
		<>
			{updateError && <p role='alert'>{updateError}</p>}
			{!orders.length ? (
				<p className='flora-orders-empty' role='status'>{empty}</p>
			) : (
				<ul className='flora-orders-list' role='list'>
					{visibleOrders.map(order => (
						<li key={order._id}>
							<div className='flora-orders-list__heading'>
								<h3>Order {order._id.slice(-8).toUpperCase()}</h3>
								<strong>{formatPrice(order.orderTotal)}</strong>
							</div>
							{Boolean(order.orderItems?.length) && (
								<ul className='flora-orders-list__items'>
									{order.orderItems?.map(item => (
										<li key={item._id}>
											{item.itemQuantity} × {order.productData?.find(product => product._id === item.productId)?.productName ?? 'Flower'}
										</li>
									))}
								</ul>
							)}
							<p className='flora-orders-list__delivery'>Delivery {formatPrice(order.orderDelivery)}</p>
							{actions.length > 0 && (
								<div className='flora-actions'>
									{actions.map((action, index) => (
										<button
											key={action.status}
											className={index === 0 ? 'flora-button' : 'flora-button flora-customer-button--quiet'}
											type='button'
											disabled={Boolean(updating)}
											onClick={() => onUpdate(order._id, action.status)}
										>
											{updating === order._id ? 'Updating…' : action.label}
										</button>
									))}
								</div>
							)}
						</li>
					))}
				</ul>
			)}
			{pageCount > 1 && (
				<nav className='flora-actions flora-orders-pagination' aria-label='Order pages'>
					<button className='flora-button flora-customer-button--quiet' type='button' disabled={currentPage === 1 || Boolean(updating)} onClick={() => onPageChange(currentPage - 1)}>Previous</button>
					<span>Page {currentPage} of {pageCount}</span>
					<button className='flora-button flora-customer-button--quiet' type='button' disabled={currentPage === pageCount || Boolean(updating)} onClick={() => onPageChange(currentPage + 1)}>Next</button>
				</nav>
			)}
		</>
	)
}
