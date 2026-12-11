import ArrowForward from '@mui/icons-material/ArrowForward'
import Close from '@mui/icons-material/Close'
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import Drawer from '@mui/material/Drawer'
import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice, freeDeliveryMinimumCents, mediaUrl } from '../../../lib/config'
import { useGlobals } from '../../hooks/useGlobals'
import { flowerPlaceholder, showFlowerPlaceholder } from '../../screens/productsPage/ProductCard'
import { apiMessage } from '../../services/api'

export default function Basket() {
	const [open, setOpen] = useState(false)
	const [error, setError] = useState('')
	const id = useId()
	const navigate = useNavigate()
	const {
		authMember,
		authLoading,
		basket,
		placeOrder,
		placingOrder,
		setAuthDialog,
	} = useGlobals()
	const count = basket.cartItems.reduce(
		(total, item) => total + item.quantity,
		0,
	)
	const subtotalCents = basket.cartItems.reduce(
		(total, item) => total + Math.round(item.price * 100) * item.quantity,
		0,
	)
	const deliveryCents = subtotalCents < freeDeliveryMinimumCents ? 500 : 0

	function closeBag() {
		setOpen(false)
		setError('')
	}

	async function checkout() {
		setError('')
		try {
			if (await placeOrder()) {
				closeBag()
				void navigate('/orders')
			}
		} catch (error) {
			setError(
				apiMessage(
					error,
					'Could not confirm your order. Check My Orders before trying again.',
				),
			)
		}
	}

	return (
		<>
			<button
				type='button'
				className='flora-icon-button'
				aria-label='Shopping bag'
				aria-haspopup='dialog'
				aria-expanded={open}
				aria-controls={open ? id : undefined}
				onClick={() => setOpen(true)}
			>
				<ShoppingBagOutlined />
				{count > 0 && (
					<span className='flora-bag-count' aria-hidden='true'>
						{count}
					</span>
				)}
			</button>
			<Drawer
				anchor='right'
				open={open}
				onClose={closeBag}
				slotProps={{
					backdrop: { className: 'flora-bag-backdrop' },
					paper: {
						id,
						className: 'flora-basket',
						role: 'dialog',
						'aria-label': 'Shopping bag',
						'aria-modal': true,
					},
				}}
			>
				<header className='flora-bag-heading'>
					<h2>Your Bag</h2>
					<button
						type='button'
						className='flora-icon-button flora-bag-close'
						aria-label='Close shopping bag'
						onClick={closeBag}
						autoFocus
					>
						<Close />
					</button>
				</header>
				{count > 0 && (
					<div className='flora-bag-toolbar'>
						<span role='status'>{count} {count === 1 ? 'item' : 'items'}</span>
						<button
							type='button'
							className='flora-bag-text-button'
							disabled={placingOrder}
							onClick={basket.onDeleteAll}
						>
							Clear bag
						</button>
					</div>
				)}
				<div className='flora-bag-body'>
					{count ? (
						<ul className='flora-bag-items' aria-label='Items in your bag'>
								{basket.cartItems.map(item => (
									<li key={item._id}>
										<img
											src={mediaUrl(item.image) ?? flowerPlaceholder}
											alt=''
											className='flora-bag-image'
											onError={showFlowerPlaceholder}
										/>
										<div className='flora-bag-item'>
											<div className='flora-bag-item__heading'>
												<strong>{item.name}</strong>
												<span>
													{formatPrice((Math.round(item.price * 100) * item.quantity) / 100)}
												</span>
											</div>
											<div className='flora-bag-item__actions'>
												<div className='flora-bag-quantity'>
													<button
														type='button'
														aria-label={`Decrease ${item.name} quantity`}
														disabled={placingOrder}
														onClick={() => basket.onRemove(item)}
													>
														−
													</button>
													<span>{item.quantity}</span>
													<button
														type='button'
														aria-label={`Increase ${item.name} quantity`}
														disabled={placingOrder || item.quantity >= (item.stock ?? Infinity)}
														onClick={() => basket.onAdd({ ...item, quantity: 1 })}
													>
														+
													</button>
												</div>
												<button
													type='button'
													className='flora-bag-text-button'
													aria-label={`Remove ${item.name}`}
													disabled={placingOrder}
													onClick={() => basket.onDelete(item)}
												>
													Remove
												</button>
											</div>
										</div>
									</li>
								))}
						</ul>
					) : (
						<div className='flora-bag-empty'>
							<div className='flora-bag-empty__art'>
								<img src={`${import.meta.env.BASE_URL}img/home/category-bouquet.webp`} alt='' />
							</div>
							<p role='status'>Your bag is empty.</p>
							<Link className='flora-button flora-bag-action' to='/products' onClick={closeBag}>
								Explore Flowers <ArrowForward />
							</Link>
						</div>
					)}
				</div>
				{count > 0 && (
					<div className='flora-bag-summary'>
						<dl className='flora-bag-totals'>
							<div>
								<dt>Subtotal</dt>
								<dd>{formatPrice(subtotalCents / 100)}</dd>
							</div>
							<div>
								<dt>Delivery</dt>
								<dd>{deliveryCents ? formatPrice(deliveryCents / 100) : 'Free'}</dd>
							</div>
							<div className='flora-bag-total'>
								<dt>Estimated total</dt>
								<dd>{formatPrice((subtotalCents + deliveryCents) / 100)}</dd>
							</div>
						</dl>
						{error && <p role='alert'>{error}</p>}
						{authLoading ? (
							<p role='status'>Checking your session…</p>
						) : authMember ? (
							<button
								className='flora-button flora-bag-action'
								type='button'
								disabled={placingOrder}
								onClick={checkout}
							>
								{placingOrder ? 'Placing order…' : 'Place order'}
								{!placingOrder && <ArrowForward />}
							</button>
						) : (
							<button
								className='flora-button flora-bag-action'
								type='button'
								onClick={() => {
									closeBag()
									setAuthDialog('login')
								}}
							>
								Sign in to order <ArrowForward />
							</button>
						)}
					</div>
				)}
			</Drawer>
		</>
	)
}
