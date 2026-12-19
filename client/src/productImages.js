const PHOTO_IDS = [
  'photo-1608248543803-ba4f8c70ae0b', 'photo-1556229010-6c3f2c9ca5f8',
  'photo-1601049541289-9b1b7bbbfe19', 'photo-1571781926291-c477ebfd024b',
  'photo-1556228720-195a672e8a03', 'photo-1556228578-0d85b1a4d571',
  'photo-1611930022073-b7a4ba5fcccd', 'photo-1612817288484-6f916006741a',
  'photo-1600612253971-422e7f7faeb6', 'photo-1598440947619-2c35fc9aa908',
  'photo-1608571423902-eed4a5ad8108', 'photo-1620916566398-39f1143ab7be',
  'photo-1631729371254-42c2892f0e6e', 'photo-1570172619644-dfd03ed5d881',
  'photo-1631730359585-38a4935cbec4', 'photo-1616394584738-fc6e612e71b9',
  'photo-1596755389378-c31d21fd1273', 'photo-1596462502278-27bfdc403348',
];

const NAMED_PHOTOS = {
  'Clear Slate Salicylic Serum': 'photo-1611930022073-b7a4ba5fcccd',
  'Spot Out Blemish Gel': 'photo-1596755389378-c31d21fd1273',
  'Pore Reset Clay Mask': 'photo-1631730359585-38a4935cbec4',
  'Even Tone Vitamin C Serum': 'photo-1600612253971-422e7f7faeb6',
  'Fade Away Alpha Arbutin 2%': 'photo-1612817288484-6f916006741a',
  'Tranexamic Night Treatment': 'photo-1598440947619-2c35fc9aa908',
  'Soft Rinse Gel Cleanser': 'photo-1601049541289-9b1b7bbbfe19',
  'Deep Foam Oil-Control Wash': 'photo-1631729371254-42c2892f0e6e',
  'Cloud Cream Cleanser': 'photo-1620916566398-39f1143ab7be',
  'Daily Shield SPF 50 PA++++': 'photo-1556228720-195a672e8a03',
  'Matte Fluid SPF 40': 'photo-1556228578-0d85b1a4d571',
  'Sensitive Mineral SPF 30': 'photo-1571781926291-c477ebfd024b',
};

const CATEGORY_PREFERENCES = {
  acne: ['photo-1631730359585-38a4935cbec4', 'photo-1616394584738-fc6e612e71b9', 'photo-1611930022073-b7a4ba5fcccd'],
  pigmentation: ['photo-1600612253971-422e7f7faeb6', 'photo-1612817288484-6f916006741a', 'photo-1598440947619-2c35fc9aa908'],
  cleanser: ['photo-1601049541289-9b1b7bbbfe19', 'photo-1620916566398-39f1143ab7be', 'photo-1608248543803-ba4f8c70ae0b'],
  sunscreen: ['photo-1556228720-195a672e8a03', 'photo-1556228578-0d85b1a4d571', 'photo-1596462502278-27bfdc403348'],
};

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

export function chooseProductImage(name, category, usedUrls = []) {
  const namedPhoto = NAMED_PHOTOS[name];
  const used = new Set(usedUrls);
  if (namedPhoto && !used.has(imageUrl(namedPhoto))) return imageUrl(namedPhoto);
  const preferred = CATEGORY_PREFERENCES[category] || [];
  const candidates = [...preferred, ...PHOTO_IDS.filter((id) => !preferred.includes(id))];
  const available = candidates.find((id) => !used.has(imageUrl(id)));
  if (available) return imageUrl(available);
  const nameHash = [...(name || 'Alpenglow skincare')].reduce((hash, char) => hash + char.charCodeAt(0), 0);
  return imageUrl(PHOTO_IDS[nameHash % PHOTO_IDS.length]);
}

export function productImage(product = {}) {
  return product.image || chooseProductImage(product.name, product.category);
}
