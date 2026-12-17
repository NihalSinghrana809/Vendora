import categoryRepository from "./category.repository.js";
import productRepository from "../product/product.repository.js";

const createError=(message,statusCode,code)=>{
	const error=new Error(message);
	error.statusCode=statusCode;
	error.code=code;
	return error;
};

const createCategory=async(data)=>{
	const slugExists=await categoryRepository.findBySlug(data.slug);

	if(slugExists){
		throw createError(
			"Category slug already exists",
			409,
			"CATEGORY_ALREADY_EXISTS"
		);
	}

	return categoryRepository.create(data);
};

const getAllCategories=async()=>{
	return categoryRepository.findAll();
};

const getCategoryById=async(id)=>{
	const category=await categoryRepository.findById(id);

	if(!category){
		throw createError("Category not found",404,"CATEGORY_NOT_FOUND");
	}

	return category;
};

const getCategoryBySlug=async(slug)=>{
	const category=await categoryRepository.findBySlug(slug);

	if(!category){
		throw createError("Category not found",404,"CATEGORY_NOT_FOUND");
	}

	return category;
};

const updateCategory=async(id,data)=>{
	const category=await categoryRepository.findById(id);

	if(!category){
		throw createError("Category not found",404,"CATEGORY_NOT_FOUND");
	}

	if(data.slug && data.slug!==category.slug){
		const slugExists=await categoryRepository.findBySlug(data.slug);

		if(slugExists){
			throw createError(
				"Category slug already exists",
				409,
				"CATEGORY_ALREADY_EXISTS"
			);
		}
	}

	return categoryRepository.updateById(id,data);
};

const deleteCategory=async(id)=>{
	const category=await categoryRepository.findById(id);

	if(!category){
		throw createError("Category not found",404,"CATEGORY_NOT_FOUND");
	}

	const hasProducts=await productRepository.existsByCategoryId(id);

	if(hasProducts){
		throw createError(
			"Cannot delete category associated with products",
			409,
			"CATEGORY_HAS_PRODUCTS"
		);
	}

	return categoryRepository.deleteById(id);
};

const categoryService={
	createCategory,
	getAllCategories,
	getCategoryById,
	getCategoryBySlug,
	updateCategory,
	deleteCategory
};

export default categoryService;