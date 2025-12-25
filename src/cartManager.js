import fs from 'fs/promises';
import crypto from 'crypto';

export class CartManager {
  constructor(path) {
    this.path = path;
  }

  // Obtener todos los carritos
  async getCarts() {
    try {
      const data = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  // Obtener carrito por ID (UUID)
  async getCartById(id) {
    const carts = await this.getCarts();
    return carts.find(cart => cart.id === id);
  }

  // Crear carrito nuevo (UUID)
  async createCart() {
    const carts = await this.getCarts();

    const newCart = {
      id: crypto.randomUUID(),
      products: []
    };

    carts.push(newCart);
    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
    return newCart;
  }

  // Actualizar productos del carrito
  async updateCart(id, products) {
    const carts = await this.getCarts();
    const index = carts.findIndex(cart => cart.id === id);

    if (index === -1) return null;

    carts[index] = {
      ...carts[index],
      products,
      id
    };

    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
    return carts[index];
  }

  // Eliminar carrito
  async deleteCart(id) {
    const carts = await this.getCarts();
    const filteredCarts = carts.filter(cart => cart.id !== id);

    if (carts.length === filteredCarts.length) return false;

    await fs.writeFile(this.path, JSON.stringify(filteredCarts, null, 2));
    return true;
  }
}
