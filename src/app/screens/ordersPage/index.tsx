import { useCallback, useRef, useState, type KeyboardEvent } from 'react'
import '../../../css/customer-pages.css'
import '../../../css/order.css'
import { OrderStatus } from '../../../lib/enums/order.enum'
import type { Member } from '../../../lib/types/member'
import type { Order } from '../../../lib/types/order'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { useGlobals } from '../../hooks/useGlobals'
import { useLoad } from '../../hooks/useLoad'
import { orderService } from '../../services/OrderService'
import { apiMessage } from '../../services/api'
import OrderCustomerPanel from './OrderCustomerPanel'
import OrderList from './OrderList'
import { selectOrderGroups, type VisibleOrderStatus } from './selector'
import { setOrderGroups } from './slice'

const orderViews = [
	{
		status: OrderStatus.PAUSE, label: 'Pending', group: 'pausedOrders',
		empty: 'You have no pending orders.',
		actions: [
			{ label: 'Confirm order', status: OrderStatus.PROCESS },
			{ label: 'Cancel order', status: OrderStatus.DELETE },
		],
	},
	{
		status: OrderStatus.PROCESS, label: 'In Progress', group: 'processOrders',
		empty: 'You have no orders in progress.',
		actions: [{ label: 'Mark as received', status: OrderStatus.FINISH }],
	},
	{
		status: OrderStatus.FINISH, label: 'Completed', group: 'finishedOrders',
		empty: 'You have no completed orders.',
		actions: [],
	},
] as const

async function loadOrderGroup(orderStatus: VisibleOrderStatus, signal: AbortSignal) {
	const limit = 100
	const orders: Order[] = []
	for (let page = 1; !signal.aborted; page += 1) {
		const batch = await orderService.getMyOrders({ page, limit, orderStatus }, signal)
		orders.push(...batch)
		if (batch.length < limit) break
	}
	return orders
}

function MemberOrders({ member }: { member: Member }) {
	const [status, setStatus] = useState<VisibleOrderStatus>(OrderStatus.PAUSE)
	const [page, setPage] = useState(1)
	const [updating, setUpdating] = useState('')
	const [updateError, setUpdateError] = useState('')
	const tabs = useRef<Array<HTMLButtonElement | null>>([])
	const dispatch = useAppDispatch()
	const groups = useAppSelector(selectOrderGroups)
	const load = useCallback(async (signal: AbortSignal) => {
		const [pausedOrders, processOrders, finishedOrders] = await Promise.all([
			loadOrderGroup(OrderStatus.PAUSE, signal),
			loadOrderGroup(OrderStatus.PROCESS, signal),
			loadOrderGroup(OrderStatus.FINISH, signal),
		])
		if (!signal.aborted) dispatch(setOrderGroups({ pausedOrders, processOrders, finishedOrders }))
	}, [dispatch])
	const { loading, error, retry } = useLoad(load, 'Could not load your orders.')

	function selectStatus(next: VisibleOrderStatus) {
		if (next !== status) setPage(1)
		setStatus(next)
		setUpdateError('')
	}

	function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		const last = orderViews.length - 1
		let next: number
		switch (event.key) {
			case 'ArrowLeft':
				next = index === 0 ? last : index - 1
				break
			case 'ArrowRight':
				next = index === last ? 0 : index + 1
				break
			case 'Home':
				next = 0
				break
			case 'End':
				next = last
				break
			default:
				return
		}
		event.preventDefault()
		selectStatus(orderViews[next].status)
		tabs.current[next]?.focus()
	}

	async function updateOrder(orderId: string, orderStatus: OrderStatus) {
		setUpdating(orderId)
		setUpdateError('')
		try {
			await orderService.updateOrder({ orderId, orderStatus })
			if (orderStatus !== OrderStatus.DELETE) selectStatus(orderStatus)
			retry()
		} catch (error) {
			setUpdateError(apiMessage(error, 'Could not update your order.'))
		} finally {
			setUpdating('')
		}
	}

	return (
		<>
			<div className='flora-customer-intro'>
				<h2 id='flora-order-history-title'>Order history</h2>
				<p>Track current orders and revisit your past purchases.</p>
			</div>
			<div className='flora-orders-layout'>
				<section className='flora-orders-panel' aria-labelledby='flora-order-history-title'>
					<div className='flora-order-filter' role='tablist' aria-label='Order status'>
						{orderViews.map((view, index) => {
							const count = loading || error ? undefined : groups[view.group].length
							return (
								<button
									key={view.status}
									ref={button => { tabs.current[index] = button }}
									type='button'
									role='tab'
									id={`order-tab-${view.status}`}
									aria-label={count === undefined ? view.label : `${view.label}, ${count} ${count === 1 ? 'order' : 'orders'}`}
									aria-selected={view.status === status}
									aria-controls={`order-panel-${view.status}`}
									tabIndex={view.status === status ? 0 : -1}
									onClick={() => selectStatus(view.status)}
									onKeyDown={event => handleTabKey(event, index)}
								>
									{view.label}
									<span className='flora-order-count' aria-hidden='true'>{count ?? '–'}</span>
								</button>
							)
						})}
					</div>
					{orderViews.map(view => (
						<div
							key={view.status}
							className='flora-orders-panel__content'
							id={`order-panel-${view.status}`}
							role='tabpanel'
							aria-labelledby={`order-tab-${view.status}`}
							hidden={view.status !== status}
							tabIndex={0}
						>
							{view.status === status && (
								<>
									{loading && <p className='flora-orders-empty' role='status'>Loading orders…</p>}
									{error && (
										<div className='flora-orders-empty'>
											<p role='alert'>{error}</p>
											<button type='button' className='flora-button' onClick={retry}>Try again</button>
										</div>
									)}
									{!loading && !error && (
										<OrderList
											orders={groups[view.group]}
											empty={view.empty}
											actions={view.actions}
											updating={updating}
											updateError={updateError}
											onUpdate={updateOrder}
											page={page}
											onPageChange={setPage}
										/>
									)}
								</>
							)}
						</div>
					))}
				</section>
				<OrderCustomerPanel member={member} />
			</div>
		</>
	)
}

export default function OrdersPage() {
	const { authMember, authLoading, authError, setAuthDialog } = useGlobals()

	return (
		<main className='flora-main flora-customer-page' id='main-content' tabIndex={-1}>
			<header className='flora-orders-hero'>
				<img src={`${import.meta.env.BASE_URL}img/home/kvnflora-story.webp`} width={2172} height={724} alt='' />
				<div className='flora-shell flora-orders-hero__copy'>
					<h1 className='flora-customer-title'>My Orders</h1>
				</div>
			</header>
			<div className='flora-content flora-shell flora-customer-content'>
				{authLoading ? (
					<p role='status'>Checking your session…</p>
				) : authMember ? (
					<MemberOrders key={authMember._id} member={authMember} />
				) : (
					<div className='flora-orders-signin'>
						<h2>Order history</h2>
						{authError && <p role='alert'>{authError}</p>}
						<button className='flora-button' type='button' onClick={() => setAuthDialog('login')}>
							Sign in to view your orders
						</button>
					</div>
				)}
			</div>
		</main>
	)
}
