import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	products: [],
	loading: false,
	error: null,
};

export const initialProduct = {
	_id: null,
	title: "",
	price: 0,
	description: "",
	category: "",
};

const productSlice = createSlice({
	name: "product",
	initialState,
	reducers: {
		setProducts: (state, action) => {
			state.products = action.payload;
			state.loading = false;
			state.error = null;
		},
		addProduct: (state, action) => {
			state.products.push(action.payload);
			state.loading = false;
			state.error = null;
		},
		updateProduct: (state, action) => {
			const index = state.products.findIndex((product) => product.id === action.payload.id);
			if (index !== -1) {
				state.products[index] = action.payload;
			}
			state.loading = false;
			state.error = null;
		},
		deleteProduct: (state, action) => {
			state.products = state.products.filter((product) => product.id !== action.payload);
			state.loading = false;
			state.error = null;
		},
		setLoading: (state) => {
			state.loading = true;
			state.error = null;
		},
		setError: (state, action) => {
			state.loading = false;
			state.error = action.payload || "Something went wrong";
		},
	},
});

export const { setProducts, addProduct, updateProduct, deleteProduct, setLoading, setError } = productSlice.actions;

export default productSlice.reducer;
