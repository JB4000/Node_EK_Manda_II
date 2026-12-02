import db from '../database/connection.js';

export async function findUserByEmail(email) {
    return db.prepare(`
        SELECT id, email, password_hash AS passwordHash, role
        FROM users
        WHERE email = ?
    `).get(email);
}

export async function findUserById(id) {
    return db.prepare(`
        SELECT id, email, password_hash AS passwordHash, role
        FROM users
        WHERE id = ?
    `).get(id);
}

export async function createUser(user) {
    const result = db.prepare(`
        INSERT INTO users (id, email, password_hash, role)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(email) DO NOTHING
    `).run(
        user.id,
        user.email,
        user.passwordHash,
        user.role
    );

    return result.changes === 1 ? user : undefined;
}
