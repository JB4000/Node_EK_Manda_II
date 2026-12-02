import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'url';

const databasePath = fileURLToPath(
    new URL('./auth.db', import.meta.url)
);

const db = new DatabaseSync(databasePath);

export default db;
