import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { HomePageState } from '../../../lib/types/screen'

const initialState: HomePageState = {
	newFlowers: [],
	popularFlowers: [],
	topUsers: [],
}

const homePage = createSlice({
	name: 'homePage',
	initialState,
	reducers: {
		setNewFlowers: (
			state,
			action: PayloadAction<HomePageState['newFlowers']>,
		) => {
			state.newFlowers = action.payload
		},
		setPopularFlowers: (
			state,
			action: PayloadAction<HomePageState['popularFlowers']>,
		) => {
			state.popularFlowers = action.payload
		},
		setTopUsers: (state, action: PayloadAction<HomePageState['topUsers']>) => {
			state.topUsers = action.payload
		},
	},
})

export const { setNewFlowers, setPopularFlowers, setTopUsers } =
	homePage.actions
export default homePage.reducer
