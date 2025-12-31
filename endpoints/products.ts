import { Router } from "express";
import { CreateProduct, Product, UpdateProduct } from "../interfaces/products";
import { pool } from "../database/db";


const router = Router();

/*const products: Product[] = [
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
];*/

// GET ALL
router.get('/', (req, res) => {
  pool.query('SELECT * FROM products')
    .then(result => {
      res.json(result.rows);
    })
    .catch(error => {
      console.error('Error executing query', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

// GET BY ID
router.get('/:id', (req, res) => {
  pool.query('SELECT * FROM products WHERE id = $1', [req.params.id])
    .then(result => {
      if (result.rows.length === 0) {
        res.status(404).json({ message: 'Product not found' });
      } else {
        res.json(result.rows[0]);
      }
    })
    .catch(error => {
      console.error('Error executing query', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

// POST
router.post('/', (req, res) => {
  const product: CreateProduct = req.body;

  pool.query(
    `INSERT INTO products (title, price, description, category, image)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [
      product.title,
      product.price,
      product.description,
      product.category,
      product.image
    ]
  )
    .then(result => {
      res.json({ message: 'Product created', id: result.rows[0].id });
    })
    .catch(error => {
      console.error('Error executing query', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

// PUT
router.put('/:id', (req, res) => {
  const id = req.params.id;
  const product: UpdateProduct = req.body;

  pool.query(
    `UPDATE products 
     SET title = $1, price = $2, description = $3, category = $4, image = $5
     WHERE id = $6
     RETURNING *`,
    [
      product.title,
      product.price,
      product.description,
      product.category,
      product.image,
      id
    ]
  )
    .then(result => {
      if (result.rowCount === 0) {
        res.status(404).json({ message: 'Product not found' });
      } else {
        res.json(result.rows[0]);
      }
    })
    .catch(error => {
      console.error('Error executing query', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

// DELETE
router.delete('/:id', (req, res) => {
  const id = req.params.id;

  pool.query(
    'DELETE FROM products WHERE id = $1 RETURNING *',
    [id]
  )
    .then(result => {
      if (result.rowCount === 0) {
        res.status(404).json({ message: 'Product not found' });
      } else {
        res.json({ message: 'Product deleted successfully' });
      }
    })
    .catch(error => {
      console.error('Error executing query', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

export default router;
