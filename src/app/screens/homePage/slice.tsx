import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { HomePageState } from '../../../lib/types/screen'

const initialState: HomePageState = {
	newFlowers: [],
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
		setTopUsers: (state, action: PayloadAction<HomePageState['topUsers']>) => {
			state.topUsers = action.payload
		},
	},
})

export const { setNewFlowers, setTopUsers } = homePage.actions
export default homePage.reducer
