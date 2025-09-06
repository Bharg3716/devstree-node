import { Schema, model, Document } from "mongoose";

export interface IJobPost extends Document {
  title: string;
  description?: string;
  client: Schema.Types.ObjectId;
  assignedRecruiter?: Schema.Types.ObjectId;
  notes: { recruiter: Schema.Types.ObjectId; text: string; createdAt: Date }[];
  status: "open" | "closed";
}

const jobSchema = new Schema<IJobPost>(
  {
    title: { type: String, required: true },
    description: { type: String },
    client: { type: Schema.Types.ObjectId, ref: "User", required: true },
    assignedRecruiter: { type: Schema.Types.ObjectId, ref: "User" },
    notes: [
      {
        recruiter: { type: Schema.Types.ObjectId, ref: "User" },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    status: { type: String, enum: ["open", "closed"], default: "open" },
  },
  { timestamps: true }
);

export const JobPost = model<IJobPost>("JobPost", jobSchema);
