import { useState } from 'react'
import '../../../css/order.css'
import { OrderStatus } from '../../../lib/enums/order.enum'
import { useGlobals } from '../../hooks/useGlobals'
import FinishedOrders from './FinishedOrders'
import PausedOrders from './PausedOrders'
import ProcessOrders from './ProcessOrders'
import type { VisibleOrderStatus } from './selector'

const orderViews = [
	{ status: OrderStatus.PAUSE, label: 'Pending', List: PausedOrders },
	{ status: OrderStatus.PROCESS, label: 'In Progress', List: ProcessOrders },
	{ status: OrderStatus.FINISH, label: 'Completed', List: FinishedOrders },
] as const

export default function OrdersPage() {
	const { authMember, authLoading, setAuthDialog } = useGlobals()
	const [status, setStatus] = useState<VisibleOrderStatus>(OrderStatus.PAUSE)
	const List =
		orderViews.find(view => view.status === status)?.List ?? PausedOrders

	return (
		<main className='flora-main' id='main-content' tabIndex={-1}>
			<div className='flora-content flora-shell'>
				<h1>My Orders</h1>
				{authLoading ? (
					<p role='status'>Checking your session…</p>
				) : authMember ? (
					<>
						<div
							className='flora-order-filter'
							role='group'
							aria-label='Order status'
						>
							{orderViews.map(view => (
								<button
									key={view.status}
									type='button'
									aria-pressed={view.status === status}
									onClick={() => setStatus(view.status)}
								>
									{view.label}
								</button>
							))}
						</div>
						<List key={authMember._id} onStatusChange={setStatus} />
					</>
				) : (
					<button
						className='flora-button'
						type='button'
						onClick={() => setAuthDialog('login')}
					>
						Sign in to view your orders
					</button>
				)}
			</div>
		</main>
	)
}
