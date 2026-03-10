import express from "express"
import userRouter from "./routes/user.routes.js"
import adminRouter from "./routes/admin.routes.js"
const app = express();
const PORT = process.env.PORT ?? 5000;
import db from "./db/index.js";
import { usersTable, userSessions } from "./db/schema.js";
import {eq} from "drizzle-orm";
import jwt from "jsonwebtoken";
import { authenticationmiddleware } from "./middlewares/auth.middleware.js";


app.use(express.json());
app.use(authenticationmiddleware);

// app.use(async (req, res, next) => {
//     //session based authentication
//     // const sessionId= req.headers['session-id'];
//     // if(!sessionId){
//     //     return next();
//     // }
//     // const [data] = await db.select({
//     //     sessionId: userSessions.id,
//     //     id: usersTable.id,
//     //     UserId: userSessions.userId,
//     //     name: usersTable.name,
//     //     email: usersTable.email,
//     // }).from(userSessions).rightJoin(usersTable, eq(usersTable.id, userSessions.userId))
//     // .where(eq(userSessions.id, sessionId));
    
//     // if(!data){
//     //     return next();
//     // }

//     // req.user = data;
//     // next();

//     //token based authentication
// })

app.get('/', (req, res) => {
    return res.json({status:'server is up and running'});
})

app.use('/user', userRouter);
app.use('/admin', adminRouter);
app.listen(PORT, () => console.log(`server is running on port: ${PORT}`));