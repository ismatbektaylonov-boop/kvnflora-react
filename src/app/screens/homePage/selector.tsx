import type { RootState } from '../../store'

export const selectNewFlowers = (state: RootState) => state.homePage.newFlowers
export const selectTopUsers = (state: RootState) => state.homePage.topUsers
