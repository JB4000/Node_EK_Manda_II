import { Router } from 'express';
import bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { findUserByEmail, createUser } from '../util/userStore.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireRole } from '../middleware/requireRole.js';
import { loginLimiter } from '../middleware/loginLimiter.js';
import { signupLimiter } from '../middleware/signupLimiter.js';
import { sendEmail } from '../util/emailService.js';

const router = Router();

router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');

    next();
});

router.post('/signup', signupLimiter, async (req, res) => {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).send({
            errorMessage: 'Email and password are required'
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail) || normalizedEmail.length > 254) {
        return res.status(400).send({
            errorMessage: 'Enter a valid email address'
        });
    }

    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(400).send({
            errorMessage: 'Password must contain at least 8 characters and no more than 72 bytes'
        });
    }

    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
        return res.status(409).send({
            errorMessage: 'Unable to create account with these details'
        });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = {
        id: randomUUID(),
        email: normalizedEmail,
        passwordHash,
        role: 'user'
    };

    const createdUser = await createUser(user);

    if (!createdUser) {
        return res.status(409).send({
            errorMessage: 'Unable to create account with these details'
        });
    }

    try {
        await sendEmail(
            user.email,
            'Welcome!',
            'Your account has been created successfully.'
        );
    } catch (error) {
        console.error('Could not send welcome email:', error.message);
    }

    return res.status(201).send({
        data: {
            id: user.id,
            email: user.email,
            role: user.role
        }
    });
});

router.post('/login', loginLimiter, async (req, res) => {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).send({
            errorMessage: 'Email and password are required'
        });
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(401).send({
            errorMessage: 'Invalid email or password'
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await findUserByEmail(normalizedEmail);

    if (!user) {
        return res.status(401).send({
            errorMessage: 'Invalid email or password'
        });
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!passwordMatches) {
        return res.status(401).send({
            errorMessage: 'Invalid email or password'
        });
    }

    req.session.regenerate((error) => {
        if (error) {
            return res.status(500).send({
                errorMessage: 'Could not create session'
            });
        }

        req.session.userId = user.id;

        req.session.save((error) => {
            if (error) {
                return res.status(500).send({
                    errorMessage: 'Could not save session'
                });
            }

            return res.send({
                data: {
                    id: user.id,
                    email: user.email,
                    role: user.role
                }
            });
        });
    });
});

router.get('/me', requireAuth, (req, res) => {
    return res.send({
        data: {
            id: req.user.id,
            email: req.user.email,
            role: req.user.role
        }
    });
});

router.post('/logout', requireAuth, (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send({
                errorMessage: 'Could not log out'
            });
        }

        res.clearCookie('connect.sid');

        return res.send({
            data: {
                message: 'Logged out successfully'
            }
        });
    });
});

router.get('/admin', requireAuth, requireRole('admin'), (req, res) => {
    return res.send({
        data: {
            message: 'Welcome, administrator'
        }
    });
});

export default router;
