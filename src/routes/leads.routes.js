import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as leadsController from "../controllers/leads.controller.js";

export const leadsRouter = Router();

// Chống spam form: tối đa 5 lần gửi / 10 phút / IP
const submitLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Bạn gửi quá nhiều lần, vui lòng thử lại sau." },
});

leadsRouter.post("/", submitLimiter, leadsController.create);
