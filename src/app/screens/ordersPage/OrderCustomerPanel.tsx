import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined'
import PlaceOutlined from '@mui/icons-material/PlaceOutlined'
import { Link } from 'react-router-dom'
import { formatPrice, freeDeliveryMinimumCents, mediaUrl } from '../../../lib/config'
import type { Member } from '../../../lib/types/member'
import ProfileAvatar from '../userPage/ProfileAvatar'

export default function OrderCustomerPanel({ member }: { member: Member }) {
	const address = member.memberAddress?.trim()

	return (
		<aside className='flora-orders-customer' aria-label='Customer information'>
			<div className='flora-customer-identity'>
				<ProfileAvatar name={member.memberNick} src={mediaUrl(member.memberImage)} />
				<div>
					<h2>{member.memberNick}</h2>
					<p>KvnFlora member</p>
				</div>
			</div>
			<div className='flora-orders-customer__detail'>
				<PlaceOutlined />
				<div>
					<h3>Delivery address</h3>
					{address && <p className='flora-orders-customer__address'>{address}</p>}
					<Link to='/member-page#delivery-address'>
						{address ? 'Edit delivery address' : 'Add a delivery address'}
					</Link>
				</div>
			</div>
			<div className='flora-orders-customer__detail'>
				<LocalShippingOutlined />
				<div>
					<h3>Complimentary delivery</h3>
					<p>Free delivery on orders of {formatPrice(freeDeliveryMinimumCents / 100)} or more.</p>
				</div>
			</div>
		</aside>
	)
}
