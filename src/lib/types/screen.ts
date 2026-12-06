import type { PublicMember, StudioProfile } from '../../app/services/MemberService'
import type { Order } from './order'
import type { Product } from './product'

export interface HomePageState {
	newFlowers: Product[]
	popularFlowers: Product[]
	topUsers: PublicMember[]
}

export interface ProductsPageState {
	restaurant: StudioProfile | null
	chosenProduct: Product | null
	products: Product[]
}

export interface OrdersPageState {
	pausedOrders: Order[]
	processOrders: Order[]
	finishedOrders: Order[]
}
