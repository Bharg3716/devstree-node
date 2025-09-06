import { Request, Response } from "express";
import { JobPost } from "../models/JobPost";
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

// List jobs assigned to the recruiter
export const listAssigned = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const jobs = await JobPost.find({
      assignedRecruiter: recruiterId,
    }).populate("client", "-password");
    return sendResponse(
      res,
      200,
      true,
      "Assigned jobs fetched successfully",
      jobs
    );
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};

// Add a note to a job
export const addNote = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { jobId } = req.params;
    const { text } = req.body;

    const job = await JobPost.findById(jobId);
    if (!job) return sendResponse(res, 404, false, "Job not found");

    // Only the assigned recruiter can add notes
    if (
      !job.assignedRecruiter ||
      job.assignedRecruiter.toString() !== recruiterId
    ) {
      return sendResponse(res, 403, false, "Not assigned to this job");
    }

    job.notes.push({
      recruiter: recruiterId,
      text,
      createdAt: new Date(),
    } as any);
    await job.save();

    return sendResponse(res, 200, true, "Note added successfully", job);
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};

// Update recruiter profile
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { name, password } = req.body;

    const recruiter = await User.findById(recruiterId);
    if (!recruiter) return sendResponse(res, 404, false, "Recruiter not found");

    recruiter.name = name;

    if (password) recruiter.password = password; // hashed automatically

    await recruiter.save();

    const userData = recruiter.toObject() as any;
    delete userData.password;

    return sendResponse(
      res,
      200,
      true,
      "Recruiter profile updated successfully",
      userData
    );
  } catch (err: any) {
    return sendResponse(res, 500, false, err.message);
  }
};
