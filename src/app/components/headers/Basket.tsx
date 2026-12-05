import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import Popover from '@mui/material/Popover'
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Basket() {
	const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
	const id = useId()

	function closeBag() {
		setAnchor(null)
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
				onClick={(event) => setAnchor(event.currentTarget)}
			>
				<ShoppingBagOutlined />
			</button>
			<Popover
				anchorEl={anchor}
				open={Boolean(anchor)}
				onClose={closeBag}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
				transformOrigin={{ vertical: 'top', horizontal: 'right' }}
				slotProps={{
					paper: { id, className: 'flora-basket', role: 'dialog', 'aria-label': 'Shopping bag' },
				}}
			>
				<p>Your bag is empty.</p>
				<Link className='flora-button' to='/products' onClick={closeBag}>
					Explore Flowers
				</Link>
			</Popover>
		</>
	)
}
