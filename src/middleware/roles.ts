import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth";

export const permit = (...allowed: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Not authenticated" });
    if (!allowed.includes(user.role))
      return res.status(403).json({ message: "Forbidden" });
    next();
  };
};
