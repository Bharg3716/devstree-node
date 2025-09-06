import { Request, Response } from "express";
import { JobPost } from "../models/JobPost";
import { User } from "../models/User";

const sendResponse = (res: Response, status: number, success: boolean, message: string, data: any = null) => {
  return res.status(status).json({ status: success, message, data });
};

export const createJob = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    const clientId = (req as any).user.id;

    // Find recruiters and pick random
    const recruiters = await User.find({ role: "recruiter" }).select("_id");
    let assigned: any = undefined;
    if (recruiters.length > 0) {
      const idx = Math.floor(Math.random() * recruiters.length);
      assigned = recruiters[idx]._id;
    }

    const job = new JobPost({
      title,
      description,
      client: clientId,
      assignedRecruiter: assigned,
    });
    await job.save();

    return sendResponse(res, 201, true, "Job created successfully", job);
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};

export const listClientJobs = async (req: Request, res: Response) => {
  try {
    const clientId = (req as any).user.id;
    const jobs = await JobPost.find({ client: clientId })
      .populate("assignedRecruiter", "-password")
      .populate("client", "-password");

    return sendResponse(res, 200, true, "Jobs fetched successfully", jobs);
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const jobs = await JobPost.find()
      .populate("assignedRecruiter", "-password")
      .populate("client", "-password");

    return sendResponse(res, 200, true, "All job posts fetched successfully", jobs);
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};
