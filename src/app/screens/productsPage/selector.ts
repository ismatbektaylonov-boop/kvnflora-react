import type { RootState } from '../../store'

export const selectChosenProduct = (state: RootState) =>
	state.productsPage.chosenProduct
export const selectProducts = (state: RootState) => state.productsPage.products
