import { Router } from "express";
import * as newsController from "../controllers/news.controller.js";
import { requireAuth, requireAdmin } from "../middleware/requireAuth.js";

export const newsRouter = Router();

// ---- Public — ai cũng gọi được ----
newsRouter.get("/", newsController.getAll);
newsRouter.get("/featured", newsController.getFeatured);
newsRouter.get("/highlights", newsController.getHighlights);
newsRouter.get("/related", newsController.getRelated);
newsRouter.get("/:id", newsController.getOne);

// ---- Admin only — cần Bearer token của user có trong bảng admins ----
newsRouter.post("/", requireAuth, requireAdmin, newsController.create);
newsRouter.put("/:id", requireAuth, requireAdmin, newsController.update);
newsRouter.delete("/:id", requireAuth, requireAdmin, newsController.remove);
