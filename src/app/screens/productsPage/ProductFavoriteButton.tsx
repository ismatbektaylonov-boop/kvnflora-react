import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded'
import FavoriteRounded from '@mui/icons-material/FavoriteRounded'
import { useGlobals } from '../../hooks/useGlobals'

export default function ProductFavoriteButton({ productName, active, onToggle, className }: {
	productName: string
	active: boolean
	onToggle: () => void
	className: string
}) {
	const { authMember, authLoading, setAuthDialog } = useGlobals()

	return (
		<button
			type='button'
			className={`flora-product-favorite ${className}`}
			aria-label={`Favorite ${productName}`}
			aria-pressed={active}
			aria-haspopup={authMember ? undefined : 'dialog'}
			disabled={authLoading}
			onClick={authMember ? onToggle : () => setAuthDialog('login')}
		>
			<FavoriteBorderRounded className='flora-product__heart-outline' />
			<FavoriteRounded className='flora-product__heart-filled' />
		</button>
	)
}
