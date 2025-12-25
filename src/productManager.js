import fs from 'fs/promises';
import crypto from 'crypto';

export class ProductManager {
  constructor(path) {
    this.path = path;
  }

  // Obtener todos los productos
  async getProducts() {
    try {
      const data = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  // Obtener producto por ID
  async getProductById(id) {
    const products = await this.getProducts();
    return products.find(product => product.id === id);
  }

  // Agregar producto
  async addProduct(product) {
    const products = await this.getProducts();

    // Validación de duplicados por code
    const exists = products.some(p => p.code === product.code);
    if (exists) return null;

    const newProduct = {
      id: crypto.randomUUID(),
      title: product.title?.toLowerCase(),
      description: product.description?.toLowerCase(),
      code: product.code,
      price: product.price,
      status: product.status,
      stock: product.stock,
      category: product.category?.toLowerCase(),
      thumbnails: product.thumbnails || []
    };

    products.push(newProduct);
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return newProduct;
  }

  // Actualizar producto (sin tocar id)
  async updateProduct(id, fields) {
    const products = await this.getProducts();
    const index = products.findIndex(product => product.id === id);

    if (index === -1) return null;

    products[index] = {
      ...products[index],
      ...fields,
      id // se asegura que el id no cambie
    };

    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return products[index];
  }

  // Eliminar producto
  async deleteProduct(id) {
    const products = await this.getProducts();
    const filteredProducts = products.filter(product => product.id !== id);

    if (products.length === filteredProducts.length) return false;

    await fs.writeFile(this.path, JSON.stringify(filteredProducts, null, 2));
    return true;
  }
}
