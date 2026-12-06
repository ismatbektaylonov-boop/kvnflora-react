import type { RootState } from '../../store'

export const selectRestaurant = (state: RootState) =>
	state.productsPage.restaurant
export const selectChosenProduct = (state: RootState) =>
	state.productsPage.chosenProduct
export const selectProducts = (state: RootState) => state.productsPage.products
