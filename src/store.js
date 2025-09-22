import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";

const store = configureStore({
	reducer: {
		// Add your reducers here
		counter: counterReducer,
		// userInfor: userReducer (nếu có)
	},
});

export default store;
