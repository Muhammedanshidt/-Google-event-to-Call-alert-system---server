
import { Router } from 'express';
// import {createAccessToken,googleAuth,} from '../../controllers/auth/auth.controller';
import {googleAuthValidation} from '../../validators/auth/auth.validator';
import { googleAuth, googleCallback, getMe, updatePhone } from '../../controllers/auth/auth.controller';
import { authenticate } from '../../../middleware/auth.middleware';
import jwt from "jsonwebtoken";

const authRouter = Router({ mergeParams: true });



// authRouter.post('/google', googleAuthValidation,googleAuth);

authRouter.get("/google",googleAuth);
authRouter.get("/google/callback", googleCallback);
authRouter.get("/me", authenticate, getMe);
authRouter.put("/phone", authenticate, updatePhone);

// authRouter.get('/token', createAccessToken);


export default authRouter;
