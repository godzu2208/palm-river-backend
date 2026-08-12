import * as leadsService from "../services/leads.service.js";

export async function create(req, res, next) {
  try {
    const lead = await leadsService.createLead(req.body);
    res.status(201).json({ success: true, id: lead.id });
  } catch (err) {
    next(err); // ZodError được errorHandler bắt riêng -> trả 400 kèm chi tiết
  }
}
