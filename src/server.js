import express from 'express';
import routes from '../src/routes.js';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;
const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';

app.use(express.json());
app.use(cors({
    origin: '*',
}));
app.use('/', routes);

app.listen(port, () => {
    console.log(`Server is running at http://${host}:${port}`);
});