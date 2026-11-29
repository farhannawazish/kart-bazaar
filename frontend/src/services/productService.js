import api from './api.js';

function normalizeProduct(product) {
  return { ...product, id: product._id || product.id };
}

export async function getProducts(filters = {}) {
  const filtersWithoutEmptyValues = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== '' && value !== undefined),
  );
  const params = { ...filtersWithoutEmptyValues, page: 1, limit: 100 };
  const firstPage = await api.get('/products', { params });
  const pages = firstPage.data.pagination.pages;
  const products = [...firstPage.data.products];

  for (let page = 2; page <= pages; page += 1) {
    const response = await api.get('/products', { params: { ...params, page } });
    products.push(...response.data.products);
  }

  return { ...firstPage.data, products: products.map(normalizeProduct) };
}

export async function getProduct(productId) {
  const response = await api.get(`/products/${productId}`);
  return normalizeProduct(response.data.product);
}

export async function createProduct(product) {
  const response = await api.post('/products', product);
  return normalizeProduct(response.data.product);
}

export async function updateProduct(productId, product) {
  const response = await api.put(`/products/${productId}`, product);
  return normalizeProduct(response.data.product);
}

export async function deleteProduct(productId) {
  const response = await api.delete(`/products/${productId}`);
  return response.data;
}
