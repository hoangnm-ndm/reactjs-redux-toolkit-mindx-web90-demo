import { z } from "zod";

export const productSchema = z.object({
	id: z.string().optional(),
	title: z.string().min(2, "Name must be at least 2 characters"),
	price: z.number().min(0, "Price must be a positive number"),
	description: z.string().optional(),
});
