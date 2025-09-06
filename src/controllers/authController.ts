import { Request, Response } from "express";
import { User } from "../models/User";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const sign = (id: string) => {
  const secret = process.env.JWT_SECRET ?? "secret";
  return jwt.sign({ id }, secret, { expiresIn: "7d" });
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing)
      return res
        .status(400)
        .json({ status: false, message: "Email in use", data: null });

    const user = new User({ name, email, password });
    await user.save();

    res.json({
      status: true,
      message: "Registration successful",
      data: {
        token: sign(user.id),
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: "client",
        },
      },
    });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(400)
        .json({ status: false, message: "Invalid credentials", data: null });

    const ok = await user.comparePassword(password);
    if (!ok)
      return res
        .status(400)
        .json({ status: false, message: "Invalid credentials", data: null });

    res.json({
      status: true,
      message: "Login successful",
      data: {
        token: sign(user.id),
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};
