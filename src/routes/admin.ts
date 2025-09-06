import { Router } from "express";
import * as adminCtrl from "../controllers/adminController";
import { authenticate } from "../middleware/auth";
import { permit } from "../middleware/roles";
import { validate } from "../middleware/validate";
import {
  createRecruiterSchema,
  updateRecruiterSchema,
  createClientSchema,
  updateClientSchema,
} from "../validators/userValidator";
import { updateProfile } from "../controllers/adminController";
import { updateProfileSchema } from "../validators/profileValidator";

const router = Router();

// Protect all routes with admin role
router.use(authenticate, permit("admin"));

// ----- Recruiter Routes -----
router.post(
  "/recruiters",
  validate(createRecruiterSchema),
  adminCtrl.createRecruiter
);
router.get("/recruiters", adminCtrl.listRecruiters);
router.get("/recruiters/:id", adminCtrl.getRecruiter);
router.put(
  "/recruiters/:id",
  validate(updateRecruiterSchema),
  adminCtrl.updateRecruiter
);
router.delete("/recruiters/:id", adminCtrl.deleteRecruiter);

// ----- Client Routes -----
router.post("/clients", validate(createClientSchema), adminCtrl.createClient);
router.get("/clients", adminCtrl.listClients);
router.get("/clients/:id", adminCtrl.getClient);
router.put(
  "/clients/:id",
  validate(updateClientSchema),
  adminCtrl.updateClient
);
router.delete("/clients/:id", adminCtrl.deleteClient);

// ----- update profile -----
router.put("/profile", validate(updateProfileSchema), updateProfile);

export default router;
