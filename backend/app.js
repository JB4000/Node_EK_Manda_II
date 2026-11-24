import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import authRouter from './routers/authRouter.js';
import { seedAdmin } from './util/seedAdmin.js';
import helmet from 'helmet';
import { requireTrustedOrigin } from './middleware/requireTrustedOrigin.js';
import cors from 'cors';

const app = express();

if (!process.env.SESSION_KEY) {
    throw new Error('SESSION_KEY is missing');
}

if (!process.env.FRONTEND_ORIGIN) {
    throw new Error('FRONTEND_ORIGIN is missing');
}

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: true
}));

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false
    }
}));

app.use(helmet());

app.use(requireTrustedOrigin);

app.use('/api/auth', authRouter);

await seedAdmin();

const PORT = process.env.PORT ?? 8080;

app.listen(PORT, (error) => {
    if (error) {
        console.log('The server encountered an error:', error);
        return;
    }
    console.log('Server is running on port:', PORT);
});
