import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import { upsertOwnerAccount } from './utils/ownerAccount.js';
import { imageForProduct } from './utils/productImages.js';

const p = (name, category, price, description, keyIngredients, size, stock = 40) =>
  ({ name, category, price, description, keyIngredients, size, stock, image: imageForProduct(name, category) });

const products = [
  p('Clear Slate Salicylic Serum', 'acne', 649, 'A 2% salicylic acid serum that unclogs pores and calms breakouts without over-drying.', ['Salicylic acid', 'Zinc PCA', 'Niacinamide'], '30 ml'),
  p('Spot Out Blemish Gel', 'acne', 399, 'Lightweight overnight gel that shrinks active spots and softens redness.', ['Benzoyl peroxide 2.5%', 'Allantoin'], '15 g'),
  p('Pore Reset Clay Mask', 'acne', 549, 'Weekly kaolin mask that draws out oil and impurities.', ['Kaolin', 'Tea tree', 'Sulphur'], '60 g'),
  p('Even Tone Vitamin C Serum', 'pigmentation', 799, 'Brightening serum that fades dark spots and post-acne marks.', ['10% Vitamin C', 'Ferulic acid', 'Vitamin E'], '30 ml'),
  p('Fade Away Alpha Arbutin 2%', 'pigmentation', 699, 'Targets stubborn pigmentation and uneven skin tone.', ['Alpha arbutin', 'Hyaluronic acid'], '30 ml'),
  p('Tranexamic Night Treatment', 'pigmentation', 899, 'Night cream for melasma and sun-induced patches.', ['Tranexamic acid', 'Niacinamide', 'Licorice root'], '40 g'),
  p('Soft Rinse Gel Cleanser', 'cleanser', 349, 'A pH-balanced gel cleanser for daily use on all skin types.', ['Glycerin', 'Aloe vera', 'Panthenol'], '150 ml', 80),
  p('Deep Foam Oil-Control Wash', 'cleanser', 299, 'Foaming wash that lifts excess oil and sunscreen residue.', ['Green tea', 'Amino acid surfactants'], '100 ml', 80),
  p('Cloud Cream Cleanser', 'cleanser', 449, 'Creamy, non-stripping cleanser for dry and sensitive skin.', ['Ceramides', 'Oat extract'], '150 ml'),
  p('Daily Shield SPF 50 PA++++', 'sunscreen', 499, 'Lightweight, no white cast sunscreen made for everyday wear.', ['Zinc oxide', 'Vitamin E'], '50 g', 100),
  p('Matte Fluid SPF 40', 'sunscreen', 549, 'Oil-free fluid sunscreen that sits well under makeup.', ['Silica', 'Niacinamide'], '50 ml', 60),
  p('Sensitive Mineral SPF 30', 'sunscreen', 599, 'Gentle mineral sunscreen for reactive or acne-prone skin.', ['Titanium dioxide', 'Zinc oxide', 'Allantoin'], '50 g'),
];

await mongoose.connect(process.env.MONGO_URI);
await Product.deleteMany({});
await Product.insertMany(products);

const owner = await upsertOwnerAccount();
console.log(`Seeded ${products.length} products. Owner account: ${owner.email}`);
await mongoose.disconnect();
