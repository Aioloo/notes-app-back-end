import express from 'express';
import routes from './routes/index.js';
import cors from 'cors'
import server from './server/index.js';
 
const app = express()
const port = process.env.HOST || 3000; 
const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';

app.use(express.json());
app.use(cors({
    origin: '*'
}));
app.use('/', routes)

server.listen(port, () => {
 console.log(`Server running at http://${host}:${port}`);
});
