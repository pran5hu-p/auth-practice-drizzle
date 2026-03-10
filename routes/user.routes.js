import express from "express"
const router = express.Router();
import db from "../db/index.js";
import { usersTable, userSessions } from "../db/schema.js";
import {eq} from "drizzle-orm";
import {randomBytes, createHmac} from 'node:crypto'
import jwt from "jsonwebtoken";
import { ensureauthenticated } from "../middlewares/auth.middleware.js";

router.patch('/', ensureauthenticated, async (req, res) => {
    const { name } = req.body;
    await db.update(usersTable).set({ name }).where(eq(usersTable.id, user.id));
    return res.json({status:'success', data: {name}});
})

router.get('/',ensureauthenticated, async (req, res) => {
    return res.json({status:'success', data: {
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
    }});
});

router.post('/signup', async(req, res) => {
    const {email, name, password, role} = req.body;
    const [existingUsers] = await db.select({
        email: usersTable.email,
    }).from(usersTable).where(eq(usersTable.email, email));
    
    if(existingUsers){
        return res.status(400).json({error: `user with ${email} already exists`});
    }

    const salt = randomBytes(256).toString('hex');
    const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');

    const [user] = await db.insert(usersTable).values({
        name,
        email,
        role,
        password:hashedPassword,
        salt,
    }).returning({id: usersTable.id});
    return res.status(201).json({status: 'success', data: {userId: user.id}})
});
router.post('/login', async (req,res) => {
    const {email, password} = req.body;
    const [existingUsers] = await db.select({
        id: usersTable.id,
        email: usersTable.email,
        name: usersTable.name,
        role: usersTable.role,
        salt: usersTable.salt,
        password: usersTable.password,
    }).from(usersTable).where(eq(usersTable.email, email));

    if(!existingUsers){
        return res.status(404).json({error:`user with ${email} does not exist`})
    }
    const salt = existingUsers.salt;
    const exisitinghash= existingUsers.password;

    const newHash = createHmac('sha256', salt).update(password).digest('hex');
    if(newHash !== exisitinghash){
        return res.status(400).json({error: `Incorrect password`})
    }

    //generate session for user
    // const [session] = await db.insert(userSessions).values({
    //     userId: existingUsers.id,
    // }).returning({id:userSessions.id})
    // return res.json({status:'success', sessionId: session.id});

    //creating token for jwt
    const payload = {
        id: existingUsers.id,
        email: existingUsers.email,
        name: existingUsers.name,
        role: existingUsers.role,
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET);
    return res.json({status:'success', token});
});

export default router;