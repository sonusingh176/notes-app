import express from "express";
import { uploadResume , getProfile, saveProfile } from "../controllers/profileController.js";
import { uploadResumeMiddleware } from "../middleware/uploadResume.js";
import { authenticate } from "../middleware/auth.js";


const router= express.Router();

router.get("/", authenticate, getProfile);
router.put("/", authenticate, saveProfile);
router.post("/upload-resume",authenticate,uploadResumeMiddleware,uploadResume);

export default router;