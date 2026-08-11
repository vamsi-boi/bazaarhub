const BASE_URL = 'https://dummyjson.com';
export const USD_TO_INR = 83;

/** Convert a USD price to INR */
export function convertPrice(usdPrice) {
  return Math.round(usdPrice * USD_TO_INR);
}

/** Convert a product's price fields from USD to INR and add discountedPrice */
export function convertProduct(product) {
  const price = convertPrice(product.price);
  const discountedPrice = Math.round(price * (1 - product.discountPercentage / 100));
  return {
    ...product,
    originalPriceUSD: product.price,
    price,
    discountedPrice,
  };
}

/** Fetch paginated products */
export async function fetchProducts(limit = 12, skip = 0) {
  try {
    const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return {
      ...data,
      products: data.products.map(convertProduct),
    };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw new Error('Unable to load products. Please try again.');
  }
}

/** Fetch a single product by ID */
export async function fetchProductById(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return convertProduct(data);
  } catch (error) {
    console.error(`Failed to fetch product ${id}:`, error);
    throw new Error('Unable to load product details. Please try again.');
  }
}

/** Search products by query */
export async function searchProducts(query, limit = 20) {
  try {
    const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return {
      ...data,
      products: data.products.map(convertProduct),
    };
  } catch (error) {
    console.error('Failed to search products:', error);
    throw new Error('Search failed. Please try again.');
  }
}

/** Fetch all categories */
export async function fetchCategories() {
  try {
    const res = await fetch(`${BASE_URL}/products/categories`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    throw new Error('Unable to load categories. Please try again.');
  }
}

/** Fetch products by category */
export async function fetchProductsByCategory(category, limit = 12, skip = 0) {
  try {
    const res = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return {
      ...data,
      products: data.products.map(convertProduct),
    };
  } catch (error) {
    console.error(`Failed to fetch category ${category}:`, error);
    throw new Error('Unable to load category products. Please try again.');
  }
}
