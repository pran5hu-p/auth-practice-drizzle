import express from 'express';
const router = express.Router();
import db from '../db/index.js';
import { usersTable } from '../db/schema.js';
import { ensureauthenticated, restrictToRole } from '../middlewares/auth.middleware.js';

router.use(ensureauthenticated);
router.use(restrictToRole('admin'));

router.get('/users', async (req, res) => {
    const users = await db.select({
        id:usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
    }).from(usersTable);

    return res.json({ status: 'success', data: users })
})

export default router;