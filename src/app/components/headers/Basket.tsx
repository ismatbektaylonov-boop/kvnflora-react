import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import Popover from '@mui/material/Popover'
import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice, freeDeliveryMinimumCents, mediaUrl } from '../../../lib/config'
import { useGlobals } from '../../hooks/useGlobals'
import { apiMessage } from '../../services/api'

export default function Basket() {
	const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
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
		setAnchor(null)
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
				aria-expanded={Boolean(anchor)}
				aria-controls={anchor ? id : undefined}
				onClick={event => setAnchor(event.currentTarget)}
			>
				<ShoppingBagOutlined />
				{count > 0 && (
					<span className='flora-bag-count' aria-hidden='true'>
						{count}
					</span>
				)}
			</button>
			<Popover
				anchorEl={anchor}
				open={Boolean(anchor)}
				onClose={closeBag}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
				transformOrigin={{ vertical: 'top', horizontal: 'right' }}
				slotProps={{
					paper: {
						id,
						className: 'flora-basket',
						role: 'dialog',
						'aria-label': 'Shopping bag',
					},
				}}
			>
				{count ? (
					<>
						<div className='flora-bag-heading'>
							<h2>Your Bag</h2>
							<button
								type='button'
								className='flora-text-link'
								disabled={placingOrder}
								onClick={basket.onDeleteAll}
							>
								Clear bag
							</button>
						</div>
						<ul className='flora-bag-items'>
							{basket.cartItems.map(item => {
								const image = mediaUrl(item.image)
								return (
									<li key={item._id}>
										{image && (
											<img src={image} alt='' className='flora-bag-image' />
										)}
										<strong>{item.name}</strong>
										<span>
											{formatPrice(
												(Math.round(item.price * 100) * item.quantity) / 100,
											)}
										</span>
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
												disabled={
													placingOrder ||
													item.quantity >= (item.stock ?? Infinity)
												}
												onClick={() => basket.onAdd({ ...item, quantity: 1 })}
											>
												+
											</button>
											<button
												type='button'
												aria-label={`Remove ${item.name}`}
												disabled={placingOrder}
												onClick={() => basket.onDelete(item)}
											>
												Remove
											</button>
										</div>
									</li>
								)
							})}
						</ul>
						<dl className='flora-bag-totals'>
							<dt>Subtotal</dt>
							<dd>{formatPrice(subtotalCents / 100)}</dd>
							<dt>Delivery</dt>
							<dd>{formatPrice(deliveryCents / 100)}</dd>
							<dt>Estimated total</dt>
							<dd>{formatPrice((subtotalCents + deliveryCents) / 100)}</dd>
						</dl>
						{error && <p role='alert'>{error}</p>}
						{authLoading ? (
							<p role='status'>Checking your session…</p>
						) : authMember ? (
							<button
								className='flora-button'
								type='button'
								disabled={placingOrder}
								onClick={checkout}
							>
								{placingOrder ? 'Placing order…' : 'Place order'}
							</button>
						) : (
							<button
								className='flora-button'
								type='button'
								onClick={() => {
									closeBag()
									setAuthDialog('login')
								}}
							>
								Sign in to order
							</button>
						)}
					</>
				) : (
					<>
						<p>Your bag is empty.</p>
						<Link className='flora-button' to='/products' onClick={closeBag}>
							Explore Flowers
						</Link>
					</>
				)}
			</Popover>
		</>
	)
}
