
import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import router from './routes';
import { errorMiddleware, notFoundMiddleware } from './app/middlewares/error.middleware';

const app = express();

app.use(cors({origin:env.corsOrigin}))
app.use(express.json())
app.use('/api/v1',router);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;