import { configureStore, createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null as null | { id: string; email: string; name: string } },
  reducers: {
    setUser(state, action) { state.user = action.payload },
    clearUser(state) { state.user = null }
  }
})

export const { setUser, clearUser } = authSlice.actions

export const store = configureStore({
  reducer: { auth: authSlice.reducer }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


