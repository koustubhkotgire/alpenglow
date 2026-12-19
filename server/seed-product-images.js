import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import { imageForProduct } from './utils/productImages.js';

const previousGenericPhotos = [
  'photo-1608248543803-ba4f8c70ae0b',
  'photo-1556229010-6c3f2c9ca5f8',
  'photo-1601049541289-9b1b7bbbfe19',
  'photo-1571781926291-c477ebfd024b',
  'photo-1556228720-195a672e8a03',
  'photo-1556228578-0d85b1a4d571',
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  const products = await Product.find().select('_id name category image').sort({ name: 1, _id: 1 });
  const needsPhoto = (image) => !image || previousGenericPhotos.some((photoId) => image.includes(photoId));
  const usedImages = new Set(products.filter((product) => !needsPhoto(product.image)).map((product) => product.image));
  let updated = 0;

  for (const product of products) {
    if (!needsPhoto(product.image)) continue;
    const image = imageForProduct(product.name, product.category, [...usedImages]);
    await Product.updateOne(
      { _id: product._id },
      { $set: { image } }
    );
    usedImages.add(image);
    updated += 1;
  }
  console.log(`Assigned unique product photos to ${updated} MongoDB product(s); preserved ${products.length - updated} existing custom photo(s).`);
} catch (error) {
  console.error('Could not update product photos:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
