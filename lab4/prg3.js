import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const app = express();
app.use(express.static(path.join(dirname, 'public')));


app.use((req, res) => {
  res.status(404).send('Page not found');
});
app.listen(3333, () => {
  console.log('prg 3  is running on port 3333');
});