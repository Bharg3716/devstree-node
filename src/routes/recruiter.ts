import { Router } from "express";
import * as recruiterCtrl from "../controllers/recruiterController";
import { authenticate } from "../middleware/auth";
import { permit } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { addNoteSchema } from "../validators/noteValidator";
import { updateProfileSchema } from "../validators/profileValidator";

const router = Router();

// Routes accessible by both recruiter and admin
router.use(authenticate, permit("recruiter", "admin"));
router.get("/assigned", recruiterCtrl.listAssigned);
router.post(
  "/jobs/:jobId/notes",
  validate(addNoteSchema),
  recruiterCtrl.addNote
);

// Profile route accessible only by recruiter
router.put(
  "/profile",
  authenticate,
  permit("recruiter"), // only recruiter
  validate(updateProfileSchema),
  recruiterCtrl.updateProfile
);

export default router;
