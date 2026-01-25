///cors for cors region feature enable.
import express from 'express';
import "dotenv/config";
import cors from 'cors';
import connectDB from './configs/db.js';
import {inngest, functions} from './ingest/index.js';
import { serve } from 'inngest/express';
const app = express();

await connectDB();
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('PingUp Server is running');
});
app.use('/api/ingest',  serve({ client: inngest, functions }));

const PORT = process.env.PORT || 5000;

app.listen((PORT), () => {
    console.log(`Server is running on port ${PORT}`);
})


