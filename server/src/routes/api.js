import { Router } from "express";
import { isDbConnected } from "../config/db.js";
import {
  createInquiry,
  listFaqs,
  listInquiries,
  listPlans,
  listPosts
} from "../services/store.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "lockverse-api",
    database: isDbConnected() ? "mongodb" : "memory-fallback"
  });
});

router.get("/plans", async (_req, res, next) => {
  try {
    res.json({ data: await listPlans() });
  } catch (err) {
    next(err);
  }
});

router.get("/faqs", async (_req, res, next) => {
  try {
    res.json({ data: await listFaqs() });
  } catch (err) {
    next(err);
  }
});

router.get("/posts", async (_req, res, next) => {
  try {
    res.json({ data: await listPosts() });
  } catch (err) {
    next(err);
  }
});

router.get("/inquiries", async (_req, res, next) => {
  try {
    res.json({ data: await listInquiries() });
  } catch (err) {
    next(err);
  }
});

router.post("/inquiries", async (req, res, next) => {
  try {
    const { name, phone, product } = req.body || {};
    if (!name?.trim() || !phone?.trim() || !product?.trim()) {
      return res.status(400).json({ error: "Name, phone number, and product selection are required." });
    }
    const created = await createInquiry(req.body);
    res.status(201).json({ data: created, message: "Request saved." });
  } catch (err) {
    next(err);
  }
});

export default router;
