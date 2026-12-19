import mongoose from 'mongoose';

export const CATEGORIES = ['acne', 'pigmentation', 'cleanser', 'sunscreen'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    brand: { type: String, trim: true, default: 'Alpenglow' },
    description: { type: String, required: [true, 'Description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    category: { type: String, required: true, enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') }, index: true },
    image: { type: String, default: '' },
    keyIngredients: [String],
    size: { type: String, default: '' },
    stock: { type: Number, default: 0, min: [0, 'Stock cannot be negative'] },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text' });

export default mongoose.model('Product', productSchema);
