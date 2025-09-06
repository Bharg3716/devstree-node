import { Request, Response } from "express";
import { User } from "../models/User";

const sendResponse = (
  res: Response,
  status: number,
  success: boolean,
  message: string,
  data: any = null
) => {
  return res.status(status).json({ status: success, message, data });
};

// ---------------- Recruiter CRUD ----------------
export const createRecruiter = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing)
      return res
        .status(400)
        .json({ status: false, message: "Email in use", data: null });

    const user = new User({ name, email, password, role: "recruiter" });
    await user.save();
    res.json({ status: true, message: "Recruiter created", data: user });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const listRecruiters = async (_req: Request, res: Response) => {
  try {
    const recruiters = await User.find({ role: "recruiter" }).select(
      "-password"
    );
    res.json({ status: true, message: "Recruiters fetched", data: recruiters });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const getRecruiter = async (req: Request, res: Response) => {
  try {
    const recruiter = await User.findById(req.params.id).select("-password");
    if (!recruiter)
      return res
        .status(404)
        .json({ status: false, message: "Recruiter not found", data: null });
    res.json({ status: true, message: "Recruiter fetched", data: recruiter });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const updateRecruiter = async (req: Request, res: Response) => {
  try {
    // Extract only allowed fields
    const { name, password } = req.body;

    // Create an object with only the fields that exist
    const updateData: any = {};
    if (name) updateData.name = name;
    if (password) updateData.password = password; // You may want to hash this

    const recruiter = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    }).select("-password");

    if (!recruiter) {
      return res
        .status(404)
        .json({ status: false, message: "Recruiter not found", data: null });
    }

    res.json({ status: true, message: "Recruiter updated", data: recruiter });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const deleteRecruiter = async (req: Request, res: Response) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ status: true, message: "Recruiter deleted", data: null });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

// ---------------- Client CRUD ----------------
export const createClient = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing)
      return res
        .status(400)
        .json({ status: false, message: "Email in use", data: null });

    const client = new User({ name, email, password, role: "client" });
    await client.save();
    res.json({ status: true, message: "Client created", data: client });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const listClients = async (_req: Request, res: Response) => {
  try {
    const clients = await User.find({ role: "client" }).select("-password");
    res.json({ status: true, message: "Clients fetched", data: clients });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const getClient = async (req: Request, res: Response) => {
  try {
    const client = await User.findById(req.params.id).select("-password");
    if (!client)
      return res
        .status(404)
        .json({ status: false, message: "Client not found", data: null });
    res.json({ status: true, message: "Client fetched", data: client });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const updateClient = async (req: Request, res: Response) => {
  try {
    // Extract only allowed fields
    const { name, password } = req.body;

    // Build update object with only the provided fields
    const updateData: any = {};
    if (name) updateData.name = name;
    if (password) updateData.password = password; // consider hashing password

    const client = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    }).select("-password");

    if (!client) {
      return res
        .status(404)
        .json({ status: false, message: "Client not found", data: null });
    }

    res.json({ status: true, message: "Client updated", data: client });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const deleteClient = async (req: Request, res: Response) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ status: true, message: "Client deleted", data: null });
  } catch (err: any) {
    res.status(500).json({ status: false, message: err.message, data: null });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const adminId = (req as any).user.id;
    const { name, password } = req.body;

    const admin = await User.findById(adminId);
    if (!admin) return sendResponse(res, 404, false, "Admin not found");

    admin.name = name;

    if (password) admin.password = password; // will be hashed automatically by schema

    await admin.save();

    const userData = admin.toObject() as any;
    delete userData.password;

    return sendResponse(
      res,
      200,
      true,
      "Admin profile updated successfully",
      userData
    );
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};
