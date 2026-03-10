import jwt from 'jsonwebtoken';

export const authenticationmiddleware = async (req, res, next) => {
    try {
        const tokenHeader = req.headers['authorization'];
        if(!tokenHeader){
            return next();
        }
        if(!tokenHeader.startsWith('Bearer')){
            return res.status(400).json({error:'invalid token format'});
        }

        const token = tokenHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        next();
    }
}

export const ensureauthenticated = (req, res, next) => {
    if(!req.user){
        return res.status(401).json({error:'You must be authenticated'});
    }
    next();
}

export const restrictToRole = (role) => {
    return (req, res, next) => {
        if(req.user.role !== role){
            return res.status(403).json({error:'You do not have permission to access this resource'});
        }
        next();
    }
}