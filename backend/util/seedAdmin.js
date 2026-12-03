import bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { createUser, findUserByEmail } from './userStore.js';

export async function seedAdmin() {
    if (process.env.NODE_ENV !== 'development') {
        return;
    }

    const email = process.env.DEV_ADMIN_EMAIL;
    const password = process.env.DEV_ADMIN_PASSWORD;

    if (!email || !password) {
        return;
    }

    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
        throw new Error(
            'DEV_ADMIN_PASSWORD must contain at least 8 characters and no more than 72 bytes'
        );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
        return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await createUser({
        id: randomUUID(),
        email: normalizedEmail,
        passwordHash,
        role: 'admin'
    });
}
