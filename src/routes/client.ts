import { Router } from "express";
import * as clientCtrl from "../controllers/clientController";
import { authenticate } from "../middleware/auth";
import { permit } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { createJobSchema } from "../validators/jobValidator";

const router = Router();

// allow client and admin
router.use(authenticate, permit("client", "admin"));

// router.post("/jobs", clientCtrl.createJob);
router.post("/jobs", validate(createJobSchema), clientCtrl.createJob);
router.get("/jobs", clientCtrl.listClientJobs);

export default router;
