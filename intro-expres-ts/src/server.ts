import express, { Express, Request, Response } from 'express';
import fs from 'fs'; // file-system: Read/write file
import path from 'path';
const productsPath = path.join(process.cwd(), '/src/db/products.json');
const app: Express = express();
const port = 5000;
/*
  ⚠️ Body Parser  -> Agar Express dapat membaca req data yang dikirim oleh client
*/
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Express API Server',
  });
});

app.get('/api/foods', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Get foods successfull',
    data: ['Ayam Geprek', 'Pizza', 'Es Teh Manis'],
  });
});

app.get('/api/products', (req: Request, res: Response) => {
  const productsJson = fs.readFileSync(productsPath, 'utf-8');
  const products = JSON.parse(productsJson);

  res.status(200).json({
    message: 'Get products successfull',
    data: products,
  });
});

app.post('/api/products', (req: Request, res: Response) => {
  /*
    req: Request  -> Menghandle request dari client. Salah 1 contohnya untuk mengambil request data yang dikirim oleh client 
    res: Response -> Menghandle dalam pengiriman response menuju client
  */
  const { name, price, stocks, unit } = req.body;

  const productsJson = fs.readFileSync(productsPath, 'utf-8');
  const products = JSON.parse(productsJson);

  products?.push({ name, price, stocks, unit });
  fs.writeFileSync(productsPath, JSON.stringify(products));

  res.status(201).json({
    message: 'Create products successfull',
    data: { name, price, stocks, unit },
  });
});

app.put('/api/products/:id', (req: Request, res: Response) => {
  req.params // Untuk mendapatkan :id 
})

app.listen(port, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
});

/*
  Method Pengiriman Data: 
  1. URL
  2. BODY
  3. HEADERS

  GET       : URL & HEADERS

  POST      : URL, HEADERS, BODY

  PUT/PATCH : URL, HEADERS, BODY

  DELETE    : URL & HEADERS
*/
