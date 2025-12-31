import 'dotenv/config';
import * as express from "express";
import productRoutes from "./endpoints/products";
import userRoutes from "./endpoints/users";
import { listenerCount } from "process";


const app = express();
const port = parseInt(process.env.PORT) || 8080;

// Esto hace que puedan porcesar los JSON
app.use(express.json());

//Routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);


app.get('/', (req, res) => {
  res.send('API funcionando');
});
app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
})
