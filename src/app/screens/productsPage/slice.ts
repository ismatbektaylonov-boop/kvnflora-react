import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { ProductsPageState } from '../../../lib/types/screen'

const initialState: ProductsPageState = {
	chosenProduct: null,
	products: [],
}

const productsPageSlice = createSlice({
	name: 'productPage',
	initialState,
	reducers: {
		setChosenProduct: (
			state,
			action: PayloadAction<ProductsPageState['chosenProduct']>,
		) => {
			state.chosenProduct = action.payload
		},
		setProducts: (
			state,
			action: PayloadAction<ProductsPageState['products']>,
		) => {
			state.products = action.payload
		},
	},
})

export const { setChosenProduct, setProducts } =
	productsPageSlice.actions

const ProductsPageReducer = productsPageSlice.reducer

export default ProductsPageReducer
