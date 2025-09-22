import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
	deleteProduct,
	initialProduct,
	setError,
	setLoading,
	setProducts,
	updateProduct,
} from "../features/product/productSlice";
import { productSchema } from "../schemas/productSchema";
import api from "../api/index";

const ProductManagementPage = () => {
	const { products, loading, error } = useSelector((state) => state.product);
	const dispatch = useDispatch();

	const [isEditing, setIsEditing] = React.useState(false);
	const [editingProductId, setEditingProductId] = React.useState(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm({
		resolver: zodResolver(productSchema),
		defaultValues: initialProduct,
	});

	const onSubmit = async (data) => {
		try {
			dispatch(setLoading());
			if (isEditing) {
				const { data: dataUpdate } = await api.put(`/products/${editingProductId}`, data);
				console.log(dataUpdate);
				dispatch(updateProduct({ id: editingProductId, dataUpdate }));
				setIsEditing(false);
				setEditingProductId(null);
			} else {
				const { data: newProduct } = await api.post("/products", data);
				console.log(newProduct);
				dispatch(updateProduct(newProduct));
			}
		} catch (error) {
			dispatch(setError(`Failed ${isEditing ? "update" : "add"} product`));
		}
	};

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				dispatch(setLoading());
				const { data } = await api.get("/products");
				console.log(data.data);
				dispatch(setProducts(data.data));
			} catch (error) {
				dispatch(setError("Failed to fetch products"));
			}
		};

		fetchProducts();
	}, [dispatch]);

	const handleDeleteProduct = async (id) => {
		try {
			dispatch(setLoading());
			await api.delete(`/products/${id}`);
			dispatch(deleteProduct(id));
		} catch (error) {
			dispatch(setError("Failed to delete product"));
		}
	};

	// Chọn sản phẩm cần sửa đưa vào form.
	const handleEditProduct = (product) => {
		setIsEditing(true);
		setEditingProductId(product._id);
		reset({
			title: product.title,
			price: product.price,
			description: product.description,
		});
	};

	return (
		<div>
			<div className="p=4">
				<h2 className="text-2xl font-bold mb-4">Quan ly san pham</h2>
				<form className="mb-4" onSubmit={handleSubmit(onSubmit)}>
					<div className="flex flex-col gap-2">
						<div>
							<label className="block mb-1 font-bold">Title</label>
							<input type="text" {...register("title")} className="border p-2 w-full" />
							{errors.title && <p className="text-red-500">{errors.title.message}</p>}
						</div>

						<div>
							<label className="block mb-1 font-bold">Price</label>
							<input type="number" {...register("price", { valueAsNumber: true })} className="border p-2 w-full" />
							{errors.price && <p className="text-red-500">{errors.price.message}</p>}
						</div>

						<div>
							<label className="block mb-1 font-bold">Description</label>
							<textarea {...register("description")} className="border p-2 w-full" />
							{errors.description && <p className="text-red-500">{errors.description.message}</p>}
						</div>

						<div>
							<label className="block mb-1 font-bold">Category</label>
							<input type="text" {...register("category")} className="border p-2 w-full" />
							{errors.category && <p className="text-red-500">{errors.category.message}</p>}
						</div>

						<div>
							<button type="submit" className="bg-blue-500 text-white p-2 rounded">
								Add Product
							</button>
						</div>
					</div>
				</form>

				{loading && <p>Loading...</p>}
				{error && <p className="text-red-500">{error}</p>}

				<div>
					{products.map((product) => (
						<div key={product._id} className="border p-4 mb-2">
							<h3 className="text-xl font-bold">{product.title}</h3>
							<p>Price: ${product.price}</p>
							<p>{product.description}</p>
							<div>
								<button
									onClick={() => handleEditProduct(product)}
									className="bg-yellow-500 text-white p-2 rounded mr-2"
								>
									{" "}
									Edit
								</button>
								<button onClick={() => handleDeleteProduct(product._id)} className="bg-red-500 text-white p-2 rounded">
									{" "}
									Delete
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default ProductManagementPage;
