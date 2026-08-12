import * as newsService from "../services/news.service.js";

export async function getAll(req, res, next) {
  try {
    res.json(await newsService.listArticles());
  } catch (err) {
    next(err);
  }
}

export async function getOne(req, res, next) {
  try {
    const article = await newsService.getArticleById(req.params.id);
    if (!article)
      return res.status(404).json({ error: "Không tìm thấy bài viết" });
    res.json(article);
  } catch (err) {
    next(err);
  }
}

export async function getFeatured(req, res, next) {
  try {
    res.json(await newsService.getFeatured());
  } catch (err) {
    next(err);
  }
}

export async function getHighlights(req, res, next) {
  try {
    const { exclude, count } = req.query;
    res.json(await newsService.getHighlights(exclude, Number(count) || 2));
  } catch (err) {
    next(err);
  }
}

export async function getRelated(req, res, next) {
  try {
    const { exclude, count } = req.query;
    res.json(await newsService.getRelated(exclude, Number(count) || 2));
  } catch (err) {
    next(err);
  }
}

// ---- Admin only (bảo vệ bằng requireAuth + requireAdmin ở route) ----

export async function create(req, res, next) {
  try {
    const article = await newsService.createArticle(req.body);
    res.status(201).json(article);
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const article = await newsService.updateArticle(req.params.id, req.body);
    if (!article)
      return res.status(404).json({ error: "Không tìm thấy bài viết" });
    res.json(article);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    await newsService.deleteArticle(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
