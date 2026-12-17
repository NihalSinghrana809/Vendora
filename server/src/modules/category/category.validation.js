import {z} from "zod";

const objectIdSchema=z.string()
	.trim()
	.regex(/^[0-9a-fA-F]{24}$/,"Invalid MongoDB ObjectId");

const categoryFields={
	name: z.string()
		.trim()
		.min(2,"Category name must contain at least 2 characters"),
	slug: z.string()
		.trim()
		.toLowerCase()
		.min(1,"Category slug is required")
		.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/,"Slug must contain only lowercase letters, numbers, and hyphens"),
	description: z.string()
		.trim()
		.optional(),
	parentCategory: objectIdSchema
		.optional(),
	isActive:z.boolean()
		.optional()
};

const createCategorySchema=z.object(categoryFields).strict();

const updateCategorySchema=z.object({
	name:categoryFields.name.optional(),
	slug:categoryFields.slug.optional(),
	description:categoryFields.description,
	parentCategory:categoryFields.parentCategory,
	isActive:categoryFields.isActive
})
	.strict()
	.refine(
		data=>Object.keys(data).length>0,
		{
			message:"At least one field is required for category update"
		}
	);

const categoryIdSchema=z.object({
	id: objectIdSchema
}).strict();

export{
	createCategorySchema,
	updateCategorySchema,
	categoryIdSchema
};