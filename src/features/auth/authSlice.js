import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
	name: "auth",
	initialState: { data: null, loading: false, error: null },
	reducers: {
		// login: (state) => {},
		// logout: (state) => {},
	},
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
