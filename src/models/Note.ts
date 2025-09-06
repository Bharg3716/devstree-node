import { Schema, model, Document } from "mongoose";

export interface INote extends Document {
  recruiter: Schema.Types.ObjectId;
  text: string;
  createdAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    recruiter: { type: Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

export const Note = model<INote>("Note", noteSchema);
