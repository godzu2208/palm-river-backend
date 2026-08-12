import { Router } from "express";
import * as settingsService from "../services/settings.service.js";

export const settingsRouter = Router();

// GET /api/settings/footer_contact  ->  giá trị jsonb tương ứng key đó
settingsRouter.get("/:key", async (req, res, next) => {
  try {
    const value = await settingsService.getSetting(req.params.key);
    if (value === null)
      return res.status(404).json({ error: "Không tìm thấy setting" });
    res.json(value);
  } catch (err) {
    next(err);
  }
});
