import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement, increment } from "./features/counter/counterSlice";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductManagementPage from "./pages/ProductManagementPage";
import React from "react";

function App() {
	const count = useSelector((state) => state.counter.count);
	console.log(count);
	const dispatch = useDispatch();
	return (
		<>
			<Header />
			<button onClick={() => dispatch(increment())}>Tang</button>
			<p>Count: {count}</p>
			<button onClick={() => dispatch(decrement())}>Giam</button>
			<ProductManagementPage />

			<Footer />
		</>
	);
}

export default App;
