import Category from "./category.model.js";

const create=async(data)=>Category.create(data);
const findAll=async(filter={})=>Category.find(filter).lean().exec();
const findById=async(id)=>Category.findById(id).lean().exec();
const findBySlug=async(slug)=>Category.findOne({slug}).lean().exec();
const updateById=async(id,data)=>Category.findByIdAndUpdate(
	id,
	data,
	{new:true,runValidators:true}
).lean().exec();
const deleteById=async(id)=>Category.findByIdAndDelete(id).lean().exec();
const existsById=async(id)=>Category.exists({_id:id});
const existsBySlug=async(slug)=>Category.exists({slug});

const categoryRepository={
	create,
	findAll,
	findById,
	findBySlug,
	updateById,
	deleteById,
	existsById,
	existsBySlug
};

export default categoryRepository;