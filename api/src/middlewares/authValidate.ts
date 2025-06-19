import { NextFunction, Response } from "express";
import { AuthService } from "../services/auth.service";
import { IRequestWithUser } from "../interfaces/IRequestWithUser";
import { IUser } from "../interfaces/IUser.interface";

const service = new AuthService();
export const authValidate = async (req: IRequestWithUser, res: Response, next: NextFunction) => {
  const token = req.header("Authorization");
  if (!token) {
    res.status(401).send({ error: { message: "Token not passed" } });
    return
  }
  const user =  await service.getUserByToken(token);

  if (!user) {
     res.status(401).send({ error: { message: "Invalid token" } });
    return
  }
  req.user = user as IUser;
  next();
  return
};