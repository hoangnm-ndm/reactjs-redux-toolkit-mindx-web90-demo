import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";
import authReducer from "./features/counter/authSlice";

const store = configureStore({
	reducer: {
		// Add your reducers here
		counter: counterReducer,
		auth: authReducer,
	},
});

export default store;
