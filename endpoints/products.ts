import { Router } from "express";
import { Product, UpdateProduct } from "../interfaces/products";

const router = Router();

const products: Product[] = [
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": { "rate": 3.9, "count": 120 }
  },
  {
    "id": 2,
    "title": "Mens Casual Premium Slim Fit T-Shirts ",
    "price": 22.3,
    "description": "Slim-fitting style, contrast raglan long sleeve...",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    "rating": { "rate": 4.1, "count": 259 }
  },
  {
    "id": 3,
    "title": "Mens Cotton Jacket",
    "price": 55.99,
    "description": "great outerwear jackets for Spring/Autumn/Winter...",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
    "rating": { "rate": 4.7, "count": 500 }
  },
  {
    "id": 4,
    "title": "Mens Casual Slim Fit",
    "price": 15.99,
    "description": "The color could be slightly different...",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    "rating": { "rate": 2.1, "count": 430 }
  },
  {
    "id": 5,
    "title": "John Hardy Women's Legends Naga Gold...",
    "price": 695,
    "description": "From our Legends Collection...",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
    "rating": { "rate": 4.6, "count": 400 }
  },
  {
    "id": 6,
    "title": "Solid Gold Petite Micropave ",
    "price": 168,
    "description": "Satisfaction Guaranteed...",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
    "rating": { "rate": 3.9, "count": 70 }
  }
  // ... resto de productos
];

// GET ALL
router.get('/', (req, res) => {
  res.json(products);
});

// GET BY ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(product => product.id === id);

  if(product){
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// POST
router.post('/', (req, res) => {
  try {
    const { title, price, description, category, image, rating } = req.body;

    if (!title || !price || !description || !category || !image || !rating) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newProduct: Product = {
      id: products.length + 1,
      title,
      price,
      description,
      category,
      image,
      rating
    }

    products.push(newProduct);
    res.status(201).json(newProduct);

  } catch(error){
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(product => product.id === id);

  if(productIndex !== -1){
    const product = products[productIndex];
    const updatedProductBody: UpdateProduct = req.body;
    const updatedProduct: Product = { ...product, ...updatedProductBody };

    products[productIndex] = updatedProduct;
    res.json(updatedProduct);

  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// DELETE
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(product => product.id === id);

  if (product) {
    const index = products.indexOf(product);
    products.splice(index, 1);
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

export default router;
