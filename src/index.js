import express from 'express';
import { ProductManager } from './productManager.js';
import { CartManager } from './cartManager.js';

const app = express();
const productManager = new ProductManager('./products.json');
const cartManager = new CartManager('./carts.json');

app.use(express.json());

// GET → listar todos los productos
app.get('/api/products', async (req, res) => {
  const products = await productManager.getProducts();
  res.json(products);
});

// GET → obtener producto por id
app.get('/api/products/:pid', async (req, res) => {
  const product = await productManager.getProductById(req.params.pid);

  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(product);
});

// POST → crear producto
app.post('/api/products', async (req, res) => {
  const product = await productManager.addProduct(req.body);

  if (!product) {
    return res.status(409).json({ error: 'El producto ya existe' });
  }

  res.status(201).json(product);
});

// PATCH → actualizar producto (sin modificar id)
app.patch('/api/products/:pid', async (req, res) => {
  const updatedProduct = await productManager.updateProduct(
    req.params.pid,
    req.body
  );

  if (!updatedProduct) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(updatedProduct);
});

// DELETE → eliminar producto
app.delete('/api/products/:pid', async (req, res) => {
  const deleted = await productManager.deleteProduct(req.params.pid);

  if (!deleted) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json({ message: 'Producto eliminado correctamente' });
});

// ---------------------------------

// logica para carritos

// GET → listar todos los carritos
app.get('/api/carts', async (req, res) => {
  const carts = await cartManager.getCarts();
  res.json(carts);
});

// GET → obtener carrito por id
app.get('/api/carts/:cid', async (req, res) => {
  const cart = await cartManager.getCartById(req.params.cid);

  if (!cart) {
    return res.status(404).json({ error: 'Carrito no encontrado' });
  }

  res.json(cart);
});

// POST → crear nuevo carrito (UUID)
app.post('/api/carts', async (req, res) => {
  const newCart = await cartManager.createCart();
  res.status(201).json(newCart);
});

// PATCH → actualizar productos del carrito
app.patch('/api/carts/:cid', async (req, res) => {
  const { products } = req.body;

  if (!Array.isArray(products)) {
    return res.status(400).json({ error: 'products debe ser un array' });
  }

  const updatedCart = await cartManager.updateCart(
    req.params.cid,
    products
  );

  if (!updatedCart) {
    return res.status(404).json({ error: 'Carrito no encontrado' });
  }

  res.json(updatedCart);
});

// DELETE → eliminar carrito
app.delete('/api/carts/:cid', async (req, res) => {
  const deleted = await cartManager.deleteCart(req.params.cid);

  if (!deleted) {
    return res.status(404).json({ error: 'Carrito no encontrado' });
  }

  res.json({ message: 'Carrito eliminado correctamente' });
});

app.listen(8080, () => console.log('Server running on port 8080'));
